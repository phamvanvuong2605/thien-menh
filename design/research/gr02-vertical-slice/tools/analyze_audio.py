"""Phân tích khách quan các bản kết xuất của Lab 04.
Đo những gì đo được bằng số (đỉnh, độ to, độ sáng phổ, năng lượng cao tần, tiếng tách/click, số lần khởi phát).
KHÔNG thay cho nghe bằng tai người. Chạy: python3 tools/analyze_audio.py
"""
import json, os, wave, sys
import numpy as np
from scipy import signal
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'evidence', 'lab04')

def load(p):
    with wave.open(p) as w:
        sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels()
        x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
    x = x.reshape(-1, ch)
    return sr, x

def db(v):
    return 20 * np.log10(max(v, 1e-9))

def metrics(sr, x):
    mono = x.mean(axis=1)
    peak = db(np.abs(x).max())
    # độ to: RMS cửa sổ 400 ms, lấy trung bình năng lượng các cửa sổ không im lặng (gần đúng, không phải LUFS)
    win = int(.4 * sr); hop = win // 4
    frames = [mono[i:i + win] for i in range(0, len(mono) - win, hop)]
    rms = np.array([np.sqrt(np.mean(f ** 2)) for f in frames]) if frames else np.array([0])
    gated = rms[rms > 10 ** (-60 / 20)]
    loud = db(np.sqrt(np.mean(gated ** 2))) if len(gated) else -120
    f, t, S = signal.spectrogram(mono, sr, nperseg=2048, noverlap=1536)
    P = S.sum(axis=1)
    centroid = float((f * P).sum() / max(P.sum(), 1e-12))
    hi6 = float(P[f > 6000].sum() / max(P.sum(), 1e-12))
    # click: bước nhảy mẫu-mẫu lớn bất thường so với RMS lân cận (dấu hiệu bật/tắt không có đường bao)
    d = np.abs(np.diff(mono))
    local = np.sqrt(signal.convolve(mono ** 2, np.ones(240) / 240, mode='same'))[1:] + 1e-4
    clicks = int(np.sum((d > .05) & (d / local > 2.5)))
    # khởi phát: đỉnh của đạo hàm đường bao (lọc 30 Hz)
    env = np.abs(signal.hilbert(mono))
    b, a = signal.butter(2, 30 / (sr / 2)); envs = signal.filtfilt(b, a, env)
    de = np.diff(envs) * sr
    pk, _ = signal.find_peaks(de, height=max(de.max() * .25, 1e-3), distance=int(.25 * sr))
    return dict(peak_dbfs=round(float(peak), 1), loudness_db=round(float(loud), 1), centroid_hz=round(centroid), energy_above_6k=round(hi6, 4), clicks=clicks, onsets=len(pk), onset_times=[round(float(p) / sr, 2) for p in pk][:12])

def beat_rate(sr, x, t0, t1):
    """Tần số điều biên (phách) trong đoạn [t0,t1]: phổ của đường bao."""
    mono = x.mean(axis=1)[int(t0 * sr):int(t1 * sr)]
    env = np.abs(signal.hilbert(mono)); env = signal.decimate(env, 48)
    env = env - env.mean(); fs = sr / 48
    F = np.abs(np.fft.rfft(env * np.hanning(len(env)))); fr = np.fft.rfftfreq(len(env), 1 / fs)
    m = (fr > .3) & (fr < 12)
    return round(float(fr[m][np.argmax(F[m])]), 2)

def spectro(sr, x, out, title):
    mono = x.mean(axis=1)
    f, t, S = signal.spectrogram(mono, sr, nperseg=1024, noverlap=896)
    plt.figure(figsize=(5.4, 2.1), dpi=110)
    plt.pcolormesh(t, f / 1000, 10 * np.log10(S + 1e-12), shading='auto', cmap='magma', vmin=-110, vmax=-30)
    plt.ylim(0, 12); plt.ylabel('kHz', fontsize=7); plt.xlabel('giây', fontsize=7); plt.title(title, fontsize=8)
    plt.tick_params(labelsize=6); plt.tight_layout(); plt.savefig(out, facecolor='#0b1217'); plt.close()

if __name__ == '__main__':
    report = {}
    for fn in sorted(os.listdir(D)):
        if not fn.endswith('.wav'): continue
        sr, x = load(os.path.join(D, fn))
        key = fn[:-4]; report[key] = metrics(sr, x)
        if key.endswith('-A') or key.endswith('-B'):
            spectro(sr, x, os.path.join(D, key + '.png'), key)
    sr, x = load(os.path.join(D, 'gan-hop-A.wav')); report['gan-hop-A']['beat_hz_0.6-3s'] = beat_rate(sr, x, .6, 3.0)
    sr, x = load(os.path.join(D, 'hop-3-A.wav')); report['hop-3-A']['beat_hz_0.6-3s'] = beat_rate(sr, x, .6, 3.0)
    with open(os.path.join(D, 'metrics.json'), 'w') as f: json.dump(report, f, ensure_ascii=False, indent=1)
    w = max(len(k) for k in report)
    print(f"{'tệp':<{w}}  đỉnh  độto  tâmphổ  >6k    click khởiphát")
    for k, m in report.items():
        print(f"{k:<{w}}  {m['peak_dbfs']:>5} {m['loudness_db']:>5} {m['centroid_hz']:>6}  {m['energy_above_6k']:<6} {m['clicks']:>5} {m['onsets']:>4}  {m.get('beat_hz_0.6-3s','')}")
