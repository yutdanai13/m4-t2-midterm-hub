import React, { useState } from 'react';

const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];

function toSup(num) {
  return String(num)
    .split('')
    .map((ch) => (ch === '-' ? '⁻' : SUP_DIGITS[Number(ch)] ?? ch))
    .join('');
}

function formatSci(value, decimals = 2) {
  if (!Number.isFinite(value) || value === 0) return '0';
  const abs = Math.abs(value);
  const exp = Math.floor(Math.log10(abs));
  const mant = value / Math.pow(10, exp);
  if (!Number.isFinite(mant) || !Number.isFinite(exp)) return '0';
  return `${mant.toFixed(decimals)} × 10${toSup(exp)}`;
}

function safeNum(val, fallback = 0) {
  return Number.isFinite(val) ? val : fallback;
}

function clamp(val, min, max) {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function gcdList(nums) {
  const positives = nums.filter((n) => n > 0);
  if (positives.length === 0) return 1;
  return positives.reduce((acc, n) => gcd(acc, n), positives[0]);
}

function formatFormulaSub(counts) {
  const order = ['C', 'H', 'O'];
  return order
    .filter((el) => counts[el] > 0)
    .map((el) => {
      const n = counts[el];
      const sub = n === 1 ? '' : String(n).split('').map((d) => '₀₁₂₃₄₅₆₇₈₉'[Number(d)]).join('');
      return `${el}${sub}`;
    })
    .join('');
}

/* =========================================================
   1. cm-1: มวลอะตอมเฉลี่ยไอโซโทป & มวลโมเลกุล
   ========================================================= */
const ISOTOPE_PRESETS = [
  {
    id: 'cl',
    label: '³⁵Cl / ³⁷Cl',
    symbol: 'Cl',
    iso1Name: '³⁵Cl',
    iso2Name: '³⁷Cl',
    m1: 35.0,
    m2: 37.0,
    defaultPct1: 75,
    mwSampleLabel: 'MW ของ Cl₂ (2×เฉลี่ย)',
    mwCalc: (avg) => (2 * avg).toFixed(2),
    color1: '#10b981',
    color2: '#0ea5e9',
  },
  {
    id: 'cu',
    label: '⁶³Cu / ⁶⁵Cu',
    symbol: 'Cu',
    iso1Name: '⁶³Cu',
    iso2Name: '⁶⁵Cu',
    m1: 63.0,
    m2: 65.0,
    defaultPct1: 69,
    mwSampleLabel: 'FW ของ CuO (เฉลี่ย+16)',
    mwCalc: (avg) => (avg + 16).toFixed(2),
    color1: '#f59e0b',
    color2: '#ef4444',
  },
  {
    id: 'b',
    label: '¹⁰B / ¹¹B',
    symbol: 'B',
    iso1Name: '¹⁰B',
    iso2Name: '¹¹B',
    m1: 10.0,
    m2: 11.0,
    defaultPct1: 20,
    mwSampleLabel: 'MW ของ B₂O₃ (2×เฉลี่ย+48)',
    mwCalc: (avg) => (2 * avg + 48).toFixed(2),
    color1: '#8b5cf6',
    color2: '#14b8a6',
  },
];

function Cm1Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [presetId, setPresetId] = useState('cl');
  const [pct1, setPct1] = useState(75);

  const preset = ISOTOPE_PRESETS.find((p) => p.id === presetId) || ISOTOPE_PRESETS[0];
  const pct2 = 100 - pct1;
  const avgMass = safeNum((pct1 * preset.m1 + pct2 * preset.m2) / 100, preset.m1);
  const oneAtomGrams = avgMass * 1.66; // × 10⁻²⁴ g

  const bar1H = (pct1 / 100) * 62;
  const bar2H = (pct2 / 100) * 62;
  const span = preset.m2 - preset.m1 || 1;
  const fulcrumX = clamp(106 + ((avgMass - preset.m1) / span) * 148, 106, 254);
  const avgLabelX = clamp(fulcrumX, 74, 286);

  const selectPreset = (p) => {
    setPresetId(p.id);
    setPct1(p.defaultPct1);
  };

  return (
    <div>
      <h4 className="lab-title">ตาชั่งไอโซโทป & มวลอะตอมเฉลี่ย ({preset.symbol})</h4>
      <p className="lab-desc">เลือกธาตุและปรับ % ในธรรมชาติ ดูสเปกตรัมมวลและจุดค้ำยันมวลอะตอมเฉลี่ยขยับตามน้ำหนัก</p>

      <div className="lab-pill-group">
        {ISOTOPE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`lab-pill ${presetId === p.id ? 'active' : ''}`}
            onClick={() => selectPreset(p)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="สเปกตรัมมวลและจุดค้ำยันไอโซโทป">
          <defs>
            <linearGradient id="cm1-beam" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor={preset.color1} />
              <stop offset="100%" stopColor={preset.color2} />
            </linearGradient>
          </defs>

          <text x="180" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-sub)">
            แมสสเปกตรัม (% ในธรรมชาติ) & จุดค้ำยันค่าเฉลี่ย
          </text>

          {/* Baseline of spectrum */}
          <line x1="56" y1="98" x2="304" y2="98" stroke="var(--border)" strokeWidth="1.5" />

          {/* Isotope 1 Bar */}
          <rect
            x="82"
            y={98 - bar1H}
            width="48"
            height={bar1H}
            rx="7"
            fill={preset.color1}
            className="svg-bar"
          />
          <text
            x="106"
            y={Math.max(30, 92 - bar1H)}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="var(--text)"
          >
            {pct1}%
          </text>

          {/* Isotope 2 Bar */}
          <rect
            x="230"
            y={98 - bar2H}
            width="48"
            height={bar2H}
            rx="7"
            fill={preset.color2}
            className="svg-bar"
          />
          <text
            x="254"
            y={Math.max(30, 92 - bar2H)}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="var(--text)"
          >
            {pct2}%
          </text>

          {/* Seesaw Beam */}
          <rect x="76" y="110" width="208" height="7" rx="3.5" fill="url(#cm1-beam)" />
          <circle cx="106" cy="113.5" r="4" fill="#ffffff" />
          <circle cx="254" cy="113.5" r="4" fill="#ffffff" />

          {/* Mass ticks */}
          <text x="106" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
            {preset.iso1Name} ({preset.m1.toFixed(0)})
          </text>
          <text x="254" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
            {preset.iso2Name} ({preset.m2.toFixed(0)})
          </text>

          {/* Fulcrum Indicator */}
          <line
            x1={fulcrumX}
            y1="30"
            x2={fulcrumX}
            y2="110"
            stroke={mainAccent}
            strokeWidth="1.5"
            strokeDasharray="4 3"
            opacity="0.7"
          />
          <polygon
            points={`${fulcrumX},117 ${fulcrumX - 11},138 ${fulcrumX + 11},138`}
            fill={mainAccent}
          />
          <line x1="48" y1="138" x2="312" y2="138" stroke="var(--border)" strokeWidth="2" strokeLinecap="round" />

          {/* Average pill */}
          <rect
            x={avgLabelX - 54}
            y="145"
            width="108"
            height="22"
            rx="11"
            fill={mainAccent}
          />
          <text x={avgLabelX} y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            เฉลี่ย = {avgMass.toFixed(2)}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ร้อยละในธรรมชาติของ {preset.iso1Name}</span>
          <span style={{ color: mainAccent }}>
            {pct1}% ({preset.iso2Name} = {pct2}%)
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={pct1}
          onChange={(e) => setPct1(Number(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">มวลอะตอมเฉลี่ย (ไม่มีหน่วย)</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{avgMass.toFixed(2)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">มวล 1 อะตอมโดยประมาณ</div>
          <div className="lab-readout-v">{oneAtomGrams.toFixed(1)} × 10⁻²⁴ g</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สัดส่วน % ({preset.iso1Name} : {preset.iso2Name})</div>
          <div className="lab-readout-v">{pct1}% : {pct2}%</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{preset.mwSampleLabel}</div>
          <div className="lab-readout-v">{preset.mwCalc(avgMass)} g/mol</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        สูตร: ({pct1}×{preset.m1.toFixed(0)} + {pct2}×{preset.m2.toFixed(0)}) ÷ 100 = <strong>{avgMass.toFixed(2)}</strong> — จุดค้ำยันจะเอียงเข้าใกล้ไอโซโทปที่พบมากกว่าเสมอ (ใช้ 1 amu = 1.66×10⁻²⁴ g ≈ 1 / 6.02×10²³)
      </div>
    </div>
  );
}

/* =========================================================
   2. cm-2: เลขอาโวกาโดร & จำนวนอะตอมในโมเลกุล
   ========================================================= */
const CM2_MOLECULES = [
  {
    id: 'h2o',
    label: 'H₂O',
    name: 'น้ำ (ของเหลว)',
    mw: 18,
    atoms: 3,
    isGas: false,
    breakdown: 'H:2, O:1',
    dots: [
      { dx: 0, dy: -2, r: 5.5, color: '#ef4444' },
      { dx: -6.5, dy: 5, r: 3.5, color: '#3b82f6' },
      { dx: 6.5, dy: 5, r: 3.5, color: '#3b82f6' },
    ],
  },
  {
    id: 'co2',
    label: 'CO₂',
    name: 'คาร์บอนไดออกไซด์ (แก๊ส)',
    mw: 44,
    atoms: 3,
    isGas: true,
    breakdown: 'C:1, O:2',
    dots: [
      { dx: 0, dy: 0, r: 5.2, color: '#10b981' },
      { dx: -9, dy: 0, r: 4.2, color: '#ef4444' },
      { dx: 9, dy: 0, r: 4.2, color: '#ef4444' },
    ],
  },
  {
    id: 'nh3',
    label: 'NH₃',
    name: 'แอมโมเนีย (แก๊ส)',
    mw: 17,
    atoms: 4,
    isGas: true,
    breakdown: 'N:1, H:3',
    dots: [
      { dx: 0, dy: -3, r: 5.2, color: '#6366f1' },
      { dx: -8, dy: 5, r: 3.3, color: '#0ea5e9' },
      { dx: 0, dy: 7, r: 3.3, color: '#0ea5e9' },
      { dx: 8, dy: 5, r: 3.3, color: '#0ea5e9' },
    ],
  },
  {
    id: 'ch4',
    label: 'CH₄',
    name: 'มีเทน (แก๊ส)',
    mw: 16,
    atoms: 5,
    isGas: true,
    breakdown: 'C:1, H:4',
    dots: [
      { dx: 0, dy: 0, r: 5.2, color: '#10b981' },
      { dx: -8, dy: -7, r: 3.2, color: '#0ea5e9' },
      { dx: 8, dy: -7, r: 3.2, color: '#0ea5e9' },
      { dx: -8, dy: 7, r: 3.2, color: '#0ea5e9' },
      { dx: 8, dy: 7, r: 3.2, color: '#0ea5e9' },
    ],
  },
  {
    id: 'h2so4',
    label: 'H₂SO₄',
    name: 'กรดซัลฟิวริก (ของเหลว)',
    mw: 98,
    atoms: 7,
    isGas: false,
    breakdown: 'H:2, S:1, O:4',
    dots: [
      { dx: 0, dy: 0, r: 5.2, color: '#eab308' },
      { dx: -8, dy: -6, r: 3.3, color: '#ef4444' },
      { dx: 8, dy: -6, r: 3.3, color: '#ef4444' },
      { dx: -8, dy: 6, r: 3.3, color: '#ef4444' },
      { dx: 8, dy: 6, r: 3.3, color: '#ef4444' },
      { dx: -13.5, dy: 0, r: 2.8, color: '#3b82f6' },
      { dx: 13.5, dy: 0, r: 2.8, color: '#3b82f6' },
    ],
  },
];

function Cm2Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [molId, setMolId] = useState('h2o');
  const [n, setN] = useState(1.5);

  const mol = CM2_MOLECULES.find((m) => m.id === molId) || CM2_MOLECULES[0];
  const clusters = clamp(Math.round(n * 2), 1, 8);
  const massG = n * mol.mw;
  const numMolecules = n * 6.02e23;
  const molAtoms = n * mol.atoms;
  const numAtoms = molAtoms * 6.02e23;
  const stpVol = n * 22.4;
  const fillH = clamp((n / 4) * 84, 0, 84);

  const slots = [
    [40, 66], [81, 66], [122, 66], [163, 66],
    [40, 118], [81, 118], [122, 118], [163, 118],
  ];

  return (
    <div>
      <h4 className="lab-title">ตัวนับโมเลกุล อะตอม และกับดัก 22.4 L/mol</h4>
      <p className="lab-desc">แยกให้ออกระหว่าง "โมเลกุล" กับ "อะตอมรวม" (1 กลุ่มภาพ = 0.5 mol) พร้อมตรวจว่าใช้ 22.4 L/mol ที่ STP ได้หรือไม่</p>

      <div className="lab-pill-group">
        {CM2_MOLECULES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`lab-pill ${molId === m.id ? 'active' : ''}`}
            onClick={() => setMolId(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="การนับโมเลกุลและตรวจสถานะที่ STP">
          {/* Left chamber: molecule clusters */}
          <rect x="14" y="24" width="176" height="132" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="102" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
            {mol.label} ({mol.atoms} อะตอม/โมเลกุล)
          </text>

          {slots.map(([cx, cy], idx) => {
            const active = idx < clusters;
            return (
              <g
                key={idx}
                className="svg-spring"
                style={{
                  opacity: active ? 1 : 0.14,
                  transform: active ? 'scale(1)' : 'scale(0.6)',
                }}
              >
                {mol.dots.map((d, dIdx) => (
                  <circle
                    key={dIdx}
                    cx={cx + d.dx}
                    cy={cy + d.dy}
                    r={d.r}
                    fill={d.color}
                  />
                ))}
              </g>
            );
          })}

          <text x="102" y="148" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-muted)">
            1 โมเลกุล: {mol.breakdown}
          </text>

          {/* Right chamber: STP Gas volume or Liquid Warning */}
          <text x="275" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
            ปริมาตรที่ STP (0°C, 1 atm)
          </text>
          <rect
            x="204"
            y="24"
            width="142"
            height="132"
            rx="12"
            fill={mol.isGas ? 'var(--glass-soft-bg)' : 'rgba(226, 76, 91, 0.12)'}
            stroke={mol.isGas ? 'var(--border)' : '#e24c5b'}
            strokeWidth="1.5"
            strokeDasharray={mol.isGas ? 'none' : '5 3'}
          />

          {mol.isGas ? (
            <g>
              <rect x="251" y="42" width="48" height="86" rx="8" fill="none" stroke="var(--text-sub)" strokeWidth="2" />
              <rect
                x="253"
                y={126 - fillH}
                width="44"
                height={fillH}
                rx="6"
                fill={mainAccent}
                opacity="0.82"
                className="svg-bar"
              />
              <text x="275" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
                แก๊สเต็ม 89.6 L
              </text>
              <rect x="228" y="133" width="94" height="19" rx="9.5" fill={mainAccent} />
              <text x="275" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                {stpVol.toFixed(1)} L (STP)
              </text>
            </g>
          ) : (
            <g>
              <circle cx="275" cy="60" r="18" fill="#e24c5b" />
              <path d="M268 53 L282 67 M282 53 L268 67" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
              <text x="275" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e24c5b">
                ไม่ใช่แก๊สที่ STP!
              </text>
              <text x="275" y="113" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
                {mol.label} เป็นของเหลว
              </text>
              <rect x="218" y="124" width="114" height="22" rx="11" fill="#e24c5b" />
              <text x="275" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                ห้ามใช้ 22.4 L/mol
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>จำนวนโมลโมเลกุล (n) ของ {mol.name}</span>
          <span style={{ color: mainAccent }}>{n.toFixed(1)} mol (MW = {mol.mw})</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="4"
          step="0.5"
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนโมเลกุล (n × 6.02×10²³)</div>
          <div className="lab-readout-v">{formatSci(numMolecules)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อะตอมรวม ({molAtoms.toFixed(1)} โมลอะตอม)</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{formatSci(numAtoms)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">มวลสาร (g = n × MW)</div>
          <div className="lab-readout-v">{massG.toFixed(1)} g</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ปริมาตรที่ STP (0°C, 1 atm)</div>
          <div className="lab-readout-v" style={{ color: mol.isGas ? 'var(--success)' : 'var(--danger)' }}>
            {mol.isGas ? `${stpVol.toFixed(1)} L` : 'ใช้ไม่ได้ (ไม่ใช่แก๊ส)'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        {mol.isGas
          ? `${mol.label} เป็นแก๊สที่ STP (0°C, 1 atm) จึงใช้ V = ${n.toFixed(1)} × 22.4 = ${stpVol.toFixed(1)} L ได้ แต่ระวังจำนวนอะตอมต้องคูณ ${mol.atoms} ด้วย!`
          : `กับดักข้อสอบ! ${mol.label} ไม่ใช่แก๊สที่ STP (0°C, 1 atm) จึงห้ามนำ ${n.toFixed(1)} mol ไปคูณ 22.4 L/mol เด็ดขาด — ต้องหามวล (${massG.toFixed(1)} g) หรือใช้ความหนาแน่นแทน`}
      </div>
    </div>
  );
}

/* =========================================================
   3. cm-3: ร้อยละโดยมวล & สูตรเอมพิริคัล
   ========================================================= */
const CM3_PRESETS = [
  { id: 'glucose', label: 'กลูโคส (CH₂O)', c: 40, h: 6.7, o: 53.3, note: 'สูตรโมเลกุล C₆H₁₂O₆ (MW = 180, n = 6)' },
  { id: 'acetic', label: 'กรดแอซิติก (CH₂O)', c: 40, h: 6.7, o: 53.3, note: 'สูตรโมเลกุล C₂H₄O₂ (MW = 60, n = 2) — สูตรอย่างง่ายเหมือนกลูโคส!' },
  { id: 'ethanol', label: 'เอทานอล (C₂H₆O)', c: 52.2, h: 13.0, o: 34.8, note: 'สูตรโมเลกุล C₂H₆O (MW = 46, n = 1)' },
];

function solveEmpirical(pctC, pctH, pctO) {
  const nC = pctC / 12;
  const nH = pctH / 1;
  const nO = pctO / 16;
  const entries = [
    { el: 'C', n: nC },
    { el: 'H', n: nH },
    { el: 'O', n: nO },
  ];
  const nonZero = entries.filter((e) => e.n > 0.01);
  if (nonZero.length === 0) {
    return { nC: 0, nH: 0, nO: 0, rC: 0, rH: 0, rO: 0, k: 1, counts: { C: 0, H: 0, O: 0 }, formula: '—', ef: 0, approx: false };
  }
  const minVal = Math.min(...nonZero.map((e) => e.n));
  const rC = nC / minVal;
  const rH = nH / minVal;
  const rO = nO / minVal;

  let bestK = 1;
  let foundExact = false;
  for (let k = 1; k <= 6; k += 1) {
    const vals = [rC, rH, rO].filter((v) => v > 0.001).map((v) => v * k);
    const maxErr = Math.max(...vals.map((v) => Math.abs(v - Math.round(v))));
    if (maxErr <= 0.14) {
      bestK = k;
      foundExact = true;
      break;
    }
  }

  let iC = rC > 0.001 ? Math.max(1, Math.round(rC * bestK)) : 0;
  let iH = rH > 0.001 ? Math.max(1, Math.round(rH * bestK)) : 0;
  let iO = rO > 0.001 ? Math.max(1, Math.round(rO * bestK)) : 0;
  const g = gcdList([iC, iH, iO]);
  iC /= g;
  iH /= g;
  iO /= g;

  const counts = { C: iC, H: iH, O: iO };
  const formula = formatFormulaSub(counts) || '—';
  const ef = iC * 12 + iH * 1 + iO * 16;

  return { nC, nH, nO, rC, rH, rO, k: bestK, counts, formula, ef, approx: !foundExact };
}

function Cm3Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [presetId, setPresetId] = useState('glucose');
  const [pctC, setPctC] = useState(40.0);
  const [pctH, setPctH] = useState(6.7);

  const pctO = Math.max(0, Number((100 - pctC - pctH).toFixed(1)));
  const res = solveEmpirical(pctC, pctH, pctO);
  const activePreset = CM3_PRESETS.find((p) => p.id === presetId);

  const wTotal = 324;
  const wC = (pctC / 100) * wTotal;
  const wH = (pctH / 100) * wTotal;
  const wO = Math.max(0, wTotal - wC - wH);

  const handlePreset = (p) => {
    setPresetId(p.id);
    setPctC(p.c);
    setPctH(p.h);
  };

  const handleCChange = (val) => {
    setPresetId('custom');
    setPctC(val);
    if (val + pctH > 100) setPctH(Number((100 - val).toFixed(1)));
  };

  const handleHChange = (val) => {
    setPresetId('custom');
    setPctH(val);
    if (val + pctC > 100) setPctC(Number((100 - val).toFixed(1)));
  };

  const handleOChange = (val) => {
    setPresetId('custom');
    const rem = Math.max(0, 100 - val);
    const sumCH = pctC + pctH;
    if (sumCH <= 0.01) {
      setPctC(Number((rem * 0.8).toFixed(1)));
      setPctH(Number((rem * 0.2).toFixed(1)));
    } else {
      const nextC = Number(((pctC / sumCH) * rem).toFixed(1));
      const nextH = Math.max(0, Number((rem - nextC).toFixed(1)));
      setPctC(nextC);
      setPctH(nextH);
    }
  };

  return (
    <div>
      <h4 className="lab-title">ตัวแก้สูตรเอมพิริคัล 3 ขั้น (Empirical Solver)</h4>
      <p className="lab-desc">เลือกตัวอย่างหรือปรับ %C, %H, %O (รวม 100%) ดูการคำนวณ 3 ขั้นตอนอัตโนมัติ</p>

      <div className="lab-pill-group">
        {CM3_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`lab-pill ${presetId === p.id ? 'active' : ''}`}
            onClick={() => handlePreset(p)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="กราฟแท่งร้อยละโดยมวลและ 3 ขั้นตอนหาสูตรเอมพิริคัล">
          <defs>
            <clipPath id="cm3-barclip">
              <rect x="18" y="26" width={wTotal} height="30" rx="8" />
            </clipPath>
          </defs>

          <text x="180" y="17" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
            สัดส่วนมวล (สมมติสาร 100 g)
          </text>

          {/* Stacked 100% composition bar */}
          <g clipPath="url(#cm3-barclip)">
            <rect x="18" y="26" width={wC} height="30" fill="#10b981" className="svg-bar" />
            <rect x={18 + wC} y="26" width={wH} height="30" fill="#3b82f6" className="svg-bar" />
            <rect x={18 + wC + wH} y="26" width={wO} height="30" fill="#f59e0b" className="svg-bar" />
          </g>
          {wC >= 38 && (
            <text x={18 + wC / 2} y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
              C {pctC.toFixed(0)}%
            </text>
          )}
          {wH >= 38 && (
            <text x={18 + wC + wH / 2} y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
              H {pctH.toFixed(0)}%
            </text>
          )}
          {wO >= 38 && (
            <text x={18 + wC + wH + wO / 2} y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
              O {pctO.toFixed(0)}%
            </text>
          )}

          {/* Color legend */}
          <circle cx="80" cy="70" r="4" fill="#10b981" />
          <text x="89" y="73" fontSize="9.5" fontWeight="600" fill="var(--text-sub)">C {pctC.toFixed(1)}%</text>
          <circle cx="155" cy="70" r="4" fill="#3b82f6" />
          <text x="164" y="73" fontSize="9.5" fontWeight="600" fill="var(--text-sub)">H {pctH.toFixed(1)}%</text>
          <circle cx="230" cy="70" r="4" fill="#f59e0b" />
          <text x="239" y="73" fontSize="9.5" fontWeight="600" fill="var(--text-sub)">O {pctO.toFixed(1)}%</text>

          {/* 3-Step Pipeline */}
          {/* Step 1: ÷ Ar */}
          <rect x="14" y="88" width="98" height="76" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="63" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">1) ÷ มวลอะตอม</text>
          <text x="63" y="121" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">C: {res.nC.toFixed(2)}</text>
          <text x="63" y="137" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">H: {res.nH.toFixed(2)}</text>
          <text x="63" y="153" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">O: {res.nO.toFixed(2)}</text>

          <text x="119" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-muted)">→</text>

          {/* Step 2: ÷ min */}
          <rect x="126" y="88" width="98" height="76" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="175" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">2) ÷ ค่าน้อยสุด</text>
          <text x="175" y="121" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">C: {res.rC.toFixed(2)}</text>
          <text x="175" y="137" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">H: {res.rH.toFixed(2)}</text>
          <text x="175" y="153" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">O: {res.rO.toFixed(2)}</text>

          <text x="231" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-muted)">→</text>

          {/* Step 3: Integer Ratio */}
          <rect x="238" y="88" width="108" height="76" rx="10" fill={mainAccent} />
          <text x="292" y="105" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            3) ปรับเต็ม (×{res.k})
          </text>
          <text x="292" y="132" textAnchor="middle" fontSize="18" fontWeight="800" fill="#ffffff">
            {res.formula}
          </text>
          <text x="292" y="151" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#ffffff">
            EF = {res.ef} {res.approx ? '(ประมาณ)' : ''}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>%C (Ar = 12)</span>
          <span style={{ color: '#10b981' }}>{pctC.toFixed(1)}%</span>
        </div>
        <input type="range" min="0" max="85" step="0.5" value={pctC} onChange={(e) => handleCChange(Number(e.target.value))} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row">
          <span>%H (Ar = 1)</span>
          <span style={{ color: '#3b82f6' }}>{pctH.toFixed(1)}%</span>
        </div>
        <input type="range" min="0" max="25" step="0.1" value={pctH} onChange={(e) => handleHChange(Number(e.target.value))} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row">
          <span>%O (Ar = 16)</span>
          <span style={{ color: '#f59e0b' }}>{pctO.toFixed(1)}%</span>
        </div>
        <input type="range" min="0" max="90" step="0.5" value={pctO} onChange={(e) => handleOChange(Number(e.target.value))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สูตรเอมพิริคัล</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{res.formula}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">มวลสูตรเอมพิริคัล (EF)</div>
          <div className="lab-readout-v">{res.ef} g/mol</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราส่วนจำนวนเต็ม C:H:O</div>
          <div className="lab-readout-v">{res.counts.C} : {res.counts.H} : {res.counts.O}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตัวคูณปรับจำนวนเต็ม</div>
          <div className="lab-readout-v">×{res.k}{res.approx ? ' (ใกล้เคียง)' : ' (ลงตัว)'}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        {activePreset ? `${activePreset.note} • ` : ''}
        กฎเหล็ก: หากหารค่าน้อยสุดแล้วลงท้าย .5 ให้คูณ 2, .33/.67 คูณ 3, .25/.75 คูณ 4 ทุกธาตุพร้อมกัน — ห้ามปัดเศษทิ้งตรงๆ!
      </div>
    </div>
  );
}

/* =========================================================
   4. cm-4: สูตรโมเลกุล เผาไหม้ & สารประกอบไฮเดรต
   ========================================================= */
const HYDRATE_SALTS = [
  {
    id: 'cuso4',
    label: 'CuSO₄·xH₂O',
    saltFormula: 'CuSO₄',
    saltMw: 160,
    defaultX: 5,
    wetColor: '#0284c7',
    wetRim: '#38bdf8',
    dryColor: '#e2e8f0',
    desc: 'คอปเปอร์(II) ซัลเฟต (ฟ้า → ขาว)',
  },
  {
    id: 'mgso4',
    label: 'MgSO₄·xH₂O',
    saltFormula: 'MgSO₄',
    saltMw: 120,
    defaultX: 7,
    wetColor: '#67e8f9',
    wetRim: '#a5f3fc',
    dryColor: '#f1f5f9',
    desc: 'แมกนีเซียมซัลเฟต / ดีเกลือ (ใสฟ้า → ขาวขุ่น)',
  },
];

function Cm4Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [saltId, setSaltId] = useState('cuso4');
  const [xVal, setXVal] = useState(5);
  const [heated, setHeated] = useState(false);

  const salt = HYDRATE_SALTS.find((s) => s.id === saltId) || HYDRATE_SALTS[0];
  const waterMass = 18 * xVal;
  const totalMass = salt.saltMw + waterMass;
  const pctWater = (waterMass / totalMass) * 100;
  const nSalt = 1;
  const nWater = waterMass / 18;
  const ratioX = nSalt > 0 ? nWater / nSalt : 0;

  const maxBarH = 92;
  const saltH = (salt.saltMw / totalMass) * maxBarH;
  const waterH = (waterMass / totalMass) * maxBarH;

  const selectSalt = (s) => {
    setSaltId(s.id);
    setXVal(s.defaultX);
  };

  return (
    <div>
      <h4 className="lab-title">ห้องทดลองเผาสารประกอบไฮเดรต ({salt.saltFormula}·{xVal}H₂O)</h4>
      <p className="lab-desc">ปรับจำนวนน้ำผลึก (x) และสลับก่อนเผา/หลังเผาไล่น้ำ เพื่อหาอัตราส่วน n(H₂O) / n(เกลือ)</p>

      <div className="lab-pill-group">
        {HYDRATE_SALTS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`lab-pill ${saltId === s.id ? 'active' : ''}`}
            onClick={() => selectSalt(s)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${!heated ? 'active' : ''}`}
          onClick={() => setHeated(false)}
        >
          ก่อนเผา (ไฮเดรต)
        </button>
        <button
          type="button"
          className={`lab-pill ${heated ? 'active' : ''}`}
          onClick={() => setHeated(true)}
        >
          เผาไล่น้ำแล้ว (เกลือแห้ง)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="ถ้วยกระเบื้องเผาสารประกอบไฮเดรตและกราฟเทียบมวล">
          <defs>
            <linearGradient id="cm4-heat" x1="0" x2="0" y1="1" y2="0">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="65%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>

          {/* Left: Crucible & Burner */}
          <text x="102" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
            {heated ? 'หลังเผาไล่น้ำ (เกลือปราศจากน้ำ)' : 'ก่อนเผา (มีน้ำผลึก)'}
          </text>

          {/* Steam wisps when heated */}
          <g
            className="svg-smooth"
            style={{
              opacity: heated ? 1 : 0,
              transform: heated ? 'translateY(-4px)' : 'translateY(8px)',
            }}
          >
            <path d="M84 62 Q78 48 86 38 Q92 29 85 24" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
            <path d="M102 58 Q96 44 104 34 Q110 26 104 20" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
            <path d="M120 62 Q114 48 122 38 Q128 29 121 24" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
            <text x="150" y="39" fontSize="9.5" fontWeight="700" fill="#0ea5e9">H₂O↑</text>
          </g>

          {/* Tripod legs */}
          <line x1="72" y1="100" x2="54" y2="160" stroke="var(--text-muted)" strokeWidth="3" strokeLinecap="round" />
          <line x1="132" y1="100" x2="150" y2="160" stroke="var(--text-muted)" strokeWidth="3" strokeLinecap="round" />
          <line x1="66" y1="100" x2="138" y2="100" stroke="var(--text-sub)" strokeWidth="3.5" strokeLinecap="round" />

          {/* Crystals mound shifting color */}
          <path
            d="M 68 75 Q 102 54 136 75 Z"
            fill={heated ? salt.dryColor : salt.wetColor}
            stroke="var(--border)"
            strokeWidth="1"
            style={{ transition: 'fill 0.45s ease' }}
          />
          {!heated && (
            <g opacity="0.7">
              <circle cx="90" cy="70" r="2.6" fill="#bae6fd" />
              <circle cx="104" cy="66" r="2.4" fill="#e0f2fe" />
              <circle cx="116" cy="70" r="2.6" fill="#bae6fd" />
            </g>
          )}

          {/* Crucible body */}
          <path
            d="M 62 74 Q 68 100 102 100 Q 136 100 142 74 Z"
            fill="var(--glass-soft-bg)"
            stroke="var(--text-sub)"
            strokeWidth="2.2"
          />
          <line x1="57" y1="74" x2="147" y2="74" stroke="var(--text-sub)" strokeWidth="3" strokeLinecap="round" />

          {/* Flame */}
          <path
            d="M 90 132 Q 102 96 114 132 Z"
            fill="url(#cm4-heat)"
            className="svg-spring"
            style={{ opacity: heated ? 1 : 0, transform: heated ? 'scale(1)' : 'scale(0.3)' }}
          />

          {/* Bunsen burner */}
          <rect x="96" y="132" width="12" height="24" rx="2" fill="var(--text-muted)" />
          <rect x="80" y="154" width="44" height="8" rx="4" fill="var(--text-sub)" />

          {/* Right: Mass comparison bars */}
          <text x="275" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
            มวลต่อ 1 mol ไฮเดรต ({totalMass} g)
          </text>
          <line x1="204" y1="138" x2="346" y2="138" stroke="var(--border)" strokeWidth="1.5" />

          {/* Before heating stacked bar */}
          <rect x="220" y={138 - saltH} width="42" height={saltH} rx="4" fill={salt.dryColor} stroke="var(--border)" strokeWidth="1" className="svg-bar" />
          <rect x="220" y={138 - saltH - waterH} width="42" height={waterH} rx="4" fill="#0ea5e9" className="svg-bar" />
          <text x="241" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">ก่อนเผา</text>
          <text x="241" y={Math.max(36, 134 - saltH - waterH)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">{totalMass} g</text>

          {/* After heating bar */}
          <rect x="288" y={138 - saltH} width="42" height={saltH} rx="4" fill={salt.dryColor} stroke="var(--border)" strokeWidth="1" className="svg-bar" />
          <rect
            x="288"
            y={138 - saltH - waterH}
            width="42"
            height={waterH}
            rx="4"
            fill={heated ? 'none' : '#0ea5e9'}
            opacity={heated ? 0.65 : 0.28}
            stroke="#0ea5e9"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            className="svg-bar"
          />
          <text x="309" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">หลังเผา</text>
          <text x="309" y={Math.max(36, 134 - saltH - waterH)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={heated ? '#0ea5e9' : 'var(--text-muted)'}>
            {heated ? `-${waterMass}g` : `${totalMass}g`}
          </text>

          {/* Legend pill */}
          <rect x="206" y="158" width="138" height="15" rx="7.5" fill={mainAccent} />
          <text x="275" y="169" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">
            n(H₂O)/n(เกลือ) = {ratioX.toFixed(0)}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>จำนวนน้ำผลึก (x ในสูตร {salt.saltFormula}·xH₂O)</span>
          <span style={{ color: mainAccent }}>x = {xVal}</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          step="1"
          value={xVal}
          onChange={(e) => setXVal(Number(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สูตรสารประกอบไฮเดรต</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{salt.saltFormula}·{xVal}H₂O</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">มวลน้ำที่หายไป (18x)</div>
          <div className="lab-readout-v" style={{ color: '#0ea5e9' }}>{waterMass} g ({pctWater.toFixed(1)}%)</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เกลือแห้งเหลือ ({salt.saltFormula})</div>
          <div className="lab-readout-v">{salt.saltMw} g (1 mol)</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราส่วนโมล n(H₂O)/n(เกลือ)</div>
          <div className="lab-readout-v">{nWater.toFixed(0)} ÷ {nSalt} = {ratioX.toFixed(0)}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        {salt.desc} — มวลที่หายไปหลังเผาคือ "น้ำ (H₂O)" เสมอ ส่วนสูตรการเผาไหม้สารอินทรีย์ใช้ g(C) = (12/44)g(CO₂), g(H) = (2/18)g(H₂O) และ g(O) = gสาร − g(C) − g(H)
      </div>
    </div>
  );
}

/* =========================================================
   5. cs-1: สภาพละลายได้ & หน่วย %/ppm/ppb
   ========================================================= */
function solubilityAtTemp(T) {
  return 15 + 0.45 * T + 0.008 * T * T;
}

function Cs1Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [soluteG, setSoluteG] = useState(36);
  const [tempC, setTempC] = useState(40);
  const [volMl, setVolMl] = useState(100);

  const satG = solubilityAtTemp(tempC);
  const diff = soluteG - satG;
  const dissolvedG = Math.min(soluteG, satG);
  const precipG = Math.max(0, soluteG - satG);

  let status = 'อิ่มตัว';
  let statusColor = '#f59e0b';
  if (diff < -1.5) {
    status = 'ไม่อิ่มตัว';
    statusColor = '#0ea5e9';
  } else if (diff > 1.5) {
    status = 'ตกผลึก';
    statusColor = '#e24c5b';
  }

  const solMass = dissolvedG + 100; // dissolved + 100 g water
  const pctWW = solMass > 0 ? (dissolvedG / solMass) * 100 : 0;
  const pctWV = volMl > 0 ? (dissolvedG / volMl) * 100 : 0;
  const ppm = solMass > 0 ? (dissolvedG / solMass) * 1e6 : 0;

  // Plot coords
  const px = (t) => 46 + ((t - 10) / 80) * 282;
  const py = (g) => 140 - (clamp(g, 0, 130) / 130) * 106;

  const curvePts = [];
  for (let t = 10; t <= 90; t += 2) {
    curvePts.push(`${px(t).toFixed(1)},${py(solubilityAtTemp(t)).toFixed(1)}`);
  }
  const curvePath = `M ${curvePts.join(' L ')}`;
  const areaPath = `${curvePath} L ${px(90).toFixed(1)},140 L ${px(10).toFixed(1)},140 Z`;

  const dotX = px(tempC);
  const dotY = py(soluteG);

  return (
    <div>
      <h4 className="lab-title">เส้นโค้งสภาพละลายได้ & หน่วย % / ppm</h4>
      <p className="lab-desc">ปรับมวลตัวละลาย อุณหภูมิน้ำ และปริมาตรสารละลาย (ฐานน้ำ 100 g) ดูสถานะเทียบเส้นอิ่มตัว</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="กราฟเส้นโค้งสภาพละลายได้ของของแข็งในน้ำ">
          {/* Header & Status badge */}
          <text x="46" y="18" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            เส้นโค้งสภาพละลายได้ (ฐานน้ำ 100 g)
          </text>
          <rect x="242" y="5" width="86" height="20" rx="10" fill={statusColor} />
          <text x="285" y="18.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
            {status}
          </text>

          {/* Grid lines */}
          {[0, 40, 80, 120].map((g) => (
            <g key={g}>
              <line x1="46" y1={py(g)} x2="328" y2={py(g)} stroke="var(--border)" strokeWidth="1" strokeDasharray={g === 0 ? 'none' : '3 3'} />
              <text x="40" y={py(g) + 3.5} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">{g}</text>
            </g>
          ))}
          {[10, 30, 50, 70, 90].map((t) => (
            <text key={t} x={px(t)} y="154" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{t}°C</text>
          ))}

          {/* Unsaturated shaded area */}
          <path d={areaPath} fill={mainAccent} opacity="0.14" />
          {/* Solubility curve */}
          <path d={curvePath} fill="none" stroke={mainAccent} strokeWidth="2.8" strokeLinecap="round" />

          {/* Zone labels */}
          <text x="275" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={mainAccent}>ไม่อิ่มตัว</text>
          <text x="114" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#e24c5b">ตกผลึก (เกินอิ่มตัว)</text>

          {/* Axes */}
          <line x1="46" y1="30" x2="46" y2="140" stroke="var(--text-sub)" strokeWidth="1.5" />
          <line x1="46" y1="140" x2="328" y2="140" stroke="var(--text-sub)" strokeWidth="1.5" />
          <text x="187" y="168" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-sub)">อุณหภูมิน้ำ (°C)</text>
          <text x="14" y="86" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-sub)" transform="rotate(-90 14 86)">g / น้ำ 100 g</text>

          {/* Dashed drop lines */}
          <line x1={dotX} y1={dotY} x2={dotX} y2="140" stroke={statusColor} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
          <line x1="46" y1={dotY} x2={dotX} y2={dotY} stroke={statusColor} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />

          {/* Current point */}
          <circle
            cx={dotX}
            cy={dotY}
            r="8"
            fill={statusColor}
            opacity="0.25"
            className="svg-spring"
          />
          <circle cx={dotX} cy={dotY} r="4.8" fill={statusColor} stroke="#ffffff" strokeWidth="1.8" />
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>มวลตัวละลายที่ใส่ (ในน้ำ 100 g)</span>
          <span style={{ color: statusColor }}>{soluteG} g (อิ่มตัว ≈ {satG.toFixed(1)} g)</span>
        </div>
        <input type="range" min="0" max="120" step="2" value={soluteG} onChange={(e) => setSoluteG(Number(e.target.value))} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row">
          <span>อุณหภูมิน้ำ</span>
          <span>{tempC} °C</span>
        </div>
        <input type="range" min="10" max="90" step="5" value={tempC} onChange={(e) => setTempC(Number(e.target.value))} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row">
          <span>ปริมาตรสารละลาย (สำหรับ %w/v)</span>
          <span>{volMl} mL</span>
        </div>
        <input type="range" min="50" max="250" step="10" value={volMl} onChange={(e) => setVolMl(Number(e.target.value))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สถานะสารละลาย</div>
          <div className="lab-readout-v" style={{ color: statusColor }}>
            {status}{precipG > 1.5 ? ` (${precipG.toFixed(1)} g)` : ''}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">% w/w (ส่วนที่ละลายจริง)</div>
          <div className="lab-readout-v">{pctWW.toFixed(1)}% w/w</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">% w/v (ต่อปริมาตร {volMl} mL)</div>
          <div className="lab-readout-v">{pctWV.toFixed(1)}% w/v</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความเข้มข้น (ppm)</div>
          <div className="lab-readout-v">{Math.round(ppm).toLocaleString()} ppm</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        ระวังตัวส่วน! %w/w คิดจาก "มวลสารละลาย = ตัวละลายที่ละลายได้ ({dissolvedG.toFixed(1)} g) + น้ำ 100 g = {solMass.toFixed(1)} g" ส่วน 1 ppm = 1,000 ppb (≈ mg/kg)
      </div>
    </div>
  );
}

/* =========================================================
   6. cs-2: โมลาริตี M, โมแลลิตี m & เศษส่วนโมล X
   ========================================================= */
const CS2_SOLUTES = [
  { id: 'nacl', label: 'NaCl (58.5)', name: 'NaCl', mw: 58.5, defaultG: 29 },
  { id: 'glucose', label: 'กลูโคส (180)', name: 'C₆H₁₂O₆', mw: 180, defaultG: 36 },
  { id: 'h2so4', label: 'H₂SO₄ (98)', name: 'H₂SO₄', mw: 98, defaultG: 49 },
];

function Cs2Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [soluteId, setSoluteId] = useState('glucose');
  const [massG, setMassG] = useState(36);
  const [kgSolvent, setKgSolvent] = useState(0.5);
  const [volL, setVolL] = useState(0.5);

  const solute = CS2_SOLUTES.find((s) => s.id === soluteId) || CS2_SOLUTES[0];
  const nSolute = solute.mw > 0 ? massG / solute.mw : 0;
  const nSolvent = (kgSolvent * 1000) / 18;
  const nTotal = nSolute + nSolvent;

  const molarity = volL > 0 ? nSolute / volL : 0;
  const molality = kgSolvent > 0 ? nSolute / kgSolvent : 0;
  const xSolute = nTotal > 0 ? nSolute / nTotal : 0;
  const xSolvent = nTotal > 0 ? nSolvent / nTotal : 1;

  const fillH_M = clamp((volL / 2.0) * 66, 10, 66);
  const fillH_m = clamp((kgSolvent / 2.0) * 66, 10, 66);
  const op_M = clamp(0.18 + molarity * 0.16, 0.18, 0.9);
  const op_m = clamp(0.18 + molality * 0.16, 0.18, 0.9);

  const wXSol = clamp(xSolute * 288, xSolute > 0 ? 10 : 0, 288);
  const wXSolvent = Math.max(0, 288 - wXSol);

  const handleSolute = (s) => {
    setSoluteId(s.id);
    setMassG(s.defaultG);
  };

  return (
    <div>
      <h4 className="lab-title">ตัวแปลง M vs m & เศษส่วนโมล (X)</h4>
      <p className="lab-desc">ปรับ kg ตัวทำละลาย แยกจาก L สารละลาย เพื่อเห็นความต่างระหว่างโมลาริตี (M) กับโมแลลิตี (m)</p>

      <div className="lab-pill-group">
        {CS2_SOLUTES.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`lab-pill ${soluteId === s.id ? 'active' : ''}`}
            onClick={() => handleSolute(s)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="เปรียบเทียบโมลาริตี M กับโมแลลิตี m และแถบเศษส่วนโมล">
          <defs>
            <clipPath id="cs2-xclip">
              <rect x="36" y="140" width="288" height="22" rx="7" />
            </clipPath>
          </defs>

          {/* Left Beaker: Molarity (per L solution) */}
          <text x="86" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={mainAccent}>
            โมลาริตี (M)
          </text>
          <rect
            x="40"
            y={104 - fillH_M}
            width="92"
            height={fillH_M}
            rx="6"
            fill={mainAccent}
            opacity={op_M}
            className="svg-bar"
          />
          <path d="M 38 30 L 38 98 Q 38 106 46 106 L 126 106 Q 134 106 134 98 L 134 30" fill="none" stroke="var(--text-sub)" strokeWidth="2.5" strokeLinecap="round" />
          <text x="86" y="72" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--text)">
            {molarity.toFixed(2)} M
          </text>
          <text x="86" y="118" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-muted)">
            ต่อ {volL.toFixed(1)} L สารละลาย
          </text>

          {/* Center VS */}
          <circle cx="180" cy="68" r="16" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="180" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--text-sub)">vs</text>
          <text x="180" y="96" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-muted)">n = {nSolute.toFixed(2)} mol</text>

          {/* Right Beaker: Molality (per kg solvent) */}
          <text x="274" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0ea5e9">
            โมแลลิตี (m)
          </text>
          <rect
            x="228"
            y={104 - fillH_m}
            width="92"
            height={fillH_m}
            rx="6"
            fill="#0ea5e9"
            opacity={op_m}
            className="svg-bar"
          />
          <path d="M 226 30 L 226 98 Q 226 106 234 106 L 314 106 Q 322 106 322 98 L 322 30" fill="none" stroke="var(--text-sub)" strokeWidth="2.5" strokeLinecap="round" />
          {/* Balance plate icon showing mass-based */}
          <rect x="218" y="106" width="112" height="4" rx="2" fill="var(--text-muted)" />
          <text x="274" y="72" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--text)">
            {molality.toFixed(2)} m
          </text>
          <text x="274" y="121" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-muted)">
            ต่อ {kgSolvent.toFixed(1)} kg ตัวทำละลาย
          </text>

          {/* Bottom: Mole Fraction stacked bar */}
          <text x="180" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
            เศษส่วนโมล: Xตัวละลาย ({xSolute.toFixed(4)}) + Xน้ำ ({xSolvent.toFixed(4)}) = 1.000
          </text>
          <g clipPath="url(#cs2-xclip)">
            <rect x="36" y="140" width={wXSol} height="22" fill={mainAccent} className="svg-bar" />
            <rect x={36 + wXSol} y="140" width={wXSolvent} height="22" fill="#0ea5e9" className="svg-bar" />
          </g>
          {wXSolvent >= 70 && (
            <text x={36 + wXSol + wXSolvent / 2} y="155" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
              น้ำ {xSolvent.toFixed(3)} ({nSolvent.toFixed(1)} mol)
            </text>
          )}
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>มวลตัวละลาย ({solute.name}, MW = {solute.mw})</span>
          <span style={{ color: mainAccent }}>{massG} g ({nSolute.toFixed(2)} mol)</span>
        </div>
        <input type="range" min="5" max="120" step="1" value={massG} onChange={(e) => setMassG(Number(e.target.value))} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row">
          <span>ปริมาตรสารละลาย (ตัวหารของ M)</span>
          <span style={{ color: mainAccent }}>{volL.toFixed(1)} L</span>
        </div>
        <input type="range" min="0.2" max="2.0" step="0.1" value={volL} onChange={(e) => setVolL(Number(e.target.value))} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row">
          <span>มวลตัวทำละลาย/น้ำ (ตัวหารของ m)</span>
          <span style={{ color: '#0ea5e9' }}>{kgSolvent.toFixed(1)} kg</span>
        </div>
        <input type="range" min="0.2" max="2.0" step="0.1" value={kgSolvent} onChange={(e) => setKgSolvent(Number(e.target.value))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">โมลาริตี (M = n / L)</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{molarity.toFixed(2)} mol/L</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">โมแลลิตี (m = n / kg น้ำ)</div>
          <div className="lab-readout-v" style={{ color: '#0ea5e9' }}>{molality.toFixed(2)} mol/kg</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">X ตัวละลาย ({solute.name})</div>
          <div className="lab-readout-v">{xSolute.toFixed(4)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">X ตัวทำละลาย (น้ำ)</div>
          <div className="lab-readout-v">{xSolvent.toFixed(4)}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        ข้อสอบชอบหลอกตัวส่วน! <strong>M</strong> หารด้วยปริมาตรสารละลายรวม (L) ซึ่งเปลี่ยนตามอุณหภูมิ แต่ <strong>m</strong> หารด้วยมวลตัวทำละลายอย่างเดียว (kg) ไม่ขึ้นกับอุณหภูมิ
      </div>
    </div>
  );
}

/* =========================================================
   7. cs-3: การเตรียมและผสมสารละลาย 2 ขวด
   ========================================================= */
function Cs3Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [c1, setC1] = useState(2.0);
  const [v1, setV1] = useState(150);
  const [c2, setC2] = useState(0.5);
  const [v2, setV2] = useState(100);

  const vMix = v1 + v2;
  const mol1 = (c1 * v1) / 1000;
  const mol2 = (c2 * v2) / 1000;
  const cMix = vMix > 0 ? (c1 * v1 + c2 * v2) / vMix : 0;

  const opA = clamp(0.16 + c1 / 7.5, 0.16, 0.92);
  const opB = c2 === 0 ? 0.25 : clamp(0.16 + c2 / 7.5, 0.16, 0.92);
  const colorB = c2 === 0 ? '#38bdf8' : '#0ea5e9';
  const opMix = clamp(0.16 + cMix / 7.5, 0.16, 0.92);

  const hA = clamp((v1 / 300) * 40, 8, 40);
  const hB = clamp((v2 / 300) * 40, 8, 40);
  const hMix = clamp((vMix / 600) * 54, 10, 54);

  return (
    <div>
      <h4 className="lab-title">เครื่องผสมสารละลาย 2 ขวด (C₁V₁ + C₂V₂)</h4>
      <p className="lab-desc">ลองตั้ง C₂ = 0 เพื่อจำลองการเติมน้ำกลั่นผสมด้วย แล้วสังเกต Vรวม และ Cรวม</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="การเทผสมสารละลายจากขวด A และขวด B ลงขวดผสมกลาง">
          {/* Bottle A (tilted pouring right) */}
          <g transform="translate(64, 54) rotate(18)">
            <rect x="-22" y={20 - hA} width="44" height={hA} rx="5" fill={mainAccent} opacity={opA} className="svg-bar" />
            <path d="M -22 -20 L -22 18 Q -22 24 -16 24 L 16 24 Q 22 24 22 18 L 22 -20" fill="none" stroke="var(--text-sub)" strokeWidth="2.2" />
            <rect x="-10" y="-28" width="20" height="8" rx="2" fill="none" stroke="var(--text-sub)" strokeWidth="2" />
          </g>
          <text x="58" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill={mainAccent}>
            ขวด A: {c1.toFixed(1)} M
          </text>
          <text x="58" y="102" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-muted)">
            {v1} mL
          </text>

          {/* Stream A */}
          <path d="M 88 46 Q 144 48 160 108" fill="none" stroke={mainAccent} strokeWidth={clamp(2 + v1 / 100, 2, 5)} strokeDasharray="7 5" opacity={opA + 0.08} strokeLinecap="round" />

          {/* Bottle B (tilted pouring left) */}
          <g transform="translate(296, 54) rotate(-18)">
            <rect x="-22" y={20 - hB} width="44" height={hB} rx="5" fill={colorB} opacity={opB} className="svg-bar" />
            <path d="M -22 -20 L -22 18 Q -22 24 -16 24 L 16 24 Q 22 24 22 18 L 22 -20" fill="none" stroke="var(--text-sub)" strokeWidth="2.2" />
            <rect x="-10" y="-28" width="20" height="8" rx="2" fill="none" stroke="var(--text-sub)" strokeWidth="2" />
          </g>
          <text x="302" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill={colorB}>
            {c2 === 0 ? 'น้ำกลั่น: 0 M' : `ขวด B: ${c2.toFixed(1)} M`}
          </text>
          <text x="302" y="102" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-muted)">
            {v2} mL
          </text>

          {/* Stream B */}
          <path d="M 272 46 Q 216 48 200 108" fill="none" stroke={colorB} strokeWidth={clamp(2 + v2 / 100, 2, 5)} strokeDasharray="7 5" opacity={opB + 0.15} strokeLinecap="round" />

          {/* Center Mixing Flask */}
          <rect
            x="128"
            y={154 - hMix}
            width="104"
            height={hMix}
            rx="10"
            fill={mainAccent}
            opacity={opMix}
            className="svg-bar"
          />
          <path d="M 126 92 L 126 146 Q 126 156 136 156 L 224 156 Q 234 156 234 146 L 234 92" fill="none" stroke="var(--text-sub)" strokeWidth="2.8" strokeLinecap="round" />

          {/* Center Result Badge */}
          <rect x="132" y="114" width="96" height="28" rx="14" fill={mainAccent} />
          <text x="180" y="128" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
            {cMix.toFixed(2)} M
          </text>
          <text x="180" y="139" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#ffffff">
            รวม {vMix} mL
          </text>

          <text x="180" y="170" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-sub)">
            โมลรวม = {(mol1 + mol2).toFixed(3)} mol
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ขวด A: C₁ และ V₁</span>
          <span style={{ color: mainAccent }}>{c1.toFixed(1)} M • {v1} mL</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <input type="range" min="0.5" max="6" step="0.5" value={c1} onChange={(e) => setC1(Number(e.target.value))} className="range-input" aria-label="ความเข้มข้นขวด A" />
          <input type="range" min="50" max="300" step="25" value={v1} onChange={(e) => setV1(Number(e.target.value))} className="range-input" aria-label="ปริมาตรขวด A" />
        </div>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ขวด B: C₂ (0 = น้ำ) และ V₂</span>
          <span style={{ color: '#0ea5e9' }}>{c2.toFixed(1)} M • {v2} mL</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <input type="range" min="0" max="6" step="0.5" value={c2} onChange={(e) => setC2(Number(e.target.value))} className="range-input" aria-label="ความเข้มข้นขวด B" />
          <input type="range" min="50" max="300" step="25" value={v2} onChange={(e) => setV2(Number(e.target.value))} className="range-input" aria-label="ปริมาตรขวด B" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ความเข้มข้นรวม (Cรวม)</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{cMix.toFixed(2)} M</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ปริมาตรรวม (V₁ + V₂)</div>
          <div className="lab-readout-v">{vMix} mL</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">โมลขวด A (C₁V₁)</div>
          <div className="lab-readout-v">{mol1.toFixed(3)} mol</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">โมลขวด B (C₂V₂)</div>
          <div className="lab-readout-v">{mol2.toFixed(3)} mol</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        Cรวม = ({c1.toFixed(1)}×{v1} + {c2.toFixed(1)}×{v2}) ÷ ({v1} + {v2}) = <strong>{cMix.toFixed(2)} M</strong> — หากเติมน้ำกลั่น (C₂ = 0) โมลเพิ่มเป็น 0 แต่ยังต้องบวก V₂ ใน Vรวมเสมอ!
      </div>
    </div>
  );
}

/* =========================================================
   8. cs-4: สมบัติคอลลิเกทีฟ ΔTb, ΔTf
   ========================================================= */
function Cs4Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [molality, setMolality] = useState(1.0);

  const Kb = 0.51;
  const Kf = 1.86;
  const dTb = Kb * molality;
  const dTf = Kf * molality;
  const tb = 100 + dTb;
  const tf = 0 - dTf;
  const liquidRange = tb - tf;

  // Dual zoomed thermometers: Tf (-10..+1°C) and Tb (99..103°C)
  // Tube inner height from y=34 (top) to y=128 (base above bulb)
  const tfPureY = 44; // 0°C
  const tfSolY = clamp(44 + (dTf / 10) * 80, 44, 124); // drops down as dTf grows

  const tbPureY = 108; // 100°C
  const tbSolY = clamp(108 - (dTb / 3) * 72, 36, 108); // rises up as dTb grows

  return (
    <div>
      <h4 className="lab-title">เทอร์โมมิเตอร์คู่: สมบัติคอลลิเกทีฟ (ΔTb, ΔTf)</h4>
      <p className="lab-desc">ปรับโมแลลิตี (m) ของตัวละลายไม่แตกตัวในน้ำ (Kb = 0.51, Kf = 1.86) สังเกตช่วงของเหลวขยายกว้างขึ้น</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="เทอร์โมมิเตอร์คู่เปรียบเทียบจุดเยือกแข็งและจุดเดือดของน้ำกับสารละลาย">
          {/* Left Panel: Freezing Point (Tf) */}
          <text x="72" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0ea5e9">
            จุดเยือกแข็ง (Tf ลดลง)
          </text>
          <text x="72" y="28" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
            สเกลขยาย -10°C ถึง 0°C
          </text>

          {/* 0°C ref line */}
          <line x1="28" y1={tfPureY} x2="116" y2={tfPureY} stroke="#0ea5e9" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
          <text x="24" y={tfPureY + 3} textAnchor="end" fontSize="9" fontWeight="700" fill="#0ea5e9">0°</text>

          {/* Pure Water Tf tube */}
          <rect x="46" y="34" width="16" height="96" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.5" />
          <rect x="48" y={tfPureY} width="12" height={130 - tfPureY} rx="5" fill="#94a3b8" opacity="0.55" />
          <circle cx="54" cy="136" r="11" fill="#94a3b8" />
          <text x="54" y="161" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-muted)">น้ำ</text>

          {/* Solution Tf tube */}
          <rect x="82" y="34" width="16" height="96" rx="8" fill="var(--glass-soft-bg)" stroke="#0ea5e9" strokeWidth="1.5" />
          <rect x="84" y={tfSolY} width="12" height={130 - tfSolY} rx="5" fill="#0ea5e9" className="svg-bar" />
          <circle cx="90" cy="136" r="11" fill="#0ea5e9" />
          <text x="90" y="161" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0ea5e9">ส.ล.</text>
          <text x="132" y={clamp(tfSolY + 3, 46, 126)} textAnchor="end" fontSize="8.2" fontWeight="800" fill="#0ea5e9">
            {tf.toFixed(2)}°
          </text>

          {/* Center Widened Range Badge */}
          <rect x="136" y="64" width="88" height="50" rx="14" fill={mainAccent} />
          <text x="180" y="81" textAnchor="middle" fontSize="9" fontWeight="600" fill="#ffffff">
            ช่วงของเหลวขยาย
          </text>
          <text x="180" y="99" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">
            +{(dTb + dTf).toFixed(2)} °C
          </text>
          <text x="180" y="130" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-sub)">
            ← แข็งยาก • เดือดยาก →
          </text>

          {/* Right Panel: Boiling Point (Tb) */}
          <text x="288" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ef4444">
            จุดเดือด (Tb สูงขึ้น)
          </text>
          <text x="288" y="28" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
            สเกลขยาย 100°C ถึง 103°C
          </text>

          {/* 100°C ref line */}
          <line x1="258" y1={tbPureY} x2="320" y2={tbPureY} stroke="#ef4444" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
          <text x="255" y={tbPureY + 3} textAnchor="end" fontSize="8.2" fontWeight="700" fill="#ef4444">100°</text>

          {/* Pure Water Tb tube */}
          <rect x="262" y="34" width="16" height="96" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.5" />
          <rect x="264" y={tbPureY} width="12" height={130 - tbPureY} rx="5" fill="#94a3b8" opacity="0.55" />
          <circle cx="270" cy="136" r="11" fill="#94a3b8" />
          <text x="270" y="161" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-muted)">น้ำ</text>

          {/* Solution Tb tube */}
          <rect x="298" y="34" width="16" height="96" rx="8" fill="var(--glass-soft-bg)" stroke="#ef4444" strokeWidth="1.5" />
          <rect x="300" y={tbSolY} width="12" height={130 - tbSolY} rx="5" fill="#ef4444" className="svg-bar" />
          <circle cx="306" cy="136" r="11" fill="#ef4444" />
          <text x="306" y="161" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ef4444">ส.ล.</text>
          <text x="318" y={clamp(tbSolY + 3, 40, 108)} fontSize="8.2" fontWeight="800" fill="#ef4444">
            {tb.toFixed(2)}°
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ความเข้มข้นโมแลลิตี (m, สารไม่แตกตัว เช่น กลูโคส)</span>
          <span style={{ color: mainAccent }}>{molality.toFixed(1)} mol/kg</span>
        </div>
        <input type="range" min="0" max="5" step="0.2" value={molality} onChange={(e) => setMolality(Number(e.target.value))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">จุดเดือด (Tb = 100 + 0.51m)</div>
          <div className="lab-readout-v" style={{ color: '#ef4444' }}>{tb.toFixed(2)} °C</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดเยือกแข็ง (Tf = 0 − 1.86m)</div>
          <div className="lab-readout-v" style={{ color: '#0ea5e9' }}>{tf.toFixed(2)} °C</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ค่าที่เปลี่ยนไป (ΔTb / ΔTf)</div>
          <div className="lab-readout-v">+{dTb.toFixed(2)} / −{dTf.toFixed(2)} °C</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ช่วงสถานะของเหลว</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{liquidRange.toFixed(2)} °C</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        ระวัง! จุดเยือกแข็งต้องเอา ΔTf ไป <strong>ลบ</strong> ออกจาก Tf° (0 − 1.86m) เสมอ และถ้าเป็นอิเล็กโทรไลต์ (เช่น NaCl แตก 2 ไอออน, CaCl₂ แตก 3 ไอออน) จุดเดือด-เยือกแข็งจะเปลี่ยนมากกว่าสารไม่แตกตัว!
      </div>
    </div>
  );
}

/* =========================================================
   9. cst-1: ดุลสมการเคมี & กฎทรงมวล
   ========================================================= */
const BALANCE_EQUATIONS = [
  {
    id: 'h2o',
    label: 'H₂+O₂→H₂O',
    reactants: [
      { formula: 'H₂', atoms: { H: 2 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [{ formula: 'H₂O', atoms: { H: 2, O: 1 } }],
    elements: ['H', 'O'],
  },
  {
    id: 'nh3',
    label: 'N₂+H₂→NH₃',
    reactants: [
      { formula: 'N₂', atoms: { N: 2 } },
      { formula: 'H₂', atoms: { H: 2 } },
    ],
    products: [{ formula: 'NH₃', atoms: { N: 1, H: 3 } }],
    elements: ['N', 'H'],
  },
  {
    id: 'fe2o3',
    label: 'Fe+O₂→Fe₂O₃',
    reactants: [
      { formula: 'Fe', atoms: { Fe: 1 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [{ formula: 'Fe₂O₃', atoms: { Fe: 2, O: 3 } }],
    elements: ['Fe', 'O'],
  },
  {
    id: 'c3h8',
    label: 'C₃H₈+O₂→CO₂+H₂O',
    reactants: [
      { formula: 'C₃H₈', atoms: { C: 3, H: 8 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [
      { formula: 'CO₂', atoms: { C: 1, O: 2 } },
      { formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    elements: ['C', 'H', 'O'],
  },
];

function Cst1Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [eqId, setEqId] = useState('h2o');
  const [coeffs, setCoeffs] = useState([1, 1, 1]);

  const eq = BALANCE_EQUATIONS.find((e) => e.id === eqId) || BALANCE_EQUATIONS[0];
  const rLen = eq.reactants.length;
  const totalTerms = rLen + eq.products.length;

  const selectEq = (nextEq) => {
    setEqId(nextEq.id);
    setCoeffs(new Array(nextEq.reactants.length + nextEq.products.length).fill(1));
  };

  const stepCoeff = (idx, delta) => {
    setCoeffs((prev) => {
      const copy = [...prev];
      copy[idx] = clamp((copy[idx] || 1) + delta, 1, 8);
      return copy;
    });
  };

  const leftCounts = {};
  const rightCounts = {};
  eq.elements.forEach((el) => {
    leftCounts[el] = 0;
    rightCounts[el] = 0;
  });

  eq.reactants.forEach((sp, i) => {
    const k = coeffs[i] || 1;
    Object.entries(sp.atoms).forEach(([el, cnt]) => {
      leftCounts[el] += cnt * k;
    });
  });

  eq.products.forEach((sp, i) => {
    const k = coeffs[rLen + i] || 1;
    Object.entries(sp.atoms).forEach(([el, cnt]) => {
      rightCounts[el] += cnt * k;
    });
  });

  const leftTotal = Object.values(leftCounts).reduce((a, b) => a + b, 0);
  const rightTotal = Object.values(rightCounts).reduce((a, b) => a + b, 0);
  const isBalanced = eq.elements.every((el) => leftCounts[el] === rightCounts[el]);
  const commonGcd = gcdList(coeffs.slice(0, totalTerms));
  const tiltDeg = isBalanced ? 0 : clamp((rightTotal - leftTotal) * 1.8, -8, 8);

  const btnStyle = {
    width: 24,
    height: 24,
    borderRadius: 999,
    border: '1px solid var(--border)',
    background: 'var(--glass-soft-bg)',
    color: 'var(--text)',
    fontWeight: 800,
    fontSize: '0.88rem',
    cursor: 'pointer',
    lineHeight: 1,
    padding: 0,
  };

  return (
    <div>
      <h4 className="lab-title">เกมดุลสมการเคมี & ตาชั่งกฎทรงมวล</h4>
      <p className="lab-desc">กดปุ่ม − / + ปรับเลขสัมประสิทธิ์ด้านหน้า จนจำนวนอะตอมทุกธาตุทั้งสองฝั่งเท่ากัน</p>

      <div className="lab-pill-group">
        {BALANCE_EQUATIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${eqId === item.id ? 'active' : ''}`}
            onClick={() => selectEq(item)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Inline coefficient steppers */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px 5px',
          marginBottom: 10,
          padding: '8px 6px',
          borderRadius: 14,
          background: 'var(--glass-soft-bg)',
          border: '1px solid var(--border)',
        }}
      >
        {[...eq.reactants, ...eq.products].map((sp, idx) => (
          <React.Fragment key={`${eq.id}-${sp.formula}-${idx}`}>
            {idx === rLen && (
              <span style={{ fontWeight: 800, color: mainAccent, padding: '0 2px' }}>→</span>
            )}
            {idx > 0 && idx !== rLen && (
              <span style={{ fontWeight: 700, color: 'var(--text-muted)' }}>+</span>
            )}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              <button type="button" style={btnStyle} onClick={() => stepCoeff(idx, -1)} aria-label={`ลด ${sp.formula}`}>−</button>
              <span style={{ fontWeight: 800, fontSize: '0.92rem', color: isBalanced ? '#10b981' : 'var(--text)' }}>
                {coeffs[idx] || 1}
              </span>
              <button type="button" style={btnStyle} onClick={() => stepCoeff(idx, 1)} aria-label={`เพิ่ม ${sp.formula}`}>+</button>
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-sub)', marginLeft: 1 }}>
                {sp.formula}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="ตาชั่งตรวจสอบจำนวนอะตอมสองฝั่งสมการ">
          {/* Status banner */}
          <rect
            x="66"
            y="10"
            width="228"
            height="24"
            rx="12"
            fill={isBalanced ? '#10b981' : '#f59e0b'}
          />
          <text x="180" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            {isBalanced
              ? commonGcd === 1
                ? '✓ ดุลสมการสมบูรณ์ (กฎทรงมวล!)'
                : `✓ ดุลแล้ว (หาร ${commonGcd} เป็นอย่างต่ำได้อีก)`
              : '⚖ ยังไม่ดุล — ปรับเลขด้านหน้า'}
          </text>

          {/* Ground & Fulcrum */}
          <line x1="126" y1="158" x2="234" y2="158" stroke="var(--border)" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="180,122 158,158 202,158" fill={isBalanced ? '#10b981' : 'var(--text-muted)'} style={{ transition: 'fill 0.35s ease' }} />

          {/* Tilting beam + pans */}
          <g
            style={{
              transform: `rotate(${tiltDeg}deg)`,
              transformOrigin: '180px 122px',
              transition: 'transform 0.44s cubic-bezier(0.34, 1.45, 0.64, 1)',
            }}
          >
            <rect x="52" y="118" width="256" height="8" rx="4" fill={isBalanced ? '#10b981' : 'var(--text-sub)'} />

            {/* Left Pan */}
            <rect x="44" y="110" width="96" height="8" rx="4" fill={isBalanced ? '#10b981' : '#0ea5e9'} />
            <text x="92" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
              สารตั้งต้น ({leftTotal})
            </text>
            {eq.elements.map((el, i) => {
              const ok = leftCounts[el] === rightCounts[el];
              const y = 91 - i * 19;
              return (
                <g key={`L-${el}`}>
                  <rect x="58" y={y} width="68" height="17" rx="8.5" fill={ok ? '#10b981' : '#e24c5b'} />
                  <text x="92" y={y + 12} textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                    {el} = {leftCounts[el]}
                  </text>
                </g>
              );
            })}

            {/* Right Pan */}
            <rect x="220" y="110" width="96" height="8" rx="4" fill={isBalanced ? '#10b981' : '#f59e0b'} />
            <text x="268" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
              ผลิตภัณฑ์ ({rightTotal})
            </text>
            {eq.elements.map((el, i) => {
              const ok = leftCounts[el] === rightCounts[el];
              const y = 91 - i * 19;
              return (
                <g key={`R-${el}`}>
                  <rect x="234" y={y} width="68" height="17" rx="8.5" fill={ok ? '#10b981' : '#e24c5b'} />
                  <text x="268" y={y + 12} textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                    {el} = {rightCounts[el]}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สถานะสมการ</div>
          <div className="lab-readout-v" style={{ color: isBalanced ? 'var(--success)' : 'var(--warning)' }}>
            {isBalanced ? 'ดุลแล้ว ✓' : 'ยังไม่ดุล'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลรวมเลขสัมประสิทธิ์</div>
          <div className="lab-readout-v">{coeffs.slice(0, totalTerms).reduce((a, b) => a + b, 0)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อะตอมฝั่งซ้าย (สารตั้งต้น)</div>
          <div className="lab-readout-v">{eq.elements.map((el) => `${el}:${leftCounts[el]}`).join(' ')}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อะตอมฝั่งขวา (ผลิตภัณฑ์)</div>
          <div className="lab-readout-v">{eq.elements.map((el) => `${el}:${rightCounts[el]}`).join(' ')}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        หลักดุลสมการ: ห้ามแก้เลขห้อยในสูตรเคมีเด็ดขาด! เติมเฉพาะเลขสัมประสิทธิ์ด้านหน้า โดยไล่ลำดับ <strong>โลหะ → อโลหะอื่น → H → O สุดท้าย</strong>
      </div>
    </div>
  );
}

/* =========================================================
   10. cst-2: อัตราส่วนปริมาตรแก๊ส เกย์-ลูสแซก & STP
   ========================================================= */
const GAY_LUSSAC_RXNS = [
  {
    id: 'nh3',
    label: 'N₂ + 3H₂ → 2NH₃',
    condition: 'ที่ T, P คงที่ (STP ใช้ 22.4 L/mol ได้)',
    isSTPValid: true,
    items: [
      { role: 'สารตั้งต้น 1', formula: 'N₂(g)', coef: 1, color: '#6366f1' },
      { role: 'สารตั้งต้น 2', formula: 'H₂(g)', coef: 3, color: '#0ea5e9' },
      { role: 'ผลิตภัณฑ์', formula: 'NH₃(g)', coef: 2, color: '#10b981' },
    ],
    maxScale: 15,
  },
  {
    id: 'h2o',
    label: '2H₂ + O₂ → 2H₂O(g) (>100°C)',
    condition: 'ที่ >100°C เพื่อให้น้ำเป็นไอน้ำ (g)',
    isSTPValid: false,
    items: [
      { role: 'สารตั้งต้น 1', formula: 'H₂(g)', coef: 2, color: '#0ea5e9' },
      { role: 'สารตั้งต้น 2', formula: 'O₂(g)', coef: 1, color: '#ef4444' },
      { role: 'ผลิตภัณฑ์', formula: 'H₂O(g)', coef: 2, color: '#10b981' },
    ],
    maxScale: 10,
  },
];

function Cst2Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [rxnId, setRxnId] = useState('nh3');
  const [unitV, setUnitV] = useState(2);

  const rxn = GAY_LUSSAC_RXNS.find((r) => r.id === rxnId) || GAY_LUSSAC_RXNS[0];
  const vols = rxn.items.map((it) => it.coef * unitV);

  return (
    <div>
      <h4 className="lab-title">กระบอกฉีดแก๊ส เกย์-ลูสแซก & STP</h4>
      <p className="lab-desc">ปรับปริมาตรฐาน 1 ส่วน ดูลูกสูบกระบอกแก๊สขยับเป็นอัตราส่วนจำนวนเต็มตรงตามเลขดุล</p>

      <div className="lab-pill-group">
        {GAY_LUSSAC_RXNS.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`lab-pill ${rxnId === r.id ? 'active' : ''}`}
            onClick={() => setRxnId(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="กระบอกฉีดแก๊สแสดงอัตราส่วนปริมาตรตามกฎเกย์-ลูสแซก">
          <text x="180" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            {rxn.condition}
          </text>

          {rxn.items.map((it, idx) => {
            const v = vols[idx];
            const barW = clamp((v / rxn.maxScale) * 196, 8, 196);
            const y = 34 + idx * 45;
            return (
              <g key={it.formula}>
                {/* Label left */}
                <text x="74" y={y + 13} textAnchor="end" fontSize="11.5" fontWeight="800" fill={it.color}>
                  {it.coef === 1 ? '' : it.coef}{it.formula}
                </text>
                <text x="74" y={y + 25} textAnchor="end" fontSize="8.8" fontWeight="600" fill="var(--text-muted)">
                  {it.role}
                </text>

                {/* Syringe nozzle & barrel */}
                <line x1="80" y1={y + 14} x2="88" y2={y + 14} stroke="var(--text-sub)" strokeWidth="3" strokeLinecap="round" />
                <rect x="88" y={y + 1} width="204" height="26" rx="5" fill="var(--glass-soft-bg)" stroke="var(--text-sub)" strokeWidth="1.8" />

                {/* Gas volume inside syringe */}
                <rect
                  x="90"
                  y={y + 3}
                  width={barW}
                  height="22"
                  rx="3.5"
                  fill={it.color}
                  opacity="0.82"
                  className="svg-bar"
                />

                {/* Plunger head & rod */}
                <rect x={90 + barW} y={y + 2} width="6" height="24" rx="2" fill="var(--text-sub)" />
                <line x1={96 + barW} y1={y + 14} x2={Math.max(96 + barW, Math.min(295, 114 + barW))} y2={y + 14} stroke="var(--text-muted)" strokeWidth="3.5" strokeLinecap="round" />

                {/* Volume readout badge right */}
                <rect x="298" y={y + 3} width="52" height="22" rx="11" fill={it.color} />
                <text x="324" y={y + 18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                  {v} L
                </text>
              </g>
            );
          })}

          <text x="180" y="168" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={mainAccent}>
            อัตราส่วนปริมาตร = {vols.join(' : ')} L  (= {rxn.items.map((it) => it.coef).join(' : ')}!)
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ตัวคูณปริมาตรแก๊ส (1 ส่วนของเลขดุล)</span>
          <span style={{ color: mainAccent }}>{unitV} L ต่อ 1 ส่วน</span>
        </div>
        <input type="range" min="1" max="5" step="0.5" value={unitV} onChange={(e) => setUnitV(Number(e.target.value))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{rxn.items[0].formula}</div>
          <div className="lab-readout-v" style={{ color: rxn.items[0].color }}>{vols[0]} L</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{rxn.items[1].formula}</div>
          <div className="lab-readout-v" style={{ color: rxn.items[1].color }}>{vols[1]} L</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลิตภัณฑ์ {rxn.items[2].formula}</div>
          <div className="lab-readout-v" style={{ color: rxn.items[2].color }}>{vols[2]} L</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{rxn.isSTPValid ? 'โมลผลิตภัณฑ์ (V ÷ 22.4)' : 'หมายเหตุภาวะแก๊ส'}</div>
          <div className="lab-readout-v">
            {rxn.isSTPValid ? `${(vols[2] / 22.4).toFixed(2)} mol` : 'T > 100°C (ไม่ใช่ STP!)'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        กฎเกย์-ลูสแซก: เทียบปริมาตรตรงกับเลขดุลได้เฉพาะ <strong>แก๊ส (g) ที่ T, P เดียวกันเท่านั้น</strong> — กรณี H₂O(g) ต้องเกิดที่ &gt;100°C เพราะที่ STP (0°C) น้ำเป็นของเหลว!
      </div>
    </div>
  );
}

/* =========================================================
   11. cst-3: สารเหลือ & กราฟการเปลี่ยนแปลงโมล
   ========================================================= */
function Cst3Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [initH2, setInitH2] = useState(6);
  const [initO2, setInitO2] = useState(2);
  const [progress, setProgress] = useState(50);

  const roundsH2 = initH2 / 2;
  const roundsO2 = initO2 / 1;
  const maxRounds = Math.min(roundsH2, roundsO2);
  const curRounds = maxRounds * (progress / 100);

  const curH2 = Math.max(0, initH2 - 2 * curRounds);
  const curO2 = Math.max(0, initO2 - 1 * curRounds);
  const curH2O = 2 * curRounds;

  const endH2 = Math.max(0, initH2 - 2 * maxRounds);
  const endO2 = Math.max(0, initO2 - 1 * maxRounds);
  const endH2O = 2 * maxRounds;

  const limitingLabel =
    Math.abs(roundsH2 - roundsO2) < 0.001
      ? 'หมดพอดีทั้งคู่'
      : roundsH2 < roundsO2
      ? 'H₂ หมดก่อน'
      : 'O₂ หมดก่อน';

  const maxScale = Math.max(initH2, initO2, endH2O, 2);

  // Left Bar Chart coords (baseline y=138, maxH=92)
  const bH = (val) => clamp((val / maxScale) * 90, 0, 90);

  // Right Line Chart coords (x=212..342, y=38..138)
  const gx = (p) => 212 + (p / 100) * 130;
  const gy = (val) => 138 - (clamp(val, 0, maxScale) / maxScale) * 94;

  return (
    <div>
      <h4 className="lab-title">กราฟการเปลี่ยนแปลงโมล (2H₂ + O₂ → 2H₂O)</h4>
      <p className="lab-desc">ลากแถบความคืบหน้า 0% → 100% ดูสารกำหนดปริมาณลดแตะ 0 ขณะที่สารเหลือค้างอยู่</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="กราฟแท่งและกราฟเส้นแสดงโมลสารตั้งต้นและผลิตภัณฑ์ตามความคืบหน้าปฏิกิริยา">
          {/* Left: Live Bars */}
          <text x="98" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            โมล ณ {progress}% ({limitingLabel})
          </text>
          <line x1="18" y1="138" x2="178" y2="138" stroke="var(--text-sub)" strokeWidth="1.5" />

          {/* H2 bar + initial ghost */}
          <rect x="28" y={138 - bH(initH2)} width="32" height={bH(initH2)} rx="4" fill="none" stroke="#0ea5e9" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.55" />
          <rect x="28" y={138 - bH(curH2)} width="32" height={bH(curH2)} rx="4" fill="#0ea5e9" className="svg-bar" />
          <text x="44" y={Math.max(30, 133 - bH(curH2))} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0ea5e9">{curH2.toFixed(1)}</text>
          <text x="44" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">H₂</text>

          {/* O2 bar + initial ghost */}
          <rect x="82" y={138 - bH(initO2)} width="32" height={bH(initO2)} rx="4" fill="none" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.55" />
          <rect x="82" y={138 - bH(curO2)} width="32" height={bH(curO2)} rx="4" fill="#ef4444" className="svg-bar" />
          <text x="98" y={Math.max(30, 133 - bH(curO2))} textAnchor="middle" fontSize="10" fontWeight="700" fill="#ef4444">{curO2.toFixed(1)}</text>
          <text x="98" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">O₂</text>

          {/* H2O product bar */}
          <rect x="136" y={138 - bH(curH2O)} width="32" height={bH(curH2O)} rx="4" fill={mainAccent} className="svg-bar" />
          <text x="152" y={Math.max(30, 133 - bH(curH2O))} textAnchor="middle" fontSize="10" fontWeight="700" fill={mainAccent}>{curH2O.toFixed(1)}</text>
          <text x="152" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">H₂O</text>

          {/* Right: Progress Line Chart */}
          <text x="277" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            กราฟโมล vs ความคืบหน้า
          </text>
          <rect x="212" y="38" width="130" height="100" fill="var(--glass-soft-bg)" rx="4" />
          <line x1="212" y1="38" x2="212" y2="138" stroke="var(--text-sub)" strokeWidth="1.2" />
          <line x1="212" y1="138" x2="342" y2="138" stroke="var(--text-sub)" strokeWidth="1.2" />
          <text x="208" y="42" textAnchor="end" fontSize="8.5" fill="var(--text-muted)">{maxScale.toFixed(0)}</text>
          <text x="208" y="140" textAnchor="end" fontSize="8.5" fill="var(--text-muted)">0</text>
          <text x="212" y="151" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">0%</text>
          <text x="342" y="151" textAnchor="end" fontSize="8.5" fill="var(--text-muted)">100%</text>

          {/* Lines */}
          <line x1={gx(0)} y1={gy(initH2)} x2={gx(100)} y2={gy(endH2)} stroke="#0ea5e9" strokeWidth="2.2" />
          <line x1={gx(0)} y1={gy(initO2)} x2={gx(100)} y2={gy(endO2)} stroke="#ef4444" strokeWidth="2.2" />
          <line x1={gx(0)} y1={gy(0)} x2={gx(100)} y2={gy(endH2O)} stroke={mainAccent} strokeWidth="2.4" />

          {/* Cursor */}
          <line x1={gx(progress)} y1="38" x2={gx(progress)} y2="138" stroke="var(--text-muted)" strokeWidth="1.3" strokeDasharray="3 3" />
          <circle cx={gx(progress)} cy={gy(curH2)} r="4" fill="#0ea5e9" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx={gx(progress)} cy={gy(curO2)} r="4" fill="#ef4444" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx={gx(progress)} cy={gy(curH2O)} r="4.5" fill={mainAccent} stroke="#ffffff" strokeWidth="1.2" />

          {/* Mini Legend */}
          <text x="180" y="169" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-sub)">
            เส้นประ = โมลเริ่มต้น • เมื่อถึง 100% สารกำหนดปริมาณจะเป็น 0 mol
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ความคืบหน้าของปฏิกิริยา</span>
          <span style={{ color: mainAccent }}>{progress}% ({curRounds.toFixed(2)} / {maxRounds.toFixed(2)} รอบ)</span>
        </div>
        <input type="range" min="0" max="100" step="5" value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="range-input" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>H₂ เริ่มต้น</span>
            <span style={{ color: '#0ea5e9' }}>{initH2} mol</span>
          </div>
          <input type="range" min="1" max="10" step="1" value={initH2} onChange={(e) => setInitH2(Number(e.target.value))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>O₂ เริ่มต้น</span>
            <span style={{ color: '#ef4444' }}>{initO2} mol</span>
          </div>
          <input type="range" min="1" max="6" step="1" value={initO2} onChange={(e) => setInitO2(Number(e.target.value))} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สารกำหนดปริมาณ</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{limitingLabel}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลิตภัณฑ์ H₂O เกิดขึ้น</div>
          <div className="lab-readout-v" style={{ color: mainAccent }}>{curH2O.toFixed(2)} mol</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">H₂ คงเหลือ</div>
          <div className="lab-readout-v" style={{ color: '#0ea5e9' }}>{curH2.toFixed(2)} mol</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">O₂ คงเหลือ</div>
          <div className="lab-readout-v" style={{ color: '#ef4444' }}>{curO2.toFixed(2)} mol</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        เมื่อปฏิกิริยาจบ (100%): H₂ เหลือ {endH2.toFixed(1)} mol, O₂ เหลือ {endO2.toFixed(1)} mol, เกิดน้ำ {endH2O.toFixed(1)} mol — <strong>ห้ามใช้สารเหลือคำนวณผลิตภัณฑ์!</strong>
      </div>
    </div>
  );
}

/* =========================================================
   12. cst-4: %Yield & %Purity
   ========================================================= */
function Cst4Lab({ accent }) {
  const mainAccent = accent || '#10B981';
  const [oreMass, setOreMass] = useState(125);
  const [purity, setPurity] = useState(80);
  const [actualYield, setActualYield] = useState(42);

  // CaCO3(100) -> CaO(56) + CO2(44)
  const pureMass = oreMass * (purity / 100);
  const theoYield = pureMass * (56 / 100);
  const isOver = actualYield > theoYield + 0.01;
  const pctYield = theoYield > 0 ? (actualYield / theoYield) * 100 : 0;

  const scaleMax = Math.max(oreMass, 50);
  const hOre = clamp((oreMass / scaleMax) * 86, 4, 86);
  const hPure = clamp((pureMass / scaleMax) * 86, 2, 86);
  const hTheo = clamp((theoYield / scaleMax) * 86, 2, 86);
  const hActual = clamp((actualYield / scaleMax) * 86, 0, 86);

  return (
    <div>
      <h4 className="lab-title">สายพานอุตสาหกรรม: %Purity & %Yield</h4>
      <p className="lab-desc">เผาหินปูน CaCO₃ (100) → CaO (56) + CO₂ (44) ปรับมวลแร่ ความบริสุทธิ์ และผลได้จริง</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="แผนภาพแท่ง 4 ขั้นตั้งแต่แร่ไม่บริสุทธิ์ถึงผลได้จริง">
          {isOver && (
            <g>
              <rect x="70" y="6" width="220" height="20" rx="10" fill="#e24c5b" />
              <text x="180" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                ⚠ ผลได้จริงเกินทฤษฎี! (เป็นไปไม่ได้จริง)
              </text>
            </g>
          )}
          {!isOver && (
            <text x="180" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
              CaCO₃(100) → CaO(56) + CO₂(44)
            </text>
          )}

          {/* Baseline */}
          <line x1="16" y1="136" x2="344" y2="136" stroke="var(--text-sub)" strokeWidth="1.5" />

          {/* 1. Impure ore */}
          <rect x="20" y={136 - hOre} width="62" height={hOre} rx="6" fill="#94a3b8" className="svg-bar" />
          <text x="51" y={Math.max(36, 131 - hOre)} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">{oreMass} g</text>
          <text x="51" y="150" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-sub)">แร่ไม่บริสุทธิ์</text>
          <text x="51" y="162" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">100%</text>

          <text x="93" y="96" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text-muted)">→</text>

          {/* 2. Pure CaCO3 */}
          <rect x="104" y={136 - hOre} width="62" height={hOre} rx="6" fill="none" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="104" y={136 - hPure} width="62" height={hPure} rx="6" fill="#0ea5e9" className="svg-bar" />
          <text x="135" y={Math.max(36, 131 - hPure)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0ea5e9">{pureMass.toFixed(0)} g</text>
          <text x="135" y="150" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-sub)">CaCO₃ บริสุทธิ์</text>
          <text x="135" y="162" textAnchor="middle" fontSize="8.5" fill="#0ea5e9">×{purity}%</text>

          <text x="177" y="96" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text-muted)">→</text>

          {/* 3. Theoretical Yield CaO */}
          <rect x="188" y={136 - hTheo} width="62" height={hTheo} rx="6" fill="#6366f1" className="svg-bar" />
          <text x="219" y={Math.max(36, 131 - hTheo)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#6366f1">{theoYield.toFixed(1)} g</text>
          <text x="219" y="150" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-sub)">ทฤษฎี (CaO)</text>
          <text x="219" y="162" textAnchor="middle" fontSize="8.5" fill="#6366f1">×56/100</text>

          <text x="261" y="96" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text-muted)">→</text>

          {/* 4. Actual Yield */}
          <rect x="272" y={136 - hTheo} width="62" height={hTheo} rx="6" fill="none" stroke="#6366f1" strokeWidth="1.4" strokeDasharray="3 3" />
          <rect x="272" y={136 - hActual} width="62" height={hActual} rx="6" fill={isOver ? '#e24c5b' : mainAccent} className="svg-bar" />
          <text x="303" y={Math.max(36, 131 - hActual)} textAnchor="middle" fontSize="10" fontWeight="700" fill={isOver ? '#e24c5b' : mainAccent}>
            {actualYield} g
          </text>
          <text x="303" y="150" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-sub)">ผลได้จริง</text>
          <text x="303" y="162" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={isOver ? '#e24c5b' : mainAccent}>
            {pctYield.toFixed(0)}%{isOver ? ' ⚠' : ''}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>มวลหินปูนไม่บริสุทธิ์เริ่มต้น</span>
          <span>{oreMass} g</span>
        </div>
        <input type="range" min="50" max="250" step="5" value={oreMass} onChange={(e) => setOreMass(Number(e.target.value))} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row">
          <span>ความบริสุทธิ์ (%Purity)</span>
          <span style={{ color: '#0ea5e9' }}>{purity}% (บริสุทธิ์ {pureMass.toFixed(1)} g)</span>
        </div>
        <input type="range" min="20" max="100" step="5" value={purity} onChange={(e) => setPurity(Number(e.target.value))} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row">
          <span>ผลได้จริง CaO ที่เก็บได้</span>
          <span style={{ color: isOver ? '#e24c5b' : mainAccent }}>{actualYield} g (ทฤษฎี {theoYield.toFixed(1)} g)</span>
        </div>
        <input type="range" min="0" max="150" step="1" value={actualYield} onChange={(e) => setActualYield(Number(e.target.value))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">CaCO₃ บริสุทธิ์</div>
          <div className="lab-readout-v" style={{ color: '#0ea5e9' }}>{pureMass.toFixed(1)} g</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลได้ตามทฤษฎี (CaO)</div>
          <div className="lab-readout-v" style={{ color: '#6366f1' }}>{theoYield.toFixed(1)} g</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลได้จริงที่เก็บได้</div>
          <div className="lab-readout-v">{actualYield.toFixed(1)} g</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ร้อยละผลได้ (%Yield)</div>
          <div className="lab-readout-v" style={{ color: isOver ? 'var(--danger)' : mainAccent }}>
            {pctYield.toFixed(1)}%{isOver ? ' ⚠ เกิน 100%' : ''}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        {isOver
          ? `คำเตือน! ผลได้จริง (${actualYield} g) สูงกว่าทฤษฎี (${theoYield.toFixed(1)} g) — ในความเป็นจริงอาจมีความชื้น/สิ่งเจือปนปนมา หรือคำนวณมวลสารบริสุทธิ์ผิด`
          : 'จำง่ายๆ: %Purity ใช้ตัดสิ่งเจือปน "ฝั่งสารตั้งต้น" ก่อนเข้าสมการ ส่วน %Yield ใช้คิดความสูญเสีย "ฝั่งผลิตภัณฑ์" หลังออกจากสมการ'}
      </div>
    </div>
  );
}

export const CHEMISTRY_LESSON_LABS = {
  'cm-1': Cm1Lab,
  'cm-2': Cm2Lab,
  'cm-3': Cm3Lab,
  'cm-4': Cm4Lab,
  'cs-1': Cs1Lab,
  'cs-2': Cs2Lab,
  'cs-3': Cs3Lab,
  'cs-4': Cs4Lab,
  'cst-1': Cst1Lab,
  'cst-2': Cst2Lab,
  'cst-3': Cst3Lab,
  'cst-4': Cst4Lab,
};

export default function ChemistryLessonLabSwitch({ lessonId, accent }) {
  const LabComp = CHEMISTRY_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
