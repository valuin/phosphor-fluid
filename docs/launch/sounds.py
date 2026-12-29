"""Make the recordings in sounds/ that sound.mjs plays. Only needed to change one of them; the film uses the finished files.

  python sounds.py make <model code> <model weights> <takes>   several takes of every sound, with MOSS-SoundEffect v2 (Apache 2.0)
  python sounds.py pick <takes>                                cut every take into single events, listen to each, keep the best

Model code: github.com/OpenMOSS/MOSS-TTS. Weights: huggingface.co/OpenMOSS-Team/MOSS-SoundEffect-v2.0
"""
import json, os, re, sys, time
from pathlib import Path
import numpy as np

DRY = "close-up, dry studio recording, silent background, no music, no reverb"
# name: (what to ask for, what it should be recognised as, longest length to keep, how long before the moment that counts)
SOUNDS = {
    "snip": ("Sharp fabric scissors cutting paper, one crisp snip at a time, several separate snips with long pauses", "scissors snipping paper", .34, .09),
    "shutter": ("Camera shutter of a film SLR, single mechanical clicks, several separate shots with long pauses", "a camera shutter click", .3, .03),
    "fold": ("Nylon jacket fabric folded once with a short soft rustle, several separate short folds with long pauses", "nylon fabric rustling", .4, .1),
    "open": ("An umbrella popping open with a quick soft whoomp of nylon fabric, several times with long pauses", "an umbrella opening", .55, .08),
    "dice": ("One wooden die thrown on a wooden table, tumbling a few times and stopping, several separate throws with long pauses", "dice rolling on a wooden table", .7, .03),
    "tick": ("Soft single computer mouse clicks, quiet and short, several separate clicks with long pauses", "a computer mouse click", .09, .008),
    "press": ("Pressing a large plastic push button on a machine, one solid click-clack at a time, several separate presses with long pauses", "a push button clicking", .2, .012),
    "tap": ("A fingertip tapping once on a phone screen, dull and soft, several separate taps with long pauses", "a finger tapping on glass", .16, .01),
    "switch": ("A small plastic light switch flipped once, several separate flips with long pauses", "a light switch being flipped", .2, .015),
    "pour": ("Water quickly poured into a small bottle until it is full, short rising gurgle, several separate short pours with pauses", "water filling a bottle", .75, .3),
    "pencil": ("A pencil drawing one long smooth line on paper, several separate strokes with pauses", "a pencil drawing on paper", 1.0, .35),
    "paper": ("One sheet of paper put down softly on a desk, several separate times with long pauses", "a sheet of paper on a desk", .3, .05),
    "card": ("A playing card flicked and snapped with a finger, several separate flicks with long pauses", "a playing card being flicked", .22, .02),
    "whoosh": ("A short soft swish of air, like a thin stick swung past the ear, several separate swishes with long pauses", "a swish of air", .5, .2),
    "swarm": ("Hundreds of small wooden beads poured onto a wooden table, growing denser and faster", "wooden beads pouring onto a table", 2.6, 2.2),
    "impact": ("A heavy soft bag dropped on a wooden floor, one deep muffled thud, several times with long pauses", "a deep muffled thud", .9, .02),
    "slide": ("A cardboard box slid smoothly across a wooden table, several separate slides with pauses", "cardboard sliding on a table", .9, .3),
    "drawer": ("A small wooden drawer pushed shut softly, several separate times with long pauses", "a wooden drawer closing", .45, .2),
    "rocket": ("A small firework rocket launching with a short burst of rushing air, several separate launches with pauses", "a small rocket launching", 1.3, .15),
    "key": ("Slow typing on a mechanical keyboard with deep soft thocky keys, single key presses with pauses", "typing on a mechanical keyboard", .15, .01),
}
KEYS, SEEDS, SECONDS = 6, (1, 2, 3), 8

def make(code, weights, takes):
    os.environ["TORCHDYNAMO_DISABLE"] = "1"  # the compiled path is for Nvidia cards
    sys.path.insert(0, str(Path(code).resolve())); import torch, soundfile as sf; from moss_soundeffect_v2 import MossSoundEffectPipeline
    from moss_soundeffect_v2.diffsynth.pipelines import wan_audio; clock = wan_audio.sinusoidal_embedding_1d
    wan_audio.sinusoidal_embedding_1d = lambda dim, at: clock(dim, at.cpu()).to(at.device)  # Apple's graphics chips have no 64-bit numbers
    device = "cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu"
    pipe = MossSoundEffectPipeline.from_pretrained(weights, torch_dtype=torch.bfloat16, device="cpu"); dit = pipe.engine.dit
    for name, b in list(dit.named_buffers()):
        if b.dtype == torch.complex128: setattr(dit, name, b.to(torch.complex64))
    pipe.to(device); pipe.engine.device = device; out = Path(takes); out.mkdir(parents=True, exist_ok=True)
    only = os.environ.get("ONLY", "").split(",") if os.environ.get("ONLY") else SOUNDS
    for seed in SEEDS:
        for name in only:
            f = out / f"{name}-{seed}.wav"
            if f.exists(): continue
            t = time.time(); a = pipe(prompt=f"{SOUNDS[name][0]}, {DRY}.", seconds=SECONDS, seed=seed, num_inference_steps=int(os.environ.get("STEPS", 40)), cfg_scale=4.0)
            sf.write(f, a[0].float().cpu().numpy().T, 48000); print(f.name, round(time.time() - t, 1), "s", flush=True)

