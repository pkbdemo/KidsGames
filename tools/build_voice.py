"""Rebuild the game's voice clips in ../voice/*.mp3.

Pipeline: Qwen3-TTS 1.7B Base (Apache-2.0, run locally on CPU) speaks every
line in the voice of tools/voice_ref.mp3 -> Paraformer-zh speech recognition
checks each take says exactly the script (compared as pinyin) -> keep the take
whose pitch and pace sit closest to the reference, so all lines sound like one
person -> trim, even out loudness, 24 kHz mono 64 kbps MP3.

voice_ref.mp3 is itself synthetic: Qwen3-TTS 1.7B VoiceDesign, prompted for a
woman in her twenties with a warm, round voice and a Taiwanese accent, chatting
naturally and at ease with a small child.
No real person's voice was cloned. To change the voice, replace that file and
REF_TEXT.

Setup (about 4.5 GB of model files, 16 GB RAM):
  pip install qwen-tts sherpa-onnx soundfile numpy pypinyin   (plus ffmpeg)
  hf download Qwen/Qwen3-TTS-12Hz-1.7B-Base --local-dir DIR
  curl -LO https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-paraformer-zh-small-2024-03-09.tar.bz2
  (extract it)
Run:
  python3 tools/build_voice.py --model DIR --asr DIR [--takes 4] [--only n1,hide] [--out voice]

Lines must match VOICE_LINES in src/audio.js, written in Simplified Chinese.
"""
import argparse, os, re, subprocess
import numpy as np, soundfile as sf, sherpa_onnx, torch
from pypinyin import lazy_pinyin
from qwen_tts import Qwen3TTSModel

