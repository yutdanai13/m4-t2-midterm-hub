import React, { useState } from 'react';

const DEFAULT_ACCENT = '#F97316';

// =========================================================
// 1. se-1: ค่าเสียโอกาส PPF & ระบบเศรษฐกิจ 3 ระบบ
// =========================================================
const ECON_SYSTEMS = [
  {
    id: 'capitalism',
    label: 'ทุนนิยม (เสรี)',
    owner: 'เอกชนเป็นหลัก',
    mech: 'กลไกราคาในตลาดเสรี',
    privPct: 85,
    statePct: 15,
    color: '#3b82f6',
    note: 'แรงจูงใจพัฒนาสูง แต่อาจเกิดความเหลื่อมล้ำ',
  },
  {
    id: 'socialism',
    label: 'สังคมนิยม (ส่วนกลาง)',
    owner: 'รัฐเป็นเจ้าของหลัก',
    mech: 'รัฐวางแผนจัดสรร',
    privPct: 15,
    statePct: 85,
    color: '#8b5cf6',
    note: 'ลดความเหลื่อมล้ำ แต่ขาดแรงจูงใจ/ประสิทธิภาพต่ำ',
  },
  {
    id: 'mixed',
    label: 'แบบผสม (ไทย)',
    owner: 'เอกชน + รัฐ (สาธารณูปโภค)',
    mech: 'กลไกราคา + รัฐกำกับ',
    privPct: 60,
    statePct: 40,
    color: '#f97316',
    note: 'สมดุลระหว่างเสรีภาพและการคุ้มครองผู้บริโภค',
  },
];

const ppfB = (a) => Number(Math.sqrt(Math.max(0, 100 - a * a)).toFixed(1));

