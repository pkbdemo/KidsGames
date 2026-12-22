"""Rebuild the game's voice clips in ../voice/*.mp3.

Pipeline: Qwen3-TTS 1.7B Base (Apache-2.0, run locally on CPU) speaks every
line in the voice of tools/voice_ref.mp3 -> Paraformer-zh speech recognition
checks each take says exactly the script (compared as pinyin) -> keep the take
whose pitch and pace sit closest to the reference, so all lines sound like one
person -> trim, even out loudness, 24 kHz mono 64 kbps MP3.

voice_ref.mp3 is itself synthetic: Qwen3-TTS 1.7B VoiceDesign, prompted for a
bright, playful young Taiwanese woman playing hide-and-seek with children.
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
    ('hide', '小鸭躲起来了，找找看！'),
    ('seek1', '找找看！'), ('seek2', '小鸭在哪里呢？'),
    ('done1', '全部找到了！好棒！'), ('done2', '哇！小鸭都回来了！'), ('done3', '找到全部的小鸭了！'),
    ('night', '晚安，小鸭要睡觉啰。'),
]
TARGET_RMS = 0.21
# Wanted seconds per syllable. Short lines and goodnight are unhurried on purpose.
PACE = {k: 0.35 for k in ('n1', 'n2', 'n3', 'n4', 'n5', 'seek1', 'night')}
PACE_DEFAULT = 0.27
# Interchangeable spellings of sentence-final particles in the recogniser's output.
SAME = {'la': 'le', 'lou': 'luo', 'lo': 'luo'}


def pinyin(s):
    return [SAME.get(p, p) for p in lazy_pinyin(re.sub(r'[^\u4e00-\u9fff]', '', s))]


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
        torch.manual_seed(a.seed + t)
        wavs, sr = tts.generate_voice_clone(
            text=[s for _, s in lines], language=['Chinese'] * len(lines),
            voice_clone_prompt=prompt * len(lines), max_new_tokens=80)
        for (key, text), w in zip(lines, wavs):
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
                best[key] = (not ok, off, t, y, sr)
    failed = [k for k in best if best[k][0]]
    for key, (bad, off, t, y, sr) in best.items():
        wav = os.path.join(a.out, f'{key}.wav')
        sf.write(wav, y, sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-ar', '24000',
                        '-b:a', '64k', os.path.join(a.out, f'{key}.mp3')], check=True)
        os.remove(wav)
        print(f'{key:6s} take={t} ok={not bad} off={off:.1f} len={len(y) / sr:.2f}s')
    print('ALL OK' if not failed else f'CHECK THESE BY EAR: {failed}')


if __name__ == '__main__':
    main()