HERE = os.path.dirname(os.path.abspath(__file__))
REF_AUDIO = os.path.join(HERE, 'voice_ref.mp3')
REF_TEXT = '一起来找小鸭吧！小鸭躲起来了，找找看！一只小鸭，两只小鸭！哇，全部找到了，好棒！'
LINES = [
    ('n1', '一只小鸭！'), ('n2', '两只小鸭！'), ('n3', '三只小鸭！'), ('n4', '四只小鸭！'), ('n5', '五只小鸭！'),
    ('start', '一起来找小鸭吧！'),
    ('hide', '小鸭躲起来了，点一点小尾巴！'), ('tail', '点一点小尾巴！'), ('last', '还有一只小鸭！'),
    ('seek2', '小鸭在哪里呢？'),
    ('done1', '全部找到了！好棒！'), ('done2', '哇！小鸭都回来了！'), ('done3', '找到全部的小鸭了！'),
    ('night', '晚安，小鸭要睡觉啰。'),
    # 動物洗澎澎. 砰砰 is fed for 澎澎 because Taiwan says it in the first tone.
    ('b_start', '一起来帮动物洗砰砰！'),
    ('b_dog', '小狗来洗砰砰啰！'), ('b_cat', '小猫来洗砰砰啰！'), ('b_pig', '小猪来洗砰砰啰！'),
    ('b_cow', '小牛来洗砰砰啰！'), ('b_sheep', '小羊来洗砰砰啰！'),
    ('b_scrub', '点一点泥巴，搓搓搓！'), ('b_tickle', '哈哈，好痒哦！'),
    ('b_rinse', '点一点泡泡，冲冲水！'), ('b_dry', '点一点水珠，擦一擦！'),
    ('b_last', '还有一个！'),
    ('b_clean1', '洗干净了，香喷喷！'), ('b_clean2', '哇！好干净哦！'),
    ('b_all', '大家都洗干净了，好棒！'),
    ('b_night', '晚安，小动物要睡觉啰。'),
    # Animal calls, acted by the same voice. 哞 is misread, so it is fed as 谋.
    ('s_dog', '小狗，汪汪汪！'), ('s_cat', '小猫，喵喵喵！'), ('s_pig', '小猪，齁齁齁！'),
    ('s_cow', '小牛，谋谋谋！'), ('s_sheep', '小羊，咩——咩——！'),
    # 晚安小鎮
    ('t_start', '天黑了，要睡觉啰。'), ('t_tap', '点一点窗户，关灯啰。'), ('t_last', '还有一盏灯。'),
    ('t_dog', '小狗，晚安。'), ('t_cat', '小猫，晚安。'), ('t_pig', '小猪，晚安。'), ('t_cow', '小牛，晚安。'),
    ('t_sheep', '小羊，晚安。'), ('t_duck', '小鸭，晚安。'), ('t_rabbit', '小兔，晚安。'), ('t_bear', '小熊，晚安。'),
    ('t_shh', '嘘，睡着了。'), ('t_done', '大家都睡着了。'), ('t_next', '还有朋友没睡哦。'),
    ('t_all', '整个小镇都睡着了，晚安。'),
    # 動物音樂會
    ('m_start', '动物音乐会，开始啰！'), ('m_tap', '点一点小动物，一起唱歌！'), ('m_last', '还有一个音符！'),
    ('m_star', '来唱，小星星！'), ('m_tiger', '来唱，两只老虎！'), ('m_farm', '来唱，王老先生有块地！'), ('m_bee', '来唱，小蜜蜂！'),
    ('m_all', '大家一起唱！'), ('m_done1', '唱得真好听！'), ('m_done2', '好棒哦，拍拍手！'), ('m_next', '再唱一首吧！'),
    ('m_night', '音乐会结束啰，晚安。'),
    # 小火車接朋友
    ('r_start', '小火车来啰！'), ('r_tap', '点一点小动物，请它上车！'), ('r_last', '还有一位朋友！'),
    ('r_go', '大家坐好啰，点火车出发！'), ('r_tunnel', '过山洞啰！'), ('r_park', '游乐园到啰！'),
    ('r_sea', '海边到啰！'), ('r_snow', '雪山到啰！'), ('r_off', '点一点小动物，请它下车！'),
    ('r_fun1', '大家玩得好开心！'), ('r_fun2', '谢谢你，小火车！'), ('r_next', '再去接朋友吧！'),
    ('r_night', '小火车休息啰，晚安。'), ('r_dog', '小狗上车！'), ('r_cat', '小猫上车！'),
    ('r_pig', '小猪上车！'), ('r_cow', '小牛上车！'), ('r_sheep', '小羊上车！'),
    ('r_rabbit', '小兔上车！'), ('r_bear', '小熊上车！'),
    # 動物肚子餓，以及選單
    ('h_start', '肚子咕噜咕噜，要吃饭啰！'), ('h_morning', '早餐时间到啰！'), ('h_noon', '午餐时间到啰！'),
    ('h_evening', '晚餐时间到啰！'), ('h_tap', '点一点食物，送给小动物吃！'), ('h_last', '还有一位哦！'),
    ('h_wipe', '吃饱饱，帮大家擦擦嘴！'), ('h_wtap', '点一点小动物，擦擦嘴！'), ('h_full1', '好饱，好满足！'),
    ('h_full2', '谢谢你，真好吃！'), ('h_night', '大家吃饱饱，晚安。'), ('h_dog1', '小狗吃骨头！'),
    ('h_dog2', '小狗吃香肠！'), ('h_cat1', '小猫吃小鱼！'), ('h_cat2', '小猫吃虾子！'),
    ('h_pig1', '小猪吃玉米！'), ('h_pig2', '小猪吃地瓜！'), ('h_cow1', '小牛吃青草！'),
    ('h_cow2', '小牛吃南瓜！'), ('h_sheep1', '小羊吃青菜！'), ('h_sheep2', '小羊吃苹果！'),
    ('h_duck1', '小鸭吃豌豆！'), ('h_duck2', '小鸭吃西瓜！'), ('h_rabbit1', '小兔吃红萝卜！'),
    ('h_rabbit2', '小兔吃草莓！'), ('h_bear1', '小熊吃蜂蜜！'), ('h_bear2', '小熊吃蓝莓！'),
    ('menu', '想玩哪一个呢？'),
]
TARGET_RMS = 0.21
GOOD_ENOUGH = 1.5
# Wanted seconds per syllable. Short lines and goodnight are unhurried on purpose.
PACE = {k: 0.31 for k in ('n1', 'n2', 'n3', 'n4', 'n5', 'night', 'b_night', 'm_night', 'r_night', 'h_night',
                          's_dog', 's_cat', 's_pig', 's_cow', 's_sheep')}
PACE.update({k: 0.31 for k, _ in LINES if k.startswith('t_')})  # bedtime: slow
PACE_DEFAULT = 0.24  # the reference itself talks at 0.20
# The recogniser spells sentence-final particles in several interchangeable ways.
PARTICLES = str.maketrans({'啦': '了', '咯': '啰', '喽': '啰', '囉': '啰', '喔': '哦', '噢': '哦'})


def pinyin(s):
    return lazy_pinyin(re.sub(r'[^\u4e00-\u9fff]', '', s).translate(PARTICLES))