function Se1Lab({ accent = DEFAULT_ACCENT }) {
  const [goodA, setGoodA] = useState(6);
  const [sysId, setSysId] = useState('mixed');
  const sys = ECON_SYSTEMS.find((s) => s.id === sysId);
  const goodB = ppfB(goodA);

  const oppNext = goodA < 10 ? Number((goodB - ppfB(goodA + 1)).toFixed(1)) : 0;
  const oppPrev = goodA > 0 ? Number((ppfB(goodA - 1) - goodB).toFixed(1)) : 0;

  // Map A,B in [0..10] -> SVG box x:[34..198], y:[26..142]
  const toX = (a) => 34 + (a / 10) * 164;
  const toY = (b) => 142 - (b / 10) * 116;

  let curveD = '';
  for (let i = 0; i <= 20; i += 1) {
    const a = i * 0.5;
    const b = Math.sqrt(Math.max(0, 100 - a * a));
    curveD += `${i === 0 ? 'M' : 'L'} ${toX(a).toFixed(1)} ${toY(b).toFixed(1)} `;
  }
  const areaD = `${curveD} L ${toX(10).toFixed(1)} ${toY(0).toFixed(1)} L ${toX(0).toFixed(1)} ${toY(0).toFixed(1)} Z`;

  return (
    <div>
      <h4 className="lab-title">เส้นความเป็นไปได้การผลิต (PPF) & ระบบเศรษฐกิจ 3 ระบบ</h4>
      <p className="lab-desc">เลื่อนจัดสรรการผลิตระหว่างสินค้า A กับ B เพื่อดูค่าเสียโอกาส และสลับเทียบ 3 ระบบเศรษฐกิจ</p>

      <div className="lab-pill-group">
        {ECON_SYSTEMS.map((s) => (
          <button
            key={s.id}
            className={`lab-pill ${sysId === s.id ? 'active' : ''}`}
            onClick={() => setSysId(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="se1-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Left: PPF Chart */}
          <text x={116} y={14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
            เส้น PPF (ทรัพยากรมีจำกัด)
          </text>
          <path d={areaD} fill="url(#se1-area)" />
          <path d={curveD} fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />

          {/* Axes */}
          <line x1={34} y1={142} x2={204} y2={142} stroke="var(--text-muted)" strokeWidth="1.8" />
          <line x1={34} y1={22} x2={34} y2={142} stroke="var(--text-muted)" strokeWidth="1.8" />
          <text x={28} y={24} textAnchor="end" fontSize="9" fontWeight="700" fill="var(--text-sub)">B</text>
          <text x={116} y={160} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-sub)">สินค้า A (ข้าว): {goodA} หน่วย</text>
          <text x={14} y={84} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-sub)" transform="rotate(-90 14 84)">สินค้า B (เครื่องจักร)</text>

          {/* Guides to point */}
          <line x1={34} y1={toY(goodB)} x2={toX(goodA)} y2={toY(goodB)} stroke={sys.color} strokeWidth="1.3" strokeDasharray="3 3" />
          <line x1={toX(goodA)} y1={toY(goodB)} x2={toX(goodA)} y2={142} stroke={sys.color} strokeWidth="1.3" strokeDasharray="3 3" />

          {/* Previous/Next Opportunity Cost indicator */}
          {goodA > 0 && (
            <line x1={29} y1={toY(ppfB(goodA - 1))} x2={29} y2={toY(goodB)} stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
          )}

          {/* Active Point */}
          <g className="svg-spring" style={{ transform: `translate(${toX(goodA)}px, ${toY(goodB)}px)` }}>
            <circle cx={0} cy={0} r={7.5} fill={sys.color} stroke="#ffffff" strokeWidth="2" />
            <text x={goodA >= 8 ? -20 : 12} y={goodB >= 9 ? 14 : -8} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--text)">
              ({goodA},{goodB})
            </text>
          </g>

          {/* Right: Economic System Bar Panel */}
          <rect x={218} y={24} width={132} height={134} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x={284} y={40} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={sys.color}>
            {sys.label}
          </text>
          <text x={284} y={53} textAnchor="middle" fontSize="8" fill="var(--text-sub)">
            {sys.mech}
          </text>

          <text x={228} y={72} fontSize="8.5" fontWeight="700" fill="var(--text)">บทบาทเอกชน {sys.privPct}%</text>
          <rect x={228} y={77} width={112} height={11} rx={5.5} fill="var(--border)" />
          <rect x={228} y={77} width={(sys.privPct / 100) * 112} height={11} rx={5.5} fill="#3b82f6" className="svg-bar" />

          <text x={228} y={107} fontSize="8.5" fontWeight="700" fill="var(--text)">บทบาทรัฐ {sys.statePct}%</text>
          <rect x={228} y={112} width={112} height={11} rx={5.5} fill="var(--border)" />
          <rect x={228} y={112} width={(sys.statePct / 100) * 112} height={11} rx={5.5} fill={sys.color} className="svg-bar" />

          <text x={284} y={141} textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--text-sub)">
            {sys.owner}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>เลือกผลิตสินค้า A (ข้าว)</span>
          <span style={{ color: accent }}>A = {goodA} • B = {goodB}</span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="1"
          value={goodA}
          onChange={(e) => setGoodA(+e.target.value)}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ค่าเสียโอกาส (Opportunity Cost)</div>
          <div className="lab-readout-v" style={{ color: '#ef4444', fontSize: '0.88rem' }}>
            {goodA === 0
              ? `ถ้าเพิ่ม +1 A → สละ B ${oppNext} หน่วย`
              : `A ล่าสุดสละ B ${oppPrev} หน่วย`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดเด่น/ข้อจำกัด ({sys.label})</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem', color: sys.color }}>{sys.note}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำออกสอบ:</strong> ค่าเสียโอกาส = มูลค่า <em>ทางเลือกที่ดีที่สุดรองลงมา 1 ทาง</em> ที่สละไป (ไม่ใช่รวมทุกทาง!) •
        ปัจจัยการผลิต 4 อย่าง: ที่ดิน→ค่าเช่า | แรงงาน→ค่าจ้าง | <strong>ทุน(เครื่องจักร ไม่ใช่เงินสด!)→ดอกเบี้ย</strong> | ผู้ประกอบการ→กำไร
      </div>
    </div>
  );
}

// =========================================================
// 2. se-2: เคลื่อนที่ตามเส้น vs เลื่อนทั้งเส้น
// =========================================================
const SHOCKS = [
  {
    id: 'own-price',
    label: 'ราคาสินค้าเอง↑',
    kind: 'movement',
    target: 'D',
    dir: 1,
    desc: 'ราคาแพงขึ้นเอง → เลื่อนจุดบนเส้น D เดิม (Qd ลดลง)',
    pq: 'ตามเส้นเดิม: P↑ Qd↓',
    color: '#f59e0b',
  },
  {
    id: 'income',
    label: 'รายได้เพิ่ม',
    kind: 'shiftD',
    target: 'D',
    dir: 1,
    desc: 'สินค้าปกติ: รายได้เพิ่ม → เส้น D เลื่อนขวาทั้งเส้น',
    pq: 'Pe ↑ • Qe ↑',
    color: '#3b82f6',
  },
  {
    id: 'substitute',
    label: 'กาแฟแพง(ดูชา)',
    kind: 'shiftD',
    target: 'D',
    dir: 1,
    desc: 'สินค้าทดแทน: กาแฟแพง คนหันดื่มชา → D ชาเลื่อนขวา',
    pq: 'Pe ชา ↑ • Qe ชา ↑',
    color: '#0ea5e9',
  },
  {
    id: 'complement',
    label: 'น้ำมันแพง(ดูรถ)',
    kind: 'shiftD',
    target: 'D',
    dir: -1,
    desc: 'สินค้าประกอบกัน: น้ำมันแพง → D รถยนต์เลื่อนซ้าย',
    pq: 'Pe รถ ↓ • Qe รถ ↓',
    color: '#ec4899',
  },
  {
    id: 'cost-storm',
    label: 'ต้นทุน↑/พายุ',
    kind: 'shiftS',
    target: 'S',
    dir: -1,
    desc: 'ผลผลิตลดลง/ต้นทุนแพง → เส้น S เลื่อนซ้ายทั้งเส้น',
    pq: 'Pe ↑ • Qe ↓',
    color: '#ef4444',
  },
  {
    id: 'tech',
    label: 'เทคโนโลยีใหม่',
    kind: 'shiftS',
    target: 'S',
    dir: 1,
    desc: 'ผลิตเร็วและถูกลง → เส้น S เลื่อนขวาทั้งเส้น',
    pq: 'Pe ↓ • Qe ↑',
    color: '#10b981',
  },
];

function Se2Lab({ accent = DEFAULT_ACCENT }) {
  const [shockId, setShockId] = useState('income');
  const [intensity, setIntensity] = useState(100);
  const s = SHOCKS.find((item) => item.id === shockId);
  const ratio = intensity / 100;

  // Base D: P = 100 - Q ; Base S: P = Q => Base Eq: (50, 50)
  const dShift = s.kind === 'shiftD' ? s.dir * 24 * ratio : 0;
  const sShift = s.kind === 'shiftS' ? s.dir * 24 * ratio : 0;

  // With D: P = 100 + dShift - Q ; S: P = Q - sShift
  const qe = 50 + (dShift + sShift) / 2;
  const pe = 100 + dShift - qe;

  // For movement mode along D: P moves from 50 -> 50 + 26*ratio
  const moveP = s.kind === 'movement' ? 50 + 26 * ratio : pe;
  const moveQ = 100 - moveP;

  const toX = (q) => 38 + (q / 100) * 168;
  const toY = (p) => 148 - (p / 110) * 124;

  const clipLineD = (shift) => {
    const q1 = Math.max(0, shift);
    const q2 = Math.min(100, 100 + shift);
    return { x1: toX(q1), y1: toY(100 + shift - q1), x2: toX(q2), y2: toY(100 + shift - q2) };
  };
  const clipLineS = (shift) => {
    const q1 = Math.max(0, shift);
    const q2 = Math.min(100, 100 + shift);
    return { x1: toX(q1), y1: toY(q1 - shift), x2: toX(q2), y2: toY(q2 - shift) };
  };

  const d0 = clipLineD(0);
  const s0 = clipLineS(0);
  const d1 = clipLineD(dShift);
  const s1 = clipLineS(sShift);

  return (
    <div>
      <h4 className="lab-title">จำลองเหตุการณ์: เคลื่อนที่ตามเส้น vs เลื่อนทั้งเส้น</h4>
      <p className="lab-desc">เลือกเหตุการณ์เพื่อแยกให้ขาดระหว่าง Movement (ราคาสินค้าเอง) กับ Shift (ปัจจัยอื่น)</p>

      <div className="lab-pill-group">
        {SHOCKS.map((item) => (
          <button
            key={item.id}
            className={`lab-pill ${shockId === item.id ? 'active' : ''}`}
            onClick={() => { setShockId(item.id); setIntensity(100); }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="se2-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 8 5 L 0 9 z" fill={s.color} />
            </marker>
          </defs>

          {/* Axes */}
          <line x1={38} y1={148} x2={212} y2={148} stroke="var(--text-muted)" strokeWidth="1.8" />
          <line x1={38} y1={18} x2={38} y2={148} stroke="var(--text-muted)" strokeWidth="1.8" />
          <text x={24} y={24} fontSize="10" fontWeight="700" fill="var(--text-sub)">P</text>
          <text x={208} y={162} textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">ปริมาณ Q</text>

          {/* Base lines (dashed when shifted) */}
          <line x1={d0.x1} y1={d0.y1} x2={d0.x2} y2={d0.y2} stroke="#3b82f6" strokeWidth={s.kind === 'shiftD' ? 1.8 : 2.8} strokeDasharray={s.kind === 'shiftD' ? '4 3' : 'none'} opacity={s.kind === 'shiftD' ? 0.45 : 1} />
          <line x1={s0.x1} y1={s0.y1} x2={s0.x2} y2={s0.y2} stroke="#10b981" strokeWidth={s.kind === 'shiftS' ? 1.8 : 2.8} strokeDasharray={s.kind === 'shiftS' ? '4 3' : 'none'} opacity={s.kind === 'shiftS' ? 0.45 : 1} />
          <text x={toX(88)} y={toY(17)} fontSize="9" fontWeight="700" fill="#3b82f6" opacity={s.kind === 'shiftD' ? 0.55 : 1}>D₀</text>
          <text x={toX(84)} y={toY(92)} fontSize="9" fontWeight="700" fill="#10b981" opacity={s.kind === 'shiftS' ? 0.55 : 1}>S₀</text>

          {/* Shifted curve */}
          {s.kind === 'shiftD' && intensity > 0 && (
            <>
              <line x1={d1.x1} y1={d1.y1} x2={d1.x2} y2={d1.y2} stroke="#3b82f6" strokeWidth="3" className="svg-smooth" />
              <line x1={toX(50)} y1={toY(50)} x2={toX(50 + dShift * 0.85)} y2={toY(50)} stroke={s.color} strokeWidth="2.2" markerEnd="url(#se2-arr)" />
              <text x={toX(Math.min(96, 86 + dShift))} y={toY(Math.max(12, 16 + dShift))} fontSize="9" fontWeight="800" fill="#3b82f6">D₁</text>
            </>
          )}
          {s.kind === 'shiftS' && intensity > 0 && (
            <>
              <line x1={s1.x1} y1={s1.y1} x2={s1.x2} y2={s1.y2} stroke="#10b981" strokeWidth="3" className="svg-smooth" />
              <line x1={toX(50)} y1={toY(50)} x2={toX(50 + sShift * 0.85)} y2={toY(50)} stroke={s.color} strokeWidth="2.2" markerEnd="url(#se2-arr)" />
              <text x={toX(Math.min(95, 78 + sShift))} y={toY(Math.min(98, 92 - sShift * 0.4))} fontSize="9" fontWeight="800" fill="#10b981">S₁</text>
            </>
          )}

          {/* Base E0 dot */}
          <circle cx={toX(50)} cy={toY(50)} r={4.5} fill="var(--text-muted)" />
          <text x={toX(50) - 9} y={toY(50) + 12} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">E₀</text>

          {/* Moving arrow or new Equilibrium */}
          {s.kind === 'movement' ? (
            <>
              {intensity > 0 && (
                <line x1={toX(48)} y1={toY(52)} x2={toX(moveQ + 2)} y2={toY(moveP - 2)} stroke={s.color} strokeWidth="2.4" markerEnd="url(#se2-arr)" />
              )}
              <g className="svg-spring" style={{ transform: `translate(${toX(moveQ)}px, ${toY(moveP)}px)` }}>
                <circle cx={0} cy={0} r={6.5} fill={s.color} stroke="#ffffff" strokeWidth="2" />
                <text x={0} y={-10} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={s.color}>จุดใหม่</text>
              </g>
            </>
          ) : (
            <g className="svg-spring" style={{ transform: `translate(${toX(qe)}px, ${toY(pe)}px)` }}>
              <circle cx={0} cy={0} r={6.5} fill={s.color} stroke="#ffffff" strokeWidth="2" />
              <text x={0} y={-10} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={s.color}>E₁</text>
            </g>
          )}

          {/* Right status card */}
          <rect x={224} y={24} width={126} height={128} rx={13} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <rect x={234} y={35} width={106} height={24} rx={8} fill={s.color} />
          <text x={287} y={50} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
            {s.kind === 'movement' ? 'เคลื่อนที่ตามเส้น!' : 'เลื่อนทั้งเส้น (Shift)!'}
          </text>
          <text x={287} y={76} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
            {s.kind === 'movement' ? 'เส้น D คงที่' : `เส้นที่ย้าย: ${s.target}`}
          </text>
          <text x={287} y={94} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={s.color}>
            {s.kind === 'movement' ? 'ราคาสินค้าเองเปลี่ยน' : s.dir > 0 ? 'ทิศทาง: เลื่อนขวา →' : 'ทิศทาง: เลื่อนซ้าย ←'}
          </text>
          <rect x={236} y={108} width={102} height={32} rx={8} fill="var(--bg-elev)" stroke="var(--border)" strokeWidth="1" />
          <text x={287} y={122} textAnchor="middle" fontSize="8" fill="var(--text-sub)">ผลต่อดุลยภาพ</text>
          <text x={287} y={135} textAnchor="middle" fontSize="9" fontWeight="800" fill={accent}>{s.pq}</text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ความแรงเหตุการณ์ (ก่อน → หลัง)</span>
          <span style={{ color: s.color }}>{intensity}%</span>
        </div>
        <input type="range" min="0" max="100" step="10" value={intensity} onChange={(e) => setIntensity(+e.target.value)} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ประเภทการเปลี่ยนแปลง</div>
          <div className="lab-readout-v" style={{ color: s.color, fontSize: '0.88rem' }}>
            {s.kind === 'movement' ? 'Movement (เลื่อนจุดบนเส้นเดิม)' : `Shift เส้น ${s.target} ${s.dir > 0 ? 'ไปขวา (เพิ่ม)' : 'ไปซ้าย (ลด)'}`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คำอธิบายเหตุการณ์</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>{s.desc}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จุดหลอกยอดฮิต:</strong> ถ้าราคาสินค้านั้นเองเปลี่ยน → <em>Movement</em> เท่านั้น! •
        สินค้าทดแทน (หมู-ไก่, ชา-กาแฟ): ราคา A↑ → D ของ B เลื่อนขวา | สินค้าประกอบกัน (รถ-น้ำมัน): ราคา A↑ → D ของ B เลื่อนซ้าย
      </div>
    </div>
  );
}

// =========================================================
// 3. se-3: ดุลยภาพ & แทรกแซงราคา (Price Floor / Ceiling)
// =========================================================
function Se3Lab({ accent = DEFAULT_ACCENT }) {
  const [price, setPrice] = useState(70);
  // Pe = 50, Qe = 50 | Demand: Qd = 100 - P | Supply: Qs = P
  const pe = 50;
  const qd = 100 - price;
  const qs = price;
  const diff = qs - qd; // > 0 => Surplus (Qs > Qd), < 0 => Shortage (Qd > Qs)

  const status = diff > 0 ? 'surplus' : diff < 0 ? 'shortage' : 'eq';
  const statusColor = status === 'surplus' ? '#f59e0b' : status === 'shortage' ? '#ef4444' : '#10b981';

  const toX = (q) => 38 + (q / 100) * 182;
  const toY = (p) => 148 - (p / 100) * 124;

  return (
    <div>
      <h4 className="lab-title">เครื่องคำนวณดุลยภาพ & การแทรกแซงราคา (Pe = 50)</h4>
      <p className="lab-desc">ปรับราคาควบคุม P รอบจุดดุลยภาพ Pe = 50 เพื่อเทียบสินค้าล้นตลาด (Surplus) กับขาดตลาด (Shortage)</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${price > pe ? 'active' : ''}`} onClick={() => setPrice(70)}>
          ราคาขั้นต่ำ (Floor: 70)
        </button>
        <button className={`lab-pill ${price === pe ? 'active' : ''}`} onClick={() => setPrice(50)}>
          ดุลยภาพเสรี (Pe: 50)
        </button>
        <button className={`lab-pill ${price < pe ? 'active' : ''}`} onClick={() => setPrice(30)}>
          ราคาเพดาน (Ceiling: 30)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Axes */}
          <line x1={38} y1={148} x2={228} y2={148} stroke="var(--text-muted)" strokeWidth="1.8" />
          <line x1={38} y1={18} x2={38} y2={148} stroke="var(--text-muted)" strokeWidth="1.8" />
          <text x={22} y={24} fontSize="10" fontWeight="700" fill="var(--text-sub)">P</text>
          <text x={224} y={163} textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">Q (หน่วย)</text>

          {/* Equilibrium guide */}
          <line x1={38} y1={toY(50)} x2={toX(50)} y2={toY(50)} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x={33} y={toY(50) + 3} textAnchor="end" fontSize="8" fontWeight="700" fill="var(--text-muted)">50</text>

          {/* Demand & Supply */}
          <line x1={toX(0)} y1={toY(100)} x2={toX(100)} y2={toY(0)} stroke="#3b82f6" strokeWidth="2.8" />
          <line x1={toX(0)} y1={toY(0)} x2={toX(100)} y2={toY(100)} stroke="#10b981" strokeWidth="2.8" />
          <text x={toX(92)} y={toY(12)} fontSize="9.5" fontWeight="800" fill="#3b82f6">D</text>
          <text x={toX(88)} y={toY(96)} fontSize="9.5" fontWeight="800" fill="#10b981">S</text>

          {/* Equilibrium dot */}
          <circle cx={toX(50)} cy={toY(50)} r={5} fill={accent} stroke="#ffffff" strokeWidth="1.5" />

          {/* Regulated price horizontal line */}
          <line x1={38} y1={toY(price)} x2={220} y2={toY(price)} stroke={statusColor} strokeWidth="2" strokeDasharray="5 3" />
          <text x={33} y={toY(price) + 3} textAnchor="end" fontSize="8.5" fontWeight="800" fill={statusColor}>{price}</text>

          {/* Excess bar */}
          {diff !== 0 && (
            <>
              <line
                x1={toX(Math.min(qd, qs))}
                y1={toY(price)}
                x2={toX(Math.max(qd, qs))}
                y2={toY(price)}
                stroke={statusColor}
                strokeWidth="6"
                strokeLinecap="round"
                className="svg-smooth"
              />
              <text
                x={toX(50)}
                y={price > pe ? toY(price) - 9 : toY(price) + 16}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="800"
                fill={statusColor}
              >
                {diff > 0 ? `ล้นตลาด +${diff}` : `ขาดตลาด ${diff}`}
              </text>
            </>
          )}

          {/* Qd & Qs Dots */}
          <circle cx={toX(qd)} cy={toY(price)} r={5.5} fill="#3b82f6" stroke="#ffffff" strokeWidth="1.5" className="svg-smooth" />
          <circle cx={toX(qs)} cy={toY(price)} r={5.5} fill="#10b981" stroke="#ffffff" strokeWidth="1.5" className="svg-smooth" />

          {/* Right comparison bars */}
          <rect x={238} y={24} width={112} height={128} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x={294} y={40} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
            เทียบ Qd vs Qs
          </text>

          <text x={247} y={58} fontSize="8.5" fontWeight="700" fill="#3b82f6">ซื้อ (Qd): {qd}</text>
          <rect x={247} y={63} width={94} height={10} rx={5} fill="var(--border)" />
          <rect x={247} y={63} width={(qd / 100) * 94} height={10} rx={5} fill="#3b82f6" className="svg-bar" />

          <text x={247} y={89} fontSize="8.5" fontWeight="700" fill="#10b981">ขาย (Qs): {qs}</text>
          <rect x={247} y={94} width={94} height={10} rx={5} fill="var(--border)" />
          <rect x={247} y={94} width={(qs / 100) * 94} height={10} rx={5} fill="#10b981" className="svg-bar" />

          <rect x={247} y={115} width={94} height={28} rx={8} fill={statusColor} />
          <text x={294} y={128} textAnchor="middle" fontSize="8" fontWeight="700" fill="#ffffff">
            {status === 'surplus' ? 'Qs > Qd (ล้น!)' : status === 'shortage' ? 'Qd > Qs (ขาด!)' : 'Qd = Qs'}
          </text>
          <text x={294} y={139} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">
            {status === 'eq' ? 'ดุลยภาพพอดี' : `${Math.abs(diff)} หน่วย`}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ระดับราคาที่รัฐกำหนด (P)</span>
          <span style={{ color: statusColor }}>
            {price} บาท {price > pe ? '(> Pe: ขั้นต่ำที่มีผล)' : price < pe ? '(< Pe: เพดานที่มีผล)' : '(= Pe ดุลยภาพ)'}
          </span>
        </div>
        <input type="range" min="10" max="90" step="5" value={price} onChange={(e) => setPrice(+e.target.value)} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ปริมาณเสนอซื้อ vs เสนอขาย</div>
          <div className="lab-readout-v" style={{ fontSize: '0.88rem' }}>
            <span style={{ color: '#3b82f6' }}>Qd = {qd}</span> • <span style={{ color: '#10b981' }}>Qs = {qs}</span>
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลกระทบต่อตลาด</div>
          <div className="lab-readout-v" style={{ color: statusColor, fontSize: '0.86rem' }}>
            {status === 'surplus'
              ? `Surplus ล้นตลาด ${diff} หน่วย`
              : status === 'shortage'
              ? `Shortage ขาดตลาด ${Math.abs(diff)} หน่วย`
              : 'ตลาดสมดุล ไม่เหลือไม่ขาด'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>สูตรจำ:</strong> <strong>ราคาขั้นต่ำ (Floor &gt; Pe)</strong> → ช่วยผู้ผลิต/ชาวนา → <em>Qs &gt; Qd ของล้น (Surplus)</em> •
        <strong>ราคาเพดาน (Ceiling &lt; Pe)</strong> → ช่วยผู้บริโภค → <em>Qd &gt; Qs ของขาด (Shortage) + ตลาดมืด</em> (ถ้าตั้งขั้นต่ำต่ำกว่า Pe หรือเพดานสูงกว่า Pe จะไม่มีผล!)
      </div>
    </div>
  );
}

// =========================================================
// 4. se-4: GDP vs GNP & นโยบายการเงิน-การคลัง
// =========================================================
const MACRO_POLICIES = [
  { id: 'mon-tight', label: 'ธปท. ขึ้นดอกเบี้ย/ขายพันธบัตร', agency: 'การเงิน (ธปท.)', type: 'contract', short: 'ดูดเงินกลับ' },
  { id: 'mon-ease', label: 'ธปท. ลดดอกเบี้ย/ซื้อพันธบัตร', agency: 'การเงิน (ธปท.)', type: 'expand', short: 'อัดฉีดเงิน' },
  { id: 'fis-tight', label: 'รัฐ ขึ้นภาษี/ลดงบ (เกินดุล)', agency: 'การคลัง (รัฐบาล)', type: 'contract', short: 'ดูดเงินกลับ' },
  { id: 'fis-ease', label: 'รัฐ ลดภาษี/เพิ่มงบ (ขาดดุล)', agency: 'การคลัง (รัฐบาล)', type: 'expand', short: 'อัดฉีดเงิน' },
];

const GDP_CASES = [
  {
    id: 'jp-in-th',
    label: 'วิศวกรญี่ปุ่นผลิตในชลบุรี',
    inGDP: true,
    inGNP: false,
    explain: 'ผลิตในอาณาเขตไทย → นับ GDP ไทย ✓ แต่ไม่ใช่สัญชาติไทย → ไม่นับ GNP ไทย ✗',
  },
  {
    id: 'th-in-jp',
    label: 'คนไทยเปิดร้านในโตเกียว',
    inGDP: false,
    inGNP: true,
    explain: 'ไม่ได้ผลิตในดินแดนไทย → ไม่นับ GDP ไทย ✗ แต่เป็นสัญชาติไทย → นับ GNP ไทย ✓',
  },
];

function Se4Lab() {
  const [condition, setCondition] = useState('inflation'); // inflation | deflation
  const [policyId, setPolicyId] = useState('mon-tight');
  const [gdpCaseId, setGdpCaseId] = useState('jp-in-th');

  const pol = MACRO_POLICIES.find((p) => p.id === policyId);
  const gCase = GDP_CASES.find((g) => g.id === gdpCaseId);

  const isCorrect =
    (condition === 'inflation' && pol.type === 'contract') ||
    (condition === 'deflation' && pol.type === 'expand');

  // Gauge scale 0..100 (50 = balanced)
  const startPos = condition === 'inflation' ? 78 : 22;
  const endPos = pol.type === 'contract' ? Math.max(8, startPos - 28) : Math.min(92, startPos + 28);

  return (
    <div>
      <h4 className="lab-title">สวิตช์แก้อาการเงินเฟ้อ–เงินฝืด & GDP vs GNP</h4>
      <p className="lab-desc">เลือกภาวะเศรษฐกิจ แล้วเลือกเครื่องมือของ ธปท. หรือรัฐบาล เพื่อดูว่าแก้ถูกทางหรือยิ่งซ้ำเติม</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${condition === 'inflation' ? 'active' : ''}`} onClick={() => setCondition('inflation')}>
          🔥 เงินเฟ้อ (ของแพง)
        </button>
        <button className={`lab-pill ${condition === 'deflation' ? 'active' : ''}`} onClick={() => setCondition('deflation')}>
          ❄️ เงินฝืด (เศรษฐกิจซบ)
        </button>
      </div>

      <div className="lab-pill-group">
        {MACRO_POLICIES.map((p) => (
          <button
            key={p.id}
            className={`lab-pill ${policyId === p.id ? 'active' : ''}`}
            onClick={() => setPolicyId(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="se4-gauge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>

          {/* Left: Macro Thermostat */}
          <rect x={10} y={16} width={206} height={144} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x={113} y={33} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            ระดับปริมาณเงินในระบบ ({pol.agency})
          </text>

          {/* Bar track */}
          <rect x={24} y={54} width={178} height={16} rx={8} fill="url(#se4-gauge)" opacity="0.88" />
          <text x={24} y={84} fontSize="8" fontWeight="700" fill="#3b82f6">เงินฝืด</text>
          <text x={113} y={84} textAnchor="middle" fontSize="8" fontWeight="700" fill="#10b981">สมดุล</text>
          <text x={202} y={84} textAnchor="end" fontSize="8" fontWeight="700" fill="#ef4444">เงินเฟ้อ</text>

          {/* Before marker */}
          <circle cx={24 + (startPos / 100) * 178} cy={62} r={5} fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
          {/* After marker */}
          <g className="svg-spring" style={{ transform: `translate(${24 + (endPos / 100) * 178}px, 62px)` }}>
            <circle cx={0} cy={0} r={9} fill={isCorrect ? '#10b981' : '#ef4444'} stroke="#ffffff" strokeWidth="2.5" />
            <text x={0} y={3.5} textAnchor="middle" fontSize="9" fontWeight="800" fill="#ffffff">{isCorrect ? '✓' : '!'}</text>
          </g>

          {/* Status box */}
          <rect x={24} y={96} width={178} height={50} rx={10} fill={isCorrect ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.16)'} stroke={isCorrect ? '#10b981' : '#ef4444'} strokeWidth="1.5" />
          <text x={113} y={114} textAnchor="middle" fontSize="10" fontWeight="800" fill={isCorrect ? '#10b981' : '#ef4444'}>
            {isCorrect ? '✓ แก้ได้ตรงจุด!' : '✗ ยิ่งซ้ำเติมเศรษฐกิจ!'}
          </text>
          <text x={113} y={130} textAnchor="middle" fontSize="8" fill="var(--text)">
            {pol.type === 'contract' ? 'นโยบายหดตัว (ดูดเงินกลับ)' : 'นโยบายขยายตัว (อัดฉีดเงิน)'}
          </text>
          <text x={113} y={141} textAnchor="middle" fontSize="7.5" fill="var(--text-sub)">
            {condition === 'inflation' ? 'ต้องดูดเงินออกเพื่อลดของแพง' : 'ต้องอัดฉีดเงินกระตุ้นจ้างงาน'}
          </text>

          {/* Right: GDP vs GNP mini toggle visual */}
          <rect x={226} y={16} width={124} height={144} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x={288} y={33} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            GDP vs GNP ไทย
          </text>

          <rect x={238} y={44} width={100} height={42} rx={9} fill={gCase.inGDP ? '#10b981' : 'var(--bg-elev)'} stroke={gCase.inGDP ? '#10b981' : 'var(--border)'} strokeWidth="1.5" className="svg-smooth" />
          <text x={288} y={62} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={gCase.inGDP ? '#ffffff' : 'var(--text-muted)'}>
            GDP ไทย {gCase.inGDP ? '✓' : '✗'}
          </text>
          <text x={288} y={76} textAnchor="middle" fontSize="7.8" fill={gCase.inGDP ? '#ffffff' : 'var(--text-sub)'}>
            ยึดอาณาเขต (Domestic)
          </text>

          <rect x={238} y={96} width={100} height={42} rx={9} fill={gCase.inGNP ? '#3b82f6' : 'var(--bg-elev)'} stroke={gCase.inGNP ? '#3b82f6' : 'var(--border)'} strokeWidth="1.5" className="svg-smooth" />
          <text x={288} y={114} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={gCase.inGNP ? '#ffffff' : 'var(--text-muted)'}>
            GNP ไทย {gCase.inGNP ? '✓' : '✗'}
          </text>
          <text x={288} y={128} textAnchor="middle" fontSize="7.8" fill={gCase.inGNP ? '#ffffff' : 'var(--text-sub)'}>
            ยึดสัญชาติ (National)
          </text>
          <text x={288} y={152} textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
            นับเฉพาะสินค้าขั้นสุดท้าย
          </text>
        </svg>
      </div>

      <div className="lab-pill-group">
        {GDP_CASES.map((g) => (
          <button key={g.id} className={`lab-pill ${gdpCaseId === g.id ? 'active' : ''}`} onClick={() => setGdpCaseId(g.id)}>
            เช็ก: {g.label}
          </button>
        ))}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ผู้รับผิดชอบนโยบาย</div>
          <div className="lab-readout-v" style={{ color: isCorrect ? '#10b981' : '#ef4444', fontSize: '0.86rem' }}>
            {pol.agency}: {isCorrect ? 'ใช้ได้ถูกต้อง ✓' : 'เลือกผิดทิศ ✗'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผล GDP vs GNP</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{gCase.explain}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>อย่าสลับ!</strong> ปรับดอกเบี้ย/พันธบัตร = <em>นโยบายการเงิน (ธปท.)</em> • ภาษี/งบประมาณ = <em>นโยบายการคลัง (รัฐบาล)</em> •
        ภาวะเงินเฟ้อ <strong>ผู้มีรายได้ประจำ</strong>เสียประโยชน์มากที่สุด!
      </div>
    </div>
  );
}

// =========================================================
// 5. se-5: เศรษฐกิจพอเพียง สหกรณ์ 7 ประเภท & โครงสร้างตลาด
// =========================================================
const MARKETS = [
  { id: 'perfect', label: 'แข่งขันสมบูรณ์', sellers: 100, pricePower: 8, barrier: 8, tag: 'Price Taker', ex: 'ข้าวเปลือก, ผักสดมาตรฐาน', color: '#10b981' },
  { id: 'monocomp', label: 'กึ่งแข่งขันกึ่งผูกขาด', sellers: 80, pricePower: 40, barrier: 28, tag: 'ต่างที่แบรนด์', ex: 'ร้านอาหาร, เสื้อผ้า, สบู่', color: '#3b82f6' },
  { id: 'oligopoly', label: 'ผู้ขายน้อยราย', sellers: 25, pricePower: 75, barrier: 78, tag: '2–5 รายใหญ่', ex: 'มือถือ, ปั๊มน้ำมัน, สายการบิน', color: '#f59e0b' },
  { id: 'monopoly', label: 'ผูกขาด', sellers: 6, pricePower: 98, barrier: 96, tag: 'Price Maker', ex: 'การไฟฟ้า, การประปา, สิทธิบัตรยา', color: '#ef4444' },
];

const SUFFICIENCY_ITEMS = [
  { id: 'mod', label: 'พอประมาณ', kind: 'ห่วงที่ 1', desc: 'ไม่มากไม่น้อยเกินตัว ไม่เบียดเบียนตนเองและผู้อื่น', color: '#3b82f6' },
  { id: 'reas', label: 'มีเหตุผล', kind: 'ห่วงที่ 2', desc: 'ตัดสินใจรอบคอบ พิจารณาเหตุปัจจัยและผลที่คาดว่าจะเกิดขึ้น', color: '#10b981' },
  { id: 'imm', label: 'มีภูมิคุ้มกัน', kind: 'ห่วงที่ 3', desc: 'เตรียมรับความเสี่ยง เช่น ออมเงิน ปลูกพืชผสมผสานเผื่อน้ำแล้ง', color: '#f97316' },
  { id: 'know', label: 'เงื่อนไขความรู้', kind: 'ฐานที่ 1', desc: 'รอบรู้วิชาการ รอบคอบ และระมัดระวังในการลงมือทำ', color: '#8b5cf6' },
  { id: 'moral', label: 'เงื่อนไขคุณธรรม', kind: 'ฐานที่ 2', desc: 'ซื่อสัตย์ สุจริต ขยัน อดทน สติปัญญา และการแบ่งปัน', color: '#ec4899' },
];

const COOPS = [
  { id: 'agri', label: 'การเกษตร', group: 'ภาคเกษตร', role: 'รวบรวมผลผลิต ลดพ่อค้าคนกลาง สินเชื่อดอกเบี้ยต่ำ' },
  { id: 'fish', label: 'ประมง', group: 'ภาคเกษตร', role: 'ช่วยชาวประมงด้านอุปกรณ์และจำหน่ายสัตว์น้ำ' },
  { id: 'land', label: 'นิคม', group: 'ภาคเกษตร', role: 'จัดสรรที่ดินทำกินให้เกษตรกรไร้ที่ดิน' },
  { id: 'store', label: 'ร้านค้า', group: 'นอกเกษตร', role: 'จำหน่ายสินค้าอุปโภคบริโภคราคายุติธรรมให้สมาชิก' },
  { id: 'service', label: 'บริการ', group: 'นอกเกษตร', role: 'รวมกลุ่มอาชีพบริการ เช่น แท็กซี่ หัตถกรรม เคหสถาน' },
  { id: 'saving', label: 'ออมทรัพย์', group: 'นอกเกษตร', role: 'ส่งเสริมการออมและให้กู้ยืมในกลุ่มอาชีพเดียวกัน' },
  { id: 'credit', label: 'เครดิตยูเนี่ยน', group: 'นอกเกษตร', role: 'ออมและช่วยกู้ยืมในชุมชนหรือถิ่นอาศัยเดียวกัน' },
];

function Se5Lab({ accent = DEFAULT_ACCENT }) {
  const [tab, setTab] = useState('market'); // market | suff | coop
  const [marketId, setMarketId] = useState('oligopoly');
  const [suffId, setSuffId] = useState('imm');
  const [coopId, setCoopId] = useState('agri');

  const mk = MARKETS.find((m) => m.id === marketId);
  const sf = SUFFICIENCY_ITEMS.find((i) => i.id === suffId);
  const cp = COOPS.find((c) => c.id === coopId);

  return (
    <div>
      <h4 className="lab-title">เปรียบเทียบโครงสร้างตลาด • พอเพียง • สหกรณ์ 7 ประเภท</h4>
      <p className="lab-desc">สลับแท็บเพื่อเทียบอำนาจกำหนดราคา, แผนผัง 3 ห่วง 2 เงื่อนไข และสหกรณ์ 7 ประเภทในไทย</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${tab === 'market' ? 'active' : ''}`} onClick={() => setTab('market')}>โครงสร้างตลาด (4)</button>
        <button className={`lab-pill ${tab === 'suff' ? 'active' : ''}`} onClick={() => setTab('suff')}>3 ห่วง 2 เงื่อนไข</button>
        <button className={`lab-pill ${tab === 'coop' ? 'active' : ''}`} onClick={() => setTab('coop')}>สหกรณ์ 7 ประเภท</button>
      </div>

      {tab === 'market' && (
        <div className="lab-pill-group">
          {MARKETS.map((m) => (
            <button key={m.id} className={`lab-pill ${marketId === m.id ? 'active' : ''}`} onClick={() => setMarketId(m.id)}>
              {m.label}
            </button>
          ))}
        </div>
      )}
      {tab === 'suff' && (
        <div className="lab-pill-group">
          {SUFFICIENCY_ITEMS.map((i) => (
            <button key={i.id} className={`lab-pill ${suffId === i.id ? 'active' : ''}`} onClick={() => setSuffId(i.id)}>
              {i.label}
            </button>
          ))}
        </div>
      )}
      {tab === 'coop' && (
        <div className="lab-pill-group">
          {COOPS.map((c) => (
            <button key={c.id} className={`lab-pill ${coopId === c.id ? 'active' : ''}`} onClick={() => setCoopId(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {tab === 'market' && (
            <>
              <text x={180} y={20} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={mk.color}>
                ตลาด{mk.label} ({mk.tag})
              </text>
              {[
                { label: 'จำนวนผู้ขาย', val: mk.sellers, y: 42, col: '#10b981' },
                { label: 'อำนาจกำหนดราคา', val: mk.pricePower, y: 80, col: mk.color },
                { label: 'กีดกันคู่แข่งใหม่', val: mk.barrier, y: 118, col: '#8b5cf6' },
              ].map((b) => (
                <g key={b.label}>
                  <text x={24} y={b.y} fontSize="9" fontWeight="700" fill="var(--text)">{b.label}</text>
                  <text x={336} y={b.y} textAnchor="end" fontSize="9" fontWeight="800" fill={b.col}>
                    {b.val >= 75 ? 'สูงมาก' : b.val >= 35 ? 'ปานกลาง' : 'น้อย'}
                  </text>
                  <rect x={24} y={b.y + 7} width={312} height={15} rx={7.5} fill="var(--border)" />
                  <rect x={24} y={b.y + 7} width={(b.val / 100) * 312} height={15} rx={7.5} fill={b.col} className="svg-bar" />
                </g>
              ))}
              <text x={180} y={162} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-sub)">
                ตัวอย่าง: {mk.ex}
              </text>
            </>
          )}

          {tab === 'suff' && (
            <>
              {[
                { id: 'mod', cx: 110, cy: 62, r: 44, label: 'พอประมาณ', col: '#3b82f6' },
                { id: 'reas', cx: 180, cy: 46, r: 44, label: 'มีเหตุผล', col: '#10b981' },
                { id: 'imm', cx: 250, cy: 62, r: 44, label: 'มีภูมิคุ้มกัน', col: '#f97316' },
              ].map((ring) => {
                const active = suffId === ring.id;
                return (
                  <g key={ring.id} onClick={() => setSuffId(ring.id)} style={{ cursor: 'pointer' }} className="svg-spring">
                    <circle cx={ring.cx} cy={ring.cy} r={active ? 44 : 40} fill={active ? ring.col : 'none'} fillOpacity={active ? 0.25 : 0} stroke={ring.col} strokeWidth={active ? 4 : 2.5} />
                    <text x={ring.cx} y={ring.cy + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">{ring.label}</text>
                  </g>
                );
              })}

              {/* 2 base conditions */}
              <g onClick={() => setSuffId('know')} style={{ cursor: 'pointer' }}>
                <rect x={44} y={118} width={130} height={38} rx={10} fill={suffId === 'know' ? '#8b5cf6' : 'var(--glass-soft-bg)'} stroke="#8b5cf6" strokeWidth="2.2" />
                <text x={109} y={141} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={suffId === 'know' ? '#ffffff' : 'var(--text)'}>
                  เงื่อนไขความรู้
                </text>
              </g>
              <g onClick={() => setSuffId('moral')} style={{ cursor: 'pointer' }}>
                <rect x={186} y={118} width={130} height={38} rx={10} fill={suffId === 'moral' ? '#ec4899' : 'var(--glass-soft-bg)'} stroke="#ec4899" strokeWidth="2.2" />
                <text x={251} y={141} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={suffId === 'moral' ? '#ffffff' : 'var(--text)'}>
                  เงื่อนไขคุณธรรม
                </text>
              </g>
              <text x={180} y={170} textAnchor="middle" fontSize="8" fill="var(--text-sub)">แตะวงกลมหรือฐานเพื่อดูความหมาย</text>
            </>
          )}

          {tab === 'coop' && (
            <>
              <text x={96} y={22} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#10b981">ภาคเกษตร (3 ประเภท)</text>
              <text x={264} y={22} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#3b82f6">นอกเกษตร (4 ประเภท)</text>
              {COOPS.slice(0, 3).map((c, idx) => {
                const act = coopId === c.id;
                return (
                  <g key={c.id} onClick={() => setCoopId(c.id)} style={{ cursor: 'pointer' }}>
                    <rect x={22} y={32 + idx * 30} width={148} height={24} rx={8} fill={act ? '#10b981' : 'var(--glass-soft-bg)'} stroke="#10b981" strokeWidth="1.6" />
                    <text x={96} y={48 + idx * 30} textAnchor="middle" fontSize="9" fontWeight="700" fill={act ? '#ffffff' : 'var(--text)'}>
                      สหกรณ์{c.label}
                    </text>
                  </g>
                );
              })}
              {COOPS.slice(3).map((c, idx) => {
                const act = coopId === c.id;
                return (
                  <g key={c.id} onClick={() => setCoopId(c.id)} style={{ cursor: 'pointer' }}>
                    <rect x={190} y={32 + idx * 23} width={148} height={19} rx={7} fill={act ? '#3b82f6' : 'var(--glass-soft-bg)'} stroke="#3b82f6" strokeWidth="1.5" />
                    <text x={264} y={45 + idx * 23} textAnchor="middle" fontSize="8.3" fontWeight="700" fill={act ? '#ffffff' : 'var(--text)'}>
                      สหกรณ์{c.label}
                    </text>
                  </g>
                );
              })}
              {/* 1 person 1 vote bar */}
              <rect x={22} y={130} width={316} height={32} rx={9} fill="var(--glass-soft-bg)" stroke={accent} strokeWidth="1.6" />
              <text x={180} y={144} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={accent}>
                หลักประชาธิปไตยสหกรณ์: 1 คน = 1 เสียง (ไม่ขึ้นกับจำนวนหุ้น!)
              </text>
              <text x={180} y={156} textAnchor="middle" fontSize="7.8" fill="var(--text-sub)">
                ถือ 1 หุ้น → 1 เสียง  |  ถือ 100 หุ้น → 1 เสียงเท่ากัน
              </text>
            </>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{tab === 'market' ? 'โครงสร้างตลาดที่เลือก' : tab === 'suff' ? sf.kind : `กลุ่ม: ${cp.group}`}</div>
          <div className="lab-readout-v" style={{ color: tab === 'market' ? mk.color : tab === 'suff' ? sf.color : accent, fontSize: '0.88rem' }}>
            {tab === 'market' ? `${mk.label} (${mk.tag})` : tab === 'suff' ? sf.label : `สหกรณ์${cp.label}`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">รายละเอียดสำคัญ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>
            {tab === 'market' ? `ตัวอย่าง: ${mk.ex}` : tab === 'suff' ? sf.desc : cp.role}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรระวัง:</strong> มือถือ/ปั๊มน้ำมันไม่ใช่ผูกขาดแท้ แต่เป็น <em>ผู้ขายน้อยราย (Oligopoly)</em> •
        สหกรณ์แห่งแรกของไทยคือ “สหกรณ์วัดจันทร์ ไม่จำกัดสินใช้” (พ.ศ. 2459) และใช้หลัก <strong>1 คน 1 เสียง</strong>!
      </div>
    </div>
  );
}

// =========================================================
// 6. slg-1: กฎหมายแพ่ง ผู้เยาว์ สัญญา & มรดก
// =========================================================
const HEIR_RANKS = [
  { rank: 1, label: 'ผู้สืบสันดาน', sub: 'ลูก / หลาน / เหลน', note: 'ได้รับร่วมกับบิดามารดา (ลำดับ 2) ในส่วนแบ่งเท่ากับบุตร!' },
  { rank: 2, label: 'บิดามารดา', sub: 'ไม่ถูกตัดสิทธิโดยลูก!', note: 'ถ้ามีลำดับ 1 จะแบ่งเท่าบุตร • ถ้าไม่มีลำดับ 1 จะได้ทั้งกอง' },
  { rank: 3, label: 'พี่น้องร่วมพ่อแม่', sub: 'ร่วมบิดามารดาเดียวกัน', note: 'รับต่อเมื่อไม่มีลำดับ 1 และ 2 (ตัดลำดับ 4–6)' },
  { rank: 4, label: 'พี่น้องต่างฯ', sub: 'ร่วมแต่บิดาหรือมารดา', note: 'รับต่อเมื่อไม่มีลำดับ 1–3' },
  { rank: 5, label: 'ปู่ ย่า ตา ยาย', sub: 'บุพการีชั้นสูงขึ้น', note: 'รับต่อเมื่อไม่มีลำดับ 1–4' },
  { rank: 6, label: 'ลุง ป้า น้า อา', sub: 'ทายาทลำดับสุดท้าย', note: 'รับต่อเมื่อไม่มีลำดับ 1–5 (ถ้าไม่มีเลย ตกเป็นของแผ่นดิน)' },
];

function getAgeStatus(age) {
  if (age < 7) return { title: 'ผู้เยาว์ (เด็กเล็ก)', color: '#94a3b8', rights: 'ยังต้องให้ผู้แทนโดยชอบธรรมทำนิติกรรมแทนเป็นหลัก' };
  if (age < 15) return { title: 'ผู้เยาว์ (มีบัตรประชาชนแล้ว)', color: '#3b82f6', rights: 'ทำบัตรประชาชนได้ตั้งแต่ 7 ปี • นิติกรรมอื่นยังต้องขอความยินยอม' };
  if (age < 17) return { title: 'ทำพินัยกรรมได้เองสมบูรณ์!', color: '#f97316', rights: 'อายุ ≥ 15 ปี ทำพินัยกรรมได้เอง (ม.25) • จ้างงานได้ (ห้ามงานอันตราย/กลางคืน)' };
  if (age < 18) return { title: 'ขึ้นทะเบียนทหารกองเกิน (สด.9)', color: '#f59e0b', rights: '17 ปี = ขึ้นทะเบียนทหารกองเกิน (หมายเหตุ: เกณฑ์สมรสเดิม 17 ปี → กม.ใหม่ปรับเป็น 18 ปี!)' };
  if (age < 20) return { title: 'สมรสได้ / เลือกตั้งได้', color: '#ec4899', rights: '18 ปี สมรสได้ตาม กม.ปัจจุบัน (บรรลุนิติภาวะทันทีเมื่อสมรส) • มีสิทธิเลือกตั้ง ส.ส.' };
  return { title: 'บรรลุนิติภาวะสมบูรณ์!', color: '#10b981', rights: 'อายุ ≥ 20 ปีบริบูรณ์ ทำนิติกรรมและสัญญาได้ทุกประเภทด้วยตนเอง' };
}

function Slg1Lab({ accent = DEFAULT_ACCENT }) {
  const [age, setAge] = useState(16);
  const [heirRank, setHeirRank] = useState(1);
  const [hasSpouse, setHasSpouse] = useState(true);

  const info = getAgeStatus(age);
  const activeHeir = HEIR_RANKS.find((h) => h.rank === heirRank);
  const milestones = [7, 15, 17, 20];

  const barX = 18;
  const barW = 158;
  const toAgeX = (a) => barX + (a / 25) * barW;

  return (
    <div>
      <h4 className="lab-title">ตัวเช็กอายุตามกฎหมายแพ่ง & พีระมิดทายาทโดยธรรม 6 ลำดับ</h4>
      <p className="lab-desc">เลื่อนอายุ 0–25 ปีดูจุดเปลี่ยนสำคัญ (7/15/17/20 ปี) และคลิกเลือกทายาทโดยธรรมในพีระมิด</p>

      <div className="lab-pill-group">
        {[7, 15, 17, 18, 20].map((m) => (
          <button key={m} className={`lab-pill ${age === m ? 'active' : ''}`} onClick={() => setAge(m)}>
            {m} ปี
          </button>
        ))}
        <button className={`lab-pill ${hasSpouse ? 'active' : ''}`} onClick={() => setHasSpouse((v) => !v)}>
          {hasSpouse ? '💍 มีคู่สมรสจดทะเบียน' : 'ไม่มีคู่สมรส'}
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Left: Age Timeline */}
          <rect x={8} y={14} width={178} height={148} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x={97} y={32} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">
            เส้นอายุทางกฎหมาย: {age} ปี
          </text>

          <rect x={barX} y={70} width={barW} height={10} rx={5} fill="var(--border)" />
          <rect x={barX} y={70} width={(age / 25) * barW} height={10} rx={5} fill={info.color} className="svg-bar" />

          {milestones.map((m) => (
            <g key={m}>
              <line x1={toAgeX(m)} y1={63} x2={toAgeX(m)} y2={88} stroke="var(--text-muted)" strokeWidth="1.5" />
              <text x={toAgeX(m)} y={99} textAnchor="middle" fontSize="8" fontWeight="700" fill={age >= m ? info.color : 'var(--text-muted)'}>
                {m}
              </text>
            </g>
          ))}
          <text x={toAgeX(7)} y={60} textAnchor="middle" fontSize="6.8" fill="var(--text-sub)">บัตร</text>
          <text x={toAgeX(15) - 4} y={60} textAnchor="middle" fontSize="6.8" fill="var(--text-sub)">พินัยฯ</text>
          <text x={toAgeX(17) + 2} y={48} textAnchor="middle" fontSize="6.8" fill="var(--text-sub)">สด.9</text>
          <text x={toAgeX(20) + 4} y={60} textAnchor="middle" fontSize="6.8" fill="var(--text-sub)">บรรลุฯ</text>

          <g className="svg-spring" style={{ transform: `translate(${toAgeX(age)}px, 75px)` }}>
            <circle cx={0} cy={0} r={8.5} fill={info.color} stroke="#ffffff" strokeWidth="2" />
          </g>

          <rect x={16} y={110} width={162} height={42} rx={8} fill="var(--bg-elev)" stroke={info.color} strokeWidth="1.2" />
          <text x={97} y={126} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={info.color}>
            {info.title}
          </text>
          <text x={97} y={141} textAnchor="middle" fontSize="7.4" fill="var(--text-sub)">
            {age >= 15 ? '✓ ทำพินัยกรรมได้เอง' : '✗ ยังทำพินัยกรรมไม่ได้'} • {age >= 20 ? '✓ บรรลุฯ' : 'ยังไม่บรรลุฯ'}
          </text>

          {/* Right: 6-Rank Inheritance Pyramid */}
          <text x={274} y={24} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">
            พีระมิดทายาทโดยธรรม 6 ลำดับ
          </text>
          {HEIR_RANKS.map((h, idx) => {
            const w = 68 + idx * 14;
            const y = 32 + idx * 20;
            const isPrimary = heirRank === h.rank;
            const isCoParent = heirRank === 1 && h.rank === 2;
            const fillCol = isPrimary ? accent : isCoParent ? '#f59e0b' : 'var(--glass-soft-bg)';
            return (
              <g key={h.rank} onClick={() => setHeirRank(h.rank)} style={{ cursor: 'pointer' }}>
                <rect
                  x={274 - w / 2}
                  y={y}
                  width={w}
                  height={17}
                  rx={5}
                  fill={fillCol}
                  stroke={isPrimary || isCoParent ? '#ffffff' : 'var(--border)'}
                  strokeWidth="1.2"
                  className="svg-smooth"
                />
                <text
                  x={274}
                  y={y + 11.5}
                  textAnchor="middle"
                  fontSize="7.7"
                  fontWeight="700"
                  fill={isPrimary || isCoParent ? '#ffffff' : 'var(--text)'}
                >
                  {h.rank}. {h.label}
                </text>
              </g>
            );
          })}
          {hasSpouse && (
            <g className="svg-spring">
              <rect x={205} y={154} width={138} height={16} rx={6} fill="#ec4899" />
              <text x={274} y={165} textAnchor="middle" fontSize="7.6" fontWeight="800" fill="#ffffff">
                + คู่สมรสจดทะเบียน (รับร่วมทุกลำดับ!)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>อายุบุคคล (ปีบริบูรณ์)</span>
          <span style={{ color: info.color }}>{age} ปี</span>
        </div>
        <input type="range" min="0" max="25" step="1" value={age} onChange={(e) => setAge(+e.target.value)} className="range-input" />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สิทธิทางกฎหมายเมื่ออายุ {age} ปี</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem', color: info.color }}>{info.rights}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ลำดับ {activeHeir.rank}: {activeHeir.label}</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>
            {activeHeir.note} {hasSpouse ? '(แบ่งร่วมคู่สมรส)' : ''}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ตัวเลขทองคำ:</strong> กู้ยืมเกิน <strong>2,000 บาท</strong> ต้องมีหนังสือลงชื่อผู้กู้ (ดอกเบี้ย ≤ 15%/ปี) •
        <strong>จำนำ</strong> = สังหาฯ ส่งของ | <strong>จำนอง</strong> = อสังหาฯ ไม่ส่งของแต่จดทะเบียน •
        ลำดับ 1 (ลูก) กับลำดับ 2 (พ่อแม่) <em>ไม่ตัดสิทธิกัน!</em>
      </div>
    </div>
  );
}

// =========================================================
// 7. slg-2: กฎหมายอาญา โทษ 5 สถาน & แรงงาน/สคบ.
// =========================================================
const PENALTIES = [
  { id: 'death', label: 'ประหารชีวิต', short: 'ประหาร', isMain: true, rank: 1, height: 108, color: '#dc2626', desc: 'โทษหนักที่สุดอันดับ 1 ตาม ป.อ. มาตรา 18' },
  { id: 'jail', label: 'จำคุก', short: 'จำคุก', isMain: true, rank: 2, height: 86, color: '#ef4444', desc: 'ขังไว้ในเรือนจำตามกำหนดโทษ' },
  { id: 'detain', label: 'กักขัง', short: 'กักขัง', isMain: true, rank: 3, height: 64, color: '#f97316', desc: 'คุมตัวไว้ในสถานที่อื่นที่มิใช่เรือนจำ (เบากว่าจำคุก)' },
  { id: 'fine', label: 'ปรับ', short: 'ปรับ', isMain: true, rank: 4, height: 42, color: '#f59e0b', desc: 'ชำระเงินแก่รัฐตามคำพิพากษาศาล' },
  { id: 'confiscate', label: 'ริบทรัพย์สิน', short: 'ริบทรัพย์', isMain: true, rank: 5, height: 24, color: '#eab308', desc: 'ยึดทรัพย์ที่ใช้กระทำผิดตกเป็นของแผ่นดิน (เบาสุด)' },
  { id: 'probation', label: 'คุมประพฤติ', short: 'คุมประพฤติ', isMain: false, rank: 0, height: 0, color: '#8b5cf6', desc: '✗ กับดัก! ไม่ใช่โทษอาญา 5 สถาน (เป็นมาตรการทางศาล/เงื่อนไขรอลงอาญา)' },
  { id: 'exile', label: 'เนรเทศ', short: 'เนรเทศ', isMain: false, rank: 0, height: 0, color: '#ec4899', desc: '✗ ไม่ใช่โทษอาญา 5 สถาน! ห้ามตอบในข้อสอบ' },
];

function Slg2Lab({ accent = DEFAULT_ACCENT }) {
  const [mode, setMode] = useState('penalties'); // penalties | rights
  const [selId, setSelId] = useState('probation');
  const [workerAge, setWorkerAge] = useState(16);
  const [nightShift, setNightShift] = useState(true);

  const pen = PENALTIES.find((p) => p.id === selId);
  const laborOk = workerAge >= 18 || (workerAge >= 15 && !nightShift);
  const laborMsg =
    workerAge < 15
      ? 'ผิดกฎหมาย! ห้ามจ้างเด็กอายุต่ำกว่า 15 ปี'
      : workerAge < 18 && nightShift
      ? 'ผิดกฎหมาย! อายุ 15–18 ปี ห้ามทำงานกลางคืน (22.00–06.00 น.)'
      : 'จ้างได้ตามเกณฑ์ (ปกติไม่เกิน 8 ชม./วัน, 48 ชม./สัปดาห์)';

  return (
    <div>
      <h4 className="lab-title">คัดแยกโทษทางอาญา 5 สถาน & เช็กสิทธิแรงงาน/สคบ.</h4>
      <p className="lab-desc">แตะเพื่อคัดแยกว่าอันไหนคือโทษอาญา 5 สถาน (หนัก→เบา) หรือกับดักข้อสอบ พร้อมเช็กกฎหมายแรงงาน</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${mode === 'penalties' ? 'active' : ''}`} onClick={() => setMode('penalties')}>โทษอาญา 5 สถาน</button>
        <button className={`lab-pill ${mode === 'rights' ? 'active' : ''}`} onClick={() => setMode('rights')}>แรงงาน & สคบ. 1166</button>
      </div>

      {mode === 'penalties' ? (
        <div className="lab-pill-group">
          {PENALTIES.map((p) => (
            <button key={p.id} className={`lab-pill ${selId === p.id ? 'active' : ''}`} onClick={() => setSelId(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="lab-pill-group">
          <button className={`lab-pill ${!nightShift ? 'active' : ''}`} onClick={() => setNightShift(false)}>☀️ กะกลางวัน</button>
          <button className={`lab-pill ${nightShift ? 'active' : ''}`} onClick={() => setNightShift(true)}>🌙 กะกลางคืน (22–06 น.)</button>
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {mode === 'penalties' ? (
            <>
              <text x={118} y={18} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">
                ✓ โทษอาญา 5 สถาน (หนัก → เบา)
              </text>
              {PENALTIES.filter((p) => p.isMain).map((p, i) => {
                const x = 16 + i * 44;
                const y = 142 - p.height;
                const act = selId === p.id;
                return (
                  <g key={p.id} onClick={() => setSelId(p.id)} style={{ cursor: 'pointer' }}>
                    <rect
                      x={x}
                      y={y}
                      width={36}
                      height={p.height}
                      rx={7}
                      fill={p.color}
                      opacity={act ? 1 : 0.7}
                      stroke={act ? '#ffffff' : 'none'}
                      strokeWidth="2.2"
                      className="svg-bar"
                    />
                    <text x={x + 18} y={y - 5} textAnchor="middle" fontSize="8" fontWeight="800" fill={p.color}>
                      #{p.rank}
                    </text>
                    <text x={x + 18} y={156} textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--text)">
                      {p.short}
                    </text>
                  </g>
                );
              })}

              {/* Not penalties dashed box */}
              <rect x={242} y={28} width={108} height={116} rx={12} fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="5 3" />
              <text x={296} y={46} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#ef4444">
                ✗ ไม่ใช่โทษ 5 สถาน
              </text>
              {PENALTIES.filter((p) => !p.isMain).map((p, idx) => {
                const act = selId === p.id;
                return (
                  <g key={p.id} onClick={() => setSelId(p.id)} style={{ cursor: 'pointer' }}>
                    <rect x={252} y={58 + idx * 36} width={88} height={28} rx={8} fill={act ? p.color : 'var(--bg-elev)'} stroke={p.color} strokeWidth="1.8" />
                    <text x={296} y={76 + idx * 36} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={act ? '#ffffff' : p.color}>
                      ✗ {p.label}
                    </text>
                  </g>
                );
              })}
              <text x={296} y={136} textAnchor="middle" fontSize="7.2" fill="var(--text-sub)">
                (เป็นมาตรการทางศาล)
              </text>
            </>
          ) : (
            <>
              {/* Labor age & shift meter */}
              <rect x={12} y={18} width={196} height={138} rx={12} fill="var(--glass-soft-bg)" stroke={laborOk ? '#10b981' : '#ef4444'} strokeWidth="1.8" />
              <text x={110} y={38} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">
                อายุลูกจ้าง: {workerAge} ปี • {nightShift ? 'กลางคืน' : 'กลางวัน'}
              </text>
              <rect x={24} y={52} width={172} height={18} rx={9} fill="var(--border)" />
              <rect x={24} y={52} width={((workerAge - 12) / 8) * 172} height={18} rx={9} fill={laborOk ? '#10b981' : '#ef4444'} className="svg-bar" />
              <text x={24} y={84} fontSize="7.5" fill="var(--text-sub)">12 ปี</text>
              <text x={88} y={84} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#f97316">15 ปี</text>
              <text x={153} y={84} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#10b981">18 ปี</text>
              <text x={196} y={84} textAnchor="end" fontSize="7.5" fill="var(--text-sub)">20 ปี</text>

              <rect x={26} y={96} width={168} height={46} rx={9} fill={laborOk ? '#10b981' : '#ef4444'} />
              <text x={110} y={116} textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">
                {laborOk ? '✓ จ้างทำงานได้' : '✗ ห้ามจ้างงาน!'}
              </text>
              <text x={110} y={131} textAnchor="middle" fontSize="7.5" fill="#ffffff">
                หยุด ≥ 1 วัน/สัปดาห์ • ≤ 8 ชม./วัน
              </text>

              {/* Right: 5 consumer rights */}
              <rect x={218} y={18} width={130} height={138} rx={12} fill="var(--glass-soft-bg)" stroke={accent} strokeWidth="1.4" />
              <text x={283} y={36} textAnchor="middle" fontSize="9" fontWeight="800" fill={accent}>สิทธิผู้บริโภค (สคบ. 1166)</text>
              {['1. ข่าวสารถูกต้อง', '2. เลือกซื้ออย่างอิสระ', '3. ได้รับความปลอดภัย', '4. สัญญาเป็นธรรม', '5. ได้รับชดเชยเสียหาย'].map((r, i) => (
                <text key={r} x={228} y={56 + i * 19} fontSize="8.2" fontWeight="700" fill="var(--text)">
                  ✓ {r}
                </text>
              ))}
            </>
          )}
        </svg>
      </div>

      {mode === 'rights' && (
        <div className="slider-group">
          <div className="slider-label-row">
            <span>อายุลูกจ้าง (ปี)</span>
            <span style={{ color: laborOk ? '#10b981' : '#ef4444' }}>{workerAge} ปี</span>
          </div>
          <input type="range" min="12" max="20" step="1" value={workerAge} onChange={(e) => setWorkerAge(+e.target.value)} className="range-input" />
        </div>
      )}

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{mode === 'penalties' ? 'สถานะโทษที่เลือก' : 'ผลเช็ก กม.แรงงาน'}</div>
          <div className="lab-readout-v" style={{ color: mode === 'penalties' ? pen.color : laborOk ? '#10b981' : '#ef4444', fontSize: '0.86rem' }}>
            {mode === 'penalties' ? (pen.isMain ? `โทษอาญาอันดับ ${pen.rank}: ${pen.label}` : `ไม่ใช่โทษอาญา 5 สถาน!`) : (laborOk ? 'ถูกกฎหมายแรงงาน ✓' : 'ผิดกฎหมายแรงงาน ✗')}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คำอธิบาย</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{mode === 'penalties' ? pen.desc : laborMsg}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ท่องจำ 5 คำ:</strong> <em>ประ-จำ-กัก-ปรับ-ริบ</em> (<strong>คุมประพฤติ</strong> ไม่ใช่โทษทางอาญา 5 สถาน!) •
        ลหุโทษ = คุก ≤ 1 เดือน หรือปรับ ≤ 10,000 บาท • อาญาแผ่นดินยอมความไม่ได้ (ลักทรัพย์/ฆ่า/ทำร้าย)
      </div>
    </div>
  );
}

// =========================================================
// 8. slg-3: มาตราส่วนแผนที่ เส้นชั้นความสูง & GPS/RS/GIS
// =========================================================
const MAP_SCALES = [
  { id: '25k', label: '1 : 25,000', denom: 25000, kmPerCm: 0.25, kind: 'มาตราส่วนใหญ่ (เห็นชัด/พื้นที่แคบ)' },
  { id: '50k', label: '1 : 50,000', denom: 50000, kmPerCm: 0.5, kind: 'มาตราส่วนกลาง' },
  { id: '250k', label: '1 : 250,000', denom: 250000, kmPerCm: 2.5, kind: 'มาตราส่วนเล็ก (พื้นที่กว้าง/หยาบ)' },
];

function Slg3Lab({ accent = DEFAULT_ACCENT }) {
  const [scaleId, setScaleId] = useState('50k');
  const [mapCm, setMapCm] = useState(6);
  const [spacing, setSpacing] = useState(2); // 1 (tight/steep) .. 5 (wide/gentle)

  const sc = MAP_SCALES.find((s) => s.id === scaleId);
  const realKm = (mapCm * sc.kmPerCm).toFixed(2);
  const slopeLabel = spacing <= 2 ? 'ลาดชันมาก (หน้าผา/เขาชัน)' : spacing === 3 ? 'ความชันปานกลาง' : 'ลาดเอียงน้อย (ที่ราบ/เนิน)';
  const slopeColor = spacing <= 2 ? '#ef4444' : spacing === 3 ? '#f59e0b' : '#10b981';

  // Contour cross-section curve width shrinks when spacing is tight
  const halfBase = 24 + spacing * 10; // 34..74
  const rulerW = 24 + mapCm * 9.5; // map cm indicator

  return (
    <div>
      <h4 className="lab-title">เครื่องคิดมาตราส่วนแผนที่ & ภาพตัดขวางเส้นชั้นความสูง</h4>
      <p className="lab-desc">เลือกมาตราส่วนและระยะ ซม. เพื่อคำนวณระยะจริง (กม.) พร้อมดูความชันจากระยะห่างเส้นชั้นความสูง</p>

      <div className="lab-pill-group">
        {MAP_SCALES.map((s) => (
          <button key={s.id} className={`lab-pill ${scaleId === s.id ? 'active' : ''}`} onClick={() => setScaleId(s.id)}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Left: Top-down Contour rings */}
          <rect x={10} y={14} width={166} height={146} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x={93} y={30} textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--text)">
            มุมมองบน: เส้นชั้นความสูง
          </text>
          {[4, 3, 2, 1].map((lvl) => {
            const rx = 14 + lvl * (5 + spacing * 2.1);
            const ry = 10 + lvl * (3.5 + spacing * 1.4);
            return (
              <ellipse
                key={lvl}
                cx={93}
                cy={79}
                rx={Math.min(72, rx)}
                ry={Math.min(44, ry)}
                fill="none"
                stroke={slopeColor}
                strokeWidth={lvl === 4 ? 1.8 : 1.3}
                className="svg-smooth"
              />
            );
          })}
          <text x={93} y={82} textAnchor="middle" fontSize="7.5" fontWeight="800" fill={slopeColor}>400m</text>

          {/* Measurement ruler inside left panel */}
          <line x1={93 - rulerW / 2} y1={134} x2={93 + rulerW / 2} y2={134} stroke="#3b82f6" strokeWidth="3.5" strokeLinecap="round" className="svg-smooth" />
          <circle cx={93 - rulerW / 2} cy={134} r={3.5} fill="#3b82f6" />
          <circle cx={93 + rulerW / 2} cy={134} r={3.5} fill="#3b82f6" />
          <text x={93} y={150} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#3b82f6">
            {mapCm} ซม. = {realKm} กม.จริง
          </text>

          {/* Right: Cross-section profile */}
          <rect x={186} y={14} width={164} height={146} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x={268} y={30} textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--text)">
            ภาพตัดขวางความชันจริง
          </text>
          {[56, 76, 96, 116].map((y, i) => (
            <line key={y} x1={198} y1={y} x2={338} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
          ))}
          <path
            d={`M ${268 - halfBase} 122 L ${268 - halfBase * 0.55} 78 L ${268 - 10} 50 L ${268 + 10} 50 L ${268 + halfBase * 0.55} 78 L ${268 + halfBase} 122 Z`}
            fill={slopeColor}
            fillOpacity="0.28"
            stroke={slopeColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
            className="svg-smooth"
          />
          <text x={268} y={45} textAnchor="middle" fontSize="8" fontWeight="800" fill={slopeColor}>ยอดเขา 400m</text>
          <text x={268} y={139} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={slopeColor}>
            {spacing <= 2 ? 'ถี่ = ชันมาก!' : spacing === 3 ? 'ปานกลาง' : 'ห่าง = ลาดน้อย!'}
          </text>
          <text x={268} y={152} textAnchor="middle" fontSize="7.4" fill="var(--text-sub)">
            GPS พิกัด • RS ภาพดาวเทียม • GIS ซ้อนชั้น
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ระยะบนแผนที่ (ซม.)</span>
            <span style={{ color: '#3b82f6' }}>{mapCm} ซม.</span>
          </div>
          <input type="range" min="1" max="12" step="0.5" value={mapCm} onChange={(e) => setMapCm(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ระยะห่างเส้นชั้นฯ</span>
            <span style={{ color: slopeColor }}>{spacing <= 2 ? 'ถี่ (ชัน)' : spacing >= 4 ? 'ห่าง (ราบ)' : 'กลาง'}</span>
          </div>
          <input type="range" min="1" max="5" step="1" value={spacing} onChange={(e) => setSpacing(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะทางจริง ({sc.label})</div>
          <div className="lab-readout-v" style={{ color: accent }}>{realKm} กม. ({mapCm} × {sc.kmPerCm})</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ลักษณะภูมิประเทศ</div>
          <div className="lab-readout-v" style={{ color: slopeColor, fontSize: '0.84rem' }}>{slopeLabel}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>สูตรเร็วตัด 0 ออก 5 ตัว:</strong> 1 กม. = 100,000 ซม. เช่น 1:50,000 → 1 ซม. = 0.5 กม.! •
        ตัวส่วนน้อย (1:25,000) = <strong>มาตราส่วนใหญ่</strong> (พื้นที่แคบแต่เห็นรายละเอียดชัดมาก)
      </div>
    </div>
  );
}

// =========================================================
// 9. slg-4: เขตเวลาโลก (15° = 1 ชม.) & ภัยพิบัติ GIS
// =========================================================
const CITIES = [
  { id: 'la', label: 'แอลเอ 120°W', lon: -120 },
  { id: 'ny', label: 'นิวยอร์ก 75°W', lon: -75 },
  { id: 'ldn', label: 'ลอนดอน 0°', lon: 0 },
  { id: 'dxb', label: 'ดูไบ 60°E', lon: 60 },
  { id: 'tyo', label: 'โตเกียว 135°E', lon: 135 },
  { id: 'syd', label: 'ซิดนีย์ 150°E', lon: 150 },
];

function Slg4Lab({ accent = DEFAULT_ACCENT }) {
  const [thHour, setThHour] = useState(19);
  const [targetLon, setTargetLon] = useState(-75); // New York default

  const thLon = 105; // UTC+7
  const targetUtc = targetLon / 15;
  const diffLon = targetLon >= 0 ? Math.abs(targetLon - thLon) : Math.abs(targetLon) + thLon;
  const diffRule = targetLon >= 0 ? 'ซีกเดียวกัน (E–E) → ลบองศา' : 'คนละซีก (E–W) → บวกองศา';
  const diffHours = (targetLon - thLon) / 15; // negative = behind Thailand
  const rawHour = thHour + diffHours;
  const localHour = ((rawHour % 24) + 24) % 24;
  const dayShift = rawHour >= 24 ? '+1 วัน (พรุ่งนี้)' : rawHour < 0 ? '−1 วัน (เมื่อวาน)' : 'วันเดียวกัน';

  const pad = (h) => `${String(Math.floor(h)).padStart(2, '0')}:00`;
  const lonToAngle = (lon) => (lon - 90) * (Math.PI / 180); // 0° at top? Let's put 0° at bottom-top standard polar: 0° = -90deg (top), +90E = right, -90W = left!
  const cx = 108;
  const cy = 90;
  const r = 60;
  const pt = (lon, rad = r) => ({
    x: cx + rad * Math.cos(lonToAngle(lon)),
    y: cy + rad * Math.sin(lonToAngle(lon)),
  });

  const thPt = pt(thLon);
  const tgPt = pt(targetLon);
  const thIsDay = thHour >= 6 && thHour < 18;
  const tgIsDay = localHour >= 6 && localHour < 18;

  return (
    <div>
      <h4 className="lab-title">นาฬิกาเขตเวลาโลก (15° = 1 ชม.) อ้างอิงไทย 105°E</h4>
      <p className="lab-desc">เลือกเวลาที่ไทย (UTC+7) และลองจิจูดปลายทาง ดูตำแหน่งบนหน้าปัดโลกและวัน-เวลาท้องถิ่น</p>

      <div className="lab-pill-group">
        {CITIES.map((c) => (
          <button key={c.id} className={`lab-pill ${targetLon === c.lon ? 'active' : ''}`} onClick={() => setTargetLon(c.lon)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <radialGradient id="slg4-earth" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.22" />
            </radialGradient>
          </defs>

          {/* Earth top-down North Pole dial */}
          <circle cx={cx} cy={cy} r={r} fill="url(#slg4-earth)" stroke="var(--text-muted)" strokeWidth="1.5" />
          {/* Meridian lines every 30° */}
          {[0, 30, 60, 90, 120, 150, 180, -30, -60, -90, -120, -150].map((lon) => {
            const p = pt(lon);
            return <line key={lon} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={lon === 0 ? '#f59e0b' : 'var(--border)'} strokeWidth={lon === 0 ? 1.8 : 0.9} strokeDasharray={lon === 180 ? '3 3' : 'none'} />;
          })}

          <text x={cx} y={22} textAnchor="middle" fontSize="8" fontWeight="800" fill="#f59e0b">0° กรีนิช (UTC)</text>
          <text x={cx} y={163} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text-sub)">180° IDL (แบ่งวัน)</text>
          <text x={24} y={93} textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--text-sub)">90°W</text>
          <text x={192} y={88} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--text-sub)">90°E</text>

          {/* Lines from pole to TH and Target */}
          <line x1={cx} y1={cy} x2={thPt.x} y2={thPt.y} stroke={accent} strokeWidth="2.4" />
          <line x1={cx} y1={cy} x2={tgPt.x} y2={tgPt.y} stroke="#3b82f6" strokeWidth="2.4" className="svg-smooth" />

          {/* Thailand pin */}
          <circle cx={thPt.x} cy={thPt.y} r={6} fill={accent} stroke="#ffffff" strokeWidth="1.8" />
          <text x={pt(thLon, r + 15).x} y={pt(thLon, r + 15).y + 4} textAnchor="middle" fontSize="7.8" fontWeight="800" fill={accent}>ไทย</text>

          {/* Target pin */}
          <g className="svg-spring" style={{ transform: `translate(${tgPt.x}px, ${tgPt.y}px)` }}>
            <circle cx={0} cy={0} r={6.5} fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
          </g>
          <circle cx={cx} cy={cy} r={3.5} fill="var(--text)" />

          {/* Right readout panel */}
          <rect x={212} y={18} width={138} height={58} rx={11} fill="var(--glass-soft-bg)" stroke={accent} strokeWidth="1.5" />
          <text x={224} y={35} fontSize="8.2" fontWeight="700" fill={accent}>🇹🇭 ไทย (105°E • UTC+7)</text>
          <text x={281} y={60} textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--text)">
            {thIsDay ? '☀️' : '🌙'} {pad(thHour)}
          </text>

          <rect x={212} y={86} width={138} height={70} rx={11} fill="var(--glass-soft-bg)" stroke="#3b82f6" strokeWidth="1.5" />
          <text x={224} y={103} fontSize="8.2" fontWeight="700" fill="#3b82f6">
            ปลายทาง ({Math.abs(targetLon)}°{targetLon >= 0 ? 'E' : 'W'} • UTC{targetUtc >= 0 ? `+${targetUtc}` : targetUtc})
          </text>
          <text x={281} y={128} textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--text)">
            {tgIsDay ? '☀️' : '🌙'} {pad(localHour)}
          </text>
          <text x={281} y={147} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={rawHour < 0 || rawHour >= 24 ? '#ef4444' : '#10b981'}>
            {dayShift}
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>เวลาไทย (105°E)</span>
            <span style={{ color: accent }}>{pad(thHour)} น.</span>
          </div>
          <input type="range" min="0" max="23" step="1" value={thHour} onChange={(e) => setThHour(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ลองจิจูดปลายทาง</span>
            <span style={{ color: '#3b82f6' }}>{Math.abs(targetLon)}°{targetLon >= 0 ? 'E' : 'W'}</span>
          </div>
          <input type="range" min="-120" max="150" step="15" value={targetLon} onChange={(e) => setTargetLon(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">วิธีคิดผลต่าง (Δλ ÷ 15)</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
            {diffLon}° ÷ 15 = {Math.abs(diffHours)} ชม. ({diffHours >= 0 ? 'เร็วกว่าไทย' : 'ช้ากว่าไทย'})
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">กติกาที่ใช้</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem', color: '#3b82f6' }}>{diffRule}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำแม่น:</strong> ตะวันออก (E) เร็วกว่า (+) • ตะวันตก (W) ช้ากว่า (−) •
        แก้ภัยพิบัติครบวงจร: <strong>RS</strong> (ถ่ายดาวเทียมจุดความร้อน/เมฆ) → <strong>GIS</strong> (ซ้อนชั้นความเสี่ยง) → <strong>GPS</strong> (ปักพิกัดกู้ภัย)
      </div>
    </div>
  );
}

// =========================================================
// 10. sp-1: องค์ประกอบรัฐ รูปแบบรัฐ & ระบอบปกครอง
// =========================================================
const STATE_ELEMENTS = [
  { key: 'pop', label: 'ประชากร' },
  { key: 'terr', label: 'ดินแดน' },
  { key: 'gov', label: 'รัฐบาล' },
  { key: 'sov', label: 'อำนาจอธิปไตย' },
];

const REGIMES = {
  parliament: {
    label: 'ระบบรัฐสภา',
    ex: 'ไทย, อังกฤษ, ญี่ปุ่น',
    head: 'กษัตริย์/ปธน. (พิธีการ)',
    exec: 'นายกรัฐมนตรี (จากสภา)',
    link: 'ไม่ไว้วางใจ ↔ ยุบสภาได้',
    color: '#f97316',
  },
  presidential: {
    label: 'ระบบประธานาธิบดี',
    ex: 'สหรัฐฯ, ฟิลิปปินส์',
    head: 'ประธานาธิบดี (เลือกตรง)',
    exec: 'ปธน. = ประมุข+บริหาร',
    link: 'แยกเด็ดขาด • ยุบไม่ได้ (Impeachment)',
    color: '#3b82f6',
  },
  semi: {
    label: 'กึ่งประธานาธิบดี',
    ex: 'ฝรั่งเศส, รัสเซีย',
    head: 'ปธน. (เลือกตรง/นโยบายใหญ่)',
    exec: 'นายกฯ (รับผิดชอบต่อสภา)',
    link: 'ยุบสภาได้ • ไม่ไว้วางใจนายกฯได้',
    color: '#8b5cf6',
  },
};

function Sp1Lab() {
  const [elems, setElems] = useState({ pop: true, terr: true, gov: true, sov: true });
  const [stateForm, setStateForm] = useState('unitary'); // unitary | federal
  const [regimeId, setRegimeId] = useState('parliament');

  const count = Object.values(elems).filter(Boolean).length;
  const isState = count === 4;
  const rg = REGIMES[regimeId];

  const toggleEl = (k) => setElems((prev) => ({ ...prev, [k]: !prev[k] }));

  return (
    <div>
      <h4 className="lab-title">ตัวจำแนกองค์ประกอบรัฐ รูปแบบรัฐ & 3 ระบบประชาธิปไตย</h4>
      <p className="lab-desc">ลองติ๊กออกดูว่าขาดข้อไหนแล้วไม่เป็นรัฐ และสลับเทียบ รัฐเดี่ยว/รัฐรวม กับ รัฐสภา/ปธน./กึ่งฯ</p>

      <div className="lab-pill-group">
        {STATE_ELEMENTS.map((el) => (
          <button key={el.key} className={`lab-pill ${elems[el.key] ? 'active' : ''}`} onClick={() => toggleEl(el.key)}>
            {elems[el.key] ? '✓ ' : '✗ '}{el.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button className={`lab-pill ${stateForm === 'unitary' ? 'active' : ''}`} onClick={() => setStateForm('unitary')}>
          รัฐเดี่ยว (ไทย/ญี่ปุ่น)
        </button>
        <button className={`lab-pill ${stateForm === 'federal' ? 'active' : ''}`} onClick={() => setStateForm('federal')}>
          รัฐรวม (สหรัฐฯ/มาเลเซีย)
        </button>
        {Object.entries(REGIMES).map(([k, val]) => (
          <button key={k} className={`lab-pill ${regimeId === k ? 'active' : ''}`} onClick={() => setRegimeId(k)}>
            {val.label.replace('ระบบ', '')}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Left: State check + Unitary vs Federal */}
          <rect x={10} y={14} width={126} height={148} rx={12} fill="var(--glass-soft-bg)" stroke={isState ? '#10b981' : '#ef4444'} strokeWidth="1.6" />
          <rect x={20} y={24} width={106} height={24} rx={7} fill={isState ? '#10b981' : '#ef4444'} />
          <text x={73} y={39} textAnchor="middle" fontSize="8.3" fontWeight="800" fill="#ffffff">
            {isState ? '✓ เป็นรัฐสมบูรณ์ 4/4' : !elems.sov ? '✗ ขาดอธิปไตย!' : `✗ ไม่ครบ (${count}/4)`}
          </text>

          <text x={73} y={66} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="var(--text)">
            {stateForm === 'unitary' ? 'รัฐเดี่ยว: 1 รัฐบาลกลาง' : 'รัฐรวม: กลาง + มลรัฐ'}
          </text>

          {stateForm === 'unitary' ? (
            <g className="svg-spring">
              <circle cx={73} cy={104} r={22} fill="#f97316" />
              <text x={73} y={107} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#ffffff">รัฐบาลกลาง</text>
              <text x={73} y={144} textAnchor="middle" fontSize="7.4" fill="var(--text-sub)">รัฐธรรมนูญฉบับเดียว</text>
            </g>
          ) : (
            <g className="svg-spring">
              <rect x={43} y={76} width={60} height={22} rx={6} fill="#3b82f6" />
              <text x={73} y={90} textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#ffffff">รัฐบาลกลาง</text>
              {[34, 73, 112].map((mx, i) => (
                <g key={mx}>
                  <line x1={73} y1={98} x2={mx} y2={116} stroke="var(--text-muted)" strokeWidth="1.5" />
                  <circle cx={mx} cy={125} r={12} fill="#10b981" />
                  <text x={mx} y={128} textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff">รัฐ {i + 1}</text>
                </g>
              ))}
              <text x={73} y={150} textAnchor="middle" fontSize="7.2" fill="var(--text-sub)">แต่ละมลรัฐมีสภาตนเอง</text>
            </g>
          )}

          {/* Right: Regime Architecture */}
          <rect x={146} y={14} width={204} height={148} rx={12} fill="var(--glass-soft-bg)" stroke={rg.color} strokeWidth="1.6" />
          <text x={248} y={32} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={rg.color}>
            {rg.label} ({rg.ex})
          </text>

          {/* Head of State Box */}
          <rect x={162} y={44} width={172} height={24} rx={7} fill={rg.color} fillOpacity="0.18" stroke={rg.color} strokeWidth="1.3" />
          <text x={248} y={59} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
            ประมุข: {rg.head}
          </text>

          {/* Exec vs Parliament boxes */}
          <rect x={160} y={80} width={80} height={36} rx={8} fill={rg.color} />
          <text x={200} y={96} textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">ฝ่ายบริหาร</text>
          <text x={200} y={108} textAnchor="middle" fontSize="6.8" fill="#ffffff">{regimeId === 'presidential' ? 'ปธน. (เลือกตรง)' : 'นายกฯ + ครม.'}</text>

          <rect x={256} y={80} width={80} height={36} rx={8} fill="#10b981" />
          <text x={296} y={96} textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">รัฐสภา</text>
          <text x={296} y={108} textAnchor="middle" fontSize="6.8" fill="#ffffff">นิติบัญญัติ</text>

          {/* Connector */}
          {regimeId === 'presidential' ? (
            <line x1={248} y1={76} x2={248} y2={120} stroke="#ef4444" strokeWidth="2.4" strokeDasharray="4 3" />
          ) : (
            <line x1={240} y1={98} x2={256} y2={98} stroke="var(--text)" strokeWidth="2.2" />
          )}

          <rect x={160} y={126} width={176} height={26} rx={7} fill="var(--bg-elev)" stroke="var(--border)" strokeWidth="1" />
          <text x={248} y={142} textAnchor="middle" fontSize="8" fontWeight="800" fill={rg.color}>
            {rg.link}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สถานะความเป็นรัฐ</div>
          <div className="lab-readout-v" style={{ color: isState ? '#10b981' : '#ef4444', fontSize: '0.84rem' }}>
            {isState ? 'ครบ 4 องค์ประกอบ = เป็นรัฐสมบูรณ์' : !elems.sov ? 'ขาดอำนาจอธิปไตย (องค์ประกอบสำคัญสุด!)' : 'ยังไม่ครบองค์ประกอบของรัฐ'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ระบบที่เลือก: {rg.label}</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{rg.exec} • {rg.link}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กับดักประจำปี:</strong> <strong>มาเลเซีย</strong>มีพระมหากษัตริย์แต่เป็น <em>รัฐรวม (สหพันธรัฐ)</em>! •
        ในระบบประธานาธิบดี (สหรัฐฯ) ปธน.<strong>ยุบสภาไม่ได้</strong> และสภา<strong>เปิดอภิปรายไม่ไว้วางใจไม่ได้</strong> (ใช้ Impeachment แทน)
      </div>
    </div>
  );
}

// =========================================================
// 11. sp-2: ลำดับศักดิ์กฎหมาย & องค์กรอิสระ รธน. 2560
// =========================================================
const LAW_TIERS = [
  { rank: 1, short: 'รัฐธรรมนูญ', full: 'รัฐธรรมนูญแห่งราชอาณาจักรไทย', who: 'กฎหมายสูงสุด (กม.อื่นขัดไม่ได้)', color: '#dc2626' },
  { rank: 2, short: 'พ.ร.ป.', full: 'พ.ร.บ.ประกอบรัฐธรรมนูญ', who: 'รัฐสภาออก เพื่อขยายความ รธน.', color: '#f97316' },
  { rank: 3, short: 'พ.ร.บ. = พ.ร.ก.', full: 'พ.ร.บ. เทียบเท่า พ.ร.ก.!', who: 'พ.ร.บ. (รัฐสภา) | พ.ร.ก. (ครม.ฉุกเฉิน→ส่งสภาอนุมัติ)', color: '#f59e0b' },
  { rank: 4, short: 'พ.ร.ฎ.', full: 'พระราชกฤษฎีกา', who: 'กฎหมายลำดับรอง (ศักดิ์ต่ำกว่า พ.ร.บ.!)', color: '#10b981' },
  { rank: 5, short: 'กฎกระทรวง', full: 'กฎกระทรวง', who: 'รัฐมนตรีออกตามอำนาจใน พ.ร.บ.', color: '#3b82f6' },
  { rank: 6, short: 'ข้อบัญญัติท้องถิ่น', full: 'เทศบัญญัติ / ข้อบัญญัติ กทม./อบจ./อบต.', who: 'ใช้บังคับเฉพาะในเขตท้องถิ่นนั้น', color: '#8b5cf6' },
];

const ORGANS = [
  { id: 'ect', short: 'กกต.', full: 'คณะกรรมการการเลือกตั้ง', role: 'จัดการและควบคุมการเลือกตั้ง ส.ส., การเลือก ส.ว., ท้องถิ่น และประชามติ', case: 'พบการซื้อเสียงเลือกตั้ง ส.ส. หรือร้องเรียนการเลือก ส.ว.', shortCase: 'ซื้อเสียงเลือกตั้ง ส.ส. / ร้องเรียนการเลือก ส.ว.', color: '#3b82f6' },
  { id: 'omb', short: 'ผู้ตรวจการแผ่นดิน', full: 'ผู้ตรวจการแผ่นดิน', role: 'ตรวจสอบความเดือดร้อนจากกฎหมายหรือการปฏิบัติงานไม่เป็นธรรมของหน่วยงานรัฐ', case: 'ประชาชนเดือดร้อนจากระเบียบราชการที่เลือกปฏิบัติ', shortCase: 'เดือดร้อนจากระเบียบราชการเลือกปฏิบัติ', color: '#10b981' },
  { id: 'nacc', short: 'ป.ป.ช.', full: 'คณะกรรมการป้องกันและปราบปรามการทุจริตฯ', role: 'ไต่สวนการทุจริตของนักการเมือง-เจ้าหน้าที่รัฐ และตรวจบัญชีทรัพย์สิน', case: 'เจ้าหน้าที่รัฐระดับสูงทุจริตโครงการจัดซื้อจัดจ้าง', shortCase: 'เจ้าหน้าที่รัฐทุจริตโครงการจัดซื้อจัดจ้าง', color: '#ef4444' },
  { id: 'audit', short: 'คตง. / สตง.', full: 'คณะกรรมการตรวจเงินแผ่นดิน / สตง.', role: 'ตรวจสอบการใช้จ่ายเงินงบประมาณแผ่นดินให้โปร่งใสและคุ้มค่า', case: 'ตรวจสอบว่าโครงการสร้างถนนใช้งบแผ่นดินรั่วไหลหรือไม่', shortCase: 'ตรวจงบสร้างถนนแผ่นดินว่ารั่วไหลหรือไม่', color: '#f59e0b' },
  { id: 'nhrc', short: 'กสม.', full: 'คณะกรรมการสิทธิมนุษยชนแห่งชาติ', role: 'ตรวจสอบข้อเท็จจริงการละเมิดสิทธิมนุษยชนและเสนอแนะแก้ไข (ไม่ตัดสินจำคุก!)', case: 'ร้องเรียนการละเมิดสิทธิมนุษยชนของกลุ่มเปราะบาง (สายด่วน 1377)', shortCase: 'ละเมิดสิทธิมนุษยชนกลุ่มเปราะบาง (1377)', color: '#8b5cf6' },
];

function Sp2Lab() {
  const [tab, setTab] = useState('pyramid'); // pyramid | organs
  const [lawRank, setLawRank] = useState(3);
  const [caseIdx, setCaseIdx] = useState(0);
  const [pickedOrgan, setPickedOrgan] = useState('ect');

  const law = LAW_TIERS.find((l) => l.rank === lawRank);
  const targetCase = ORGANS[caseIdx];
  const org = ORGANS.find((o) => o.id === pickedOrgan);
  const isMatch = pickedOrgan === targetCase.id;

  return (
    <div>
      <h4 className="lab-title">พีระมิดลำดับศักดิ์กฎหมาย 6 ขั้น & องค์กรอิสระ 5 แห่ง (รธน. 2560)</h4>
      <p className="lab-desc">คลิกชั้นพีระมิดเพื่อเทียบ พ.ร.ก. vs พ.ร.ฎ. หรือสลับแท็บฝึกจับคู่เคสกับองค์กรอิสระทั้ง 5</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${tab === 'pyramid' ? 'active' : ''}`} onClick={() => setTab('pyramid')}>
          ลำดับศักดิ์กฎหมาย (6 ขั้น)
        </button>
        <button className={`lab-pill ${tab === 'organs' ? 'active' : ''}`} onClick={() => setTab('organs')}>
          องค์กรอิสระ 5 แห่ง (จับคู่)
        </button>
      </div>

      {tab === 'organs' && (
        <div className="lab-pill-group">
          {ORGANS.map((o, idx) => (
            <button key={o.id} className={`lab-pill ${caseIdx === idx ? 'active' : ''}`} onClick={() => setCaseIdx(idx)}>
              เคส {idx + 1}
            </button>
          ))}
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="sp2-pyr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {tab === 'pyramid' ? (
            <>
              <text x={180} y={16} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--text)">
                แตะแต่ละชั้นเพื่อดูผู้มีอำนาจออกกฎหมาย
              </text>
              {LAW_TIERS.map((tier, idx) => {
                const w = 104 + idx * 38;
                const y = 24 + idx * 23;
                const act = lawRank === tier.rank;
                return (
                  <g key={tier.rank} onClick={() => setLawRank(tier.rank)} style={{ cursor: 'pointer' }}>
                    <rect
                      x={180 - w / 2}
                      y={y}
                      width={w}
                      height={20}
                      rx={6}
                      fill={act ? tier.color : 'var(--glass-soft-bg)'}
                      stroke={tier.color}
                      strokeWidth={act ? 2.4 : 1.4}
                      className="svg-smooth"
                    />
                    <text
                      x={180}
                      y={y + 13.5}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="800"
                      fill={act ? '#ffffff' : 'var(--text)'}
                    >
                      {tier.rank}. {tier.short}
                    </text>
                  </g>
                );
              })}
              <rect x={22} y={28} width={8} height={128} rx={4} fill="url(#sp2-pyr)" />
              <text x={26} y={23} textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#ef4444">สูง</text>
              <text x={26} y={166} textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#8b5cf6">ต่ำ</text>
              <text x={180} y={169} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#f59e0b">
                จำแม่น: พ.ร.ก. (ฉุกเฉิน) ศักดิ์ = พ.ร.บ. ≠ พ.ร.ฎ. (ต่ำกว่า พ.ร.บ.)
              </text>
            </>
          ) : (
            <>
              {/* Case prompt bar */}
              <rect x={14} y={12} width={332} height={38} rx={10} fill="var(--glass-soft-bg)" stroke={targetCase.color} strokeWidth="1.5" />
              <text x={180} y={26} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-sub)">
                เคสที่ {caseIdx + 1}: องค์กรอิสระใดรับผิดชอบโดยตรง?
              </text>
              <text x={180} y={41} textAnchor="middle" fontSize="8.4" fontWeight="800" fill="var(--text)">
                “{targetCase.shortCase}”
              </text>

              {/* 5 Organs clickable nodes */}
              {ORGANS.map((o, i) => {
                const x = 14 + i * 67.5;
                const isSel = pickedOrgan === o.id;
                const isRight = isSel && o.id === targetCase.id;
                const isWrong = isSel && o.id !== targetCase.id;
                return (
                  <g key={o.id} onClick={() => setPickedOrgan(o.id)} style={{ cursor: 'pointer' }}>
                    <rect
                      x={x}
                      y={66}
                      width={62}
                      height={54}
                      rx={10}
                      fill={isRight ? '#10b981' : isWrong ? '#ef4444' : isSel ? o.color : 'var(--glass-soft-bg)'}
                      stroke={o.color}
                      strokeWidth={isSel ? 2.4 : 1.5}
                      className="svg-smooth"
                    />
                    <text
                      x={x + 31}
                      y={90}
                      textAnchor="middle"
                      fontSize={o.short.length > 8 ? '6.6' : '8.2'}
                      fontWeight="800"
                      fill={isSel ? '#ffffff' : 'var(--text)'}
                    >
                      {o.id === 'omb' ? 'ผู้ตรวจการฯ' : o.short}
                    </text>
                    <text x={x + 31} y={108} textAnchor="middle" fontSize="7" fontWeight="700" fill={isSel ? '#ffffff' : o.color}>
                      {isRight ? 'ตรงจุด ✓' : isWrong ? 'ไม่ตรง ✗' : 'เลือก'}
                    </text>
                  </g>
                );
              })}

              {/* Status bar */}
              <rect x={14} y={132} width={332} height={30} rx={9} fill={isMatch ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.12)'} stroke={isMatch ? '#10b981' : '#ef4444'} strokeWidth="1.4" />
              <text x={180} y={151} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={isMatch ? '#10b981' : '#ef4444'}>
                {isMatch ? `✓ ถูกต้อง! ${org.short} — หน้าที่ตรงตาม รธน. 2560` : `ลองใหม่! ${org.short} ทำหน้าที่คนละด้านกับเคสนี้`}
              </text>
            </>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{tab === 'pyramid' ? `ชั้นที่ ${law.rank}` : org.full}</div>
          <div className="lab-readout-v" style={{ color: tab === 'pyramid' ? law.color : org.color, fontSize: '0.86rem' }}>
            {tab === 'pyramid' ? law.full : org.short}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">บทบาท / อำนาจหน้าที่</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{tab === 'pyramid' ? law.who : org.role}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>สำคัญ รธน. 2560:</strong> องค์กรอิสระทั้ง 5 <em>ไม่ขึ้นต่อ ครม.</em> •
        กกต. คุม<strong>เลือกตั้ง ส.ส. และ การเลือก ส.ว.</strong> • กสม. <strong>ตรวจสอบข้อเท็จจริง</strong> (ไม่มีอำนาจตัดสินจำคุก) •
        พิพาทคำสั่งรัฐไป <strong>ศาลปกครอง</strong> | กฎหมายขัด รธน. ไป <strong>ศาลรัฐธรรมนูญ</strong>
      </div>
    </div>
  );
}

// =========================================================
// 12. sp-3: สิทธิ เสรีภาพ หน้าที่ & Rule of Law
// =========================================================
const CIVIC_CATS = [
  { id: 'right', label: 'สิทธิ', color: '#3b82f6' },
  { id: 'liberty', label: 'เสรีภาพ', color: '#10b981' },
  { id: 'duty', label: 'หน้าที่', color: '#f97316' },
  { id: 'rule', label: 'หลักนิติธรรม', color: '#8b5cf6' },
];

const CIVIC_SCENARIOS = [
  {
    id: 0,
    text: 'น้องพลอยอายุ 14 ปี ได้รับสิทธิเรียนหนังสือการศึกษาขั้นพื้นฐานฟรีจากรัฐ',
    answer: 'right',
    why: 'เป็นประโยชน์ขั้นพื้นฐานที่รัฐธรรมนูญรับรองคุ้มครองให้ประชาชนได้รับ → สิทธิ (Rights)',
  },
  {
    id: 1,
    text: 'นายเอกโพสต์วิจารณ์การสร้างถนนล่าช้าด้วยข้อเท็จจริงและภาษาสุภาพ ไม่หมิ่นประมาทใคร',
    answer: 'liberty',
    why: 'อิสระในการแสดงความคิดเห็นอย่างสงบโดยไม่ละเมิดสิทธิผู้อื่น → เสรีภาพ (Liberties)',
  },
  {
    id: 2,
    text: 'นางสาวนิดไปลงคะแนนเลือกตั้งและยื่นแบบชำระภาษีเงินได้ตรงเวลาตามกฎหมาย',
    answer: 'duty',
    why: 'เป็นหน้าที่ของปวงชนชาวไทยตาม รธน. 2560 มาตรา 50 → หน้าที่ (Duties)',
  },
  {
    id: 3,
    text: 'รัฐไม่สามารถออกกฎหมายอาญาฉบับใหม่มาย้อนหลังเอาผิดการกระทำที่เกิดขึ้นปีที่แล้วได้',
    answer: 'rule',
    why: 'หลักไม่มีโทษอาญาย้อนหลัง (Nulla poena sine lege) เป็นเสาหลักของ Rule of Law',
  },
  {
    id: 4,
    text: 'นายกฯ และประชาชนธรรมดาหากฝ่าฝืนกฎจราจรต้องถูกดำเนินคดีภายใต้กฎหมายเดียวกันอย่างเสมอภาค',
    answer: 'rule',
    why: 'ทุกคนรวมถึงผู้ปกครองต้องอยู่ภายใต้กฎหมายเดียวกัน ไม่มีอภิสิทธิ์ชน → หลักนิติธรรม (Rule of Law)',
  },
];

function Sp3Lab() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const cur = CIVIC_SCENARIOS[idx];
  const userPick = answers[cur.id];
  const isRight = userPick === cur.answer;

  const solvedCount = Object.entries(answers).filter(([id, val]) => {
    const sc = CIVIC_SCENARIOS.find((s) => s.id === +id);
    return sc && sc.answer === val;
  }).length;

  const handlePick = (catId) => {
    setAnswers((prev) => ({ ...prev, [cur.id]: catId }));
  };

  return (
    <div>
      <h4 className="lab-title">ฝึกจำแนก สิทธิ • เสรีภาพ • หน้าที่ • หลักนิติธรรม (5 เคส)</h4>
      <p className="lab-desc">อ่านสถานการณ์แล้วทายหมวดหมู่ให้ครบ 5 ข้อ เพื่อสะสมคะแนนความเข้าใจตามรัฐธรรมนูญ</p>

      <div className="lab-pill-group">
        {CIVIC_SCENARIOS.map((sc, i) => {
          const ok = answers[sc.id] === sc.answer;
          return (
            <button key={sc.id} className={`lab-pill ${idx === i ? 'active' : ''}`} onClick={() => setIdx(i)}>
              ข้อ {i + 1} {answers[sc.id] ? (ok ? '✓' : '•') : ''}
            </button>
          );
        })}
      </div>

      <div style={{ padding: '9px 12px', borderRadius: 12, background: 'var(--glass-soft-bg)', border: '1px solid var(--border)', fontSize: '0.84rem', fontWeight: 700, marginBottom: 9, color: 'var(--text)' }}>
        “{cur.text}”
      </div>

      <div className="lab-pill-group">
        {CIVIC_CATS.map((c) => (
          <button key={c.id} className={`lab-pill ${userPick === c.id ? 'active' : ''}`} onClick={() => handlePick(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <text x={180} y={19} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">
            จำแนก 4 เสาหลักพลเมืองในระบอบประชาธิปไตย
          </text>
          {CIVIC_CATS.map((c, i) => {
            const x = 14 + i * 85;
            const isPicked = userPick === c.id;
            const isCorrectBox = userPick && cur.answer === c.id;
            const fillCol = isPicked ? (isRight ? '#10b981' : '#ef4444') : isCorrectBox ? '#10b981' : 'var(--glass-soft-bg)';
            return (
              <g key={c.id} onClick={() => handlePick(c.id)} style={{ cursor: 'pointer' }}>
                <rect
                  x={x}
                  y={32}
                  width={76}
                  height={62}
                  rx={12}
                  fill={fillCol}
                  stroke={isCorrectBox ? '#10b981' : c.color}
                  strokeWidth={isPicked || isCorrectBox ? 2.6 : 1.5}
                  className="svg-smooth"
                />
                <text
                  x={x + 38}
                  y={60}
                  textAnchor="middle"
                  fontSize="9.2"
                  fontWeight="800"
                  fill={isPicked || isCorrectBox ? '#ffffff' : 'var(--text)'}
                >
                  {c.label}
                </text>
                <text
                  x={x + 38}
                  y={79}
                  textAnchor="middle"
                  fontSize="7.4"
                  fontWeight="700"
                  fill={isPicked || isCorrectBox ? '#ffffff' : c.color}
                >
                  {isPicked ? (isRight ? 'ถูกต้อง ✓' : 'ยังไม่ตรง ✗') : isCorrectBox ? 'เฉลย ✓' : 'แตะเลือก'}
                </text>
              </g>
            );
          })}

          {/* Score bar */}
          <rect x={14} y={114} width={332} height={46} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x={28} y={131} fontSize="8.8" fontWeight="700" fill="var(--text)">ความคืบหน้าทำถูก</text>
          <text x={332} y={131} textAnchor="end" fontSize="9.2" fontWeight="800" fill="#10b981">
            {solvedCount} / 5 ข้อ
          </text>
          <rect x={28} y={138} width={304} height={12} rx={6} fill="var(--border)" />
          <rect x={28} y={138} width={(solvedCount / 5) * 304} height={12} rx={6} fill="#10b981" className="svg-bar" />
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ผลการจำแนกข้อ {idx + 1}</div>
          <div className="lab-readout-v" style={{ color: !userPick ? 'var(--text-sub)' : isRight ? '#10b981' : '#ef4444', fontSize: '0.88rem' }}>
            {!userPick ? 'เลือกคำตอบด้านบน' : isRight ? `ถูกต้อง! (${CIVIC_CATS.find((c) => c.id === cur.answer).label})` : `เฉลยที่ถูก: ${CIVIC_CATS.find((c) => c.id === cur.answer).label}`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เหตุผลตามรัฐธรรมนูญ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{userPick ? cur.why : 'แตะเลือกหมวดหมู่เพื่อดูคำอธิบาย'}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>Rule of Law vs Rule by Law:</strong> <em>นิติธรรม</em> = ทุกคนเสมอภาคใต้กฎหมาย • ห้ามออกโทษอาญาย้อนหลัง • ศาลอิสระ • สันนิษฐานว่าบริสุทธิ์ (ต่างจาก Rule by Law ที่ใช้กฎหมายกดขี่)
      </div>
    </div>
  );
}

// =========================================================
// 13. sp-4: UDHR & สิทธิกลุ่มเปราะบาง
// =========================================================
const UDHR_PILLARS = [
  { id: 'inherent', label: 'ติดตัวแต่เกิด', angle: -135, desc: 'ไม่ต้องรออายุ 20 หรือเสียภาษี เกิดมามีศักดิ์ศรีทันที', ex: 'ทารกและเด็กมีสิทธิมีชีวิตอยู่รอดและการศึกษา', color: '#3b82f6' },
  { id: 'universal', label: 'เป็นสากล', angle: -45, desc: 'ใช้คุ้มครองมนุษย์ทุกคนทุกประเทศทั่วโลกเหมือนกัน', ex: 'แรงงานต่างด้าวและผู้ลี้ภัยยังได้รับสิทธิขั้นพื้นฐาน', color: '#10b981' },
  { id: 'equal', label: 'เสมอภาค', angle: 45, desc: 'ห้ามเลือกปฏิบัติจากเชื้อชาติ เพศ ศาสนา หรือฐานะ', ex: 'สตรีและผู้พิการมีโอกาสทำงานเท่าเทียมกัน', color: '#f97316' },
  { id: 'inalienable', label: 'โอน/พรากมิได้', angle: 135, desc: 'ไม่อาจยกให้คนอื่นหรือถูกพรากไปโดยมิชอบด้วยกฎหมาย', ex: 'ต่อต้านการค้ามนุษย์และแรงงานบังคับทุกรูปแบบ', color: '#8b5cf6' },
];

const VULNERABLE_GROUPS = [
  {
    id: 'child',
    label: 'เด็ก',
    law: 'อนุสัญญา CRC (< 18 ปี)',
    rights: 'รอด • พัฒนา • คุ้มครอง • มีส่วนร่วม',
    agencies: ['UNICEF (โลก)', 'พม. 1300', 'กสม. 1377'],
    agShort: ['UNICEF', 'พม. 1300', 'กสม. 1377'],
    case: 'ถูกบังคับออกจาก รร. ไปทำงานโรงงาน → ละเมิดด้านพัฒนา & คุ้มครอง',
    color: '#3b82f6',
  },
  {
    id: 'woman',
    label: 'สตรี',
    law: 'อนุสัญญา CEDAW',
    rights: 'ขจัดการเลือกปฏิบัติต่อสตรีทุกรูปแบบ',
    agencies: ['UN Women', 'พม. 1300', 'กสม. 1377'],
    agShort: ['UN Women', 'พม. 1300', 'กสม. 1377'],
    case: 'ความรุนแรงในครอบครัว / เลือกปฏิบัติเรื่องค่าจ้างตามเพศ',
    color: '#ec4899',
  },
  {
    id: 'disabled',
    label: 'ผู้พิการ',
    law: 'อนุสัญญา CRPD / พ.ร.บ.คนพิการ',
    rights: 'เข้าถึงสิ่งอำนวยความสะดวก การศึกษา และการจ้างงาน',
    agencies: ['กสม. 1377', 'พม. 1300', 'กรมส่งเสริมฯ คนพิการ'],
    agShort: ['กสม. 1377', 'พม. 1300', 'กรมคนพิการ'],
    case: 'ปฏิเสธรับเข้าทำงานหรือไม่มีทางลาดโดยไม่มีเหตุผลอันควร',
    color: '#8b5cf6',
  },
  {
    id: 'elder',
    label: 'ผู้สูงอายุ',
    law: 'พ.ร.บ.ผู้สูงอายุ',
    rights: 'สวัสดิการสาธารณสุข เบี้ยยังชีพ และศักดิ์ศรีความเป็นมนุษย์',
    agencies: ['พม. 1300', 'กสม. 1377', 'องค์กรปกครองท้องถิ่น'],
    agShort: ['พม. 1300', 'กสม. 1377', 'อปท.'],
    case: 'ถูกทอดทิ้ง ขาดการดูแล หรือถูกหลอกลวงทรัพย์สินผู้สูงอายุ',
    color: '#f59e0b',
  },
  {
    id: 'migrant',
    label: 'แรงงานข้ามชาติ',
    law: 'มาตรฐาน ILO / กม.คุ้มครองแรงงาน',
    rights: 'ค่าจ้างเป็นธรรม ความปลอดภัย และไม่ถูกค้ามนุษย์',
    agencies: ['ILO (โลก)', 'กรมสวัสดิการฯ', 'กสม. 1377'],
    agShort: ['ILO', 'กรมแรงงาน', 'กสม. 1377'],
    case: 'ยึดพาสปอร์ตบังคับทำงานหนักและจ่ายต่ำกว่ากฎหมาย',
    color: '#10b981',
  },
];

function Sp4Lab() {
  const [mode, setMode] = useState('udhr'); // udhr | groups
  const [udhrId, setUdhrId] = useState('inherent');
  const [groupId, setGroupId] = useState('child');

  const u = UDHR_PILLARS.find((p) => p.id === udhrId);
  const g = VULNERABLE_GROUPS.find((x) => x.id === groupId);

  return (
    <div>
      <h4 className="lab-title">ปฏิญญาสากล UDHR (1948) & สิทธิกลุ่มเปราะบาง 5 กลุ่ม</h4>
      <p className="lab-desc">สำรวจ 4 หลักการของสิทธิมนุษยชน หรือจับคู่ 5 กลุ่มเปราะบางกับอนุสัญญาและหน่วยงานคุ้มครอง</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${mode === 'udhr' ? 'active' : ''}`} onClick={() => setMode('udhr')}>4 หลักการ UDHR</button>
        <button className={`lab-pill ${mode === 'groups' ? 'active' : ''}`} onClick={() => setMode('groups')}>กลุ่มเปราะบาง 5 กลุ่ม</button>
      </div>

      {mode === 'udhr' ? (
        <div className="lab-pill-group">
          {UDHR_PILLARS.map((p) => (
            <button key={p.id} className={`lab-pill ${udhrId === p.id ? 'active' : ''}`} onClick={() => setUdhrId(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="lab-pill-group">
          {VULNERABLE_GROUPS.map((x) => (
            <button key={x.id} className={`lab-pill ${groupId === x.id ? 'active' : ''}`} onClick={() => setGroupId(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <radialGradient id="sp4-hub" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ea580c" />
            </radialGradient>
          </defs>

          {mode === 'udhr' ? (
            <>
              {/* Connecting rays */}
              {UDHR_PILLARS.map((p) => {
                const rad = (p.angle * Math.PI) / 180;
                const nx = 180 + Math.cos(rad) * 108;
                const ny = 88 + Math.sin(rad) * 56;
                const act = udhrId === p.id;
                return (
                  <g key={p.id} onClick={() => setUdhrId(p.id)} style={{ cursor: 'pointer' }}>
                    <line x1={180} y1={88} x2={nx} y2={ny} stroke={act ? p.color : 'var(--border)'} strokeWidth={act ? 3.5 : 1.8} />
                    <rect
                      x={nx - 50}
                      y={ny - 18}
                      width={100}
                      height={36}
                      rx={10}
                      fill={act ? p.color : 'var(--glass-soft-bg)'}
                      stroke={p.color}
                      strokeWidth={act ? 2.4 : 1.5}
                      className="svg-smooth"
                    />
                    <text x={nx} y={ny + 4} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={act ? '#ffffff' : 'var(--text)'}>
                      {p.label}
                    </text>
                  </g>
                );
              })}

              {/* Center Hub */}
              <circle cx={180} cy={88} r={34} fill="url(#sp4-hub)" stroke="#ffffff" strokeWidth="2.5" />
              <text x={180} y={84} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">UDHR</text>
              <text x={180} y={98} textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#ffffff">10 ธ.ค. 1948</text>
            </>
          ) : (
            <>
              {/* Group shield node */}
              <rect x={12} y={32} width={104} height={110} rx={14} fill={g.color} />
              <text x={64} y={64} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">{g.label}</text>
              <text x={64} y={84} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#ffffff">{g.law}</text>
              <rect x={22} y={98} width={84} height={32} rx={8} fill="#ffffff" fillOpacity="0.2" />
              <text x={64} y={118} textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#ffffff">
                {g.id === 'child' ? 'รอด•พัฒนา•คุ้มครอง•ร่วม' : 'สิทธิขั้นพื้นฐาน'}
              </text>

              {/* Flow lines */}
              <line x1={116} y1={88} x2={140} y2={88} stroke={g.color} strokeWidth="2.5" />

              {/* Rights Box */}
              <rect x={140} y={24} width={206} height={54} rx={12} fill="var(--glass-soft-bg)" stroke={g.color} strokeWidth="1.5" />
              <text x={152} y={42} fontSize="8.2" fontWeight="700" fill={g.color}>สิทธิสำคัญที่ได้รับคุ้มครอง</text>
              <text x={152} y={60} fontSize="8.8" fontWeight="800" fill="var(--text)">{g.rights}</text>

              {/* Protection Agencies */}
              <rect x={140} y={88} width={206} height={64} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.4" />
              <text x={152} y={106} fontSize="8.2" fontWeight="700" fill="var(--text-sub)">หน่วยงานคุ้มครอง / รับเรื่อง</text>
              {g.agencies.map((ag, idx) => (
                <g key={ag}>
                  <rect x={150 + idx * 63} y={114} width={60} height={26} rx={7} fill={idx === 0 ? g.color : 'var(--bg-elev)'} stroke={g.color} strokeWidth="1.2" />
                  <text x={180 + idx * 63} y={131} textAnchor="middle" fontSize="6.9" fontWeight="800" fill={idx === 0 ? '#ffffff' : 'var(--text)'}>
                    {g.agShort[idx]}
                  </text>
                </g>
              ))}
            </>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{mode === 'udhr' ? `หลักการ: ${u.label}` : `กลุ่ม${g.label} (${g.law})`}</div>
          <div className="lab-readout-v" style={{ color: mode === 'udhr' ? u.color : g.color, fontSize: '0.82rem' }}>
            {mode === 'udhr' ? u.desc : g.agencies.join(' • ')}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตัวอย่างสถานการณ์</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{mode === 'udhr' ? u.ex : g.case}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำออกสอบ:</strong> วันสิทธิมนุษยชนสากล = <strong>10 ธันวาคม</strong> (UDHR 1948, 30 ข้อ) •
        <strong>กสม. (1377)</strong> ไม่มีอำนาจตัดสินจำคุก แต่<em>ตรวจสอบข้อเท็จจริงและเสนอแนะ</em> •
        <strong>สคบ. (1166)</strong> คุ้มครองผู้บริโภค • <strong>UNHCR</strong> ผู้ลี้ภัย • <strong>ILO</strong> แรงงาน
      </div>
    </div>
  );
}

// =========================================================
// EXPORT MAP & SWITCH
// =========================================================
export const SOCIAL_LESSON_LABS = {
  'se-1': Se1Lab,
  'se-2': Se2Lab,
  'se-3': Se3Lab,
  'se-4': Se4Lab,
  'se-5': Se5Lab,
  'slg-1': Slg1Lab,
  'slg-2': Slg2Lab,
  'slg-3': Slg3Lab,
  'slg-4': Slg4Lab,
  'sp-1': Sp1Lab,
  'sp-2': Sp2Lab,
  'sp-3': Sp3Lab,
  'sp-4': Sp4Lab,
};

export default function SocialLessonLabSwitch({ lessonId, accent }) {
  const LabComp = SOCIAL_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
