# Finnish TinyASR Practice 🇫🇮

A small static web app for A2 Finnish speaking practice, built in Vantaa as a demo.

Pick a target sentence (Suomen Mestari-style, A2), listen to it, say it out loud or type what you said, and get a word-by-word score with the missed words highlighted.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

No build step, no dependencies, no personal data. Demo sentences only.

## Where TinyASR fits

[TinyASR](https://github.com/dkaraush/tinyasr) is Telegram's on-device speech-to-text: roughly 30 MB language packs, 4-bit weights, a Zipformer transducer, running offline on a phone CPU, with a WebAssembly build.

**Honest status: this demo does not bundle a TinyASR model.** The record button uses the browser Web Speech API when available, and typing is the fallback. The integration point is `transcribeWithTinyASR()` in `app.js`: load a TinyASR language pack with its WASM runtime, feed microphone audio frames, return the transcript, and the existing scoring code does the rest. That would make recognition fully offline and private, with no audio leaving the device.

## How scoring works

Target and answer are lowercased, punctuation is stripped, and words are compared position by position. Score = correct words / target words. Simple on purpose: it rewards getting the sentence shape and endings right, which is what A2 speaking practice needs.

## Licence

GPL-3.0, matching TinyASR. If you distribute an app that includes TinyASR, you must release your app's source code too.
