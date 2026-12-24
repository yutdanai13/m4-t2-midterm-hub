import React, { useState } from 'react';

const SUBSTANCES = [
  { id: 'co2', name: 'CO₂ (แก๊ส)', mw: 44, atoms: 3, isGas: true },
  { id: 'o2', name: 'O₂ (แก๊ส)', mw: 32, atoms: 2, isGas: true },
  { id: 'h2o', name: 'H₂O (น้ำ/เหลว)', mw: 18, atoms: 3, isGas: false },
  { id: 'naoh', name: 'NaOH (แข็ง)', mw: 40, atoms: 3, isGas: false },
  { id: 'h2so4', name: 'H₂SO₄ (เหลว)', mw: 98, atoms: 7, isGas: false },
  { id: 'gluc', name: 'C₆H₁₂O₆ (แข็ง)', mw: 180, atoms: 24, isGas: false },
];

// 1. Mole Bridge 4-Arm Converter
export function ChemMoleLab() {
  const [subId, setSubId] = useState('co2');
  const [mol, setMol] = useState(2);

  const sub = SUBSTANCES.find((s) => s.id === subId);
  const grams = mol * sub.mw;
  const particles = (mol * 6.02).toFixed(2);
  const totalMolAtoms = (mol * sub.atoms).toFixed(1);
  const stpVol = (mol * 22.4).toFixed(1);

  return (
    <div>
      <h3 className="lab-title">สะพานโมล 4 แขน (Interactive Mole Bridge)</h3>
      <p className="lab-desc">เลือกสารและลากจำนวนโมล ดูการแปลงข้าม มวล อนุภาค อะตอม และปริมาตร STP</p>

      <div className="lab-pill-group">
        {SUBSTANCES.map((s) => (
          <button
            key={s.id}
            className={`lab-pill ${subId === s.id ? 'active' : ''}`}
            onClick={() => setSubId(s.id)}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>จำนวนโมล (n) ของ {sub.name}</span>
          <span style={{ color: 'var(--primary)' }}>{mol} mol (MW = {sub.mw})</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="5"
          step="0.5"
          value={mol}
          onChange={(e) => setMol(+e.target.value)}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">มวล (g = n × MW)</div>
          <div className="lab-readout-v">{grams.toFixed(1)} กรัม</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนโมเลกุล (N)</div>
          <div className="lab-readout-v">{particles} × 10²³</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนอะตอมรวม</div>
          <div className="lab-readout-v">{totalMolAtoms} โมลอะตอม</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ปริมาตรที่ STP (22.4n)</div>
          <div className="lab-readout-v" style={{ color: sub.isGas ? 'var(--success)' : 'var(--danger)' }}>
            {sub.isGas ? `${stpVol} dm³` : 'ใช้ไม่ได้! (ไม่ใช่แก๊ส)'}
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Solution Dilution & Colligative Lab
export function ChemSolLab() {
  const [c1, setC1] = useState(2.0);
  const [v1, setV1] = useState(100);
  const [addWater, setAddWater] = useState(100);

  const v2 = v1 + addWater;
  const c2 = (c1 * v1) / v2;
  const opacity = Math.min(0.92, Math.max(0.12, c2 / 3.2));
  const fillH = Math.min(95, (v2 / 500) * 95);
  // Estimate colligative using m ≈ c2 for dilute aqueous glucose
  const tb = (100 + 0.51 * c2).toFixed(2);
  const tf = (0 - 1.86 * c2).toFixed(2);

  return (
    <div>
      <h3 className="lab-title">ห้องแล็บเจือจางสารละลาย (C₁V₁ = C₂V₂)</h3>
      <p className="lab-desc">ลองเติมน้ำเพิ่มแล้วสังเกตสีสารละลายจางลง (แต่โมลตัวละลายยังเท่าเดิม!)</p>

      <div className="lab-canvas-box" style={{ display: 'flex', justifyContent: 'center' }}>
        <svg viewBox="0 0 280 130" className="lab-svg" style={{ maxWidth: 280 }}>
          {/* Beaker */}
          <rect
            x={85}
            y={114 - fillH}
            width={110}
            height={fillH}
            rx={10}
            fill={`rgba(16, 185, 129, ${opacity})`}
            style={{ transition: 'y 0.44s cubic-bezier(0.34, 1.45, 0.64, 1), height 0.44s cubic-bezier(0.34, 1.45, 0.64, 1), fill 0.35s ease' }}
          />
          <path
            d="M 82 18 L 82 108 Q 82 118 92 118 L 188 118 Q 198 118 198 108 L 198 18"
            fill="none"
            stroke="var(--text-sub)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <text x={140} y={100} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
            {c2.toFixed(2)} M ({v2} mL)
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row"><span>ความเข้มข้นเริ่มต้น (C₁)</span><span>{c1.toFixed(1)} M</span></div>
        <input type="range" min="0.5" max="4" step="0.5" value={c1} onChange={(e) => setC1(+e.target.value)} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row"><span>ปริมาตรเริ่มต้น (V₁)</span><span>{v1} mL</span></div>
        <input type="range" min="50" max="200" step="25" value={v1} onChange={(e) => setV1(+e.target.value)} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row"><span>เติมน้ำกลั่นเพิ่ม (+Vน้ำ)</span><span>+{addWater} mL</span></div>
        <input type="range" min="0" max="300" step="25" value={addWater} onChange={(e) => setAddWater(+e.target.value)} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ความเข้มข้นใหม่ (C₂)</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>{c2.toFixed(2)} M</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">โมลตัวละลาย (คงที่!)</div>
          <div className="lab-readout-v">{((c1 * v1) / 1000).toFixed(3)} mol</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดเดือดโดยประมาณ (Tb)</div>
          <div className="lab-readout-v">{tb} °C</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดเยือกแข็ง (Tf)</div>
          <div className="lab-readout-v">{tf} °C</div>
        </div>
      </div>
    </div>
  );
}

// 3. Stoichiometry Limiting Reagent Sandbox
const REACTIONS = [
  { id: 'water', eq: '2H₂ + O₂ → 2H₂O', aName: 'H₂', aCoef: 2, bName: 'O₂', bCoef: 1, pName: 'H₂O', pCoef: 2 },
  { id: 'nh3', eq: 'N₂ + 3H₂ → 2NH₃', aName: 'N₂', aCoef: 1, bName: 'H₂', bCoef: 3, pName: 'NH₃', pCoef: 2 },
];

export function ChemStoichLab() {
  const [rxnId, setRxnId] = useState('water');
  const [molA, setMolA] = useState(4);
  const [molB, setMolB] = useState(3);

  const rxn = REACTIONS.find((r) => r.id === rxnId);
  const roundsA = molA / rxn.aCoef;
  const roundsB = molB / rxn.bCoef;
  const actualRounds = Math.min(roundsA, roundsB);
  const prodMol = actualRounds * rxn.pCoef;
  const leftA = molA - actualRounds * rxn.aCoef;
  const leftB = molB - actualRounds * rxn.bCoef;

  const limitingText =
    Math.abs(roundsA - roundsB) < 0.001
      ? 'หมดพอดีทั้งคู่!'
      : roundsA < roundsB
      ? `${rxn.aName} เป็นสารกำหนดปริมาณ (หมดก่อน)`
      : `${rxn.bName} เป็นสารกำหนดปริมาณ (หมดก่อน)`;

  return (
    <div>
      <h3 className="lab-title">เครื่องหาสารกำหนดปริมาณ (Limiting Reagent)</h3>
      <p className="lab-desc">ปรับโมลสารตั้งต้นทั้งสองตัว ดูว่าตัวไหนหมดก่อน เหลือเท่าไร และได้ผลิตภัณฑ์กี่โมล</p>

      <div className="lab-pill-group">
        {REACTIONS.map((r) => (
          <button key={r.id} className={`lab-pill ${rxnId === r.id ? 'active' : ''}`} onClick={() => setRxnId(r.id)}>
            {r.eq}
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>สารตั้งต้น {rxn.aName} (เลขดุล {rxn.aCoef})</span>
          <span>{molA} mol ({roundsA.toFixed(1)} รอบ)</span>
        </div>
        <input type="range" min="1" max="10" step="1" value={molA} onChange={(e) => setMolA(+e.target.value)} className="range-input" />
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>สารตั้งต้น {rxn.bName} (เลขดุล {rxn.bCoef})</span>
          <span>{molB} mol ({roundsB.toFixed(1)} รอบ)</span>
        </div>
        <input type="range" min="1" max="10" step="1" value={molB} onChange={(e) => setMolB(+e.target.value)} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ผลการวิเคราะห์</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>{limitingText}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เกิดผลิตภัณฑ์ {rxn.pName}</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)' }}>{prodMol.toFixed(2)} mol</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สารตั้งต้นที่เหลือ (Excess)</div>
          <div className="lab-readout-v">
            {leftA > 0.01
              ? `${rxn.aName} เหลือ ${leftA.toFixed(2)} mol`
              : leftB > 0.01
              ? `${rxn.bName} เหลือ ${leftB.toFixed(2)} mol`
              : 'ไม่มีเหลือ (พอดี)'}
          </div>
        </div>
      </div>
    </div>
  );
}
