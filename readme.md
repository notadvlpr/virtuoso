# Virtuoso

A **Cmajor** 4-voice polyphonic / unison paraphonic synthesizer modeled after the **1986 Soviet Maestro**, featuring a stepped **KR572PA1A DAC** oscillator bank, **Kuzmin (KR140UD1208)** ZDF state-variable filter, **KA528BR2** mono BBD chorus with **K157XP3** dynamic noise reduction, and a custom flat-panel **WebView UI** (`1060×420`).

## Features

* **20-Preset Matrix (`presetSelector`):** 4 timbre families (`Strings`, `Brass`, `Woodwind`, `Keys`) × 5 footages (`32'`, `16'`, `8'`, `4'`, `2'`), each with tuned waveform mixes, filter offsets, and RC-style envelope contours.
* **Anti-Aliased Oscillator Bank:** 4 voices with 4-sample cubic B-spline PolyBLEP sawtooth (modeled with an anti-aliased 16-step `KR572PA1A` DAC staircase controlled by `dacGrit`), square, and AC-coupled 18% pulse waves, plus analog calibration offset and per-voice drift. Includes **Unison Mode** (`unisonMode`) and a **Manual Override** section (`manualOverride`, `modSaw`, `modSqr`, `modPls`, `modOct`).
* **Selectable Oversampling (`oversampling`):** `1x`, `2x`, or `4x` (default) oversampling with an 8th-order Butterworth decimation cascade (`48 dB/oct`) for both the voice/filter core and the Hermite-upsampled output saturation stage.
* **Post-DAC Smoothing & Kuzmin SVF Filter:** 17.3 kHz Sallen-Key post-DAC LPF (`DA3.1 K157UD2`) feeding a ZDF/TPT 2-pole Kuzmin SVF (`filterCutoff 60–12000 Hz`, `filterRes 0–0.96`, `svfDrive`) with switchable `12 dB` / `24 dB` slope (`filterSlope`).
* **Modulation, Arpeggiator & Tremolo:** Global softened-triangle vibrato LFO (`0.2–15 Hz`, `0–100%` depth), 2-axis performance parameters (`joyX` pitch bend, `joyY` vibrato boost), and a multi-mode arpeggiator / tremolo (`OFF`, `UP`, `DN`, `U/D`, `TRM` at `0.5–20 Hz`).
* **Post-VCA Mono BBD Chorus & DNR:** `KA528BR2` delay line with ~1.0 Hz LFO, 4-pole `4733.2 Hz` pre/post anti-aliasing filters, Hermite interpolation, click-free CCW bypass, and a `K157XP3`-style sliding low-pass dynamic noise-reduction stage (`1.6–4.75 kHz`).
* **MIDI Support:** Note on/off with 4-voice allocation and oldest-voice stealing, pitch wheel, mod wheel (CC1 → vibrato depth), and All Notes Off (CC123).
* **Custom Faceplate UI (`index.js`):**
  * **Left Section (8 Knobs with Value-Clipped Glow):** `TUNE` (`joyX`), `CHORUS` (`chorusDepth`), `CUTOFF`, `RESONANCE`, `RATE` (`vibratoRate`), `DEPTH` (`vibratoDepth`), `MOD BOOST` (`joyY`), and `VOLUME` (`masterVolume`, `-36` to `+6 dB`).
  * **Center Section (1 Knob + 6 Switch Groups):** `SPEED` (`arpSpeed`), `UNISON` (`POLY`/`UNI`), `FILTER SLOPE` (`12dB`/`24dB`), `ARP / TREM` (`OFF`/`UP`/`DN`/`U/D`/`TRM`), `MANUAL MOD` (`PRESET`/`MAN`), `WAVEFORM` (`OFF`/`SAW`), and `OVERSAMPLE` (`1X`/`2X`/`4X`).
  * **Right Section (Dark Preset Matrix):** 4 category LED selectors (`KEYBOARDS`, `STRINGS`, `WOODWINDS`, `BRASS`), 4×5 preset tile grid (`CLAVINET` through `TRUMPET 1`), and 5 footage switches (`32'`, `16'`, `8'`, `4'`, `2'`) with LEDs.
* **Host-Only Character Controls:** `dacGrit` (`0–100%`, default `65%`) and `svfDrive` (`0–100%`, default `25%`) are exposed as Cmajor parameters for fine-tuning via DAW automation or the host UI.

## How to Use

1. **In a DAW:** Load the `.cmajorpatch` file inside the **Cmajor VST3/AU plugin** (or any Cmajor-compatible host).
2. **From the CLI:** Run `cmaj play Virtuoso.cmajorpatch` using the Cmajor command-line tools.
3. **Export as a native plugin or web bundle:**
   * VST3/AU/AAX via JUCE: `cmaj generate --target=juce Virtuoso.cmajorpatch`
   * CLAP: `cmaj generate --target=clap Virtuoso.cmajorpatch`
   * WebAudio HTML/JS/WASM: `cmaj generate --target=webaudio-html Virtuoso.cmajorpatch`

## Project Files

* `Virtuoso.cmajor` — Main graph (`Virtuoso`) and DSP engine (`MaestroEngine`)
* `index.js` — Custom WebView UI
* `Virtuoso.cmajorpatch` — Cmajor v1 patch manifest (`com.virtuoso.maestro1986`)

## License

MIT
