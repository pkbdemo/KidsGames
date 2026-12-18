"""Rebuild the game's voice clips in ../voice/*.mp3.

Pipeline: Kokoro v1.1-zh neural TTS (Apache-2.0, run locally through
sherpa-onnx) -> Paraformer-zh speech recognition checks every take says
exactly the script (compared as pinyin) -> pick the take with the liveliest
intonation -> trim, normalise, 24 kHz mono 48 kbps MP3.

Setup (models come from the sherpa-onnx GitHub releases):
  pip install sherpa-onnx soundfile numpy pypinyin
  curl -LO https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_1.tar.bz2
  curl -LO https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-paraformer-zh-small-2024-03-09.tar.bz2
  (extract both)
Run:
  python3 tools/build_voice.py --kokoro DIR --asr DIR [--sid 40] [--out voice]

Lines must match VOICE_LINES in src/audio.js. Text is fed in Simplified
Chinese because that is what the model's lexicon covers. Single syllables
such as "一！" come out garbled, so counting uses "一隻小鴨！".
"""
import argparse, os, re, subprocess
import numpy as np, soundfile as sf, sherpa_onnx
from pypinyin import lazy_pinyin

LINES = [
    ('n1', '一只小鸭！'), ('n2', '两只小鸭！'), ('n3', '三只小鸭！'), ('n4', '四只小鸭！'), ('n5', '五只小鸭！'),
    ('start', '一起来找小鸭吧！'),
    ('hide', '小鸭躲起来了，找找看！'),
    ('seek1', '找找看！'), ('seek2', '小鸭在哪里呢？'),
    ('done1', '全部找到了！好棒！'), ('done2', '哇！小鸭都回来了！'), ('done3', '找到全部的小鸭了！'),
    ('night', '晚安，小鸭要睡觉啰。'),
]
SPEEDS = [0.9, 0.86, 0.94, 0.82, 0.98, 1.02]
TRAILING_NOISE = set('了啰咯罗啊哦呀吧呢耶哟嗯一意你运')


def load_tts(d):
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(
        model=sherpa_onnx.OfflineTtsModelConfig(
            kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
                model=f'{d}/model.onnx', voices=f'{d}/voices.bin', tokens=f'{d}/tokens.txt',
                data_dir=f'{d}/espeak-ng-data', dict_dir=f'{d}/dict',
                lexicon=f'{d}/lexicon-us-en.txt,{d}/lexicon-zh.txt'),
            num_threads=4),
        rule_fsts=f'{d}/date-zh.fst,{d}/phone-zh.fst,{d}/number-zh.fst', max_num_sentences=1))


def pinyin(s):
    return lazy_pinyin(re.sub(r'[^\u4e00-\u9fff]', '', s))


def trim(x, sr):
    env = np.convolve(np.abs(x), np.ones(240) / 240, 'same')
    idx = np.where(env > max(env.max() * 0.03, 1e-4))[0]
    y = x[max(0, idx[0] - int(sr * 0.03)):min(len(x), idx[-1] + int(sr * 0.06))].copy()
    f = int(sr * 0.02)
    y[:f] *= np.linspace(0, 1, f)
    y[-2 * f:] *= np.linspace(1, 0, 2 * f)
    return y / (np.abs(y).max() + 1e-9) * 0.89


def liveliness(x, sr):
    """Std-dev of pitch in semitones: flat pitch is what sounds robotic."""
    hop, win, f0 = int(sr * 0.01), int(sr * 0.04), []
    for i in range(0, len(x) - win, hop):
        fr = x[i:i + win] * np.hanning(win)
        if np.sqrt(np.mean(fr ** 2)) < 0.02:
            continue
        ac = np.correlate(fr, fr, 'full')[win - 1:]
        lo, hi = int(sr / 500), int(sr / 120)
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] / ac[0] > 0.45:
            f0.append(sr / k)
    f0 = np.array(f0)
    return float(np.std(12 * np.log2(f0 / np.median(f0)))) if len(f0) > 5 else 0.0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--kokoro', required=True)
    ap.add_argument('--asr', required=True)
    ap.add_argument('--sid', type=int, default=40, help='Kokoro speaker id (3-57 are Mandarin female)')
    ap.add_argument('--out', default=os.path.join(os.path.dirname(__file__), '..', 'voice'))
    a = ap.parse_args()
    tts = load_tts(a.kokoro)
    rec = sherpa_onnx.OfflineRecognizer.from_paraformer(
        paraformer=f'{a.asr}/model.int8.onnx', tokens=f'{a.asr}/tokens.txt', num_threads=4)
    os.makedirs(a.out, exist_ok=True)
    failed = []
    for key, text in LINES:
        want, best = pinyin(text), None
        for speed in SPEEDS:
            g = tts.generate(text, sid=a.sid, speed=speed)
            y = trim(np.array(g.samples), g.sample_rate)
            st = rec.create_stream()
            st.accept_waveform(g.sample_rate, y.astype(np.float32))
            rec.decode_stream(st)
            heard = st.result.text
            while len(pinyin(heard)) > len(want) and heard and heard[-1] in TRAILING_NOISE:
                heard = heard[:-1]
            take = (pinyin(heard) == want, liveliness(y, g.sample_rate), speed, heard, y, g.sample_rate)
            if best is None or (take[0], take[1]) > (best[0], best[1]):
                best = take
        ok, live, speed, heard, y, sr = best
        wav = os.path.join(a.out, f'{key}.wav')
        sf.write(wav, y, sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-ar', '24000',
                        '-b:a', '48k', os.path.join(a.out, f'{key}.mp3')], check=True)
        os.remove(wav)
        print(f'{key:6s} ok={ok} speed={speed} liveliness={live:.1f} heard={heard}')
        if not ok:
            failed.append(key)
    print('ALL OK' if not failed else f'CHECK THESE BY EAR: {failed}')


if __name__ == '__main__':
    main()