def trim(x, sr):
    env = np.convolve(np.abs(x), np.ones(240) / 240, 'same')
    idx = np.where(env > max(env.max() * 0.03, 1e-4))[0]
    y = x[max(0, idx[0] - int(sr * 0.03)):min(len(x), idx[-1] + int(sr * 0.08))].astype(np.float64)
    f = int(sr * 0.02)
    y[:f] *= np.linspace(0, 1, f)
    y[-2 * f:] *= np.linspace(1, 0, 2 * f)
    loud = np.abs(y) > np.abs(y).max() * 0.05
    return y * min(TARGET_RMS / np.sqrt(np.mean(y[loud] ** 2)), 0.89 / np.abs(y).max())


def pitch(x, sr):
    """Median pitch in Hz and its spread in semitones."""
    hop, win, f0 = int(sr * 0.01), int(sr * 0.04), []
    for i in range(0, len(x) - win, hop):
        fr = x[i:i + win] * np.hanning(win)
        if np.sqrt(np.mean(fr ** 2)) < 0.02:
            continue
        ac = np.correlate(fr, fr, 'full')[win - 1:]
        lo, hi = int(sr / 600), int(sr / 120)
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] / ac[0] > 0.45:
            f0.append(sr / k)
    if len(f0) < 5:
        return 1.0, 0.0
    return float(np.median(f0)), float(np.std(12 * np.log2(np.array(f0) / np.median(f0))))


def save(y, sr, path):
    sf.write(f'{path}.wav', y, sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{path}.wav', '-ac', '1', '-ar', '24000',
                    '-b:a', '64k', f'{path}.mp3'], check=True)
    os.remove(f'{path}.wav')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--model', required=True)
    ap.add_argument('--asr', required=True)
    ap.add_argument('--takes', type=int, default=4)
    ap.add_argument('--seed', type=int, default=1)
    ap.add_argument('--only', help='comma-separated keys to redo')
    ap.add_argument('--out', default=os.path.join(HERE, '..', 'voice'))
    a = ap.parse_args()
    lines = [l for l in LINES if not a.only or l[0] in a.only.split(',')]
    rec = sherpa_onnx.OfflineRecognizer.from_paraformer(
        paraformer=f'{a.asr}/model.int8.onnx', tokens=f'{a.asr}/tokens.txt', num_threads=4)
    tts = Qwen3TTSModel.from_pretrained(a.model, device_map='cpu', dtype=torch.bfloat16)
    ref, ref_sr = sf.read(REF_AUDIO)
    ref_f0 = pitch(ref, ref_sr)[0]
    prompt = tts.create_voice_clone_prompt(ref_audio=(ref.astype(np.float32), ref_sr), ref_text=REF_TEXT)
    os.makedirs(a.out, exist_ok=True)
    best = {}
    for t in range(a.takes):
        # A line is settled once a take is right and close to the reference.
        todo = [l for l in lines if l[0] not in best or best[l[0]][0] or best[l[0]][1] > GOOD_ENOUGH]
        if not todo:
            break
        torch.manual_seed(a.seed + t)
        wavs, sr = tts.generate_voice_clone(
            text=[s for _, s in todo], language=['Chinese'] * len(todo),
            voice_clone_prompt=prompt * len(todo), max_new_tokens=90)
        for (key, text), w in zip(todo, wavs):
            y = trim(w, sr)
            st = rec.create_stream()
            st.accept_waveform(sr, y.astype(np.float32))
            rec.decode_stream(st)
            ok = pinyin(st.result.text) == pinyin(text)
            f0, spread = pitch(y, sr)
            pace = len(y) / sr / len(pinyin(text))       # seconds per syllable
            off = abs(12 * np.log2(f0 / ref_f0)) + 20 * abs(pace - PACE.get(key, PACE_DEFAULT))
            print(f'  take {t} {key:6s} ok={ok} f0={f0:.0f} spread={spread:.1f} '
                  f'len={len(y) / sr:.2f}s off={off:.1f} heard={st.result.text}', flush=True)
            if key not in best or (not ok, off) < best[key][:2]:
                best[key] = (not ok, off, t, len(y) / sr)
                save(y * (0.75 if key.startswith('t_') else 1), sr, os.path.join(a.out, key))  # bedtime: softer
    failed = [k for k in best if best[k][0]]
    for key, (bad, off, t, sec) in best.items():
        print(f'{key:6s} take={t} ok={not bad} off={off:.1f} len={sec:.2f}s')
    print('ALL OK' if not failed else f'CHECK THESE BY EAR: {failed}')


if __name__ == '__main__':
    main()
