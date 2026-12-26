export default function createPatchView (patchConnection)
{
    const container = document.createElement ("div");
    container.style.cssText = `
        width: 100%;
        height: 100%;
        background: #D8D8D8;
        font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
        user-select: none;
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        overflow: hidden;
    `;

    const style = document.createElement ("style");
    style.textContent = `
        * { box-sizing: border-box; }
        .chassis {
            width: 1052px;
            height: 412px;
            background: #D6D6D6;
            border: 3px solid #2A2A2A;
            display: grid;
            grid-template-columns: 350px 186px 1fr;
            gap: 0;
            position: relative;
        }
        /* Left Section */
        .left-sec {
            border-right: 3px solid #2A2A2A;
            display: flex;
            flex-direction: column;
        }
        .brand-banner {
            height: 88px;
            background: #232220;
            padding: 10px 16px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: flex-end;
            border-bottom: 3px solid #2A2A2A;
        }
        .brand-sub {
            color: #C8C4BC;
            font-size: 8.5px;
            letter-spacing: 1.4px;
            font-weight: 600;
            text-transform: uppercase;
        }
        .brand-title {
            color: #EAE6DF;
            font-size: 32px;
            font-weight: 900;
            font-style: italic;
            letter-spacing: 2px;
            line-height: 1;
        }
        .knob-matrix {
            flex: 1;
            display: grid;
            grid-template-columns: 1fr 1fr;
            padding: 10px 10px;
            gap: 6px;
        }
        .knob-group {
            border: 2px solid #2A2A2A;
            border-top: none;
            position: relative;
            padding: 14px 4px 6px 4px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .group-header {
            position: absolute;
            top: -7px;
            left: 50%;
            transform: translateX(-50%);
            background: #D6D6D6;
            padding: 0 6px;
            font-size: 9px;
            font-weight: 800;
            color: #1F1F1F;
            letter-spacing: 0.8px;
            white-space: nowrap;
        }
        .group-header::before, .group-header::after {
            content: "";
            position: absolute;
            top: 5px;
            width: 12px;
            height: 2px;
            background: #2A2A2A;
        }
        .group-header::before { left: -12px; }
        .group-header::after { right: -12px; }

        .knob-row-pair {
            display: flex;
            justify-content: space-around;
            align-items: center;
        }

        /* Flat Knob + Value-Clipped Pink/Magenta Glow */
        .knob-unit {
            display: flex;
            flex-direction: column;
            align-items: center;
            cursor: ns-resize;
            width: 72px;
        }
        .knob-dial-wrap {
            position: relative;
            width: 54px;
            height: 54px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .knob-scale-svg {
            position: absolute;
            inset: -12px;
            width: 78px;
            height: 78px;
            pointer-events: none;
            overflow: visible;
        }
        .knob-body {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            background: #EBEBEB;
            position: relative;
            z-index: 2;
            box-shadow: 0 0 0 1.5px #B5B5B5;
        }
        .knob-indicator {
            position: absolute;
            top: 2px;
            left: 50%;
            width: 4px;
            height: 12px;
            background: #1A1A1A;
            transform: translateX(-50%);
            border-radius: 1px;
        }
        .knob-label {
            margin-top: 6px;
            font-size: 8.5px;
            font-weight: 800;
            color: #1F1F1F;
            letter-spacing: 0.5px;
            text-align: center;
            text-transform: uppercase;
            position: relative;
            z-index: 2;
        }

        /* Center Section */
        .center-sec {
            border-right: 3px solid #2A2A2A;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 8px 8px;
            justify-content: space-between;
        }
        .center-title {
            font-size: 8.5px;
            font-weight: 800;
            color: #1F1F1F;
            text-align: center;
            letter-spacing: 0.6px;
        }
        .center-switches {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 6px;
        }
        .c-group-col {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 2px;
            width: 100%;
        }
        .c-btn-lbl {
            font-size: 7.5px;
            font-weight: 800;
            color: #1F1F1F;
            letter-spacing: 0.5px;
            text-align: center;
        }
        .c-btn-row {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 3px;
            width: 100%;
        }
        .led-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #4A4A4A;
            transition: background 0.12s, box-shadow 0.12s;
        }
        .led-dot.on {
            background: #E25B6B;
            box-shadow: 0 0 7px 2px rgba(226, 91, 107, 0.85);
        }
        /* Flat Pill/Rect Switch Prop */
        .flat-pill-btn {
            height: 18px;
            padding: 0 5px;
            min-width: 29px;
            background: #EBEBEB;
            border-radius: 3px;
            border: 1.5px solid #9E9E9E;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 8px;
            font-weight: 800;
            color: #444;
            transition: all 0.12s ease;
        }
        .flat-pill-btn:hover {
            background: #F4F4F4;
        }
        .flat-pill-btn.active {
            background: #F4EFEF;
            border-color: #E25B6B;
            color: #E25B6B;
            box-shadow: 0 0 9px 1.5px rgba(226, 91, 107, 0.55);
        }

        /* Right Section (Dark Preset Matrix + Octave Switches) */
        .right-sec {
            padding: 12px;
            display: flex;
            align-items: stretch;
        }
        .dark-matrix-panel {
            flex: 1;
            background: #232220;
            padding: 12px 14px;
            display: grid;
            grid-template-columns: 82px 1fr;
            grid-template-rows: 1fr 48px;
            gap: 10px;
        }
        .cat-col {
            display: flex;
            flex-direction: column;
            justify-content: space-around;
        }
        .cat-item {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
        }
        .cat-lbl {
            color: #DFDCD4;
            font-size: 8px;
            font-weight: 700;
            letter-spacing: 0.6px;
        }
        .cat-ctrl {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .preset-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            grid-template-rows: repeat(4, 1fr);
            gap: 4px;
        }
        .preset-tile {
            background: #C8C6C1;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 4px;
            font-size: 9.5px;
            font-weight: 800;
            color: #2B2B2B;
            letter-spacing: 0.4px;
            text-transform: uppercase;
            transition: background 0.12s ease, box-shadow 0.12s ease, color 0.12s ease;
        }
        .preset-tile:hover {
            background: #DCDAD5;
        }
        .preset-tile.active {
            background: #FFC6CE;
            color: #382B2D;
            box-shadow: 0 0 14px 2px rgba(255, 155, 170, 0.72);
            z-index: 2;
        }
        .oct-row {
            grid-column: 2;
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 4px;
            align-items: center;
        }
        .oct-unit {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 3px;
        }
        .oct-lbl {
            color: #DFDCD4;
            font-size: 9px;
            font-weight: 700;
        }
    `;
    container.appendChild (style);

    const chassis = document.createElement ("div");
    chassis.className = "chassis";
    container.appendChild (chassis);

    let knobUidCounter = 0;

    // Helper: Create Flat Knob with SVG Tick Scale & Value-Clipped Pink Glow
    function createKnob ({ label, param, min, max, init, log = false, step = 0 })
    {
        let value = init;
        const uid = ++knobUidCounter;

        const unit = document.createElement ("div");
        unit.className = "knob-unit";

        const wrap = document.createElement ("div");
        wrap.className = "knob-dial-wrap";

        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS (svgNS, "svg");
        svg.setAttribute ("viewBox", "0 0 78 78");
        svg.classList.add ("knob-scale-svg");

        // Defs for Gaussian blur + hard-edged sector clip ending abruptly at value marker
        const defs = document.createElementNS (svgNS, "defs");

        const filter = document.createElementNS (svgNS, "filter");
        filter.setAttribute ("id", `knob-glow-blur-${uid}`);
        filter.setAttribute ("x", "-50%");
        filter.setAttribute ("y", "-50%");
        filter.setAttribute ("width", "200%");
        filter.setAttribute ("height", "200%");
        const blur = document.createElementNS (svgNS, "feGaussianBlur");
        blur.setAttribute ("stdDeviation", "4.2");
        filter.appendChild (blur);
        defs.appendChild (filter);

        const clipPath = document.createElementNS (svgNS, "clipPath");
        clipPath.setAttribute ("id", `knob-glow-clip-${uid}`);
        const clipSector = document.createElementNS (svgNS, "path");
        clipPath.appendChild (clipSector);
        defs.appendChild (clipPath);

        svg.appendChild (defs);

        // Clipped group containing blurred glow ring + crisp value arc
        const glowGroup = document.createElementNS (svgNS, "g");
        glowGroup.setAttribute ("clip-path", `url(#knob-glow-clip-${uid})`);

        const glowCircle = document.createElementNS (svgNS, "circle");
        glowCircle.setAttribute ("cx", "39");
        glowCircle.setAttribute ("cy", "39");
        glowCircle.setAttribute ("r", "23.5");
        glowCircle.setAttribute ("fill", "none");
        glowCircle.setAttribute ("stroke", "rgba(232, 128, 226, 0.92)");
        glowCircle.setAttribute ("stroke-width", "7");
        glowCircle.setAttribute ("filter", `url(#knob-glow-blur-${uid})`);
        glowGroup.appendChild (glowCircle);

        const crispRim = document.createElementNS (svgNS, "circle");
        crispRim.setAttribute ("cx", "39");
        crispRim.setAttribute ("cy", "39");
        crispRim.setAttribute ("r", "23.2");
        crispRim.setAttribute ("fill", "none");
        crispRim.setAttribute ("stroke", "#E598E0");
        crispRim.setAttribute ("stroke-width", "2.2");
        glowGroup.appendChild (crispRim);

        svg.appendChild (glowGroup);

        // Tick marks SVG (0..10 style around 270 deg)
        for (let i = 0; i <= 10; i++)
        {
            const deg = -135 + (i / 10) * 270;
            const rad = (deg - 90) * Math.PI / 180;
            const x1 = 39 + Math.cos (rad) * 26;
            const y1 = 39 + Math.sin (rad) * 26;
            const x2 = 39 + Math.cos (rad) * 30;
            const y2 = 39 + Math.sin (rad) * 30;
            const line = document.createElementNS (svgNS, "line");
            line.setAttribute ("x1", x1);
            line.setAttribute ("y1", y1);
            line.setAttribute ("x2", x2);
            line.setAttribute ("y2", y2);
            line.setAttribute ("stroke", "#2A2A2A");
            line.setAttribute ("stroke-width", i % 5 === 0 ? "1.8" : "1.1");
            svg.appendChild (line);
        }
        wrap.appendChild (svg);

        const body = document.createElement ("div");
        body.className = "knob-body";

        const indicator = document.createElement ("div");
        indicator.className = "knob-indicator";
        body.appendChild (indicator);
        wrap.appendChild (body);

        const lbl = document.createElement ("div");
        lbl.className = "knob-label";
        lbl.textContent = label;

        unit.appendChild (wrap);
        unit.appendChild (lbl);

        function normFromVal (v)
        {
            if (log)
                return Math.log (v / min) / Math.log (max / min);
            return (v - min) / (max - min);
        }

        function valFromNorm (n)
        {
            n = Math.max (0, Math.min (1, n));
            let v = log ? min * Math.pow (max / min, n) : min + n * (max - min);
            if (step > 0) v = Math.round (v / step) * step;
            return v;
        }

        function buildSectorPath (cx, cy, r, startDeg, endDeg)
        {
            const sweep = endDeg - startDeg;
            if (sweep <= 0.2)
                return "M 0 0 Z";

            const startRad = (startDeg - 90) * Math.PI / 180;
            const endRad = (endDeg - 90) * Math.PI / 180;
            const x1 = cx + r * Math.cos (startRad);
            const y1 = cy + r * Math.sin (startRad);
            const x2 = cx + r * Math.cos (endRad);
            const y2 = cy + r * Math.sin (endRad);
            const largeArc = sweep > 180 ? 1 : 0;

            return `M ${cx} ${cy} L ${x1.toFixed (2)} ${y1.toFixed (2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed (2)} ${y2.toFixed (2)} Z`;
        }

        function updateVisual ()
        {
            const norm = Math.max (0, Math.min (1, normFromVal (value)));
            const angle = -135 + norm * 270;
            body.style.transform = `rotate(${angle}deg)`;
            clipSector.setAttribute ("d", buildSectorPath (39, 39, 38, -135, angle));
        }

        let dragging = false;
        let startY = 0;
        let startNorm = 0;

        unit.addEventListener ("mousedown", (e) => {
            dragging = true;
            startY = e.clientY;
            startNorm = normFromVal (value);
            e.preventDefault ();
        });

        window.addEventListener ("mousemove", (e) => {
            if (!dragging) return;
            const dy = startY - e.clientY;
            const newNorm = Math.max (0, Math.min (1, startNorm + dy / 150));
            value = valFromNorm (newNorm);
            updateVisual ();
            patchConnection.sendEventOrValue (param, value);
        });

        window.addEventListener ("mouseup", () => {
            dragging = false;
        });

        patchConnection.addParameterListener (param, (v) => {
            value = v;
            updateVisual ();
        });

        updateVisual ();
        return unit;
    }

    // =========================================================================
    // 1. LEFT SECTION (Brand Header + 8 Knobs)
    // =========================================================================
    const leftSec = document.createElement ("div");
    leftSec.className = "left-sec";

    const banner = document.createElement ("div");
    banner.className = "brand-banner";
    banner.innerHTML = `
        <div class="brand-sub">POLYPHONIC PARAPHONIC SYNTHESIZER</div>
        <div class="brand-title">VIRTUOSO</div>
    `;
    leftSec.appendChild (banner);

    const knobMatrix = document.createElement ("div");
    knobMatrix.className = "knob-matrix";

    // Top-Left: GENERATORS (Tune / JoyX & Chorus)
    const grpGen = document.createElement ("div");
    grpGen.className = "knob-group";
    grpGen.innerHTML = `<div class="group-header">GENERATORS</div>`;
    const rowGen = document.createElement ("div");
    rowGen.className = "knob-row-pair";
    rowGen.appendChild (createKnob ({ label: "TUNE", param: "joyX", min: -100, max: 100, init: 0 }));
    rowGen.appendChild (createKnob ({ label: "CHORUS", param: "chorusDepth", min: 0, max: 100, init: 45 }));
    grpGen.appendChild (rowGen);
    knobMatrix.appendChild (grpGen);

    // Top-Right: FILTER (Cutoff & Resonance)
    const grpFlt = document.createElement ("div");
    grpFlt.className = "knob-group";
    grpFlt.innerHTML = `<div class="group-header">FILTER</div>`;
    const rowFlt = document.createElement ("div");
    rowFlt.className = "knob-row-pair";
    rowFlt.appendChild (createKnob ({ label: "CUTOFF", param: "filterCutoff", min: 60, max: 12000, init: 2800, log: true }));
    rowFlt.appendChild (createKnob ({ label: "RESONANCE", param: "filterRes", min: 0, max: 0.96, init: 0.35 }));
    grpFlt.appendChild (rowFlt);
    knobMatrix.appendChild (grpFlt);

    // Bottom-Left: VIBRATO (Rate & Depth)
    const grpVib = document.createElement ("div");
    grpVib.className = "knob-group";
    grpVib.innerHTML = `<div class="group-header">VIBRATO</div>`;
    const rowVib = document.createElement ("div");
    rowVib.className = "knob-row-pair";
    rowVib.appendChild (createKnob ({ label: "RATE", param: "vibratoRate", min: 0.2, max: 15, init: 5.2, log: true }));
    rowVib.appendChild (createKnob ({ label: "DEPTH", param: "vibratoDepth", min: 0, max: 100, init: 12 }));
    grpVib.appendChild (rowVib);
    knobMatrix.appendChild (grpVib);

    // Bottom-Right: AMPLIFIER (Vib Boost & Volume)
    const grpAmp = document.createElement ("div");
    grpAmp.className = "knob-group";
    grpAmp.innerHTML = `<div class="group-header">AMPLIFIER</div>`;
    const rowAmp = document.createElement ("div");
    rowAmp.className = "knob-row-pair";
    rowAmp.appendChild (createKnob ({ label: "MOD BOOST", param: "joyY", min: 0, max: 100, init: 0 }));
    rowAmp.appendChild (createKnob ({ label: "VOLUME", param: "masterVolume", min: -36, max: 6, init: -6 }));
    grpAmp.appendChild (rowAmp);
    knobMatrix.appendChild (grpAmp);

    leftSec.appendChild (knobMatrix);
    chassis.appendChild (leftSec);

    // =========================================================================
    // 2. CENTER SECTION (Arp/Tremolo Speed Knob + Multi-Button Setting Groups)
    // =========================================================================
    const centerSec = document.createElement ("div");
    centerSec.className = "center-sec";

    const cTitle = document.createElement ("div");
    cTitle.className = "center-title";
    cTitle.textContent = "ARPEGGIO / TREMOLO";
    centerSec.appendChild (cTitle);

    centerSec.appendChild (createKnob ({ label: "SPEED", param: "arpSpeed", min: 0.5, max: 20, init: 6.0, log: true }));

    const cSwitches = document.createElement ("div");
    cSwitches.className = "center-switches";

    function createCenterButtonGroup (labelText, param, modes, initialVal)
    {
        let currentVal = initialVal;
        const group = document.createElement ("div");
        group.className = "c-group-col";

        const lbl = document.createElement ("div");
        lbl.className = "c-btn-lbl";
        lbl.textContent = labelText;

        const btnRow = document.createElement ("div");
        btnRow.className = "c-btn-row";

        const buttons = modes.map ((m) => {
            const btn = document.createElement ("button");
            btn.className = "flat-pill-btn";
            btn.textContent = m.tag;
            btn.addEventListener ("click", () => {
                currentVal = m.val;
                sync ();
                patchConnection.sendEventOrValue (param, m.val);
            });
            btnRow.appendChild (btn);
            return { btn, mode: m };
        });

        function sync ()
        {
            const activeMode = modes.find (m => Math.abs (m.val - currentVal) < 0.01);
            const isOff = activeMode && activeMode.isOff;

            buttons.forEach (({ btn, mode }) => {
                if (isOff)
                    btn.classList.remove ("active");
                else
                    btn.classList.toggle ("active", Math.abs (mode.val - currentVal) < 0.01);
            });
        }

        patchConnection.addParameterListener (param, (v) => {
            currentVal = v;
            sync ();
        });

        sync ();
        group.appendChild (lbl);
        group.appendChild (btnRow);
        return group;
    }

    cSwitches.appendChild (createCenterButtonGroup ("UNISON", "unisonMode", [
        { tag: "POLY", val: 0 },
        { tag: "UNI",  val: 1 }
    ], 0));

    cSwitches.appendChild (createCenterButtonGroup ("FILTER SLOPE", "filterSlope", [
        { tag: "12dB", val: 0 },
        { tag: "24dB", val: 1 }
    ], 1));

    cSwitches.appendChild (createCenterButtonGroup ("ARP / TREM", "arpMode", [
        { tag: "OFF", val: 0, isOff: true },
        { tag: "UP",  val: 1 },
        { tag: "DN",  val: 2 },
        { tag: "U/D", val: 3 },
        { tag: "TRM", val: 4 }
    ], 0));

    cSwitches.appendChild (createCenterButtonGroup ("MANUAL MOD", "manualOverride", [
        { tag: "PRESET", val: 0 },
        { tag: "MAN",    val: 1 }
    ], 0));

    cSwitches.appendChild (createCenterButtonGroup ("WAVEFORM", "modSaw", [
        { tag: "OFF", val: 0, isOff: true },
        { tag: "SAW", val: 1 }
    ], 1));

    cSwitches.appendChild (createCenterButtonGroup ("OVERSAMPLE", "oversampling", [
        { tag: "1X", val: 0 },
        { tag: "2X", val: 1 },
        { tag: "4X", val: 2 }
    ], 1));

    centerSec.appendChild (cSwitches);
    chassis.appendChild (centerSec);

    // =========================================================================
    // 3. RIGHT SECTION (20 Square Preset Tiles + Category & Octave Switches)
    // =========================================================================
    const rightSec = document.createElement ("div");
    rightSec.className = "right-sec";

    const darkPanel = document.createElement ("div");
    darkPanel.className = "dark-matrix-panel";

    // Left Category Selectors (LED-only indication)
    const catCol = document.createElement ("div");
    catCol.className = "cat-col";
    const categories = [
        { name: "KEYBOARDS", presetIdx: 13 },
        { name: "STRINGS",   presetIdx: 0 },
        { name: "WOODWINDS", presetIdx: 8 },
        { name: "BRASS",     presetIdx: 4 }
    ];
    const catButtons = [];

    categories.forEach ((cat) => {
        const item = document.createElement ("div");
        item.className = "cat-item";

        const lbl = document.createElement ("div");
        lbl.className = "cat-lbl";
        lbl.textContent = cat.name;

        const ctrl = document.createElement ("div");
        ctrl.className = "cat-ctrl";

        const btn = document.createElement ("button");
        btn.className = "flat-pill-btn";
        btn.style.width = "38px";
        btn.style.height = "18px";

        const led = document.createElement ("div");
        led.className = "led-dot";

        btn.addEventListener ("click", () => {
            patchConnection.sendEventOrValue ("presetSelector", cat.presetIdx);
        });

        ctrl.appendChild (btn);
        ctrl.appendChild (led);
        item.appendChild (lbl);
        item.appendChild (ctrl);
        catCol.appendChild (item);
        catButtons.push ({ led, cat });
    });
    darkPanel.appendChild (catCol);

    // 4x5 Square Preset Matrix (20 Presets)
    const presetGrid = document.createElement ("div");
    presetGrid.className = "preset-grid";

    const presetNames = [
        "CLAVINET",    "PIANO 2",     "PIANO 1",      "HARPSI 2",   "HARPSI 1",
        "BASS",        "CELLO",       "VIOLA",        "VIOLIN 2",   "VIOLIN 1",
        "BASSOON",     "CLARINET",    "OBOE",         "FLUTE",      "PICCOLO",
        "TUBA",        "TROMBONE",    "TRUMPET 3",    "TRUMPET 2",  "TRUMPET 1"
    ];
    const tileToPreset = [
        16, 15, 13, 14, 19,
        17,  3,  2,  1,  0,
        12, 10, 11,  8,  9,
         7,  5,  4,  6, 18
    ];

    const tileElements = [];

    function updatePresetTiles (activeP)
    {
        tileElements.forEach (({ el, pIdx }) => {
            el.classList.toggle ("active", pIdx === activeP);
        });
        // Light up only the category LED matching active row
        const activeTileIdx = tileToPreset.indexOf (activeP);
        const activeRow = activeTileIdx >= 0 ? Math.floor (activeTileIdx / 5) : 0;
        catButtons.forEach (({ led }, rIdx) => {
            led.classList.toggle ("on", rIdx === activeRow);
        });
    }

    presetNames.forEach ((name, idx) => {
        const pIdx = tileToPreset[idx];
        const tile = document.createElement ("button");
        tile.className = "preset-tile";
        tile.textContent = name;
        tile.addEventListener ("click", () => {
            updatePresetTiles (pIdx);
            patchConnection.sendEventOrValue ("presetSelector", pIdx);
        });
        presetGrid.appendChild (tile);
        tileElements.push ({ el: tile, pIdx });
    });

    patchConnection.addParameterListener ("presetSelector", (v) => {
        updatePresetTiles (Math.round (v));
    });
    updatePresetTiles (0);
    darkPanel.appendChild (presetGrid);

    // Bottom Octave / Footage Switches (LED-only indication)
    const octRow = document.createElement ("div");
    octRow.className = "oct-row";
    const footages = [
        { label: "32'", oct: -12, sqr: 0, pls: 0 },
        { label: "16'", oct: -12, sqr: 1, pls: 0 },
        { label: "8'",  oct:   0, sqr: 0, pls: 0 },
        { label: "4'",  oct:  12, sqr: 0, pls: 1 },
        { label: "2'",  oct:  12, sqr: 1, pls: 1 }
    ];
    const footEls = [];

    function updateFootages (fIdx)
    {
        footEls.forEach (({ led }, idx) => {
            led.classList.toggle ("on", idx === fIdx);
        });
    }

    footages.forEach ((f, idx) => {
        const unit = document.createElement ("div");
        unit.className = "oct-unit";

        const led = document.createElement ("div");
        led.className = "led-dot";

        const btn = document.createElement ("button");
        btn.className = "flat-pill-btn";
        btn.style.width = "38px";
        btn.style.height = "16px";

        const lbl = document.createElement ("div");
        lbl.className = "oct-lbl";
        lbl.textContent = f.label;

        btn.addEventListener ("click", () => {
            updateFootages (idx);
            patchConnection.sendEventOrValue ("manualOverride", 1);
            patchConnection.sendEventOrValue ("modOct", f.oct);
            patchConnection.sendEventOrValue ("modSqr", f.sqr);
            patchConnection.sendEventOrValue ("modPls", f.pls);
        });

        unit.appendChild (led);
        unit.appendChild (btn);
        unit.appendChild (lbl);
        octRow.appendChild (unit);
        footEls.push ({ led });
    });
    updateFootages (2);
    darkPanel.appendChild (octRow);

    rightSec.appendChild (darkPanel);
    chassis.appendChild (rightSec);

    return container;
}