# Maqam Identifier — Makam Tanıyıcı

Listens through the microphone and identifies the Turkish makam in real time.
Tracks pitch with the YIN algorithm, builds a 1-cent pitch-class histogram, and
matches it against 13 makam families in the 53-comma (Arel–Ezgi–Uzdilek) system —
Rast, Uşşak/Beyati, Hüseyni/Muhayyer, Hicaz, Kürdî, Nihavend/Buselik, Segâh, Hüzzam,
Saba, Mahur, Karcığar, Hicazkâr, and Nikriz. Detects the karar (tonic) and reports it
in Turkish solfège with perde names. Everything runs in the browser on your device —
no audio is recorded or uploaded.

**▶ Run it: https://koyuncuem.github.io/MaqamIdentifier/**

(One-time setup: in this repo, **Settings → Pages → Build and deployment →
Source: GitHub Actions**. The included workflow deploys the app on every push to
`main`. You can also run it locally by simply opening `index.html` in a browser.)

## MaqamID 3.2 · Kayıt analizi

**[Open MaqamID 3.2](https://koyuncuem.github.io/MaqamIdentifier/v3/)** · [Source and tests](v3/)

This separate eight-makam edition adds audio file analysis, selectable time ranges, synthetic examples, adjustable cadence weighting and JSON export. The original 13-family app remains at the main URL.

## How to use


Press the microphone button, allow mic access, and play or sing 20–60 seconds of a
melody. A live ranking of candidate makams appears after ~5 seconds. End the phrase
on the karar and press **✓ Verdict** — the final note is used as a karar prior, and
you get the identified makam with its tonic, match quality, and confidence.

## How it works

1. **Pitch tracking** — the YIN autocorrelation algorithm estimates the fundamental
   frequency ~22 times per second, gated by signal level and clarity.
2. **Pitch-class histogram** — every voiced frame is folded into one octave at 1-cent
   resolution and accumulated, weighted by detection confidence.
3. **Template matching** — the smoothed histogram is cross-correlated against
   theoretical interval templates of the 13 makam families over every possible tonic
   position, which yields both the best-matching makam and its karar.
4. **Karar prior** — on the final verdict, the note the phrase ended on boosts
   candidates whose tonic matches it, mimicking how makam melodies resolve.

## Limits

Works best with a solo melodic instrument or voice (ney, ud, kanun, keman, tanbur…).
Heavy polyphony, percussion, or reverb degrade pitch tracking. Makams that share a
scale and differ only in seyir (melodic direction) — e.g. Uşşak vs. Beyati vs.
Muhayyer — are reported as a family, since a pitch histogram cannot see seyir.
Perde names assume standard AEU written pitch (Dügah = La).

## License

MIT — see [LICENSE](LICENSE).
