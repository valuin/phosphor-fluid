# Sound effects and music: what was tried and what is used

**Target.** Sound effects for a 53-second product film that match what is on screen, and music that never rings like a bell. It has to run on one Mac, cost nothing and be free to publish.

**Ways to see the problem**

1. The usual one: find a library of finished effects.
2. A sound is caused by something: contact, friction or air. Model the cause.
3. Start from the sound you want and search for the synthesizer settings that make it.
4. Describe the sound in words and let a model make it.
5. The film already knows the exact frame of every event, so timing never has to be guessed.
6. "Sounds like a bell" can be measured: narrow tones that start suddenly and fade slowly.

**How it is judged**

- Ringing: the share of energy in tones that start suddenly and fade slowly. The two reference films measure 0.09 and 0.07; stay under that.
- Every recording is compared with 20 descriptions and 5 wrong ones, and should match its own best.
- Every struck sound (a snip, a press, a die) starts within one frame of the thing it belongs to.

Result: ringing 0.05. 16 of the 20 recordings match their own description best, and the other four come second or third.

**In use**

- [MOSS-SoundEffect v2](https://huggingface.co/OpenMOSS-Team/MOSS-SoundEffect-v2.0) (Apache 2.0) makes the recordings from words, on the Mac. See `sounds.py`.
- `beats.js` holds the time of every event. The picture and the sound both read it.
- `sound.mjs` makes the music, and uses the recordings as its drum kit.

**Next in line**

- [Stable Audio 3 small, sound effects](https://arxiv.org/abs/2605.17991): smaller and faster. Someone has to accept its licence first.
- [CTAG](https://arxiv.org/abs/2406.00294) (MIT): turns words into the settings of a synthesizer, so a sound can be adjusted afterwards.
- [Faust](https://faust.grame.fr) through DawDreamer or cyfaust: physical models of struck and rubbed objects.

**Looked at, not used**

- Interface sound packs (tiks, uisfx, soundcn): good clicks, but nothing for scissors or an umbrella.
- Sony Woosh and Meta AudioGen: the models are for non-commercial use only.
- HunyuanVideo-Foley and other video-to-sound models: they guess the timing from the picture, and here it is known.
- Sound Design Toolkit: the right idea, but it needs Max or Pure Data.
- The earlier piano: it rings (0.21).
