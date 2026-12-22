"""Cut the real animal calls of 動物音樂會 out of CC0 field recordings.

The recordings come from Freesound (CC0 1.0, public domain) by way of the
FSD50K data set, https://huggingface.co/datasets/Fhrozen/FSD50k. Each clip is
only trimmed, cleaned and levelled. It is NOT tuned to a fixed pitch: tests with
an audio tagger showed that flattened calls stop sounding like the animal, while
natural ones survive a shift of several semitones. In the game a soft marimba
carries the exact tune and the calls ride on top.

    pip install numpy soundfile librosa
    python tools/build_animals.py            # needs ffmpeg and network access

Prints each call's pitch; keep SINGERS in src/audio.js in step with it.
"""
import io, os, subprocess, sys, urllib.request
import librosa, numpy as np, soundfile as sf

SR = 24000
URL = 'https://huggingface.co/datasets/Fhrozen/FSD50k/resolve/main/clips/%s/%d.wav'
# animal: data set part, Freesound id, start, end (s), high-pass (Hz), noise gate; author and title
CALLS = {
    'cat': ('dev', 64014, 0.0, 0.52, 180, 0.0, 'Department64', 'kitten19.wav'),
    'cow': ('dev', 233145, 1.08, 2.10, 70, 1.5, 'JarredGibb', 'Cow - Moo (distant) - 96kHz.wav'),
    'sheep': ('eval', 380042, 0.35, 1.35, 120, 0.0, 'edsward', 'Sheeplings.wav'),
    'dog': ('dev', 410555, 9.3, 9.8, 90, 1.0, 'MichelleGrobler', 'Dog barking.wav'),
    'duck': ('dev', 416519, 6.01, 6.46, 200, 0.0, 'Zandtekenaar', 'Ducks'),
    'pig': ('eval', 352698, 2.28, 2.80, 70, 0.0, 'josepharaoh99', 'Angry Pig Oinking'),
}
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sounds')


def clean(y, seg, cutoff, gate):
    a, b = seg
    if gate:  # subtract the recording's own background, taken from its quietest frames
        F = librosa.stft(y, n_fft=1024, hop_length=256)
        mag = np.abs(F)
        quiet = np.argsort(mag.sum(0))[:max(8, mag.shape[1] // 10)]
        floor = mag[:, quiet].mean(1, keepdims=True) * gate
        y = librosa.istft(F * np.clip(1 - floor / (mag + 1e-9), 0.08, 1), hop_length=256, length=len(y))
    z = y[int(a * SR):int(b * SR)]
    F = np.fft.rfft(z)
    f = np.fft.rfftfreq(len(z), 1 / SR)
    z = np.fft.irfft(F * np.clip((f - cutoff * 0.6) / (cutoff * 0.4), 0, 1), len(z))
    env = np.convolve(np.abs(z), np.ones(240) / 240, 'same')
    first = max(0, int(np.argmax(env > env.max() * 0.12)) - 120)  # start at once when tapped
    z = z[first:]
    z[:96] *= np.linspace(0, 1, 96)
    n = int(0.09 * SR)
    z[-n:] *= np.linspace(1, 0, n) ** 1.5
    loud = np.sqrt(np.mean(np.sort(z ** 2)[-len(z) // 2:]))
    return np.clip(z * 0.24 / loud, -0.97, 0.97)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for name, (part, num, a, b, cutoff, gate, author, title) in CALLS.items():
        y, _ = librosa.load(io.BytesIO(urllib.request.urlopen(URL % (part, num)).read()), sr=SR, mono=True)
        z = clean(y, (a, b), cutoff, gate)
        sf.write('/tmp/_call.wav', z, SR)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/_call.wav', '-b:a', '64k', os.path.join(OUT, name + '.mp3')], check=True)
        f0, voiced, _ = librosa.pyin(z.astype('float32'), fmin=70, fmax=1000, sr=SR)
        f0 = f0[voiced]
        print(f'{name:6} {len(z) / SR:.2f}s pitch {np.median(f0) if len(f0) else 0:.0f} Hz peak {np.abs(z).max():.2f}  freesound {num} "{title}" by {author}')
    os.remove('/tmp/_call.wav')
