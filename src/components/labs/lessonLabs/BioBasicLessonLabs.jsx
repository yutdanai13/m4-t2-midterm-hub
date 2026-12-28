import React, { useState } from 'react';

const safeNum = (v, fallback = 0) => (Number.isFinite(v) ? v : fallback);
const clamp = (v, min, max) => Math.max(min, Math.min(max, safeNum(v, min)));

/* =========================================================
   CHAPTER 1: การลำเลียงสารเข้าและออกจากเซลล์ (bbc-1 .. bbc-4)
   ========================================================= */

function Bbc1Lab({ accent = '#10B981' }) {
  const [selected, setSelected] = useState('phospholipid');
  const [temp, setTemp] = useState(25);

  const info = {
    phospholipid: {
      name: 'ฟอสโฟลิพิด (2 ชั้น)',
      pos: 'โครงหลักทั่วเยื่อหุ้ม',
      role: 'หัวชอบน้ำ (หันออก) • หางไม่ชอบน้ำ (ชนกลาง) กั้นไอออน/สารมีขั้ว',
      color: '#3B82F6',
    },
    protein: {
      name: 'โปรตีนลำเลียง',
      pos: 'แทรกทะลุ 2 ชั้น',
      role: 'เป็นช่อง (Channel)/ตัวพา (Carrier) ให้กลูโคส น้ำ และไอออนผ่าน',
      color: '#10B981',
    },
    cholesterol: {
      name: 'คอเลสเตอรอล',
      pos: 'แทรกระหว่างหางไขมัน',
      role: 'คุมความไหลลื่นไม่ให้แข็งเปราะตอนเย็น หรือเหลวเกินไปตอนร้อน (เซลล์สัตว์)',
      color: '#F59E0B',
    },
    glycoprotein: {
      name: 'ไกลโคโปรตีน',
      pos: 'ผิวด้านนอกเท่านั้น',
      role: 'ป้ายแสดงตัวตน/จดจำเซลล์ (เช่น แอนติเจนหมู่เลือด ABO & ภูมิคุ้มกัน)',
      color: '#EC4899',
    },
  };

  const t = clamp(temp, 5, 50);
  const gap = 21 + ((t - 5) / 45) * 11;
  const fluidityLabel =
    t < 15 ? 'ชิดแน่น (แข็งตัว)' : t <= 38 ? 'ไหลลื่นเหมาะสม' : 'ห่างเกินไป (เหลว)';
  const fluidityColor = t < 15 ? '#38BDF8' : t <= 38 ? accent : '#EF4444';
  const cur = info[selected] || info.phospholipid;

  const xs = [];
  const count = t > 38 ? 9 : t < 16 ? 12 : 10;
  const totalW = (count - 1) * gap;
  const startX = 180 - totalW / 2;
  for (let i = 0; i < count; i += 1) {
    const x = startX + i * gap;
    if (Math.abs(x - 180) > 22 && Math.abs(x - 291) > 14) xs.push(x);
  }

  return (
    <div>
      <h4 className="lab-title">Phospholipid Bilayer Explorer (Fluid Mosaic)</h4>
      <p className="lab-desc">แตะเลือกองค์ประกอบบนเยื่อหุ้มเซลล์ แล้วปรับอุณหภูมิสังเกตความไหลลื่น</p>

      <div className="lab-pill-group">
        {Object.entries(info).map(([k, v]) => (
          <button
            key={k}
            type="button"
            className={`lab-pill ${selected === k ? 'active' : ''}`}
            onClick={() => setSelected(k)}
          >
            {v.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bbc1-core" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={fluidityColor} stopOpacity="0.16" />
              <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.14" />
              <stop offset="100%" stopColor={fluidityColor} stopOpacity="0.16" />
            </linearGradient>
          </defs>

          <rect x="8" y="48" width="344" height="82" rx="14" fill="url(#bbc1-core)" stroke="var(--border)" strokeWidth="1" />
          <text x="16" y="22" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">ภายนอกเซลล์ (ชอบน้ำ)</text>
          <text x="344" y="22" textAnchor="end" fontSize="10" fontWeight="700" fill={fluidityColor}>
            {t}°C • {fluidityLabel}
          </text>
          <text x="16" y="160" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">ไซโทพลาซึม (ภายในเซลล์)</text>

          <g
            opacity={selected === 'phospholipid' ? 1 : 0.45}
            style={{ cursor: 'pointer', transition: 'opacity 0.25s ease' }}
            onClick={() => setSelected('phospholipid')}
          >
            {xs.map((x, idx) => {
              const jitter = ((idx % 2 === 0 ? 1 : -1) * (t - 20)) / 18;
              const cx = clamp(x + jitter, 22, 338);
              const tailSpread = 3 + ((t - 5) / 45) * 3.5;
              return (
                <g key={idx} className="svg-smooth">
                  <path
                    d={`M ${cx - 3} 64 Q ${cx - tailSpread} 76 ${cx - 2} 87 M ${cx + 3} 64 Q ${cx + tailSpread} 76 ${cx + 2} 87`}
                    stroke="#F59E0B"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${cx - 3} 114 Q ${cx - tailSpread} 102 ${cx - 2} 91 M ${cx + 3} 114 Q ${cx + tailSpread} 102 ${cx + 2} 91`}
                    stroke="#F59E0B"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <circle cx={cx} cy="59" r="7.2" fill="#3B82F6" stroke={selected === 'phospholipid' ? '#93C5FD' : 'none'} strokeWidth="1.5" />
                  <circle cx={cx} cy="119" r="7.2" fill="#3B82F6" stroke={selected === 'phospholipid' ? '#93C5FD' : 'none'} strokeWidth="1.5" />
                </g>
              );
            })}
          </g>

          <g
            opacity={selected === 'cholesterol' ? 1 : 0.55}
            style={{ cursor: 'pointer', transition: 'opacity 0.25s ease' }}
            onClick={() => setSelected('cholesterol')}
          >
            {[94, 266].map((cx) => (
              <g key={cx}>
                <polygon
                  points={`${cx - 6},84 ${cx},78 ${cx + 6},84 ${cx + 6},94 ${cx},100 ${cx - 6},94`}
                  fill="#F59E0B"
                  stroke={selected === 'cholesterol' ? '#FDE68A' : '#D97706'}
                  strokeWidth={selected === 'cholesterol' ? 2.4 : 1.2}
                />
                <text x={cx} y="92" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">C</text>
              </g>
            ))}
          </g>

          <g
            opacity={selected === 'protein' ? 1 : 0.5}
            style={{ cursor: 'pointer', transition: 'opacity 0.25s ease' }}
            onClick={() => setSelected('protein')}
          >
            <rect x="158" y="42" width="16" height="94" rx="8" fill="#10B981" stroke={selected === 'protein' ? '#A7F3D0' : 'none'} strokeWidth="2.2" />
            <rect x="186" y="42" width="16" height="94" rx="8" fill="#10B981" stroke={selected === 'protein' ? '#A7F3D0' : 'none'} strokeWidth="2.2" />
            <path d="M 180 48 L 180 128" stroke="#6EE7B7" strokeWidth="2" strokeDasharray="4 4" />
            <text x="180" y="92" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="var(--text)">ช่อง</text>
          </g>

          <g
            opacity={selected === 'glycoprotein' ? 1 : 0.5}
            style={{ cursor: 'pointer', transition: 'opacity 0.25s ease' }}
            onClick={() => setSelected('glycoprotein')}
          >
            <rect x="284" y="44" width="14" height="86" rx="7" fill="#8B5CF6" />
            <path d="M 291 44 L 291 29 M 291 34 L 278 24 M 291 34 L 305 24" stroke="#EC4899" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <circle cx="291" cy="27" r="4.5" fill="#EC4899" stroke={selected === 'glycoprotein' ? '#FBCFE8' : 'none'} strokeWidth="2" />
            <circle cx="277" cy="23" r="4.5" fill="#EC4899" stroke={selected === 'glycoprotein' ? '#FBCFE8' : 'none'} strokeWidth="2" />
            <circle cx="305" cy="23" r="4.5" fill="#EC4899" stroke={selected === 'glycoprotein' ? '#FBCFE8' : 'none'} strokeWidth="2" />
          </g>

          <rect x="210" y="143" width="142" height="22" rx="11" fill="var(--glass-soft-bg)" stroke={cur.color} strokeWidth="1.2" />
          <text x="281" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={cur.color}>
            {cur.name}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>อุณหภูมิเยื่อหุ้มเซลล์ (ความไหลลื่น)</span>
          <span style={{ color: fluidityColor }}>{t}°C</span>
        </div>
        <input
          type="range"
          min="5"
          max="50"
          step="1"
          value={t}
          onChange={(e) => setTemp(clamp(+e.target.value, 5, 50))}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ตำแหน่งที่พบ</div>
          <div className="lab-readout-v" style={{ color: cur.color, fontSize: '0.84rem' }}>{cur.pos}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">หน้าที่สำคัญ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{cur.role}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรจำสอบ:</strong> คาร์โบไฮเดรต (ไกลโคโปรตีน) เกาะอยู่ <strong>ผิวด้านนอกเซลล์เท่านั้น</strong> และผนังเซลล์พืชไม่ใช่เยื่อเลือกผ่าน — ตัวที่เลือกผ่านคือเยื่อหุ้มเซลล์ด้านใน!
      </div>
    </div>
  );
}

function Bbc2Lab({ accent = '#10B981' }) {
  const [solute, setSolute] = useState('o2');
  const [gradient, setGradient] = useState(70);

  const g = clamp(gradient, 0, 100);
  const solutes = {
    o2: {
      label: 'O₂ / CO₂',
      mech: 'Simple Diffusion',
      channel: 'แทรกผ่านชั้นฟอสโฟลิพิดโดยตรง',
      sat: 'ไม่มีจุดอิ่มตัว (เพิ่มเป็นเส้นตรง)',
      color: '#38BDF8',
      protein: 'none',
      rate: Math.round(g * 0.95),
    },
    water: {
      label: 'น้ำ H₂O',
      mech: 'Osmosis (Aquaporin)',
      channel: 'ผ่านช่องโปรตีน Aquaporin & ชั้นไขมัน',
      sat: 'เร็วมากผ่านช่องน้ำ (0 ATP)',
      color: '#3B82F6',
      protein: 'aquaporin',
      rate: Math.round(g * 0.9),
    },
    glucose: {
      label: 'กลูโคส',
      mech: 'Facilitated (Carrier)',
      channel: 'ใช้โปรตีนตัวพา (เช่น GLUT)',
      sat: g > 70 ? 'ถึงจุดอิ่มตัว (Saturation)!' : 'ยังมีโปรตีนว่างรับได้อีก',
      color: '#F59E0B',
      protein: 'carrier',
      rate: Math.round(Math.min(72, g * 1.15)),
    },
    na: {
      label: 'ไอออน Na⁺',
      mech: 'Facilitated (Channel)',
      channel: 'ผ่านช่องโปรตีนไอออน (ไม่ใช้ ATP)',
      sat: g > 65 ? 'ใกล้จุดอิ่มตัวช่องโปรตีน' : 'ไหลตามความต่างความเข้มข้น',
      color: '#8B5CF6',
      protein: 'ion',
      rate: Math.round(Math.min(68, g * 1.08)),
    },
  };

  const s = solutes[solute] || solutes.o2;
  const topDots = Math.round(5 + (g / 100) * 6);
  const botDots = Math.round(5 - (g / 100) * 4);
  const equilibrium = g <= 5;
  const arrowLen = Math.max(12, Math.round((s.rate / 100) * 58));

  return (
    <div>
      <h4 className="lab-title">Solute Molecule Tester (Passive Transport)</h4>
      <p className="lab-desc">เลือกชนิดสารแล้วปรับความต่างความเข้มข้น ดูเส้นทางการแพร่แบบไม่ใช้ ATP</p>

      <div className="lab-pill-group">
        {Object.entries(solutes).map(([k, v]) => (
          <button
            key={k}
            type="button"
            className={`lab-pill ${solute === k ? 'active' : ''}`}
            onClick={() => setSolute(k)}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bbc2-mem" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.22" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.22" />
            </linearGradient>
          </defs>

          <rect x="10" y="10" width="340" height="60" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect x="10" y="108" width="340" height="57" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" />

          <rect x="10" y="74" width="340" height="30" rx="10" fill="url(#bbc2-mem)" stroke="#3B82F6" strokeOpacity="0.5" strokeWidth="1.2" />
          {[28, 52, 76, 100, 124, 148, 212, 236, 260, 284, 308, 332].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="78" r="5" fill="#3B82F6" opacity="0.85" />
              <circle cx={cx} cy="100" r="5" fill="#3B82F6" opacity="0.85" />
              <line x1={cx} y1="83" x2={cx} y2="95" stroke="#F59E0B" strokeWidth="1.8" opacity="0.8" />
            </g>
          ))}

          {s.protein !== 'none' && (
            <g className="svg-spring">
              <rect x="160" y="68" width="13" height="42" rx="6" fill={s.color} />
              <rect x="187" y="68" width="13" height="42" rx="6" fill={s.color} />
              <text x="180" y="63" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={s.color}>
                {s.protein === 'aquaporin' ? 'Aquaporin' : s.protein === 'carrier' ? 'Carrier (GLUT)' : 'Ion Channel'}
              </text>
            </g>
          )}

          {Array.from({ length: topDots }).map((_, i) => {
            const cx = 36 + ((i * 53) % 288);
            const cy = 24 + ((i * 19) % 30);
            return <circle key={`t-${i}`} cx={cx} cy={cy} r={solute === 'glucose' ? 6.2 : 4.6} fill={s.color} className="svg-smooth" />;
          })}

          {Array.from({ length: botDots }).map((_, i) => {
            const cx = 44 + ((i * 67) % 272);
            const cy = 122 + ((i * 17) % 28);
            return <circle key={`b-${i}`} cx={cx} cy={cy} r={solute === 'glucose' ? 6.2 : 4.6} fill={s.color} opacity="0.88" className="svg-smooth" />;
          })}

          <g>
            {equilibrium ? (
              <g>
                <line x1="180" y1="68" x2="180" y2="112" stroke={s.color} strokeWidth="2.5" strokeDasharray="4 3" />
                <text x="180" y="94" textAnchor="middle" fontSize="12" fontWeight="800" fill={s.color}>⇄</text>
              </g>
            ) : (
              <g className="svg-smooth">
                <line
                  x1={s.protein === 'none' ? 112 : 180}
                  y1={89 - arrowLen / 2}
                  x2={s.protein === 'none' ? 112 : 180}
                  y2={89 + arrowLen / 2}
                  stroke={s.color}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <polygon
                  points={`${(s.protein === 'none' ? 112 : 180) - 6},${85 + arrowLen / 2} ${(s.protein === 'none' ? 112 : 180) + 6},${85 + arrowLen / 2} ${s.protein === 'none' ? 112 : 180},${95 + arrowLen / 2}`}
                  fill={s.color}
                />
              </g>
            )}
          </g>

          <rect x="278" y="16" width="66" height="20" rx="10" fill={accent} />
          <text x="311" y="29" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">0 ATP</text>
          <text x="18" y="25" fontSize="10" fontWeight="700" fill="var(--text-sub)">นอก: เข้มข้นสูง</text>
          <text x="18" y="156" fontSize="10" fontWeight="700" fill="var(--text-sub)">ใน: เข้มข้นต่ำ</text>
          <text x="342" y="156" textAnchor="end" fontSize="10" fontWeight="700" fill={s.color}>
            {equilibrium ? 'สมดุลการแพร่ ⇄' : `อัตรา ${s.rate}%`}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ความต่างความเข้มข้น (นอก − ใน)</span>
          <span style={{ color: s.color }}>{equilibrium ? '0% (สมดุล)' : `${g}%`}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={g}
          onChange={(e) => setGradient(clamp(+e.target.value, 0, 100))}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">กลไกที่เกิดขึ้น</div>
          <div className="lab-readout-v" style={{ color: s.color, fontSize: '0.84rem' }}>{s.mech}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ลักษณะ & จุดอิ่มตัว</div>
          <div className="lab-readout-v" style={{ fontSize: '0.79rem' }}>{s.sat}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> <strong>Facilitated Diffusion</strong> แม้ใช้โปรตีนช่วยแต่ <strong>ไม่ใช้ ATP</strong> และเมื่อสมดุลการแพร่ (0%) โมเลกุลไม่ได้หยุดนิ่ง แต่เข้า-ออกเท่ากันสุทธิเป็นศูนย์!
      </div>
    </div>
  );
}

function Bbc3Lab({ accent = '#10B981' }) {
  const [step, setStep] = useState(1);

  const steps = {
    1: {
      title: '1: จับ 3 Na⁺',
      desc: 'โปรตีนปั๊มเปิดด้านในเซลล์ จับ Na⁺ 3 ไอออน (สวนความเข้มข้น)',
      atp: 'รอรับ 1 ATP',
      outward: false,
      phos: false,
    },
    2: {
      title: '2: แตก ATP→ADP+P',
      desc: 'สลาย ATP เป็น ADP + หมู่ฟอสเฟต (P) เกาะปั๊มเพื่อเปลี่ยนรูปร่าง',
      atp: 'ใช้ 1 ATP ⚡',
      outward: true,
      phos: true,
    },
    3: {
      title: '3: ปล่อย 3 Na⁺ & จับ 2 K⁺',
      desc: 'ปั๊มเปิดด้านนอก ปล่อย 3 Na⁺ ออกไป แล้วรับ 2 K⁺ จากด้านนอก',
      atp: 'P ยังเกาะอยู่',
      outward: true,
      phos: true,
    },
    4: {
      title: '4: ปล่อย P & รับ 2 K⁺',
      desc: 'หมู่ P หลุดออก ปั๊มกลับเปิดด้านใน ปล่อย 2 K⁺ เข้าไซโทพลาซึม',
      atp: 'ครบรอบ (เริ่มใหม่)',
      outward: false,
      phos: false,
    },
  };

  const cur = steps[step] || steps[1];
  const naPositions =
    step === 1
      ? [[170, 96], [180, 108], [190, 96]]
      : step === 2
      ? [[170, 74], [180, 62], [190, 74]]
      : step === 3
      ? [[132, 34], [156, 26], [202, 29]]
      : [[92, 30], [122, 24], [238, 30]];

  const kPositions =
    step === 1
      ? [[224, 34], [250, 28]]
      : step === 2
      ? [[210, 42], [236, 36]]
      : step === 3
      ? [[172, 66], [188, 66]]
      : [[166, 134], [194, 134]];

  return (
    <div>
      <h4 className="lab-title">Na⁺-K⁺ Pump 4-Step Stepper (Active Transport)</h4>
      <p className="lab-desc">กดทีละขั้นดูการใช้ 1 ATP ปั๊ม 3 Na⁺ ออก และดึง 2 K⁺ เข้าสวนความเข้มข้น</p>

      <div className="lab-pill-group">
        {[1, 2, 3, 4].map((s) => (
          <button
            key={s}
            type="button"
            className={`lab-pill ${step === s ? 'active' : ''}`}
            onClick={() => setStep(s)}
          >
            ขั้น {s}
          </button>
        ))}
        <button
          type="button"
          className="lab-pill"
          style={{ border: `1.5px solid ${accent}`, color: accent }}
          onClick={() => setStep((prev) => (prev >= 4 ? 1 : prev + 1))}
        >
          ถัดไป →
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bbc3-pump" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          <rect x="10" y="68" width="340" height="36" rx="10" fill="rgba(59,130,246,0.14)" stroke="#3B82F6" strokeOpacity="0.35" />
          <text x="16" y="22" fontSize="10" fontWeight="700" fill="var(--text-sub)">นอกเซลล์: Na⁺ สูง • K⁺ ต่ำ</text>
          <text x="16" y="162" fontSize="10" fontWeight="700" fill="var(--text-sub)">ในเซลล์: Na⁺ ต่ำ • K⁺ สูง</text>

          {[36, 62, 88, 114, 246, 272, 298, 324].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="72" r="5" fill="#3B82F6" opacity="0.7" />
              <circle cx={cx} cy="100" r="5" fill="#3B82F6" opacity="0.7" />
            </g>
          ))}

          <g className="svg-spring" style={{ transform: `rotate(${cur.outward ? -14 : 14}deg)` }}>
            <path
              d="M 146 52 Q 160 86 146 122 L 166 122 Q 178 86 166 52 Z"
              fill="url(#bbc3-pump)"
            />
          </g>
          <g className="svg-spring" style={{ transform: `rotate(${cur.outward ? 14 : -14}deg)` }}>
            <path
              d="M 214 52 Q 200 86 214 122 L 194 122 Q 182 86 194 52 Z"
              fill="url(#bbc3-pump)"
            />
          </g>

          {naPositions.map(([cx, cy], idx) => (
            <g key={`na-${idx}`} className="svg-smooth" style={{ transform: `translate(${cx}px, ${cy}px)` }}>
              <circle cx="0" cy="0" r="8.5" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.4" />
              <text x="0" y="3" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#ffffff">Na⁺</text>
            </g>
          ))}

          {kPositions.map(([cx, cy], idx) => (
            <g key={`k-${idx}`} className="svg-smooth" style={{ transform: `translate(${cx}px, ${cy}px)` }}>
              <circle cx="0" cy="0" r="8.5" fill="#3B82F6" stroke="#DBEAFE" strokeWidth="1.4" />
              <text x="0" y="3" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#ffffff">K⁺</text>
            </g>
          ))}

          <g className="svg-spring" style={{ opacity: cur.phos ? 1 : 0.35 }}>
            <circle cx="216" cy="118" r="10" fill={cur.phos ? '#EF4444' : 'var(--glass-soft-bg)'} stroke="#EF4444" strokeWidth="1.5" />
            <text x="216" y="121" textAnchor="middle" fontSize="9" fontWeight="800" fill={cur.phos ? '#ffffff' : '#EF4444'}>P</text>
          </g>

          {step === 2 && (
            <g>
              <rect x="242" y="128" width="98" height="22" rx="11" fill="#F59E0B" />
              <text x="291" y="142" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#ffffff">ATP → ADP + P</text>
            </g>
          )}
          {step === 4 && (
            <g>
              <rect x="242" y="128" width="96" height="22" rx="11" fill={accent} />
              <text x="290" y="142" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#ffffff">ปล่อย P → คืนรูป</text>
            </g>
          )}

          <g>
            {[1, 2, 3, 4].map((dot) => (
              <circle key={dot} cx={280 + dot * 16} cy="19" r={dot === step ? 5 : 3.5} fill={dot === step ? accent : 'var(--border)'} />
            ))}
          </g>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ขั้นตอนปัจจุบัน</div>
          <div className="lab-readout-v" style={{ color: accent, fontSize: '0.86rem' }}>{cur.title}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">พลังงาน & สัดส่วน</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>{cur.atp} • 3 Na⁺ ออก / 2 K⁺ เข้า</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำแม่น:</strong> {cur.desc} — สูตรจำ <strong>"3 โซ-ออก, 2 โพ-เข้า"</strong> (ถ้าขาด O₂/โดนไซยาไนด์ สร้าง ATP ไม่ได้ ปั๊มจะหยุดทันที!)
      </div>
    </div>
  );
}

function Bbc4Lab({ accent = '#10B981' }) {
  const [mode, setMode] = useState('phago');
  const [prog, setProg] = useState(55);

  const p = clamp(prog, 0, 100) / 100;
  const modes = {
    phago: {
      name: 'Phagocytosis',
      thai: 'กินของแข็ง (ยื่นเท้าเทียม)',
      dir: 'นำเข้าเซลล์ (Endocytosis)',
      ex: 'อะมีบากินอาหาร, เม็ดเลือดขาวจับกินแบคทีเรีย',
      area: 'ลดลงชั่วคราว',
      color: '#EF4444',
    },
    pino: {
      name: 'Pinocytosis',
      thai: 'ดื่มของเหลว (ไม่จำเพาะ)',
      dir: 'นำเข้าเซลล์ (Endocytosis)',
      ex: 'เยื่อบุลำไส้เล็กดูดหยดไขมัน, ท่อไตดูดโปรตีนเล็ก',
      area: 'ลดลงชั่วคราว',
      color: '#3B82F6',
    },
    receptor: {
      name: 'Receptor-mediated',
      thai: 'อาศัยตัวรับ (จำเพาะสูง)',
      dir: 'นำเข้าเซลล์ (Endocytosis)',
      ex: 'เซลล์ตับนำคอเลสเตอรอล (LDL) เข้าเซลล์',
      area: 'ลดลงชั่วคราว',
      color: '#8B5CF6',
    },
    exo: {
      name: 'Exocytosis',
      thai: 'ส่งสารโมเลกุลใหญ่ออก',
      dir: 'ส่งออกนอกเซลล์ (หลอมเยื่อหุ้ม)',
      ex: 'ตับอ่อนหลั่งอินซูลิน/เอนไซม์, สารสื่อประสาท',
      area: 'เพิ่มขึ้น!',
      color: accent,
    },
  };

  const cur = modes[mode] || modes.phago;
  const memDepth = mode === 'phago' ? -p * 26 : mode === 'exo' ? 32 * (1 - p) : p * 38;
  const vesicleY = mode === 'exo' ? 128 - p * 82 : 34 + p * 82;
  const isDetached = p >= 0.82;

  return (
    <div>
      <h4 className="lab-title">Vesicle Transport Switcher (Endo & Exo)</h4>
      <p className="lab-desc">เลือก 4 กลไกแล้วเลื่อนแถบความคืบหน้าดูการเว้า/หลอมรวมของเยื่อหุ้มเซลล์</p>

      <div className="lab-pill-group">
        {Object.entries(modes).map(([k, v]) => (
          <button
            key={k}
            type="button"
            className={`lab-pill ${mode === k ? 'active' : ''}`}
            onClick={() => setMode(k)}
          >
            {v.name.split('-')[0]}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bbc4-cyto" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={cur.color} stopOpacity="0.16" />
              <stop offset="100%" stopColor={cur.color} stopOpacity="0.04" />
            </linearGradient>
          </defs>

          <rect x="8" y="68" width="344" height="98" rx="14" fill="url(#bbc4-cyto)" />

          {mode === 'phago' ? (
            <path
              d={`M 8 72 L ${132 + p * 26} 72 Q 145 ${72 + memDepth} ${160 + p * 14} ${42 + p * 6} Q 180 ${68 + p * 28} ${200 - p * 14} ${42 + p * 6} Q 215 ${72 + memDepth} ${228 - p * 26} 72 L 352 72`}
              fill="none"
              stroke={cur.color}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          ) : mode === 'exo' ? (
            <path
              d={`M 8 72 L 138 72 Q 180 ${72 + (p > 0.35 && p < 0.85 ? 28 : 4)} 222 72 L 352 72`}
              fill="none"
              stroke={cur.color}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d={`M 8 72 L 134 72 Q 148 72 152 ${72 + memDepth * 0.45} Q 180 ${72 + memDepth * 1.45} 208 ${72 + memDepth * 0.45} Q 212 72 226 72 L 352 72`}
              fill="none"
              stroke={cur.color}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}

          <g className="svg-smooth" style={{ transform: `translate(180px, ${vesicleY}px)` }}>
            {(isDetached || mode === 'exo') && p < (mode === 'exo' ? 0.72 : 1.1) && (
              <circle cx="0" cy="0" r="24" fill="var(--glass-soft-bg)" stroke={cur.color} strokeWidth="3" />
            )}

            {mode === 'phago' && (
              <g>
                <ellipse cx="0" cy="0" rx="14" ry="10" fill="#EF4444" opacity="0.85" />
                <text x="0" y="3" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">เชื้อ</text>
              </g>
            )}
            {mode === 'pino' && (
              <g>
                <circle cx="-7" cy="-4" r="4" fill="#3B82F6" />
                <circle cx="7" cy="2" r="4" fill="#38BDF8" />
                <circle cx="-1" cy="7" r="3.5" fill="#60A5FA" />
              </g>
            )}
            {mode === 'receptor' && (
              <g>
                <polygon points="0,-12 9,-6 9,6 0,12 -9,6 -9,-6" fill="#8B5CF6" />
                <text x="0" y="3" textAnchor="middle" fontSize="7" fontWeight="800" fill="#ffffff">LDL</text>
              </g>
            )}
            {mode === 'exo' && (
              <g>
                <circle cx="-8" cy={p > 0.72 ? -10 : -4} r="4.5" fill={accent} />
                <circle cx="8" cy={p > 0.72 ? -16 : 3} r="4.5" fill="#34D399" />
                <circle cx="0" cy={p > 0.72 ? -22 : 8} r="4" fill="#10B981" />
              </g>
            )}
          </g>

          {mode === 'receptor' && !isDetached && (
            <g stroke="#8B5CF6" strokeWidth="2.2" fill="none">
              <path d={`M 164 ${72 + memDepth * 0.7} L 164 ${64 + memDepth * 0.7} M 160 ${60 + memDepth * 0.7} L 164 ${64 + memDepth * 0.7} L 168 ${60 + memDepth * 0.7}`} />
              <path d={`M 196 ${72 + memDepth * 0.7} L 196 ${64 + memDepth * 0.7} M 192 ${60 + memDepth * 0.7} L 196 ${64 + memDepth * 0.7} L 200 ${60 + memDepth * 0.7}`} />
            </g>
          )}

          <text x="16" y="24" fontSize="10" fontWeight="700" fill="var(--text-sub)">ภายนอกเซลล์</text>
          <text x="16" y="156" fontSize="10" fontWeight="700" fill="var(--text-sub)">ไซโทพลาซึม</text>
          <rect x="272" y="14" width="76" height="22" rx="11" fill="#F59E0B" />
          <text x="310" y="29" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">⚡ ใช้ ATP</text>
          <text x="344" y="156" textAnchor="end" fontSize="9.5" fontWeight="700" fill={cur.color}>
            พื้นที่ผิวเยื่อหุ้ม: {cur.area}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ความคืบหน้าการสร้าง/หลอมรวมเวสิเคิล</span>
          <span style={{ color: cur.color }}>{Math.round(p * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={Math.round(p * 100)}
          onChange={(e) => setProg(clamp(+e.target.value, 0, 100))}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{cur.dir}</div>
          <div className="lab-readout-v" style={{ color: cur.color, fontSize: '0.84rem' }}>{cur.thai}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตัวอย่างที่ออกสอบบ่อย</div>
          <div className="lab-readout-v" style={{ fontSize: '0.79rem' }}>{cur.ex}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>สูตรจำ:</strong> <strong>Endo = Enter</strong> (เข้า • ลดพื้นที่ผิวเยื่อหุ้มชั่วคราว) • <strong>Exo = Exit</strong> (ออก • เพิ่มพื้นที่ผิวเยื่อหุ้ม) — ทั้ง 4 แบบใช้ ATP และ Cytoskeleton!
      </div>
    </div>
  );
}

/* =========================================================
   CHAPTER 2: ดุลยภาพและระบบภูมิคุ้มกัน (bbh-1 .. bbh-4)
   ========================================================= */

function Bbh1Lab({ accent = '#10B981' }) {
  const [waterIn, setWaterIn] = useState(35);
  const [insipidus, setInsipidus] = useState(false);

  const w = clamp(waterIn, 0, 100);
  const osmolarity = Math.round(315 - w * 0.45);
  const adhLevel = insipidus ? 8 : Math.round(95 - w * 0.85);
  const reabsorbPct = insipidus ? 18 : Math.round(92 - w * 0.65);
  const urineVol = insipidus ? 96 : Math.round(22 + w * 0.68);
  const urineColor =
    insipidus || w > 68 ? '#FEF08A' : w > 35 ? '#FACC15' : '#D97706';
  const statusText = insipidus
    ? 'เบาจืด (ขาด ADH!)'
    : w < 35
    ? 'ขาดน้ำ → เลือดเข้มข้น'
    : w > 70
    ? 'น้ำมาก → เลือดเจือจาง'
    : 'สมดุลปกติ';

  return (
    <div>
      <h4 className="lab-title">Nephron & ADH Dial (ดุลยภาพน้ำ)</h4>
      <p className="lab-desc">ปรับปริมาณน้ำที่ดื่ม แล้วตามสัญญาณจากสมองสู่ท่อหน่วยไตและปริมาณปัสสาวะ</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${!insipidus && w < 25 ? 'active' : ''}`} onClick={() => { setInsipidus(false); setWaterIn(15); }}>
          เสียเหงื่อ/ขาดน้ำ
        </button>
        <button type="button" className={`lab-pill ${!insipidus && w >= 40 && w <= 60 ? 'active' : ''}`} onClick={() => { setInsipidus(false); setWaterIn(50); }}>
          ปกติ
        </button>
        <button type="button" className={`lab-pill ${!insipidus && w > 75 ? 'active' : ''}`} onClick={() => { setInsipidus(false); setWaterIn(88); }}>
          ดื่มน้ำมาก
        </button>
        <button type="button" className={`lab-pill ${insipidus ? 'active' : ''}`} onClick={() => setInsipidus((v) => !v)}>
          เบาจืด (ขาด ADH)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bbh1-urine" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor={urineColor} />
              <stop offset="100%" stopColor={urineColor} stopOpacity="0.65" />
            </linearGradient>
          </defs>

          <rect x="12" y="16" width="110" height="44" rx="14" fill="rgba(139,92,246,0.16)" stroke="#8B5CF6" strokeWidth="1.5" />
          <text x="67" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">ไฮโพทาลามัส</text>
          <text x="67" y="49" textAnchor="middle" fontSize="8.8" fill="var(--text-sub)">สร้าง ADH • {osmolarity} mOsm</text>

          <rect x="12" y="76" width="110" height="36" rx="12" fill="rgba(236,72,153,0.16)" stroke="#EC4899" strokeWidth="1.5" />
          <text x="67" y="92" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">ต่อมใต้สมองหลัง</text>
          <text x="67" y="104" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#EC4899">หลั่ง ADH: {adhLevel}%</text>

          <line x1="67" y1="60" x2="67" y2="75" stroke="#8B5CF6" strokeWidth="2.4" />
          <path
            d="M 122 94 L 194 94"
            stroke="#EC4899"
            strokeWidth={Math.max(1.5, adhLevel / 22)}
            strokeDasharray={adhLevel > 35 ? 'none' : '4 4'}
          />
          <text x="158" y="87" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#EC4899">ADH</text>

          <path
            d="M 152 38 C 142 38 142 60 156 60 L 178 60 C 188 60 188 128 198 128 C 208 128 208 38 218 38 L 236 38 L 236 140"
            fill="none"
            stroke={accent}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
          />
          <circle cx="144" cy="40" r="10" fill="rgba(239,68,68,0.22)" stroke="#EF4444" strokeWidth="2" />
          <text x="192" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">หน่วยไต → ท่อรวม</text>

          <g opacity={clamp(reabsorbPct / 100, 0.15, 1)}>
            {[64, 88, 112].map((y) => (
              <g key={y}>
                <line x1="242" y1={y} x2={242 + (reabsorbPct / 100) * 28} y2={y} stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
                <text x="275" y={y + 3} fontSize="8" fontWeight="700" fill="#3B82F6">H₂O</text>
              </g>
            ))}
          </g>
          <text x="256" y="138" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#3B82F6">ดูดกลับ {reabsorbPct}%</text>

          <rect x="298" y="42" width="46" height="92" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="2" />
          <rect
            x="301"
            y={131 - (urineVol / 100) * 82}
            width="40"
            height={Math.max(8, (urineVol / 100) * 82)}
            rx="7"
            fill="url(#bbh1-urine)"
            className="svg-bar"
          />
          <text x="321" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">ปัสสาวะ</text>
          <text x="321" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
            {insipidus || w > 68 ? 'มาก • จาง' : w < 35 ? 'น้อย • เข้ม' : 'ปานกลาง'}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ปริมาณน้ำที่ร่างกายได้รับ</span>
          <span style={{ color: '#3B82F6' }}>{w}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={w}
          onChange={(e) => { setInsipidus(false); setWaterIn(clamp(+e.target.value, 0, 100)); }}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สภาวะเลือด & ADH</div>
          <div className="lab-readout-v" style={{ color: insipidus ? '#EF4444' : '#8B5CF6', fontSize: '0.84rem' }}>{statusText}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ท่อรวมดูดน้ำกลับ</div>
          <div className="lab-readout-v" style={{ color: '#3B82F6', fontSize: '0.84rem' }}>{reabsorbPct}% (ปัสสาวะ {urineVol}%)</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อสอบชอบหลอก:</strong> ADH <strong>สร้างที่ไฮโพทาลามัส</strong> แต่ <strong>หลั่งที่ต่อมใต้สมองหลัง</strong> — โรคเบาจืด (ขาด ADH) ปัสสาวะมากจาง <em>ไม่มีน้ำตาล</em> ต่างจากเบาหวาน!
      </div>
    </div>
  );
}

function Bbh2Lab({ accent = '#10B981' }) {
  const [tab, setTab] = useState('ph');
  const [co2, setCo2] = useState(40);
  const [airTemp, setAirTemp] = useState(26);

  const c = clamp(co2, 20, 70);
  const ph = clamp(7.4 - (c - 40) * 0.0085, 7.1, 7.68);
  const phPct = ((ph - 7.1) / 0.6) * 100;
  const phState = ph < 7.35 ? 'กรด (Acidosis)' : ph > 7.45 ? 'เบส (Alkalosis)' : 'ปกติ (7.35–7.45)';
  const phColor = ph < 7.35 ? '#EF4444' : ph > 7.45 ? '#3B82F6' : accent;

  const at = clamp(airTemp, 5, 45);
  const tMode = at < 18 ? 'cold' : at > 30 ? 'hot' : 'norm';
  const vesselW = tMode === 'hot' ? 11 : tMode === 'cold' ? 3.5 : 6.5;
  const vesselColor = tMode === 'hot' ? '#EF4444' : tMode === 'cold' ? '#38BDF8' : '#F97316';

  return (
    <div>
      <h4 className="lab-title">Dual Homeostasis Lab: กรด-เบส & อุณหภูมิ</h4>
      <p className="lab-desc">สลับแท็บตรวจสมดุลเลือด (CO₂/pH) และการตอบสนองของผิวหนังต่อความร้อน-หนาว</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${tab === 'ph' ? 'active' : ''}`} onClick={() => setTab('ph')}>
          กรด-เบสเลือด (CO₂)
        </button>
        <button type="button" className={`lab-pill ${tab === 'temp' ? 'active' : ''}`} onClick={() => setTab('temp')}>
          อุณหภูมิร่างกาย
        </button>
      </div>

      {tab === 'ph' ? (
        <>
          <div className="lab-canvas-box">
            <svg viewBox="0 0 360 175" className="lab-svg">
              <text x="180" y="25" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻
              </text>
              <text x="180" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill={phColor}>
                {ph < 7.35 ? 'สมดุลเลื่อนขวา (→) สร้าง H⁺ เพิ่ม!' : ph > 7.45 ? 'สมดุลเลื่อนซ้าย (←) ดึง H⁺ กลับ!' : 'สมดุลปกติ ⇄'}
              </text>

              <rect x="30" y="56" width="300" height="16" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <rect x="155" y="56" width="50" height="16" fill={accent} opacity="0.45" />
              <circle cx={clamp(30 + (phPct / 100) * 300, 36, 324)} cy="64" r="9.5" fill={phColor} stroke="#ffffff" strokeWidth="2" className="svg-smooth" />
              <text x="30" y="88" fontSize="9.2" fontWeight="700" fill="#EF4444">7.10 (กรด)</text>
              <text x="180" y="88" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={accent}>7.35–7.45</text>
              <text x="330" y="88" textAnchor="end" fontSize="9.2" fontWeight="700" fill="#3B82F6">7.70 (เบส)</text>

              <rect x="20" y="102" width="152" height="60" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="96" y="121" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">ปอด (ปรับเร็ว)</text>
              <text x="96" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={phColor}>
                {ph < 7.35 ? 'หายใจเร็ว-ลึก ขับ CO₂' : ph > 7.45 ? 'หายใจช้า เก็บ CO₂' : 'หายใจปกติ'}
              </text>
              <text x="96" y="152" textAnchor="middle" fontSize="8.8" fill="var(--text-sub)">CO₂ = {c} mmHg</text>

              <rect x="188" y="102" width="152" height="60" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="264" y="121" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">ไต (ปรับละเอียด)</text>
              <text x="264" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={phColor}>
                {ph < 7.35 ? 'ขับ H⁺ • เก็บ HCO₃⁻' : ph > 7.45 ? 'เก็บ H⁺ • ขับ HCO₃⁻' : 'สมดุลไอออนปกติ'}
              </text>
              <text x="264" y="152" textAnchor="middle" fontSize="8.8" fill="var(--text-sub)">pH เลือด ≈ {ph.toFixed(2)}</text>
            </svg>
          </div>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>ความเข้มข้น CO₂ ในเลือด</span>
              <span style={{ color: phColor }}>{c} mmHg (pH {ph.toFixed(2)})</span>
            </div>
            <input type="range" min="20" max="70" step="1" value={c} onChange={(e) => setCo2(clamp(+e.target.value, 20, 70))} className="range-input" />
          </div>
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <div className="lab-readout-k">สถานะกรด-เบส</div>
              <div className="lab-readout-v" style={{ color: phColor, fontSize: '0.86rem' }}>{phState}</div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">อัตราหายใจ</div>
              <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>{ph < 7.35 ? 'เร็วและลึก ↑' : ph > 7.45 ? 'ช้าลง ↓' : 'ปกติ'}</div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="lab-canvas-box">
            <svg viewBox="0 0 360 175" className="lab-svg">
              <text x="16" y="22" fontSize="10.2" fontWeight="700" fill="var(--text-sub)">
                อากาศภายนอก: {at}°C ({tMode === 'cold' ? 'หนาวจัด' : tMode === 'hot' ? 'ร้อนจัด' : 'สบาย'})
              </text>

              <rect x="16" y="64" width="268" height="90" rx="14" fill="rgba(245,158,11,0.12)" stroke="var(--border)" />
              <rect x="16" y="64" width="268" height="16" rx="6" fill="#F59E0B" opacity="0.32" />

              {[58, 128, 198].map((hx) => (
                <path
                  key={hx}
                  d={tMode === 'cold' ? `M ${hx} 64 L ${hx} 34` : `M ${hx} 64 Q ${hx + 10} 48 ${hx + 16} 40`}
                  stroke="var(--text-sub)"
                  strokeWidth="2.4"
                  fill="none"
                  strokeLinecap="round"
                  className="svg-smooth"
                />
              ))}

              <path
                d="M 28 122 Q 90 110 150 122 T 272 122"
                fill="none"
                stroke={vesselColor}
                strokeWidth={vesselW}
                strokeLinecap="round"
                className="svg-smooth"
              />
              <text x="150" y="144" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={vesselColor}>
                {tMode === 'hot' ? 'Vasodilation (ขยายตัวระบายร้อน)' : tMode === 'cold' ? 'Vasoconstriction (หดตัวสงวนร้อน)' : 'ขนาดหลอดเลือดปกติ'}
              </text>

              {tMode === 'hot' && (
                <g>
                  {[86, 162, 232].map((sx) => (
                    <g key={sx}>
                      <circle cx={sx} cy="48" r="5" fill="#38BDF8" />
                      <line x1={sx} y1="66" x2={sx} y2="54" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="3 2" />
                    </g>
                  ))}
                  <text x="160" y="34" textAnchor="middle" fontSize="9" fontWeight="700" fill="#38BDF8">เหงื่อระเหยลดความร้อน</text>
                </g>
              )}

              {tMode === 'cold' && (
                <g>
                  <path d="M 30 98 L 38 92 L 46 98 L 54 92 L 62 98" stroke="#8B5CF6" strokeWidth="2.5" fill="none" />
                  <text x="150" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8B5CF6">กล้ามเนื้อสั่น (Shivering) • ขนลุก</text>
                </g>
              )}

              <rect x="304" y="36" width="38" height="114" rx="19" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.8" />
              <rect x="315" y={tMode === 'hot' ? 54 : tMode === 'cold' ? 76 : 66} width="16" height={tMode === 'hot' ? 76 : tMode === 'cold' ? 54 : 64} rx="8" fill={vesselColor} className="svg-bar" />
              <circle cx="323" cy="134" r="11" fill={vesselColor} />
              <text x="323" y="27" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">~37°C</text>
            </svg>
          </div>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>อุณหภูมิสิ่งแวดล้อม</span>
              <span style={{ color: vesselColor }}>{at}°C</span>
            </div>
            <input type="range" min="5" max="45" step="1" value={at} onChange={(e) => setAirTemp(clamp(+e.target.value, 5, 45))} className="range-input" />
          </div>
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <div className="lab-readout-k">หลอดเลือดฝอยผิวหนัง</div>
              <div className="lab-readout-v" style={{ color: vesselColor, fontSize: '0.84rem' }}>
                {tMode === 'hot' ? 'ขยายตัว (Vasodilation)' : tMode === 'cold' ? 'หดตัว (Vasoconstriction)' : 'ปกติ'}
              </div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">การตอบสนองเพิ่มเติม</div>
              <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
                {tMode === 'hot' ? 'หลั่งเหงื่อ ↑ • เมแทบอลิซึม ↓' : tMode === 'cold' ? 'สั่น (Shivering) • ขนลุก' : 'สมดุลสบาย'}
              </div>
            </div>
          </div>
        </>
      )}

      <div className="lesson-lab-note">
        <strong>อย่าจำสลับ:</strong> อากาศร้อน → หลอดเลือดฝอยใต้ผิวหนัง <strong>ขยายตัว</strong> เพื่อระบายความร้อน • CO₂ สูงในเลือด → เป็น <strong>กรด</strong> ต้องหายใจเร็ว-ลึก!
      </div>
    </div>
  );
}

function Bbh3Lab() {
  const [line, setLine] = useState('line1');
  const [stage, setStage] = useState(2);

  return (
    <div>
      <h4 className="lab-title">1st & 2nd Line Defense Inspector</h4>
      <p className="lab-desc">สลับดูด่านกั้นนอกร่างกายกับกลไกสู้เชื้อในเนื้อเยื่อ (ภูมิคุ้มกันไม่จำเพาะ)</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${line === 'line1' ? 'active' : ''}`} onClick={() => setLine('line1')}>
          ด่านที่ 1: ผิวหนัง/เยื่อเมือก
        </button>
        <button type="button" className={`lab-pill ${line === 'line2' ? 'active' : ''}`} onClick={() => setLine('line2')}>
          ด่านที่ 2: เชื้อทะลุเข้ามา!
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {line === 'line1' ? (
            <g>
              <rect x="12" y="14" width="218" height="24" rx="12" fill="rgba(16,185,129,0.16)" />
              <text x="121" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="#10B981">เชื้อถูกกั้นภายนอกร่างกาย ✓</text>

              {[36, 72, 118, 166, 202].map((bx) => (
                <g key={bx}>
                  <circle cx={bx} cy="52" r="6" fill="#EF4444" />
                  <path d={`M ${bx} 60 L ${bx} 68`} stroke="#EF4444" strokeWidth="1.5" />
                </g>
              ))}

              <rect x="14" y="76" width="214" height="28" rx="6" fill="#F59E0B" opacity="0.35" stroke="#F59E0B" strokeWidth="2" />
              <text x="121" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">ผิวหนัง (Skin) แข็งแรงไม่ฉีกขาด</text>

              <rect x="14" y="114" width="214" height="44" rx="12" fill="rgba(59,130,246,0.12)" stroke="#3B82F6" strokeOpacity="0.4" />
              {[34, 58, 82, 106, 130, 154, 178, 202].map((cx) => (
                <path key={cx} d={`M ${cx} 138 Q ${cx + 5} 126 ${cx + 8} 120`} stroke="#3B82F6" strokeWidth="2.4" fill="none" strokeLinecap="round" />
              ))}
              <text x="121" y="152" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text-sub)">เยื่อเมือก + ขนกวัด (Cilia) พัดเชื้อออก</text>

              <rect x="242" y="14" width="106" height="66" rx="14" fill="var(--glass-soft-bg)" stroke="#06B6D4" strokeWidth="1.5" />
              <text x="295" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="#06B6D4">Lysozyme</text>
              <text x="295" y="54" textAnchor="middle" fontSize="8.8" fill="var(--text-sub)">น้ำตา / น้ำลาย</text>
              <text x="295" y="68" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">ย่อยผนังแบคทีเรีย</text>

              <rect x="242" y="92" width="106" height="66" rx="14" fill="var(--glass-soft-bg)" stroke="#F97316" strokeWidth="1.5" />
              <text x="295" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F97316">กรด HCl</text>
              <text x="295" y="134" textAnchor="middle" fontSize="8.8" fill="var(--text-sub)">กระเพาะอาหาร</text>
              <text x="295" y="148" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">pH ≈ 2 ฆ่าเชื้อ</text>
            </g>
          ) : (
            <g>
              <rect x="14" y="42" width="114" height="18" rx="4" fill="#F59E0B" opacity="0.55" />
              <rect x="176" y="42" width="112" height="18" rx="4" fill="#F59E0B" opacity="0.55" />
              <path d="M 152 10 L 160 56 L 146 56 Z" fill="#EF4444" />
              <text x="152" y="24" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#EF4444">แผล!</text>

              <circle cx="144" cy="70" r="5" fill="#EF4444" />
              <circle cx="162" cy="76" r="5" fill="#EF4444" />

              <circle cx="62" cy="96" r="18" fill="rgba(139,92,246,0.28)" stroke="#8B5CF6" strokeWidth="2" />
              <text x="62" y="99" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">Mast</text>
              {stage >= 1 && (
                <g>
                  {[86, 98, 110].map((hx, idx) => (
                    <circle key={hx} cx={hx} cy={92 + idx * 8} r="3.4" fill="#8B5CF6" />
                  ))}
                  <text x="98" y="84" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#8B5CF6">Histamine</text>
                </g>
              )}

              <rect
                x="18"
                y="126"
                width="266"
                height={stage >= 2 ? 32 : 20}
                rx="14"
                fill="rgba(239,68,68,0.25)"
                stroke="#EF4444"
                strokeWidth="2"
                className="svg-bar"
              />
              <text x="151" y={stage >= 2 ? 146 : 140} textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#EF4444">
                {stage >= 2 ? 'หลอดเลือดขยาย (บวม • แดง • ร้อน • เจ็บ)' : 'หลอดเลือดปกติ'}
              </text>

              <g className="svg-spring" style={{ opacity: stage >= 3 ? 1 : 0.45 }}>
                <path
                  d="M 206 94 C 204 72 246 72 248 92 C 254 114 210 116 206 94 Z"
                  fill="rgba(16,185,129,0.28)"
                  stroke="#10B981"
                  strokeWidth="2.4"
                />
                <circle cx="228" cy="94" r="5" fill={stage >= 3 ? '#EF4444' : 'none'} />
                <text x="228" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#10B981">Phagocyte</text>
              </g>

              <rect x="302" y="28" width="42" height="118" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.6" />
              <rect
                x="315"
                y={stage >= 3 ? 44 : stage >= 2 ? 64 : 84}
                width="16"
                height={stage >= 3 ? 82 : stage >= 2 ? 62 : 42}
                rx="8"
                fill="#EF4444"
                className="svg-bar"
              />
              <circle cx="323" cy="130" r="11" fill="#EF4444" />
              <text x="323" y="20" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#EF4444">
                {stage >= 3 ? '38.8°C' : stage >= 2 ? '37.8°C' : '37.0°C'}
              </text>
            </g>
          )}
        </svg>
      </div>

      {line === 'line2' && (
        <div className="lab-pill-group">
          {[
            [1, '1: Histamine'],
            [2, '2: อักเสบ/บวมแดง'],
            [3, '3: ฟาโกไซต์ & ไข้'],
          ].map(([n, label]) => (
            <button key={n} type="button" className={`lab-pill ${stage === n ? 'active' : ''}`} onClick={() => setStage(n)}>
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ชนิดภูมิคุ้มกัน</div>
          <div className="lab-readout-v" style={{ color: '#F59E0B', fontSize: '0.84rem' }}>ไม่จำเพาะ (Innate)</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตัวเอกของด่าน</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
            {line === 'line1' ? 'ผิวหนัง, Cilia, Lysozyme, HCl' : 'Mast Cell, Phagocyte, NK Cell'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อสอบชอบหลอก:</strong> ฟาโกไซต์ (นิวโทรฟิล/แมโครฟาจ) และการอักเสบเป็นภูมิคุ้มกัน <strong>ไม่จำเพาะ</strong> — ทำงานทันที แต่ไม่สร้างแอนติบอดีและไม่มี Memory cell!
      </div>
    </div>
  );
}

function Bbh4Lab({ accent = '#10B981' }) {
  const [kind, setKind] = useState('vaccine');
  const [booster, setBooster] = useState(true);

  const isVac = kind === 'vaccine';
  const color = isVac ? accent : '#8B5CF6';

  const vaccinePath = booster
    ? 'M 32 142 L 62 142 C 88 142 104 94 128 96 C 148 98 164 114 188 112 C 204 110 212 30 236 28 C 266 26 292 52 336 62'
    : 'M 32 142 L 62 142 C 88 142 104 94 128 96 C 158 98 205 112 336 122';
  const serumPath = booster
    ? 'M 32 142 L 38 44 C 58 46 82 96 118 128 C 146 140 166 142 192 142 L 336 142'
    : 'M 32 142 L 38 44 C 58 46 82 96 118 128 C 146 140 166 142 192 142 L 336 142';

  return (
    <div>
      <h4 className="lab-title">Active (วัคซีน) vs Passive (เซรุ่ม) Curve</h4>
      <p className="lab-desc">เทียบความเร็วและระยะเวลาของแอนติบอดี เมื่อฉีดวัคซีน vs เซรุ่ม พร้อมติดเชื้อซ้ำ</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${isVac ? 'active' : ''}`} onClick={() => setKind('vaccine')}>
          วัคซีน (Active)
        </button>
        <button type="button" className={`lab-pill ${!isVac ? 'active' : ''}`} onClick={() => setKind('serum')}>
          เซรุ่ม (Passive)
        </button>
        <button
          type="button"
          className={`lab-pill ${booster ? 'active' : ''}`}
          style={{ border: `1.5px solid ${booster ? color : 'var(--border)'}` }}
          onClick={() => setBooster((v) => !v)}
        >
          ติดเชื้อซ้ำ: {booster ? 'เปิด' : 'ปิด'}
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <line x1="32" y1="18" x2="32" y2="142" stroke="var(--text-muted)" strokeWidth="1.5" />
          <line x1="32" y1="142" x2="342" y2="142" stroke="var(--text-muted)" strokeWidth="1.5" />
          <line x1="32" y1="108" x2="342" y2="108" stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="5 4" />
          <text x="340" y="103" textAnchor="end" fontSize="8.8" fontWeight="700" fill="#F59E0B">ระดับป้องกันโรค</text>

          {booster && (
            <g>
              <line x1="192" y1="20" x2="192" y2="142" stroke="#EF4444" strokeWidth="1.3" strokeDasharray="3 3" />
              <text x="192" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#EF4444">รับเชื้อซ้ำ</text>
            </g>
          )}

          <path
            d={isVac ? vaccinePath : serumPath}
            fill="none"
            stroke={color}
            strokeWidth="3.8"
            strokeLinecap="round"
            className="svg-smooth"
          />

          <text x="16" y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-sub)" transform="rotate(-90 16 84)">
            แอนติบอดี
          </text>
          <text x="32" y="159" fontSize="8.8" fill="var(--text-sub)">0</text>
          <text x="112" y="159" fontSize="8.8" fill="var(--text-sub)">2 สัป.</text>
          <text x="192" y="159" fontSize="8.8" fill="var(--text-sub)">4 สัป.</text>
          <text x="272" y="159" fontSize="8.8" fill="var(--text-sub)">6 สัป.</text>
          <text x="332" y="159" textAnchor="end" fontSize="8.8" fill="var(--text-sub)">8 สัป.</text>

          {isVac ? (
            <text x={booster ? 248 : 132} y={booster ? 22 : 86} textAnchor="middle" fontSize="9" fontWeight="700" fill={accent}>
              {booster ? 'Memory cell พุ่งแรง×10!' : 'สร้างช้า • อยู่นาน'}
            </text>
          ) : (
            <g>
              <text x="95" y="34" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8B5CF6">
                ออกฤทธิ์ทันที • ไม่มี Memory cell
              </text>
              {booster && (
                <text x="266" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#EF4444">
                  ⚠ ไม่มี Memory cell → ไม่พุ่ง!
                </text>
              )}
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สิ่งที่ฉีด & ความเร็ว</div>
          <div className="lab-readout-v" style={{ color, fontSize: '0.84rem' }}>
            {isVac ? 'แอนติเจน • ขึ้นช้า (หลายวัน)' : 'แอนติบอดีสำเร็จรูป • ทันที!'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">Memory cell & อายุภูมิ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
            {isVac ? 'มี ✓ (คุ้มกันยาวนาน)' : 'ไม่มี ✗ (สลายไว/อยู่สั้น)'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> <strong>แอนติเจน</strong> = เชื้อโรค/วัคซีน • <strong>แอนติบอดี</strong> = อาวุธจาก B-cell • <strong>น้ำนมแม่</strong> เป็นภูมิคุ้มกันรับมา (Passive)!
      </div>
    </div>
  );
}

/* =========================================================
   CHAPTER 3: การดำรงชีวิตของพืช (bbp-1 .. bbp-4)
   ========================================================= */

function Bbp1Lab({ accent = '#10B981' }) {
  const [light, setLight] = useState(55);
  const [co2, setCo2] = useState(65);
  const [temp, setTemp] = useState(28);

  const l = clamp(light, 0, 100);
  const c = clamp(co2, 0, 100);
  const t = clamp(temp, 5, 50);

  const tempFactor =
    t <= 30
      ? clamp((t - 2) / 28, 0.15, 1)
      : t <= 40
      ? clamp(1 - (t - 30) * 0.03, 0.7, 1)
      : clamp(0.7 - (t - 40) * 0.068, 0.02, 0.7);

  const cap = Math.min(c * 0.95 + 8, 95) * tempFactor;
  const calcGross = (lx) => {
    const k = 28;
    return cap * (lx / (lx + k)) * 1.25;
  };
  const resp = 11;
  const curNet = calcGross(l) - resp;
  const denature = t > 40;
  const limiting = denature
    ? 'อุณหภูมิสูง (>40°C เอนไซม์เสียสภาพ!)'
    : l < 35
    ? 'ความเข้มแสง'
    : c < 55
    ? 'ความเข้มข้น CO₂'
    : t < 18
    ? 'อุณหภูมิต่ำ (เอนไซม์ทำงานช้า)'
    : 'CO₂ / อิ่มตัวแสงแล้ว';

  const pts = [];
  for (let lx = 0; lx <= 100; lx += 5) {
    const net = calcGross(lx) - resp;
    const x = 36 + (lx / 100) * 304;
    const y = clamp(128 - (net / 90) * 92, 22, 152);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const dotX = 36 + (l / 100) * 304;
  const dotY = clamp(128 - (curNet / 90) * 92, 22, 152);

  return (
    <div>
      <h4 className="lab-title">Limiting Factor Curve (สังเคราะห์ด้วยแสง)</h4>
      <p className="lab-desc">ปรับแสง, CO₂ และอุณหภูมิ เพื่อหาจุดชดเชยแสง จุดอิ่มตัวแสง และภาวะเอนไซม์เสียสภาพ</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bbp1-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={denature ? '#EF4444' : accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <line x1="36" y1="20" x2="36" y2="152" stroke="var(--text-muted)" strokeWidth="1.4" />
          <line x1="36" y1="128" x2="342" y2="128" stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 4" />
          <text x="340" y="123" textAnchor="end" fontSize="8.4" fill="var(--text-sub)">จุดชดเชยแสง (สุทธิ=0)</text>

          <polygon points={`36,128 ${pts.join(' ')} 340,128`} fill="url(#bbp1-area)" />
          <polyline points={pts.join(' ')} fill="none" stroke={denature ? '#EF4444' : accent} strokeWidth="3" strokeLinecap="round" />

          <line x1={dotX} y1="128" x2={dotX} y2={dotY} stroke={denature ? '#EF4444' : '#3B82F6'} strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx={dotX} cy={dotY} r="7" fill={denature ? '#EF4444' : accent} stroke="#ffffff" strokeWidth="2" className="svg-smooth" />

          {denature && (
            <g>
              <rect x="78" y="20" width="224" height="22" rx="11" fill="#EF4444" />
              <text x="190" y="34" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#ffffff">
                ⚠ &gt;40°C เอนไซม์เสียสภาพ (Denature)!
              </text>
            </g>
          )}

          <text x="18" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-sub)" transform="rotate(-90 18 88)">
            อัตราการตรึง CO₂ สุทธิ
          </text>
          <text x="190" y="166" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
            ความเข้มแสง (0% → 100%)
          </text>
        </svg>
      </div>

      <div className="lesson-lab-grid-3">
        <div className="slider-group">
          <div className="slider-label-row"><span>แสง</span><span>{l}%</span></div>
          <input type="range" min="0" max="100" value={l} onChange={(e) => setLight(clamp(+e.target.value, 0, 100))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>CO₂</span><span>{c}%</span></div>
          <input type="range" min="0" max="100" value={c} onChange={(e) => setCo2(clamp(+e.target.value, 0, 100))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>อุณหภูมิ</span><span style={{ color: denature ? '#EF4444' : 'var(--text)' }}>{t}°C</span></div>
          <input type="range" min="5" max="50" value={t} onChange={(e) => setTemp(clamp(+e.target.value, 5, 50))} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราตรึง CO₂ สุทธิ</div>
          <div className="lab-readout-v" style={{ color: denature || curNet < 0 ? '#EF4444' : accent, fontSize: '0.86rem' }}>
            {curNet >= 0 ? `+${curNet.toFixed(0)}` : curNet.toFixed(0)} {curNet < 0 ? '(หายใจ>สร้าง)' : ''}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ปัจจัยจำกัดหลัก</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>{limiting}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> แก๊ส <strong>O₂ มาจากน้ำ (H₂O)</strong> ในปฏิกิริยาแสง (ไทลาคอยด์) ไม่ได้มาจาก CO₂ • พืชดูดแสง <strong>น้ำเงินและแดง</strong> ดีสุด (สะท้อนเขียว)!
      </div>
    </div>
  );
}

function Bbp2Lab({ accent = '#10B981' }) {
  const [light, setLight] = useState(75);
  const [soilWater, setSoilWater] = useState(70);
  const [vessel, setVessel] = useState('xylem');

  const l = clamp(light, 0, 100);
  const w = clamp(soilWater, 0, 100);
  const lowWater = w < 30;
  const openRatio = lowWater ? 0.08 : clamp((l * 0.8 + w * 0.35 - 12) / 95, 0.05, 1);
  const gapW = 2 + openRatio * 20;

  return (
    <div>
      <h4 className="lab-title">Guard Cell Turgor & Xylem/Phloem Switcher</h4>
      <p className="lab-desc">ปรับแสง (K⁺) และน้ำในดินดูการเปิด-ปิดปากใบ พร้อมเปรียบเทียบท่อไซเลม-โฟลเอ็ม</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${vessel === 'xylem' ? 'active' : ''}`} onClick={() => setVessel('xylem')}>
          Xylem (น้ำขึ้นทางเดียว)
        </button>
        <button type="button" className={`lab-pill ${vessel === 'phloem' ? 'active' : ''}`} onClick={() => setVessel('phloem')}>
          Phloem (ซูโครส ขึ้น-ลง)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <text x="108" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">เซลล์คุม & ปากใบ</text>

          <g className="svg-spring">
            <path
              d={`M ${108 - gapW / 2} 38 Q ${58 - openRatio * 18} 88 ${108 - gapW / 2} 138 Q ${86 - openRatio * 6} 88 ${108 - gapW / 2} 38 Z`}
              fill={openRatio > 0.3 ? 'rgba(16,185,129,0.58)' : 'rgba(245,158,11,0.4)'}
              stroke="#059669"
              strokeWidth="3"
            />
            <path
              d={`M ${108 + gapW / 2} 38 Q ${158 + openRatio * 18} 88 ${108 + gapW / 2} 138 Q ${130 + openRatio * 6} 88 ${108 + gapW / 2} 38 Z`}
              fill={openRatio > 0.3 ? 'rgba(16,185,129,0.58)' : 'rgba(245,158,11,0.4)'}
              stroke="#059669"
              strokeWidth="3"
            />
            <ellipse cx="108" cy="88" rx={Math.max(1.5, gapW / 2)} ry={Math.max(12, 34 * openRatio)} fill="var(--bg-elev)" stroke="none" />
          </g>

          <text x="108" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={openRatio > 0.45 ? accent : '#F59E0B'}>
            {lowWater ? 'ปิด! (ขาดน้ำ→ABA↑)' : openRatio > 0.45 ? `เปิดกว้าง (${Math.round(openRatio * 100)}%)` : `เปิดแคบ (${Math.round(openRatio * 100)}%)`}
          </text>

          {openRatio > 0.35 ? (
            <g>
              <text x="42" y="88" fontSize="8.8" fontWeight="700" fill="#3B82F6">K⁺→</text>
              <text x="155" y="88" fontSize="8.8" fontWeight="700" fill="#3B82F6">←H₂O</text>
            </g>
          ) : (
            <text x="108" y="91" textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#EF4444">K⁺ออก</text>
          )}

          <line x1="212" y1="18" x2="212" y2="158" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="4 4" />

          <g opacity={vessel === 'xylem' ? 1 : 0.35} style={{ cursor: 'pointer' }} onClick={() => setVessel('xylem')}>
            <rect x="234" y="34" width="38" height="108" rx="8" fill="rgba(59,130,246,0.18)" stroke="#3B82F6" strokeWidth={vessel === 'xylem' ? 3 : 1.5} />
            <text x="253" y="25" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#3B82F6">Xylem</text>
            <path d="M 253 128 L 253 48 M 246 58 L 253 48 L 260 58" stroke="#3B82F6" strokeWidth="3" fill="none" strokeLinecap="round" />
            <text x="253" y="156" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-sub)">ราก→ยอด</text>
          </g>

          <g opacity={vessel === 'phloem' ? 1 : 0.35} style={{ cursor: 'pointer' }} onClick={() => setVessel('phloem')}>
            <rect x="296" y="34" width="38" height="108" rx="8" fill="rgba(245,158,11,0.18)" stroke="#F59E0B" strokeWidth={vessel === 'phloem' ? 3 : 1.5} />
            <line x1="296" y1="74" x2="334" y2="74" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="296" y1="106" x2="334" y2="106" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
            <text x="315" y="25" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#F59E0B">Phloem</text>
            <path d="M 308 124 L 308 52 M 303 59 L 308 52 L 313 59" stroke="#F59E0B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <path d="M 322 52 L 322 124 M 317 117 L 322 124 L 327 117" stroke="#F59E0B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <text x="315" y="156" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-sub)">2 ทิศทาง</text>
          </g>
        </svg>
      </div>

      <div className="lab-readout-grid" style={{ marginBottom: 10 }}>
        <div className="slider-group" style={{ marginBottom: 0 }}>
          <div className="slider-label-row"><span>แสง / K⁺ Pump</span><span>{l}%</span></div>
          <input type="range" min="0" max="100" value={l} onChange={(e) => setLight(clamp(+e.target.value, 0, 100))} className="range-input" />
        </div>
        <div className="slider-group" style={{ marginBottom: 0 }}>
          <div className="slider-label-row"><span>น้ำในดิน</span><span>{w}%</span></div>
          <input type="range" min="0" max="100" value={w} onChange={(e) => setSoilWater(clamp(+e.target.value, 0, 100))} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">กลไกปากใบ</div>
          <div className="lab-readout-v" style={{ color: openRatio > 0.35 ? accent : '#F59E0B', fontSize: '0.82rem' }}>
            {lowWater ? 'ABA↑ ดึง K⁺ ออก → แฟบปิด' : openRatio > 0.35 ? 'K⁺ เข้า → น้ำเข้า → เต่งเปิด' : 'แสงน้อย → K⁺ ออก → แฟบ'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{vessel === 'xylem' ? 'ท่อ Xylem' : 'ท่อ Phloem'}</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
            {vessel === 'xylem' ? 'เซลล์ตาย • น้ำ+แร่ธาตุ ขึ้นทางเดียว' : 'เซลล์มีชีวิต • ซูโครส Source→Sink'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> พืชไม่ได้ลำเลียง "แป้ง" ในโฟลเอ็ม เพราะแป้งไม่ละลายน้ำ — ต้องเปลี่ยนเป็น <strong>น้ำตาลซูโครส (Sucrose)</strong> ก่อนเสมอ!
      </div>
    </div>
  );
}

function Bbp3Lab({ accent = '#10B981' }) {
  const [hormone, setHormone] = useState('auxin');
  const [ratio, setRatio] = useState(35); // 0 = high Auxin (root), 100 = high Cyto (shoot)

  const info = {
    auxin: { label: 'Auxin', role: 'ข่มตาข้าง (Apical Dominance) • เร่งรากกิ่งปักชำ', pair: 'ตรงข้าม Cytokinin', color: '#10B981' },
    cyto: { label: 'Cytokinin', role: 'แบ่งเซลล์ • แตกตาข้างเป็นพุ่ม • ชะลอใบแก่', pair: 'ตรงข้าม Auxin', color: '#06B6D4' },
    ga: { label: 'Gibberellin', role: 'ยืดปล้องลำต้น • กระตุ้นเมล็ดงอก • องุ่นไร้เมล็ด', pair: 'ตรงข้าม ABA', color: '#3B82F6' },
    eth: { label: 'Ethylene', role: 'ฮอร์โมนแก๊ส (C₂H₄) เร่งผลสุก • ใบ/ดอกหลุดร่วง', pair: 'ชนิดเดียวที่เป็นแก๊ส!', color: '#F59E0B' },
    aba: { label: 'ABA', role: 'สั่งปิดปากใบตอนแล้ง • รักษาการพักตัวของเมล็ด', pair: 'ตรงข้าม Gibberellin', color: '#EF4444' },
  };
  const h = info[hormone] || info.auxin;
  const r = clamp(ratio, 0, 100);
  const callusResult = r < 35 ? 'Auxin สูง → เกิดราก!' : r > 65 ? 'Cyto สูง → เกิดยอด!' : 'สมดุล → ก้อนแคลลัส';

  return (
    <div>
      <h4 className="lab-title">5-Hormone Plant Growth Lab</h4>
      <p className="lab-desc">เลือกฮอร์โมนพืชทั้ง 5 กลุ่ม ดูผลการเจริญเติบโตและคู่ต้านกัน (Antagonism)</p>

      <div className="lab-pill-group">
        {Object.entries(info).map(([k, v]) => (
          <button key={k} type="button" className={`lab-pill ${hormone === k ? 'active' : ''}`} onClick={() => setHormone(k)}>
            {v.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <rect x="64" y="128" width="120" height="32" rx="10" fill="rgba(146,64,14,0.22)" stroke="#B45309" strokeOpacity="0.4" />

          <g className="svg-spring" style={{ transform: `scaleY(${hormone === 'ga' ? 1.28 : 1})` }}>
            <line x1="124" y1="128" x2="124" y2="54" stroke={hormone === 'aba' ? '#D97706' : accent} strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="104" cy="88" rx="18" ry="8" fill={hormone === 'aba' ? '#F59E0B' : '#34D399'} transform={hormone === 'aba' ? 'rotate(24 104 88)' : 'rotate(-24 104 88)'} />
            <ellipse cx="144" cy="78" rx="18" ry="8" fill={hormone === 'eth' ? '#FBBF24' : '#10B981'} transform={hormone === 'eth' ? 'rotate(48 144 78)' : 'rotate(22 144 78)'} />
          </g>

          {hormone === 'cyto' && (
            <g className="svg-spring">
              <path d="M 124 94 L 90 74 M 124 88 L 160 66" stroke="#06B6D4" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="88" cy="72" r="9" fill="#22D3EE" />
              <circle cx="162" cy="64" r="9" fill="#22D3EE" />
            </g>
          )}

          {hormone === 'auxin' && (
            <g stroke="#10B981" strokeWidth="2.8" fill="none">
              <path d="M 124 128 Q 108 146 92 152 M 124 128 Q 124 148 124 156 M 124 128 Q 142 146 156 152" />
            </g>
          )}

          {hormone === 'ga' && (
            <g>
              <circle cx="148" cy="54" r="6" fill="#8B5CF6" />
              <circle cx="158" cy="60" r="6" fill="#8B5CF6" />
              <circle cx="148" cy="66" r="6" fill="#8B5CF6" />
            </g>
          )}

          {hormone === 'eth' && (
            <g>
              <circle cx="148" cy="96" r="10" fill="#F97316" />
              {[138, 162, 152].map((gx, i) => (
                <circle key={gx} cx={gx} cy={46 - i * 8} r="4" fill="#F59E0B" opacity="0.7" />
              ))}
              <text x="160" y="34" fontSize="9.2" fontWeight="700" fill="#F59E0B">แก๊ส C₂H₄</text>
            </g>
          )}

          {hormone === 'aba' && (
            <g>
              <rect x="82" y="138" width="22" height="14" rx="7" fill="#EF4444" />
              <text x="93" y="148" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">พัก</text>
              <text x="124" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#EF4444">ปิดปากใบต้านแล้ง!</text>
            </g>
          )}

          <rect x="210" y="24" width="136" height="128" rx="16" fill="var(--glass-soft-bg)" stroke={h.color} strokeWidth="1.5" />
          <text x="278" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fill={h.color}>เพาะเลี้ยงเนื้อเยื่อ</text>
          <ellipse cx="278" cy="92" rx={r > 65 ? 16 : r < 35 ? 18 : 26} ry="16" fill="rgba(245,158,11,0.32)" stroke="#F59E0B" strokeWidth="1.8" />
          {r < 35 && (
            <path d="M 268 106 L 260 128 M 278 108 L 278 132 M 288 106 L 296 128" stroke="#10B981" strokeWidth="2.8" strokeLinecap="round" />
          )}
          {r > 65 && (
            <path d="M 278 76 L 278 54 M 278 68 L 264 58 M 278 66 L 292 56" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
          )}
          <text x="278" y="142" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">{callusResult}</text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>อัตราส่วน Auxin (ราก) ⟷ Cytokinin (ยอด)</span>
          <span style={{ color: r < 35 ? '#10B981' : r > 65 ? '#06B6D4' : '#F59E0B' }}>
            {r < 35 ? 'Auxin สูง' : r > 65 ? 'Cyto สูง' : 'สมดุล'}
          </span>
        </div>
        <input type="range" min="0" max="100" value={r} onChange={(e) => setRatio(clamp(+e.target.value, 0, 100))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">บทบาทหลัก</div>
          <div className="lab-readout-v" style={{ color: h.color, fontSize: '0.82rem' }}>{h.role}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คู่ตรงข้าม / จุดเด่น</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>{h.pair}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> บ่มมะม่วงดิบด้วยกล้วยสุกในถุงปิดสุกเร็วขึ้นเพราะ <strong>แก๊สเอทิลีน (C₂H₄)</strong> ที่กล้วยสุกปล่อยออกมา ไม่ใช่ความร้อนหรือ CO₂!
      </div>
    </div>
  );
}

function Bbp4Lab({ accent = '#10B981' }) {
  const [tab, setTab] = useState('tropism');
  const [sunAngle, setSunAngle] = useState(42);
  const [nightLen, setNightLen] = useState(14);
  const [nightFlash, setNightFlash] = useState(false);

  const ang = clamp(sunAngle, -60, 60);
  const sunRad = ((ang - 90) * Math.PI) / 180;
  const sunX = 124 + Math.cos(sunRad) * 82;
  const sunY = 126 + Math.sin(sunRad) * 82;
  const tipX = 124 + (ang / 60) * 38;
  const auxinSide = ang > 8 ? 'ด้านซ้าย (ฝั่งมืด)' : ang < -8 ? 'ด้านขวา (ฝั่งมืด)' : 'กระจายสมดุลทั้ง 2 ด้าน';

  const night = clamp(nightLen, 4, 18);
  const day = 24 - night;
  const maxDarkSegment = nightFlash ? night / 2 : night;
  const shortDayBloom = maxDarkSegment >= 12;
  const longDayBloom = maxDarkSegment < 12;

  return (
    <div>
      <h4 className="lab-title">Tropism (Auxin) & Photoperiodism Lab</h4>
      <p className="lab-desc">ปรับมุมดวงอาทิตย์ดูยอดโค้งเข้าหาแสง หรือทดลองช่วงมืด+แสงแฟลชคั่นกลางคืน</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${tab === 'tropism' ? 'active' : ''}`} onClick={() => setTab('tropism')}>
          Phototropism (แสง)
        </button>
        <button type="button" className={`lab-pill ${tab === 'photo' ? 'active' : ''}`} onClick={() => setTab('photo')}>
          โฟโตพีเรียด (ออกดอก)
        </button>
      </div>

      {tab === 'tropism' ? (
        <>
          <div className="lab-canvas-box">
            <svg viewBox="0 0 360 175" className="lab-svg">
              <circle cx={sunX} cy={sunY} r="14" fill="#FBBF24" className="svg-smooth" />
              <line x1={sunX} y1={sunY} x2={tipX} y2={62} stroke="#FBBF24" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.7" />

              <rect x="80" y="128" width="88" height="30" rx="8" fill="rgba(146,64,14,0.22)" stroke="#B45309" strokeOpacity="0.4" />
              <path
                d={`M 124 128 Q 124 88 ${tipX} 52`}
                fill="none"
                stroke={accent}
                strokeWidth="8"
                strokeLinecap="round"
                className="svg-smooth"
              />
              <ellipse cx={tipX - 10} cy="56" rx="13" ry="6" fill="#34D399" transform={`rotate(${ang * 0.5 - 22} ${tipX - 10} 56)`} />
              <ellipse cx={tipX + 10} cy="56" rx="13" ry="6" fill="#10B981" transform={`rotate(${ang * 0.5 + 22} ${tipX + 10} 56)`} />

              <rect x="242" y="24" width="106" height="122" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.4" />
              <text x="295" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">ซูมลำต้น (Auxin)</text>
              <rect x="272" y="54" width="22" height={ang > 8 ? 72 : 52} rx="4" fill="#F59E0B" opacity={ang > 8 ? 0.72 : 0.35} className="svg-bar" />
              <rect x="296" y="54" width="22" height={ang < -8 ? 72 : 52} rx="4" fill="#F59E0B" opacity={ang < -8 ? 0.72 : 0.35} className="svg-bar" />
              <text x="283" y="138" textAnchor="middle" fontSize="8" fill="var(--text-sub)">ซ้าย</text>
              <text x="307" y="138" textAnchor="middle" fontSize="8" fill="var(--text-sub)">ขวา</text>
            </svg>
          </div>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>มุมดวงอาทิตย์ (ซ้าย ← กลาง → ขวา)</span>
              <span style={{ color: '#F59E0B' }}>{ang > 0 ? `+${ang}°` : `${ang}°`}</span>
            </div>
            <input type="range" min="-60" max="60" step="2" value={ang} onChange={(e) => setSunAngle(clamp(+e.target.value, -60, 60))} className="range-input" />
          </div>
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <div className="lab-readout-k">บริเวณ Auxin สะสมมาก</div>
              <div className="lab-readout-v" style={{ color: '#F59E0B', fontSize: '0.84rem' }}>{auxinSide}</div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">การโค้งของยอด</div>
              <div className="lab-readout-v" style={{ color: accent, fontSize: '0.84rem' }}>
                {ang > 8 ? 'โค้งขวาเข้าหาแสง' : ang < -8 ? 'โค้งซ้ายเข้าหาแสง' : 'ตั้งตรง'}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="lab-canvas-box">
            <svg viewBox="0 0 360 175" className="lab-svg">
              <text x="180" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                กลางวัน {day} ชม. • กลางคืน {night} ชม. (วิกฤตมืด = 12 ชม.)
              </text>

              <rect x="20" y="34" width={(day / 24) * 320} height="28" rx="8" fill="#FBBF24" />
              <rect x={20 + (day / 24) * 320} y="34" width={(night / 24) * 320} height="28" rx="8" fill="#4338CA" />
              {nightFlash && (
                <rect
                  x={20 + (day / 24) * 320 + ((night / 24) * 320) / 2 - 4}
                  y="32"
                  width="8"
                  height="32"
                  fill="#FEF08A"
                />
              )}
              <text x="180" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={maxDarkSegment >= 12 ? '#6366F1' : '#F59E0B'}>
                ช่วงมืดต่อเนื่องยาวสุด: {maxDarkSegment.toFixed(1)} ชม. {nightFlash ? '(ถูกแสงแฟลชตัด!)' : ''}
              </text>

              <rect x="24" y="92" width="150" height="68" rx="14" fill="var(--glass-soft-bg)" stroke={shortDayBloom ? '#EC4899' : 'var(--border)'} strokeWidth="2" />
              <text x="99" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">พืชวันสั้น (เบญจมาศ)</text>
              <circle cx="99" cy="134" r="10" fill={shortDayBloom ? '#EC4899' : '#6B7280'} />
              <text x="99" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={shortDayBloom ? '#EC4899' : 'var(--text-muted)'}>
                {shortDayBloom ? 'ออกดอก!' : 'ไม่ออกดอก'}
              </text>

              <rect x="186" y="92" width="150" height="68" rx="14" fill="var(--glass-soft-bg)" stroke={longDayBloom ? '#10B981' : 'var(--border)'} strokeWidth="2" />
              <text x="261" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">พืชวันยาว (ผักโขม)</text>
              <circle cx="261" cy="134" r="10" fill={longDayBloom ? '#10B981' : '#6B7280'} />
              <text x="261" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={longDayBloom ? '#10B981' : 'var(--text-muted)'}>
                {longDayBloom ? 'ออกดอก!' : 'ไม่ออกดอก'}
              </text>
            </svg>
          </div>
          <div className="lab-pill-group">
            <button type="button" className={`lab-pill ${nightFlash ? 'active' : ''}`} onClick={() => setNightFlash((v) => !v)}>
              ⚡ แสงแฟลชคั่นกลางคืน: {nightFlash ? 'เปิด' : 'ปิด'}
            </button>
          </div>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>ความยาวกลางคืนรวม</span>
              <span style={{ color: '#6366F1' }}>{night} ชม.</span>
            </div>
            <input type="range" min="4" max="18" step="1" value={night} onChange={(e) => setNightLen(clamp(+e.target.value, 4, 18))} className="range-input" />
          </div>
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <div className="lab-readout-k">พืชวันสั้น (ต้องการมืด ≥12 ชม.)</div>
              <div className="lab-readout-v" style={{ color: shortDayBloom ? '#EC4899' : 'var(--text-muted)', fontSize: '0.84rem' }}>
                {shortDayBloom ? 'ออกดอก ✓' : 'ไม่ออกดอก ✗'}
              </div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">พืชวันยาว (ต้องการมืด &lt;12 ชม.)</div>
              <div className="lab-readout-v" style={{ color: longDayBloom ? accent : 'var(--text-muted)', fontSize: '0.84rem' }}>
                {longDayBloom ? 'ออกดอก ✓' : 'ไม่ออกดอก ✗'}
              </div>
            </div>
          </div>
        </>
      )}

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> ออกซิน <strong>หนีแสงไปด้านมืด</strong> (ยอดโค้งหาแสง) • ส่วนในราก ออกซินสูงจะ <strong>ยับยั้ง</strong> การยืด! และโฟโตพีเรียดวัด <strong>ความยาวช่วงมืดต่อเนื่อง</strong>
      </div>
    </div>
  );
}

/* =========================================================
   CHAPTER 4: พันธุศาสตร์และวิวัฒนาการ (bbg-1 .. bbg-4)
   ========================================================= */

function Bbg1Lab({ accent = '#10B981' }) {
  const [zoom, setZoom] = useState(4); // 0 cell, 1 nucleus, 2 chrom, 3 dna, 4 bases
  const [templateBase, setTemplateBase] = useState('A');
  const [pickBase, setPickBase] = useState('T');

  const levels = [
    { id: 0, label: 'เซลล์', desc: 'เซลล์ร่างกายมนุษย์มี DNA อยู่ในนิวเคลียส (2n = 46)' },
    { id: 1, label: 'นิวเคลียส', desc: 'มีเยื่อหุ้ม 2 ชั้นเก็บโครมาทิน (DNA + ฮิสโตน)' },
    { id: 2, label: 'โครโมโซม', desc: '44 ออโตโซม + 2 โครโมโซมเพศ (XX หญิง / XY ชาย)' },
    { id: 3, label: 'DNA เกลียวคู่', desc: 'เกลียวคู่สายโพลีนิวคลีโอไทด์ จับคู่เบส A-T, C-G' },
    { id: 4, label: 'คู่เบส', desc: 'A=T (2 พันธะไฮโดรเจน) • C≡G (3 พันธะไฮโดรเจน)' },
  ];
  const pairMap = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const mrnaMap = { A: 'U', T: 'A', C: 'G', G: 'C' };
  const baseColors = { A: '#EF4444', T: '#3B82F6', C: '#F59E0B', G: '#10B981' };
  const valid = pairMap[templateBase] === pickBase;
  const bonds = templateBase === 'A' || templateBase === 'T' ? 2 : 3;

  return (
    <div>
      <h4 className="lab-title">DNA → Gene → Chromosome Zoom & Chargaff Builder</h4>
      <p className="lab-desc">ซูมตั้งแต่ระดับเซลล์ถึงคู่เบส พร้อมทดลองจับคู่เบสตามกฎชาร์กาฟฟ์</p>

      <div className="lab-pill-group">
        {levels.map((lv) => (
          <button key={lv.id} type="button" className={`lab-pill ${zoom === lv.id ? 'active' : ''}`} onClick={() => setZoom(lv.id)}>
            {lv.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {zoom === 0 && (
            <g className="svg-spring">
              <circle cx="180" cy="88" r="64" fill="rgba(16,185,129,0.16)" stroke={accent} strokeWidth="3.5" />
              <circle cx="180" cy="88" r="24" fill="rgba(139,92,246,0.34)" stroke="#8B5CF6" strokeWidth="2.5" />
              <text x="180" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">2n=46</text>
              <text x="180" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">เซลล์ร่างกาย (Diploid)</text>
            </g>
          )}
          {zoom === 1 && (
            <g className="svg-spring">
              <circle cx="180" cy="88" r="56" fill="rgba(139,92,246,0.18)" stroke="#8B5CF6" strokeWidth="4" strokeDasharray="16 6" />
              <path d="M 146 72 Q 180 48 214 78 T 148 106 Q 184 128 216 96" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
              <text x="180" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">นิวเคลียส • โครมาทิน (DNA+ฮิสโตน)</text>
            </g>
          )}
          {zoom === 2 && (
            <g className="svg-spring">
              <path d="M 150 32 C 170 68 170 108 150 144 M 210 32 C 190 68 190 108 210 144" stroke="#8B5CF6" strokeWidth="18" strokeLinecap="round" fill="none" />
              <rect x="142" y="54" width="76" height="8" rx="4" fill="#10B981" />
              <text x="275" y="62" fontSize="9.5" fontWeight="700" fill="#10B981">← ยีน (Gene)</text>
              <text x="180" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text-sub)">44 ออโตโซม + XX (หญิง) / XY (ชาย)</text>
            </g>
          )}
          {zoom === 3 && (
            <g>
              {Array.from({ length: 9 }).map((_, i) => {
                const x = 44 + i * 34;
                const y1 = 88 + Math.sin(i * 0.85) * 34;
                const y2 = 88 - Math.sin(i * 0.85) * 34;
                return (
                  <g key={i}>
                    <line x1={x} y1={y1} x2={x} y2={y2} stroke={['#EF4444', '#3B82F6', '#F59E0B', '#10B981'][i % 4]} strokeWidth="4" />
                    <circle cx={x} cy={y1} r="5.5" fill="#8B5CF6" />
                    <circle cx={x} cy={y2} r="5.5" fill="#06B6D4" />
                  </g>
                );
              })}
              <text x="180" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">DNA เกลียวคู่ (Double Helix)</text>
            </g>
          )}
          {zoom === 4 && (
            <g>
              <rect x="52" y="54" width="84" height="58" rx="14" fill={baseColors[templateBase]} />
              <text x="94" y="90" textAnchor="middle" fontSize="22" fontWeight="800" fill="#ffffff">{templateBase}</text>
              <text x="94" y="42" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">สายแม่แบบ (DNA)</text>

              <rect x="224" y="54" width="84" height="58" rx="14" fill={baseColors[pickBase]} opacity={valid ? 1 : 0.6} />
              <text x="266" y="90" textAnchor="middle" fontSize="22" fontWeight="800" fill="#ffffff">{pickBase}</text>
              <text x="266" y="42" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">สายคู่สม (DNA)</text>

              {valid ? (
                <g>
                  {Array.from({ length: bonds }).map((_, b) => (
                    <line
                      key={b}
                      x1="142"
                      y1={bonds === 2 ? 74 + b * 18 : 66 + b * 16}
                      x2="218"
                      y2={bonds === 2 ? 74 + b * 18 : 66 + b * 16}
                      stroke={accent}
                      strokeWidth="3.2"
                      strokeDasharray="6 4"
                    />
                  ))}
                  <text x="180" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill={accent}>
                    ✓ ถูกต้อง! {bonds} พันธะไฮโดรเจน • mRNA={mrnaMap[templateBase]}
                  </text>
                </g>
              ) : (
                <text x="180" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EF4444">
                  ✗ จับคู่ผิด! {templateBase} ต้องคู่กับ {pairMap[templateBase]}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>

      {zoom === 4 && (
        <div className="lab-readout-grid" style={{ marginBottom: 8 }}>
          <div>
            <div className="lab-readout-k" style={{ marginBottom: 4 }}>เบสสายแม่แบบ</div>
            <div className="lab-pill-group" style={{ marginBottom: 0 }}>
              {['A', 'T', 'C', 'G'].map((b) => (
                <button key={b} type="button" className={`lab-pill ${templateBase === b ? 'active' : ''}`} onClick={() => setTemplateBase(b)} style={{ padding: '5px 10px' }}>{b}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="lab-readout-k" style={{ marginBottom: 4 }}>เลือกคู่เบส DNA</div>
            <div className="lab-pill-group" style={{ marginBottom: 0 }}>
              {['A', 'T', 'C', 'G'].map((b) => (
                <button key={b} type="button" className={`lab-pill ${pickBase === b ? 'active' : ''}`} onClick={() => setPickBase(b)} style={{ padding: '5px 10px' }}>{b}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ระดับโครงสร้าง</div>
          <div className="lab-readout-v" style={{ color: accent, fontSize: '0.86rem' }}>{levels[zoom].label}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สรุปสำคัญ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{levels[zoom].desc}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> เซลล์อสุจิและไข่ผ่านไมโอซิสจึงมีโครโมโซมเพียง <strong>23 แท่ง (n)</strong> ไม่ใช่ 46 แท่ง! และตอนถอดรหัสเป็น mRNA ใช้ <strong>U แทน T</strong>
      </div>
    </div>
  );
}

function Bbg2Lab({ accent = '#10B981' }) {
  const [mode, setMode] = useState('abo');
  const [p1, setP1] = useState('Ai');
  const [p2, setP2] = useState('Bi');
  const [xCross, setXCross] = useState('carrier_norm');

  const aboGeno = {
    AA: ['A', 'A'],
    Ai: ['A', 'i'],
    BB: ['B', 'B'],
    Bi: ['B', 'i'],
    AB: ['A', 'B'],
    ii: ['i', 'i'],
  };
  const labelAbo = (g) => {
    const s = [...g].sort().join('');
    if (s === 'AA') return { geno: 'IᴬIᴬ', pheno: 'A' };
    if (s === 'Ai') return { geno: 'Iᴬi', pheno: 'A' };
    if (s === 'BB') return { geno: 'IᴮIᴮ', pheno: 'B' };
    if (s === 'Bi') return { geno: 'Iᴮi', pheno: 'B' };
    if (s === 'AB') return { geno: 'IᴬIᴮ', pheno: 'AB' };
    return { geno: 'ii', pheno: 'O' };
  };

  const g1 = aboGeno[p1] || ['A', 'i'];
  const g2 = aboGeno[p2] || ['B', 'i'];
  const aboCells = [
    labelAbo([g1[0], g2[0]]),
    labelAbo([g1[0], g2[1]]),
    labelAbo([g1[1], g2[0]]),
    labelAbo([g1[1], g2[1]]),
  ];
  const aboCounts = { A: 0, B: 0, AB: 0, O: 0 };
  aboCells.forEach((c) => { aboCounts[c.pheno] += 25; });

  const xCrosses = {
    carrier_norm: { label: 'XᴮXᵇ × XᴮY', mom: ['Xᴮ', 'Xᵇ'], dad: ['Xᴮ', 'Y'] },
    carrier_cb: { label: 'XᴮXᵇ × XᵇY', mom: ['Xᴮ', 'Xᵇ'], dad: ['Xᵇ', 'Y'] },
    cb_norm: { label: 'XᵇXᵇ × XᴮY', mom: ['Xᵇ', 'Xᵇ'], dad: ['Xᴮ', 'Y'] },
    norm_cb: { label: 'XᴮXᴮ × XᵇY', mom: ['Xᴮ', 'Xᴮ'], dad: ['Xᵇ', 'Y'] },
  };
  const xc = xCrosses[xCross] || xCrosses.carrier_norm;
  const xCells = [
    `${xc.mom[0]}${xc.dad[0]}`,
    `${xc.mom[0]}${xc.dad[1]}`,
    `${xc.mom[1]}${xc.dad[0]}`,
    `${xc.mom[1]}${xc.dad[1]}`,
  ];
  const xPheno = (gt) => {
    if (gt === 'XᴮXᴮ') return { label: 'หญิงปกติ', color: accent };
    if (gt === 'XᴮXᵇ' || gt === 'XᵇXᴮ') return { label: 'หญิงพาหะ', color: '#F59E0B' };
    if (gt === 'XᵇXᵇ') return { label: 'หญิงบอดสี', color: '#EF4444' };
    if (gt === 'XᴮY') return { label: 'ชายปกติ', color: '#3B82F6' };
    return { label: 'ชายบอดสี', color: '#EC4899' };
  };
  const xBarMap = {};
  xCells.forEach((gt) => {
    const p = xPheno(gt);
    xBarMap[p.label] = xBarMap[p.label] || { val: 0, color: p.color };
    xBarMap[p.label].val += 25;
  });

  const bars =
    mode === 'abo'
      ? [
          { label: 'หมู่ A', val: aboCounts.A, color: '#3B82F6' },
          { label: 'หมู่ B', val: aboCounts.B, color: '#F59E0B' },
          { label: 'หมู่ AB', val: aboCounts.AB, color: '#8B5CF6' },
          { label: 'หมู่ O', val: aboCounts.O, color: accent },
        ]
      : Object.entries(xBarMap).map(([label, o]) => ({ label, val: o.val, color: o.color }));

  const fmtGeno = (k) => k.replace(/A/g, 'Iᴬ').replace(/B/g, 'Iᴮ');

  return (
    <div>
      <h4 className="lab-title">ABO Blood & X-Linked Color-Blindness Calc</h4>
      <p className="lab-desc">เลือกจีโนไทป์พ่อ-แม่ คำนวณตารางพันเน็ตต์และสัดส่วนรุ่นลูกแบบทันที</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${mode === 'abo' ? 'active' : ''}`} onClick={() => setMode('abo')}>
          หมู่เลือด ABO
        </button>
        <button type="button" className={`lab-pill ${mode === 'xlinked' ? 'active' : ''}`} onClick={() => setMode('xlinked')}>
          ตาบอดสี (X-linked)
        </button>
      </div>

      {mode === 'abo' ? (
        <div style={{ display: 'grid', gap: 6, marginBottom: 8 }}>
          <div className="lab-pill-group" style={{ marginBottom: 0 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, alignSelf: 'center', color: 'var(--text-sub)' }}>พ่อ:</span>
            {Object.keys(aboGeno).map((k) => (
              <button key={k} type="button" className={`lab-pill ${p1 === k ? 'active' : ''}`} onClick={() => setP1(k)} style={{ padding: '4px 9px', fontSize: '0.76rem' }}>{fmtGeno(k)}</button>
            ))}
          </div>
          <div className="lab-pill-group" style={{ marginBottom: 0 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, alignSelf: 'center', color: 'var(--text-sub)' }}>แม่:</span>
            {Object.keys(aboGeno).map((k) => (
              <button key={k} type="button" className={`lab-pill ${p2 === k ? 'active' : ''}`} onClick={() => setP2(k)} style={{ padding: '4px 9px', fontSize: '0.76rem' }}>{fmtGeno(k)}</button>
            ))}
          </div>
        </div>
      ) : (
        <div className="lab-pill-group">
          {Object.entries(xCrosses).map(([k, v]) => (
            <button key={k} type="button" className={`lab-pill ${xCross === k ? 'active' : ''}`} onClick={() => setXCross(k)} style={{ fontSize: '0.75rem' }}>
              {v.label}
            </button>
          ))}
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <text x="86" y="20" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">ตารางพันเน็ตต์ (2×2)</text>

          {(mode === 'abo' ? g2 : xc.dad).map((gam, idx) => (
            <text key={`top-${idx}`} x={66 + idx * 54} y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3B82F6">
              {mode === 'abo' ? (gam === 'i' ? 'i' : `I${gam === 'A' ? 'ᴬ' : 'ᴮ'}`) : gam}
            </text>
          ))}
          {(mode === 'abo' ? g1 : xc.mom).map((gam, idx) => (
            <text key={`side-${idx}`} x="24" y={76 + idx * 50} textAnchor="middle" fontSize="10" fontWeight="700" fill="#EC4899">
              {mode === 'abo' ? (gam === 'i' ? 'i' : `I${gam === 'A' ? 'ᴬ' : 'ᴮ'}`) : gam}
            </text>
          ))}

          {[0, 1, 2, 3].map((i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const x = 40 + col * 54;
            const y = 46 + row * 50;
            const text = mode === 'abo' ? aboCells[i].geno : xCells[i];
            const sub = mode === 'abo' ? `หมู่ ${aboCells[i].pheno}` : xPheno(xCells[i]).label;
            const clr = mode === 'abo'
              ? { A: '#3B82F6', B: '#F59E0B', AB: '#8B5CF6', O: accent }[aboCells[i].pheno]
              : xPheno(xCells[i]).color;
            return (
              <g key={i}>
                <rect x={x} y={y} width="50" height="46" rx="10" fill={clr} opacity="0.22" stroke={clr} strokeWidth="1.4" />
                <text x={x + 25} y={y + 21} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--text)">{text}</text>
                <text x={x + 25} y={y + 36} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={clr}>{sub}</text>
              </g>
            );
          })}

          <text x="262" y="20" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">สัดส่วนรุ่นลูก (%)</text>
          {bars.map((b, idx) => {
            const y = 44 + idx * 30;
            return (
              <g key={b.label}>
                <text x="172" y={y + 12} fontSize="9" fontWeight="700" fill="var(--text)">{b.label}</text>
                <rect x="230" y={y} width="92" height="16" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <rect x="230" y={y} width={Math.max(0, (b.val / 100) * 92)} height="16" rx="8" fill={b.color} className="svg-bar" />
                <text x="328" y={y + 12} fontSize="9.2" fontWeight="700" fill={b.color}>{b.val}%</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">คู่ผสมที่เลือก</div>
          <div className="lab-readout-v" style={{ color: accent, fontSize: '0.84rem' }}>
            {mode === 'abo' ? `${fmtGeno(p1)} × ${fmtGeno(p2)}` : xc.label}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">โอกาสที่ออก</div>
          <div className="lab-readout-v" style={{ fontSize: '0.79rem' }}>
            {bars.filter((b) => b.val > 0).map((b) => `${b.label} ${b.val}%`).join(' • ')}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> คู่ <strong>IᴬIᴮ × ii</strong> ได้ลูกแค่ A หรือ B (ไม่มี AB/O!) • แม่ตาบอดสี (<strong>XᵇXᵇ</strong>) ส่งยีนให้ลูกชายทุกคน <strong>100%</strong> (บางตำราใช้ Xᶜ/Xᶜ)
      </div>
    </div>
  );
}

function Bbg3Lab({ accent = '#10B981' }) {
  const [tab, setTab] = useState('mut');
  const [mut, setMut] = useState('normal');

  const codonTable = {
    AUG: 'Met', GCU: 'Ala', GCC: 'Ala', AAG: 'Lys', AAC: 'Asn', UCU: 'Ser',
    CAA: 'Gln', GUC: 'Val', CUA: 'Leu', AGU: 'Ser', UAG: 'STOP', UAA: 'STOP',
  };
  const seqs = {
    normal: { label: 'ปกติ', rna: 'AUGGCUAAGUCU', hi: -1, impact: 'โปรตีนทำงานปกติ 100%', color: accent },
    sub: { label: 'แทนที่เบส', rna: 'AUGGCUAACUCU', hi: 8, impact: 'เปลี่ยน 1 กรดอะมิโน (Lys→Asn) เหมือน Sickle Cell', color: '#F59E0B' },
    ins: { label: 'เพิ่มเบส +1', rna: 'AUGGCUCAAGUCU', hi: 6, impact: 'Frameshift! อ่านรหัสเพี้ยนทั้งสายหลังจุดเพิ่ม (Gln-Val)', color: '#EF4444' },
    del: { label: 'ลบเบส -1', rna: 'AUGCUAAGUCU', hi: 3, impact: 'Frameshift! รหัสเลื่อน (Leu-Ser) และสายสั้นลง', color: '#EC4899' },
  };
  const s = seqs[mut] || seqs.normal;
  const codons = [];
  for (let i = 0; i + 2 < s.rna.length; i += 3) {
    codons.push(s.rna.slice(i, i + 3));
  }
  const refAas = ['Met', 'Ala', 'Lys', 'Ser'];

  return (
    <div>
      <h4 className="lab-title">DNA Mutator & GMO Bt Technology</h4>
      <p className="lab-desc">สลับดูผลของ Point Mutation / Frameshift ต่อรหัสกรดอะมิโน หรือดูแผนภาพ GMO Bt</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${tab === 'mut' ? 'active' : ''}`} onClick={() => setTab('mut')}>
          DNA Mutator
        </button>
        <button type="button" className={`lab-pill ${tab === 'gmo' ? 'active' : ''}`} onClick={() => setTab('gmo')}>
          GMO ข้าวโพด/ฝ้าย Bt
        </button>
      </div>

      {tab === 'mut' ? (
        <>
          <div className="lab-pill-group">
            {Object.entries(seqs).map(([k, v]) => (
              <button key={k} type="button" className={`lab-pill ${mut === k ? 'active' : ''}`} onClick={() => setMut(k)} style={{ fontSize: '0.75rem' }}>
                {v.label}
              </button>
            ))}
          </div>
          <div className="lab-canvas-box">
            <svg viewBox="0 0 360 175" className="lab-svg">
              <text x="180" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">mRNA Codons (อ่านทีละ 3 เบส)</text>
              {codons.map((cd, idx) => {
                const aa = codonTable[cd] || '???';
                const changed = aa !== refAas[idx];
                const bx = 26 + idx * 80;
                const c = changed ? s.color : accent;
                return (
                  <g key={idx}>
                    <rect x={bx} y="40" width="68" height="36" rx="10" fill={c} opacity="0.2" stroke={c} strokeWidth="2" />
                    <text x={bx + 34} y="63" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--text)">{cd}</text>
                    <line x1={bx + 34} y1="76" x2={bx + 34} y2="96" stroke={c} strokeWidth="2" />
                    <rect x={bx + 6} y="98" width="56" height="30" rx="15" fill={c} />
                    <text x={bx + 34} y="117" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">{aa}</text>
                  </g>
                );
              })}
              <text x="180" y="154" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={s.color}>
                {mut === 'ins' || mut === 'del' ? '⚠ Reading Frame เลื่อน (Frameshift)!' : mut === 'sub' ? 'เปลี่ยนเฉพาะจุดที่แทนที่เบส' : '✓ สายกรดอะมิโนปกติ'}
              </text>
            </svg>
          </div>
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <div className="lab-readout-k">ชนิดมิวเทชัน</div>
              <div className="lab-readout-v" style={{ color: s.color, fontSize: '0.84rem' }}>{s.label}</div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">ผลกระทบต่อโปรตีน</div>
              <div className="lab-readout-v" style={{ fontSize: '0.79rem' }}>{s.impact}</div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="lab-canvas-box">
            <svg viewBox="0 0 360 175" className="lab-svg">
              <circle cx="62" cy="76" r="28" fill="none" stroke="#3B82F6" strokeWidth="6" />
              <path d="M 62 48 A 28 28 0 0 1 88 68" stroke="#EF4444" strokeWidth="6" fill="none" />
              <text x="62" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">พลาสมิด + ยีน Bt</text>

              <line x1="98" y1="76" x2="146" y2="76" stroke={accent} strokeWidth="2.6" />
              <text x="122" y="66" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={accent}>ตัดต่อ</text>

              <rect x="152" y="34" width="90" height="86" rx="16" fill="rgba(16,185,129,0.16)" stroke={accent} strokeWidth="2" />
              <text x="197" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">ข้าวโพด/ฝ้าย Bt</text>
              <text x="197" y="84" textAnchor="middle" fontSize="8.6" fill="var(--text-sub)">สร้างโปรตีน</text>
              <text x="197" y="98" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={accent}>ฆ่าหนอนเจาะสมอ</text>

              <rect x="260" y="48" width="84" height="58" rx="14" fill="rgba(239,68,68,0.14)" stroke="#EF4444" strokeWidth="1.6" />
              <text x="302" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#EF4444">ข้อเฝ้าระวัง</text>
              <text x="302" y="90" textAnchor="middle" fontSize="8.4" fill="var(--text-sub)">Gene Flow สู่</text>
              <text x="302" y="101" textAnchor="middle" fontSize="8.4" fill="var(--text-sub)">วัชพืชพื้นเมือง</text>

              <text x="180" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-sub)">
                ตัวอย่างอื่น: แบคทีเรียผลิตอินซูลิน • Golden Rice (วิตามิน A)
              </text>
            </svg>
          </div>
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <div className="lab-readout-k">เครื่องมือหลัก</div>
              <div className="lab-readout-v" style={{ color: '#3B82F6', fontSize: '0.82rem' }}>เอนไซม์ตัดจำเพาะ + พลาสมิด</div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">ข้อดีของพืช Bt</div>
              <div className="lab-readout-v" style={{ color: accent, fontSize: '0.82rem' }}>ลดการใช้ยาฆ่าแมลง</div>
            </div>
          </div>
        </>
      )}

      <div className="lesson-lab-note">
        <strong>แยกให้ออก:</strong> Sickle cell / ธาลัสซีเมีย = <strong>มิวเทชันระดับยีน</strong> (ยัง 46 แท่ง!) • ดาวน์ซินโดรม = <strong>ระดับโครโมโซม</strong> (47 แท่ง คู่ 21 เกิน)
      </div>
    </div>
  );
}

function Bbg4Lab({ accent = '#10B981' }) {
  const [mode, setMode] = useState('allopatric');
  const [gen, setGen] = useState(260);

  const g = clamp(gen, 0, 500);
  const progress = g / 500;
  const divergence = Math.round(progress * 100);
  const speciated = divergence >= 75;
  const isAllo = mode === 'allopatric';

  const leftDots = [[-16, -12], [-30, 8], [-12, 22], [-42, -8], [-28, -24]];
  const rightDots = [[16, -12], [30, 8], [12, 22], [42, -8], [28, -24]];
  const shift = isAllo ? 34 + progress * 64 : progress * 46;
  const leftColor = progress < 0.35 ? accent : '#06B6D4';
  const rightColor = progress < 0.35 ? accent : '#F59E0B';

  return (
    <div>
      <h4 className="lab-title">Speciation Simulator (การเกิดสปีชีส์ใหม่)</h4>
      <p className="lab-desc">เลือก Allopatric หรือ Sympatric แล้วเลื่อนจำนวนรุ่นดูประชากรแยกเป็น 2 สปีชีส์</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${isAllo ? 'active' : ''}`} onClick={() => setMode('allopatric')}>
          Allopatric (แยกภูมิศาสตร์)
        </button>
        <button type="button" className={`lab-pill ${!isAllo ? 'active' : ''}`} onClick={() => setMode('sympatric')}>
          Sympatric (ในถิ่นเดิม)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <rect x="14" y="16" width="332" height="106" rx="18" fill="rgba(16,185,129,0.09)" stroke="var(--border)" strokeWidth="1.2" />

          {isAllo && progress > 0.08 && (
            <path
              d={`M 164 122 L 180 ${122 - Math.min(92, progress * 110)} L 196 122 Z`}
              fill="rgba(148,163,184,0.65)"
              stroke="var(--text-muted)"
              strokeWidth="1.6"
              className="svg-smooth"
            />
          )}
          {!isAllo && progress > 0.3 && (
            <line x1="180" y1="24" x2="180" y2="114" stroke="#8B5CF6" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.65" />
          )}

          {leftDots.map(([dx, dy], i) => (
            <circle key={`l-${i}`} cx={180 - shift + dx * 0.65} cy={72 + dy} r="7.5" fill={leftColor} className="svg-smooth" />
          ))}
          {rightDots.map(([dx, dy], i) => (
            <circle key={`r-${i}`} cx={180 + shift + dx * 0.65} cy={72 + dy} r="7.5" fill={rightColor} className="svg-smooth" />
          ))}

          <text x="86" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={leftColor}>
            {speciated ? 'สปีชีส์ A' : 'กลุ่ม 1'}
          </text>
          <text x="274" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={rightColor}>
            {speciated ? 'สปีชีส์ B' : 'กลุ่ม 2'}
          </text>

          <rect x="30" y="136" width="212" height="14" rx="7" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect x="30" y="136" width={Math.max(0, (divergence / 100) * 212)} height="14" rx="7" fill={speciated ? '#EF4444' : '#F59E0B'} className="svg-bar" />
          <text x="252" y="147" fontSize="9.4" fontWeight="700" fill={speciated ? '#EF4444' : 'var(--text)'}>
            ต่างกัน {divergence}% {speciated ? '• ผสมไม่ได้!' : ''}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>จำนวนชั่วรุ่น (Generations)</span>
          <span style={{ color: speciated ? '#EF4444' : accent }}>{g} รุ่น</span>
        </div>
        <input type="range" min="0" max="500" step="10" value={g} onChange={(e) => setGen(clamp(+e.target.value, 0, 500))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สถานะวิวัฒนาการ</div>
          <div className="lab-readout-v" style={{ color: speciated ? '#EF4444' : accent, fontSize: '0.84rem' }}>
            {speciated ? 'เกิด 2 สปีชีส์ใหม่!' : divergence > 35 ? 'เริ่มสะสมความต่างพันธุกรรม' : 'ยังเป็นสปีชีส์เดียวกัน'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">กลไกแยกประชากร</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>
            {isAllo ? 'ภูเขา/แม่น้ำกั้น (ภูมิศาสตร์)' : 'อาหาร/พฤติกรรม/โพลีพลอยดี'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>หัวใจดาร์วิน:</strong> ความหลากหลายมี <strong>อยู่ก่อนแล้ว</strong> สิ่งแวดล้อมทำหน้าที่คัดเลือก — ห้ามตอบว่า "พยายามปรับตัว/ตั้งใจกลายพันธุ์" (นั่นคือลามาร์ก!)
      </div>
    </div>
  );
}

/* =========================================================
   CHAPTER 5: ระบบนิเวศและสิ่งแวดล้อม (bbe-1 .. bbe-4)
   ========================================================= */

function Bbe1Lab({ accent = '#10B981' }) {
  const [temp, setTemp] = useState(24);
  const [rain, setRain] = useState(240);

  const t = clamp(temp, -10, 30);
  const r = clamp(rain, 10, 400);

  const pickBiome = (tempC, rainCm) => {
    if (tempC < -2) return { name: 'ทุนดรา (Tundra)', note: 'Permafrost ไร้ไม้ยืนต้น มีไลเคน มอสส์ กวางเรนเดียร์', color: '#38BDF8' };
    if (tempC < 6) {
      return rainCm < 35
        ? { name: 'ทุนดรา (Tundra)', note: 'หนาวแห้ง มีชั้นดินเยือกแข็งถาวร', color: '#38BDF8' }
        : { name: 'ไทกา (ป่าสน)', note: 'สนใบเข็มเคลือบไขลดการคายน้ำ หิมะตก', color: '#14B8A6' };
    }
    if (tempC < 18) {
      if (rainCm < 45) return { name: 'ทะเลทราย (Desert)', note: 'แล้งจัด ใบเป็นหนาม (กระบองเพชร)', color: '#F59E0B' };
      if (rainCm < 115) return { name: 'ทุ่งหญ้าเขตอบอุ่น', note: 'ดินอุดมสมบูรณ์ เหมาะเกษตรกรรม', color: '#EAB308' };
      return { name: 'ป่าผลัดใบ (Deciduous)', note: '4 ฤดูชัดเจน ทิ้งใบฤดูใบไม้ร่วง', color: '#84CC16' };
    }
    if (rainCm < 55) return { name: 'ทะเลทราย (Desert)', note: 'กลางวันร้อนจัด กลางคืนหนาว สัตว์หากินกลางคืน', color: '#F59E0B' };
    if (rainCm < 155) return { name: 'สะวันนา (Savanna)', note: 'ทุ่งหญ้าเขตร้อน เกิดไฟป่าเป็นระยะ', color: '#F97316' };
    return { name: 'ป่าฝนเขตร้อน (Tropical Rain)', note: 'ฝนชุกตลอดปี ความหลากหลายสูงสุด!', color: accent };
  };

  const b = pickBiome(t, r);
  const dotX = 40 + ((t + 10) / 40) * 300;
  const dotY = 142 - (r / 400) * 116;

  return (
    <div>
      <h4 className="lab-title">Whittaker Biome Explorer (7 ไบโอมบนบก)</h4>
      <p className="lab-desc">ปรับอุณหภูมิและปริมาณน้ำฝน เพื่อปักหมุดหาไบโอมบนแผนที่ภูมิอากาศ</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <rect x="40" y="26" width="60" height="116" fill="#38BDF8" opacity="0.22" rx="6" />
          <rect x="100" y="26" width="60" height="116" fill="#14B8A6" opacity="0.22" />
          <rect x="160" y="26" width="90" height="82" fill="#84CC16" opacity="0.24" />
          <rect x="160" y="108" width="90" height="20" fill="#EAB308" opacity="0.26" />
          <rect x="250" y="26" width="90" height="72" fill="#10B981" opacity="0.30" rx="6" />
          <rect x="250" y="98" width="90" height="28" fill="#F97316" opacity="0.28" />
          <rect x="160" y="126" width="180" height="16" fill="#F59E0B" opacity="0.32" rx="4" />

          <text x="70" y="84" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">ทุนดรา</text>
          <text x="130" y="84" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">ไทกา</text>
          <text x="205" y="66" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">ป่าผลัดใบ</text>
          <text x="205" y="121" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--text)">ทุ่งหญ้าอบอุ่น</text>
          <text x="295" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">ป่าฝนเขตร้อน</text>
          <text x="295" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">สะวันนา</text>
          <text x="250" y="138" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">ทะเลทราย</text>

          <line x1="40" y1="26" x2="40" y2="142" stroke="var(--text-muted)" strokeWidth="1.4" />
          <line x1="40" y1="142" x2="340" y2="142" stroke="var(--text-muted)" strokeWidth="1.4" />
          <text x="19" y="84" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text-sub)" transform="rotate(-90 19 84)">น้ำฝน (cm/ปี)</text>
          <text x="190" y="162" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-sub)">อุณหภูมิ (-10°C → 30°C)</text>

          <line x1={dotX} y1="26" x2={dotX} y2="142" stroke={b.color} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <line x1="40" y1={dotY} x2="340" y2={dotY} stroke={b.color} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <circle cx={dotX} cy={dotY} r="8" fill={b.color} stroke="#ffffff" strokeWidth="2.2" className="svg-smooth" />
        </svg>
      </div>

      <div className="lab-readout-grid" style={{ marginBottom: 8 }}>
        <div className="slider-group" style={{ marginBottom: 0 }}>
          <div className="slider-label-row"><span>อุณหภูมิ</span><span>{t}°C</span></div>
          <input type="range" min="-10" max="30" step="1" value={t} onChange={(e) => setTemp(clamp(+e.target.value, -10, 30))} className="range-input" />
        </div>
        <div className="slider-group" style={{ marginBottom: 0 }}>
          <div className="slider-label-row"><span>น้ำฝน</span><span>{r} cm</span></div>
          <input type="range" min="10" max="400" step="10" value={r} onChange={(e) => setRain(clamp(+e.target.value, 10, 400))} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ไบโอมที่พบ</div>
          <div className="lab-readout-v" style={{ color: b.color, fontSize: '0.84rem' }}>{b.name}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ลักษณะเด่น</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{b.note}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> <strong>ไทกา</strong> ยังมีป่าต้นสนขนาดใหญ่หนาแน่น แต่ <strong>ทุนดรา</strong> หนาวกว่าและมีชั้น <strong>Permafrost</strong> จึงไม่มีไม้ยืนต้น!
      </div>
    </div>
  );
}

function Bbe2Lab({ accent = '#10B981' }) {
  const [mode, setMode] = useState('primary');
  const [year, setYear] = useState(55);

  const y = clamp(year, 0, 150);
  const isPrim = mode === 'primary';
  const soilH = isPrim ? clamp(4 + (y / 150) * 26, 4, 30) : clamp(22 + (y / 150) * 12, 22, 34);
  const stageIdx = isPrim
    ? y < 15 ? 0 : y < 40 ? 1 : y < 70 ? 2 : y < 110 ? 3 : 4
    : y < 10 ? 1 : y < 28 ? 2 : y < 55 ? 3 : 4;
  const stageNames = [
    'หินเปลือย/ลาวา (ไม่มีดิน)',
    isPrim ? 'บุกเบิก: ไลเคน/มอสส์' : 'หลังไฟป่า: ดินเดิม+เถ้า',
    'หญ้าและไม้ล้มลุก',
    'ไม้พุ่มและไม้ยืนต้นรุ่นแรก',
    'สังคมสมบูรณ์ (Climax Forest)',
  ];
  const diversity = clamp(Math.round((stageIdx / 4) * 95 + (y / 150) * 5), 5, 100);

  return (
    <div>
      <h4 className="lab-title">Ecological Succession Timeline</h4>
      <p className="lab-desc">เทียบการเปลี่ยนแปลงแทนที่ปฐมภูมิ vs ทุติยภูมิ (หลังไฟป่า) ตามเวลา 0 → 150 ปี</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${isPrim ? 'active' : ''}`} onClick={() => setMode('primary')}>
          ปฐมภูมิ (หินเปลือย)
        </button>
        <button type="button" className={`lab-pill ${!isPrim ? 'active' : ''}`} onClick={() => setMode('secondary')}>
          ทุติยภูมิ (หลังไฟป่า)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <circle cx="312" cy="30" r="14" fill="#FBBF24" />
          <text x="16" y="24" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">ปีที่ {y} • ความหลากหลาย {diversity}%</text>

          <rect x="14" y="138" width="332" height="24" rx="8" fill="rgba(148,163,184,0.45)" />
          <rect x="14" y={142 - soilH} width="332" height={soilH} rx="6" fill={isPrim ? '#78350F' : '#451A03'} opacity="0.7" className="svg-bar" />

          {stageIdx === 1 && isPrim && [54, 118, 198, 268].map((lx) => (
            <ellipse key={lx} cx={lx} cy={139 - soilH} rx="12" ry="4" fill="#84CC16" />
          ))}

          {stageIdx >= 2 && [48, 92, 146, 206, 264, 314].map((gx) => (
            <path key={gx} d={`M ${gx} ${142 - soilH} L ${gx - 4} ${128 - soilH} M ${gx} ${142 - soilH} L ${gx + 4} ${126 - soilH}`} stroke="#22C55E" strokeWidth="2.4" />
          ))}

          {stageIdx >= 3 && [76, 178, 286].map((sx) => (
            <g key={sx} className="svg-spring">
              <line x1={sx} y1={142 - soilH} x2={sx} y2={108 - soilH} stroke="#92400E" strokeWidth="4" />
              <circle cx={sx} cy={100 - soilH} r="16" fill="#10B981" opacity="0.88" />
            </g>
          ))}

          {stageIdx >= 4 && [126, 232].map((tx) => (
            <g key={tx} className="svg-spring">
              <line x1={tx} y1={142 - soilH} x2={tx} y2={76 - soilH} stroke="#78350F" strokeWidth="7" />
              <circle cx={tx} cy={68 - soilH} r="26" fill="#059669" />
              <circle cx={tx - 16} cy={78 - soilH} r="18" fill={accent} />
              <circle cx={tx + 16} cy={78 - soilH} r="18" fill="#34D399" />
            </g>
          ))}
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>เวลาที่ผ่านไป</span>
          <span style={{ color: accent }}>{y} ปี</span>
        </div>
        <input type="range" min="0" max="150" step="5" value={y} onChange={(e) => setYear(clamp(+e.target.value, 0, 150))} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะปัจจุบัน</div>
          <div className="lab-readout-v" style={{ color: accent, fontSize: '0.84rem' }}>{stageNames[stageIdx]}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ชั้นดิน & ความเร็ว</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>
            {isPrim ? 'เริ่มไร้ดิน • ช้ามาก' : 'มีดินเดิม • เร็วกว่ามาก!'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อสอบชอบหลอก:</strong> พื้นที่ <strong>หลังไฟป่า</strong> ยังมีชั้นดินและเถ้าแร่ธาตุเหลืออยู่ จึงเป็น <strong>ทุติยภูมิ (Secondary Succession)</strong> ไม่ใช่ปฐมภูมิ!
      </div>
    </div>
  );
}

function Bbe3Lab() {
  const [rel, setRel] = useState('mutual');

  const rels = {
    mutual: { label: '+/+ พึ่งพากัน', signA: '+', signB: '+', a: 'รา', b: 'สาหร่าย', ex: 'ไลเคน, ไรโซเบียม-รากถั่ว, โปรโตซัว-ปลวก', mid: 'แยกกันไม่ได้!', cA: '#10B981', cB: '#10B981' },
    proto: { label: '+/+ ได้ประโยชน์ร่วม', signA: '+', signB: '+', a: 'ผึ้ง', b: 'ดอกไม้', ex: 'ผึ้ง-ดอกไม้, นกเอี้ยง-ควาย, ปูเสฉวน-ดอกไม้ทะเล', mid: 'แยกกันอยู่ได้', cA: '#10B981', cB: '#10B981' },
    comm: { label: '+/0 อิงอาศัย', signA: '+', signB: '0', a: 'กล้วยไม้', b: 'ต้นไม้ใหญ่', ex: 'กล้วยไม้-ต้นไม้, เหาฉลาม-ปลาฉลาม', mid: 'อีกฝ่ายไม่เสีย', cA: '#10B981', cB: '#94A3B8' },
    pred: { label: '+/- ล่าเหยื่อ', signA: '+', signB: '-', a: 'เสือ', b: 'กวาง', ex: 'เสือ-กวาง, กบ-แมลง, งู-หนู', mid: 'จับกินเป็นเหยื่อ', cA: '#10B981', cB: '#EF4444' },
    para: { label: '+/- ปรสิต', signA: '+', signB: '-', a: 'กาฝาก', b: 'ต้นไม้', ex: 'กาฝาก, ฝอยทอง, เห็บหมัด, พยาธิ', mid: 'ดูดอาหารเจ้าบ้าน', cA: '#10B981', cB: '#EF4444' },
    comp: { label: '-/- แก่งแย่ง', signA: '-', signB: '-', a: 'เสือ', b: 'สิงโต', ex: 'ต้นไม้แย่งแสงแดด, เสือกับสิงโตแย่งเหยื่อ', mid: 'แย่งทรัพยากร', cA: '#EF4444', cB: '#EF4444' },
    anti: { label: '0/- แอนติไบโอซิส', signA: '0', signB: '-', a: 'รา Penicillium', b: 'แบคทีเรีย', ex: 'รา Penicillium หลั่งเพนิซิลลินยับยั้งแบคทีเรีย', mid: 'หลั่งสารยับยั้ง', cA: '#94A3B8', cB: '#EF4444' },
  };
  const r = rels[rel] || rels.mutual;

  return (
    <div>
      <h4 className="lab-title">Ecological Interaction Matcher</h4>
      <p className="lab-desc">เลือกความสัมพันธ์ 7 รูปแบบ สังเกตเครื่องหมาย (+ / 0 / -) และคู่ตัวอย่างข้อสอบ</p>

      <div className="lab-pill-group">
        {Object.entries(rels).map(([k, v]) => (
          <button key={k} type="button" className={`lab-pill ${rel === k ? 'active' : ''}`} onClick={() => setRel(k)} style={{ fontSize: '0.73rem', padding: '5px 9px' }}>
            {v.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <g className="svg-spring">
            <circle cx="88" cy="86" r="36" fill={r.cA} opacity="0.22" stroke={r.cA} strokeWidth="3" />
            <text x="88" y="90" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">{r.a}</text>
            <circle cx="88" cy="36" r="14" fill={r.cA} />
            <text x="88" y="42" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">{r.signA}</text>
          </g>

          <g className="svg-spring">
            <circle cx="272" cy="86" r="36" fill={r.cB} opacity="0.22" stroke={r.cB} strokeWidth="3" />
            <text x="272" y="90" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">{r.b}</text>
            <circle cx="272" cy="36" r="14" fill={r.cB} />
            <text x="272" y="42" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">{r.signB}</text>
          </g>

          <line x1="128" y1="86" x2="232" y2="86" stroke="var(--text-muted)" strokeWidth="2.4" strokeDasharray={rel === 'mutual' ? 'none' : '5 4'} />
          <rect x="132" y="72" width="96" height="28" rx="14" fill="var(--bg-elev)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="180" y="90" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">{r.mid}</text>

          <text x="180" y="150" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text-sub)">
            คู่ตัวอย่าง: {r.ex}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สัญลักษณ์ & ชื่อภาวะ</div>
          <div className="lab-readout-v" style={{ color: '#10B981', fontSize: '0.84rem' }}>{r.label}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">หมายเหตุจำแม่น</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{r.mid}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำแม่น:</strong> ลูกศรห่วงโซ่อาหาร <strong>A → B</strong> ชี้จาก <strong>ผู้ถูกกิน → ผู้กิน</strong> เสมอ (และแอนติไบโอซิส 0/- เป็นความรู้เสริมควบคู่ 6 ภาวะหลัก!)
      </div>
    </div>
  );
}

function Bbe4Lab({ accent = '#10B981' }) {
  const [fossil, setFossil] = useState(65);
  const [deforest, setDeforest] = useState(50);
  const [renew, setRenew] = useState(30);

  const f = clamp(fossil, 0, 100);
  const d = clamp(deforest, 0, 100);
  const rw = clamp(renew, 0, 100);

  const net = clamp(f * 0.55 + d * 0.45 - rw * 0.5, 5, 100);
  const co2Ppm = Math.round(375 + net * 3.1);
  const tempRise = +(0.5 + (net / 100) * 3.7).toFixed(1);
  const statusColor = tempRise >= 2.8 ? '#EF4444' : tempRise >= 1.7 ? '#F59E0B' : accent;
  const statusLabel = tempRise >= 2.8 ? 'วิกฤตโลกร้อน!' : tempRise >= 1.7 ? 'เฝ้าระวังสูง' : 'ยั่งยืนดี ✓';
  const treeCount = Math.max(1, Math.round(7 - (d / 100) * 6));
  const trappedCount = Math.max(1, Math.round((net / 100) * 5));

  return (
    <div>
      <h4 className="lab-title">Greenhouse Effect & Sustainability Dial</h4>
      <p className="lab-desc">ปรับเชื้อเพลิงฟอสซิล การตัดไม้ และพลังงานสะอาด/3R ดูรังสี IR กักเก็บความร้อน</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bbe4-atmo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={statusColor} stopOpacity={clamp(0.08 + net / 260, 0.08, 0.46)} />
              <stop offset="100%" stopColor={statusColor} stopOpacity="0.06" />
            </linearGradient>
          </defs>

          <rect x="10" y="34" width="340" height="44" rx="22" fill="url(#bbe4-atmo)" stroke={statusColor} strokeWidth="1.4" strokeDasharray="6 4" />
          <text x="180" y="50" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={statusColor}>
            ชั้นแก๊สเรือนกระจก (CO₂, CH₄, N₂O) • {co2Ppm} ppm
          </text>

          <circle cx="44" cy="22" r="12" fill="#FBBF24" />
          <path d="M 56 30 L 116 124 M 66 28 L 136 124" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />

          {Array.from({ length: trappedCount }).map((_, i) => {
            const x = 152 + i * 32;
            return (
              <path
                key={i}
                d={`M ${x} 124 L ${x + 12} 66 L ${x + 24} 124`}
                fill="none"
                stroke="#EF4444"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="svg-smooth"
              />
            );
          })}

          <path d="M 10 132 Q 180 116 350 132 L 350 168 L 10 168 Z" fill="rgba(16,185,129,0.22)" stroke={accent} strokeWidth="1.8" />

          {Array.from({ length: treeCount }).map((_, i) => {
            const tx = 44 + i * 24;
            return (
              <g key={`tree-${i}`}>
                <line x1={tx} y1="138" x2={tx} y2="124" stroke="#78350F" strokeWidth="3.5" />
                <circle cx={tx} cy="120" r="8" fill="#10B981" />
              </g>
            );
          })}

          {rw >= 30 && (
            <g>
              <line x1="308" y1="138" x2="308" y2="104" stroke="#38BDF8" strokeWidth="3" />
              <path d="M 308 104 L 296 96 M 308 104 L 320 96 M 308 104 L 308 118" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          <rect x="266" y="10" width="80" height="22" rx="11" fill={statusColor} />
          <text x="306" y="25" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">+{tempRise}°C</text>
        </svg>
      </div>

      <div className="lesson-lab-grid-3">
        <div className="slider-group">
          <div className="slider-label-row"><span>ฟอสซิล</span><span>{f}%</span></div>
          <input type="range" min="0" max="100" value={f} onChange={(e) => setFossil(clamp(+e.target.value, 0, 100))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ตัดไม้</span><span>{d}%</span></div>
          <input type="range" min="0" max="100" value={d} onChange={(e) => setDeforest(clamp(+e.target.value, 0, 100))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>3R/สะอาด</span><span>{rw}%</span></div>
          <input type="range" min="0" max="100" value={rw} onChange={(e) => setRenew(clamp(+e.target.value, 0, 100))} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">คาดการณ์ CO₂ & อุณหภูมิ</div>
          <div className="lab-readout-v" style={{ color: statusColor, fontSize: '0.84rem' }}>{co2Ppm} ppm • +{tempRise}°C</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สถานะความยั่งยืน</div>
          <div className="lab-readout-v" style={{ color: statusColor, fontSize: '0.84rem' }}>{statusLabel}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จับจุดหลอก:</strong> <strong>โลกร้อน</strong> = CO₂, CH₄, N₂O, CFCs • <strong>ฝนกรด</strong> = SO₂ + NOₓ • น้ำเน่าเสีย = <strong>DO ต่ำ, BOD สูง</strong> • หลัก 3R เน้น <strong>Reduce (ลดใช้)</strong> สำคัญสุด!
      </div>
    </div>
  );
}

/* =========================================================
   EXPORTS
   ========================================================= */

export const BIO_BASIC_LESSON_LABS = {
  'bbc-1': Bbc1Lab, 'bbc-2': Bbc2Lab, 'bbc-3': Bbc3Lab, 'bbc-4': Bbc4Lab,
  'bbh-1': Bbh1Lab, 'bbh-2': Bbh2Lab, 'bbh-3': Bbh3Lab, 'bbh-4': Bbh4Lab,
  'bbp-1': Bbp1Lab, 'bbp-2': Bbp2Lab, 'bbp-3': Bbp3Lab, 'bbp-4': Bbp4Lab,
  'bbg-1': Bbg1Lab, 'bbg-2': Bbg2Lab, 'bbg-3': Bbg3Lab, 'bbg-4': Bbg4Lab,
  'bbe-1': Bbe1Lab, 'bbe-2': Bbe2Lab, 'bbe-3': Bbe3Lab, 'bbe-4': Bbe4Lab,
};

export default function BioBasicLessonLabSwitch({ lessonId, accent }) {
  const LabComp = BIO_BASIC_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