def events(y, sr, name):
    """Single events: where the sound starts after quiet, until it has died away."""
    _, _, longest, before = SOUNDS[name]; hop = sr // 500; e = np.sqrt(np.convolve(y ** 2, np.ones(hop) / hop, "same"))[::hop]; top = np.percentile(e, 99.7); floor = np.percentile(e, 15); rise = e - np.maximum.reduce([np.roll(e, k) for k in (4, 6, 8)]); gap = int(max(.12, longest * .7) * 500); found = []
    for i in np.argsort(-rise):
        if rise[i] < .22 * top: break
        if all(abs(i - j) > gap for j in found): found.append(i)
    for i in found[:12]:
        a, b = int(max(0, i * hop - before * sr)), int(i * hop + (longest - before) * sr)
        if b < len(y): yield y[a:b].copy(), (i * hop - a) / sr, floor / (top + 1e-9)

def pick(takes):
    import librosa, soundfile as sf, torch; from transformers import AutoProcessor, ClapModel
    M = "laion/larger_clap_general"; clap = ClapModel.from_pretrained(M).eval(); proc = AutoProcessor.from_pretrained(M); names = list(SOUNDS); vec = lambda v: getattr(v, "pooler_output", v)
    wrong = ["a bell ringing", "music", "a person speaking", "white noise", "a metal clang"]; labels = [f"This is a sound of {SOUNDS[n][1]}." for n in names] + [f"This is a sound of {w}." for w in wrong]
    with torch.no_grad(): T = vec(clap.get_text_features(**proc(text=labels, return_tensors="pt", padding=True))); T = T / T.norm(dim=-1, keepdim=True)
    here = Path(__file__).parent / "sounds"; here.mkdir(exist_ok=True); hits = {}
    for n, name in enumerate(names):
        got = []
        for f in sorted(Path(takes).glob(f"{name}-*.wav")):
            y, sr = sf.read(f); y = y.mean(1) if y.ndim > 1 else y
            for x, hit, floor in events(y, sr, name): got.append((f.name, x, hit, floor))
        if not got: print(name, "nothing usable"); continue
        A = [np.pad(np.tile(np.pad(x, (0, sr // 5)), 4), (0, sr // 2)) for _, x, _, _ in got]
        with torch.no_grad(): V = vec(clap.get_audio_features(**proc(audio=A, sampling_rate=48000, return_tensors="pt"))); V = V / V.norm(dim=-1, keepdim=True)
        sim = (V @ T.T).numpy(); right = sim[:, n]; rival = sim[:, len(names):].max(1); clean = np.array([g[3] for g in got])
        # how much of it is a clear pitch that lingers: a thing that rings is never picked first
        tone = np.array([1 - float(np.median(librosa.feature.spectral_flatness(y=x + 1e-7, n_fft=1024))) ** .25 for _, x, _, _ in got]); score = right - .6 * np.maximum(0, rival - right) - .25 * clean - .12 * tone; order = np.argsort(-score)
        for k, i in enumerate(order[: KEYS if name == "key" else 1]):
            f, x, hit, floor = got[i]; fade = int(.35 * len(x)); x[-fade:] *= np.cos(np.linspace(0, np.pi / 2, fade)) ** 2; x[: sr // 500] *= np.linspace(0, 1, sr // 500); x *= .7 / np.abs(x).max(); out = f"key{k + 1}" if name == "key" else name; sf.write(here / f"{out}.wav", x, sr, subtype="PCM_16"); hits[out] = round(float(hit), 4)
            print(f"{out:8} {f:14} right {right[i]:.2f} rank {int((sim[i, :len(names)] > right[i]).sum()) + 1}/{len(names)} rival {rival[i]:.2f} ({wrong[int(sim[i, len(names):].argmax())]}) quiet {20 * np.log10(floor + 1e-6):.0f} dB, of {len(got)} events", flush=True)
    (here / "sounds.json").write_text(json.dumps(hits, indent=1) + "\n")

if __name__ == "__main__": {"make": make, "pick": pick}[sys.argv[1]](*sys.argv[2:])
