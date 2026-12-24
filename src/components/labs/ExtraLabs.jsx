import React, { useMemo, useState } from 'react';

// 1. Probability Dice 6x6 Sample Space & Live Roll Simulator
export function MathProbLab() {
  const [targetSum, setTargetSum] = useState(7);
  const [lastRoll, setLastRoll] = useState(null);
  const [trials, setTrials] = useState(0);
  const [hits, setHits] = useState(0);

  const matchingCount = useMemo(() => {
    let c = 0;
    for (let i = 1; i <= 6; i++) {
      for (let j = 1; j <= 6; j++) {
        if (i + j === targetSum) c++;
      }
    }
    return c;
  }, [targetSum]);

  const rollDice = () => {
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    setLastRoll([d1, d2]);
    setTrials((t) => t + 1);
    if (d1 + d2 === targetSum) setHits((h) => h + 1);
  };

  return (
    <div>
      <h3 className="lab-title">ตารางแซมเปิลสเปซลูกเต๋า 2 ลูก (36 แบบ)</h3>
      <p className="lab-desc">เลื่อนเลือกแต้มรวมที่สนใจ ดูจำนวนช่องที่ตรงเงื่อนไขและลองสุ่มทอยจริง</p>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>แต้มรวมที่สนใจ (d₁ + d₂)</span>
          <span style={{ color: 'var(--primary)' }}>ผลรวม = {targetSum}</span>
        </div>
        <input
          type="range"
          min="2"
          max="12"
          value={targetSum}
          onChange={(e) => {
            setTargetSum(+e.target.value);
            setTrials(0);
            setHits(0);
          }}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box" style={{ padding: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5 }}>
          {[1, 2, 3, 4, 5, 6].map((r) =>
            [1, 2, 3, 4, 5, 6].map((c) => {
              const match = r + c === targetSum;
              const isRolled = lastRoll && lastRoll[0] === r && lastRoll[1] === c;
              return (
                <div
                  key={`${r}-${c}`}
                  style={{
                    padding: '6px 2px',
                    borderRadius: 10,
                    textAlign: 'center',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    background: isRolled
                      ? '#ec4899'
                      : match
                      ? 'var(--primary)'
                      : 'var(--bg-elev)',
                    color: match || isRolled ? '#fff' : 'var(--text-muted)',
                    transform: isRolled ? 'scale(1.12)' : match ? 'scale(1.04)' : 'scale(1)',
                    transition: 'transform 0.34s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.25s ease',
                  }}
                >
                  {r},{c}
                </div>
              );
            })
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button className="btn btn-primary btn-sm" onClick={rollDice}>
          🎲 สุ่มทอยลูกเต๋า
        </button>
        {lastRoll && (
          <span className="chip primary">
            ออก ({lastRoll[0]}, {lastRoll[1]}) รวม {lastRoll[0] + lastRoll[1]}
          </span>
        )}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ความน่าจะเป็นทฤษฎี P(E)</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>
            {matchingCount}/36 ({((matchingCount / 36) * 100).toFixed(1)}%)
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สถิติทดลองทอย ({trials} ครั้ง)</div>
          <div className="lab-readout-v">
            ตรงเป้า {hits} ครั้ง ({trials ? ((hits / trials) * 100).toFixed(0) : 0}%)
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Conic Sections Explorer (Circle, Ellipse, Hyperbola, Parabola)
export function MathConicLab() {
  const [type, setType] = useState('ellipse'); // circle | ellipse | hyperbola | parabola
  const [a, setA] = useState(4);
  const [b, setB] = useState(2.5);

  const W = 320;
  const H = 200;
  const cx = W / 2;
  const cy = H / 2;
  const sc = 22;

  const cVal =
    type === 'ellipse'
      ? Math.sqrt(Math.abs(a * a - b * b))
      : type === 'hyperbola'
      ? Math.sqrt(a * a + b * b)
      : type === 'parabola'
      ? a / 2
      : 0;

  const hyperPath = (sign) => {
    let d = '';
    for (let y = -4; y <= 4; y += 0.2) {
      const x = sign * a * Math.sqrt(1 + (y * y) / (b * b));
      if (Math.abs(x) > 7.2) continue;
      d += `${d ? 'L' : 'M'} ${(cx + x * sc).toFixed(1)} ${(cy - y * sc).toFixed(1)} `;
    }
    return d;
  };

  const paraPath = () => {
    let d = '';
    const c = Math.max(0.5, a / 2);
    for (let x = -6; x <= 6; x += 0.2) {
      const y = (x * x) / (4 * c) - 2.5;
      if (y > 4.5) continue;
      d += `${d ? 'L' : 'M'} ${(cx + x * sc).toFixed(1)} ${(cy - y * sc).toFixed(1)} `;
    }
    return d;
  };

  const horizMajor = a >= b;

  return (
    <div>
      <h3 className="lab-title">ห้องทดลองภาคตัดกรวย 4 ชนิด & จุดโฟกัส</h3>
      <p className="lab-desc">สลับชนิดกราฟและปรับค่า a, b ดูรูปทรงและจุดโฟกัสสีชมพูเคลื่อนที่แบบลื่นๆ</p>

      <div className="lab-pill-group">
        {[
          { id: 'circle', label: 'วงกลม' },
          { id: 'ellipse', label: 'วงรี (+)' },
          { id: 'hyperbola', label: 'ไฮเพอร์ (-)' },
          { id: 'parabola', label: 'พาราโบลา' },
        ].map((t) => (
          <button key={t.id} className={`lab-pill ${type === t.id ? 'active' : ''}`} onClick={() => setType(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox={`0 0 ${W} ${H}`} className="lab-svg">
          <line x1={0} y1={cy} x2={W} y2={cy} stroke="var(--text-muted)" strokeWidth="1.2" />
          <line x1={cx} y1={0} x2={cx} y2={H} stroke="var(--text-muted)" strokeWidth="1.2" />

          {type === 'circle' && (
            <g
              style={{
                transform: `translate(${cx}px, ${cy}px) scale(${a / 3})`,
                transition: 'transform 0.44s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              <circle cx={0} cy={0} r={3 * sc} fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="3" />
            </g>
          )}

          {type === 'ellipse' && (
            <>
              <g
                style={{
                  transform: `translate(${cx}px, ${cy}px) scale(${a / 3}, ${b / 3})`,
                  transition: 'transform 0.44s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <circle cx={0} cy={0} r={3 * sc} fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="3" />
              </g>
              <circle
                cx={cx + (horizMajor ? cVal * sc : 0)}
                cy={cy - (horizMajor ? 0 : cVal * sc)}
                r="5"
                fill="#ec4899"
                className="svg-smooth"
              />
              <circle
                cx={cx - (horizMajor ? cVal * sc : 0)}
                cy={cy + (horizMajor ? 0 : cVal * sc)}
                r="5"
                fill="#ec4899"
                className="svg-smooth"
              />
            </>
          )}

          {type === 'hyperbola' && (
            <>
              <path d={hyperPath(1)} fill="none" stroke="var(--primary)" strokeWidth="3" />
              <path d={hyperPath(-1)} fill="none" stroke="var(--primary)" strokeWidth="3" />
              <circle cx={cx + Math.min(6.5, cVal) * sc} cy={cy} r="5" fill="#ec4899" />
              <circle cx={cx - Math.min(6.5, cVal) * sc} cy={cy} r="5" fill="#ec4899" />
            </>
          )}

          {type === 'parabola' && (
            <>
              <path d={paraPath()} fill="none" stroke="var(--primary)" strokeWidth="3" />
              <circle cx={cx} cy={cy - (-2.5 + cVal) * sc} r="5" fill="#ec4899" />
            </>
          )}
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: type === 'circle' || type === 'parabola' ? '1fr' : '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>{type === 'circle' ? 'รัศมี r' : type === 'parabola' ? 'ระยะโฟกัส 2c' : 'แกน x (a)'}</span>
            <span>{a}</span>
          </div>
          <input type="range" min="1.5" max="4.5" step="0.5" value={a} onChange={(e) => setA(+e.target.value)} className="range-input" />
        </div>
        {(type === 'ellipse' || type === 'hyperbola') && (
          <div className="slider-group">
            <div className="slider-label-row"><span>แกน y (b)</span><span>{b}</span></div>
            <input type="range" min="1.5" max="4" step="0.5" value={b} onChange={(e) => setB(+e.target.value)} className="range-input" />
          </div>
        )}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สูตรระยะโฟกัส c</div>
          <div className="lab-readout-v" style={{ color: '#ec4899' }}>
            {type === 'circle'
              ? 'r = ' + a
              : type === 'ellipse'
              ? `c = √|a²-b²| = ${cVal.toFixed(2)}`
              : type === 'hyperbola'
              ? `c = √(a²+b²) = ${cVal.toFixed(2)}`
              : `c = ${cVal.toFixed(2)} (LR = ${(4 * cVal).toFixed(1)})`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความเยื้องศูนย์กลาง (e)</div>
          <div className="lab-readout-v">
            {type === 'circle'
              ? 'e = 0'
              : type === 'parabola'
              ? 'e = 1'
              : `e = ${(cVal / Math.max(a, type === 'ellipse' ? b : a)).toFixed(2)}`}
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Biology Gel Electrophoresis & DNA Fingerprint Lab
const GEL_LANES = [
  { label: 'พยาน/ที่เกิดเหตุ', bands: [28, 62, 108] },
  { label: 'ผู้ต้องสงสัย A', bands: [28, 84, 120] },
  { label: 'ผู้ต้องสงสัย B', bands: [28, 62, 108] },
  { label: 'ผู้ต้องสงสัย C', bands: [45, 62, 95] },
];

export function BioTechLab() {
  const [ran, setRan] = useState(false);

  return (
    <div>
      <h3 className="lab-title">ห้องแล็บ Gel Electrophoresis (ลายพิมพ์ DNA)</h3>
      <p className="lab-desc">กดปล่อยกระแสไฟฟ้า ดูชิ้น DNA ประจุลบวิ่งจากขั้ว (−) ไป (+) ชิ้นเล็กจะวิ่งไกลกว่า!</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 320 170" className="lab-svg">
          <text x={14} y={24} fontSize="12" fontWeight="800" fill="var(--danger)">− ขั้วลบ</text>
          <text x={14} y={160} fontSize="12" fontWeight="800" fill="var(--success)">+ ขั้วบวก</text>

          {GEL_LANES.map((lane, i) => {
            const x = 80 + i * 62;
            return (
              <g key={lane.label}>
                {/* Well */}
                <rect x={x - 18} y={22} width={36} height={8} rx={3} fill="var(--text-muted)" opacity="0.45" />
                <text x={x} y={15} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-sub)">
                  {i === 0 ? 'หลักฐาน' : `คน ${String.fromCharCode(64 + i)}`}
                </text>
                {/* DNA Bands migrating smoothly */}
                {lane.bands.map((dist, bi) => (
                  <rect
                    key={bi}
                    x={x - 16}
                    y={26}
                    width={32}
                    height={6}
                    rx={3}
                    fill={i === 0 ? '#ec4899' : i === 2 && ran ? '#10b981' : '#4f6ef7'}
                    style={{
                      transform: `translateY(${ran ? dist : 0}px)`,
                      transition: `transform ${0.65 + bi * 0.16}s cubic-bezier(0.22, 1, 0.36, 1)`,
                    }}
                  />
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button className="btn btn-primary btn-sm" onClick={() => setRan(true)}>
          ⚡ ปล่อยกระแสไฟฟ้า (− → +)
        </button>
        <button className="btn btn-soft btn-sm" onClick={() => setRan(false)}>
          รีเซ็ตเจล
        </button>
      </div>

      <div className="lab-readout">
        <div className="lab-readout-k">ผลวิเคราะห์แถบ DNA</div>
        <div className="lab-readout-v" style={{ fontSize: '0.88rem', color: ran ? 'var(--success)' : 'var(--text-sub)' }}>
          {ran
            ? 'ผู้ต้องสงสัย B (แถบสีเขียว) มีตำแหน่งแถบ DNA ตรงกับหลักฐานทั้ง 3 แถบ (แถบล่างสุดคือชิ้นขนาดเล็กที่สุด!)'
            : 'กดปุ่มปล่อยกระแสไฟฟ้าเพื่อแยกขนาดชิ้น DNA บนแผ่นเจล'}
        </div>
      </div>
    </div>
  );
}

// 4. English Relative Clause & Connector Lab
const REL_CASES = [
  {
    title: 'Non-defining (มีคอมมา)',
    good: 'Bangkok, which is vibrant, never sleeps.',
    bad: 'Bangkok, that is vibrant, ... ✗',
    rule: 'หลังเครื่องหมายคอมมา (,) ห้ามใช้ that เด็ดขาด!',
  },
  {
    title: 'ลดรูป Active (V.ing)',
    good: 'The student sitting near the door is my friend.',
    bad: 'ตัด who is ออก เหลือ V.ing เพราะนั่งเอง',
    rule: 'ประธานทำกริยาเอง → ลดรูปเป็น V.ing',
  },
  {
    title: 'ลดรูป Passive (V.3)',
    good: 'The cake baked by Mom tastes amazing.',
    bad: 'ตัด which was ออก เหลือ V.3 เพราะเค้กถูกอบ',
    rule: 'ประธานถูกกระทำ → ลดรูปเป็น V.3',
  },
  {
    title: 'Although vs Despite',
    good: 'Although it rained (S+V) / Despite the rain (Noun)',
    bad: 'Despite of the rain ✗ (ห้ามมี of หลัง Despite!)',
    rule: 'Although + ประโยค | Despite / In spite of + นามหรือ V.ing',
  },
];

export function EngRelLab() {
  const [idx, setIdx] = useState(0);
  const c = REL_CASES[idx];

  return (
    <div>
      <h3 className="lab-title">ตัวเทียบจุดหลอก Relative Clauses & Connectors</h3>
      <p className="lab-desc">แตะเลือกโครงสร้างเพื่อเทียบประโยคที่ถูกกับจุดหลอกที่ออกสอบบ่อย</p>

      <div className="lab-pill-group">
        {REL_CASES.map((item, i) => (
          <button key={item.title} className={`lab-pill ${idx === i ? 'active' : ''}`} onClick={() => setIdx(i)}>
            {item.title}
          </button>
        ))}
      </div>

      <div key={idx} className="lab-readout-grid pop-enter">
        <div className="lab-readout" style={{ gridColumn: '1 / -1', background: 'var(--success-soft)' }}>
          <div className="lab-readout-k" style={{ color: 'var(--success)' }}>รูปแบบที่ถูกต้อง ✓</div>
          <div className="lab-readout-v">{c.good}</div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1', background: 'var(--danger-soft)' }}>
          <div className="lab-readout-k" style={{ color: 'var(--danger)' }}>จุดที่มักพลาด / การลดรูป</div>
          <div className="lab-readout-v" style={{ fontSize: '0.88rem' }}>{c.bad}</div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">กฎจำไว</div>
          <div className="lab-readout-v" style={{ fontSize: '0.88rem', color: 'var(--primary)' }}>{c.rule}</div>
        </div>
      </div>
    </div>
  );
}

// 5. Thai Writing Styles & Reasoning Interactive Lab
const THAI_WRITE_ITEMS = [
  {
    text: 'เมื่อวานนี้โรงเรียนจัดกิจกรรมกีฬาสีตั้งแต่เวลา 08.00 น. และปิดงานเวลา 16.00 น.',
    ans: 'บรรยายโวหาร (ข้อเท็จจริง)',
    why: 'เล่าเหตุการณ์ตามลำดับเวลาตรงไปตรงมา พิสูจน์ได้ ไม่มีอารมณ์ความรู้สึกแทรก',
  },
  {
    text: 'สายลมหนาวพัดโชยเอื่อย หยาดน้ำค้างพร่างพราวบนกลีบดอกไม้ดุจเกล็ดแก้วระยิบระยับ',
    ans: 'พรรณนาโวหาร',
    why: 'บรรยายรายละเอียดละเมียดละไมเพื่อให้ผู้อ่านเห็นภาพและคล้อยตามอารมณ์',
  },
  {
    text: 'นักเรียนทุกคนต้องส่งงานตรงเวลา มะลิเป็นนักเรียน ดังนั้นมะลิต้องส่งงานตรงเวลา',
    ans: 'เหตุผลแบบนิรนัย (ใหญ่ → ย่อย)',
    why: 'อ้างกฎทั่วไปก่อนแล้วสรุปลงมายังกรณีเฉพาะของมะลิ',
  },
  {
    text: 'ทองแดงนำไฟฟ้า เงินนำไฟฟ้า อะลูมิเนียมนำไฟฟ้า ดังนั้นโลหะทุกชนิดนำไฟฟ้า',
    ans: 'เหตุผลแบบอุปนัย (ย่อย → ใหญ่)',
    why: 'สังเกตจากตัวอย่างย่อยหลายชนิดแล้วสรุปเป็นกฎกว้างๆ',
  },
];

export function ThaiWriteLab() {
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(false);
  const item = THAI_WRITE_ITEMS[idx];

  return (
    <div>
      <h3 className="lab-title">การ์ดฝึกแยกโวหารการเขียน & นิรนัย-อุปนัย</h3>
      <p className="lab-desc">อ่านข้อความแล้วลองทายก่อนกดเปิดเฉลย</p>

      <div className="lab-pill-group">
        {THAI_WRITE_ITEMS.map((_, i) => (
          <button
            key={i}
            className={`lab-pill ${idx === i ? 'active' : ''}`}
            onClick={() => { setIdx(i); setShow(false); }}
          >
            ข้อที่ {i + 1}
          </button>
        ))}
      </div>

      <div key={idx} className="lab-canvas-box pop-enter" style={{ padding: 15, textAlign: 'center' }}>
        <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 12 }}>“{item.text}”</div>
        <button className="btn btn-primary btn-sm" onClick={() => setShow((v) => !v)}>
          {show ? 'ซ่อนเฉลย' : 'เปิดเฉลย & เหตุผล'}
        </button>
      </div>

      {show && (
        <div className="lab-readout pop-enter">
          <div className="lab-readout-k">คำตอบ</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)' }}>{item.ans}</div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-sub)', marginTop: 4 }}>{item.why}</div>
        </div>
      )}
    </div>
  );
}

// 6. Social Studies: 3 Branches of Power Checks & Balances Lab
const BRANCHES = {
  leg: {
    name: 'ฝ่ายนิติบัญญัติ (รัฐสภา)',
    role: 'ออกกฎหมาย (พ.ร.บ.) และอนุมัติงบประมาณแผ่นดิน',
    check: 'ถ่วงดุลฝ่ายบริหารด้วยการตั้งกระทู้ถาม และเปิดอภิปรายไม่ไว้วางใจ',
    color: '#4f6ef7',
  },
  exe: {
    name: 'ฝ่ายบริหาร (คณะรัฐมนตรี)',
    role: 'บริหารประเทศตามนโยบาย บังคับใช้กฎหมาย และออก พ.ร.ก./พ.ร.ฎ.',
    check: 'ถ่วงดุลฝ่ายนิติบัญญัติในระบบรัฐสภาด้วยการ "ยุบสภา" เพื่อให้เลือกตั้งใหม่',
    color: '#10b981',
  },
  jud: {
    name: 'ฝ่ายตุลาการ (ศาล)',
    role: 'พิจารณาพิพากษาอรรถคดีอย่างเป็นอิสระ (ศาลยุติธรรม ปกครอง รัฐธรรมนูญ ทหาร)',
    check: 'ตรวจสอบกฎหมายและการใช้อำนาจรัฐไม่ให้ขัดต่อรัฐธรรมนูญและกฎหมาย',
    color: '#f59e0b',
  },
};

export function SocPolLab() {
  const [active, setActive] = useState('leg');
  const b = BRANCHES[active];

  return (
    <div>
      <h3 className="lab-title">แผนผังถ่วงดุลอำนาจ 3 ฝ่าย (Checks & Balances)</h3>
      <p className="lab-desc">แตะเลือกแต่ละฝ่ายเพื่อดูบทบาทหน้าที่และวิธีตรวจสอบถ่วงดุลอำนาจ</p>

      <div className="lab-pill-group">
        {Object.entries(BRANCHES).map(([k, val]) => (
          <button key={k} className={`lab-pill ${active === k ? 'active' : ''}`} onClick={() => setActive(k)}>
            {val.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 320 140" className="lab-svg">
          {/* Connecting triangle lines */}
          <line x1={160} y1={35} x2={72} y2={108} stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" />
          <line x1={160} y1={35} x2={248} y2={108} stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" />
          <line x1={72} y1={108} x2={248} y2={108} stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" />

          {[
            { k: 'leg', x: 160, y: 34, label: 'นิติบัญญัติ' },
            { k: 'exe', x: 72, y: 108, label: 'บริหาร' },
            { k: 'jud', x: 248, y: 108, label: 'ตุลาการ' },
          ].map((node) => {
            const isSel = active === node.k;
            return (
              <g
                key={node.k}
                onClick={() => setActive(node.k)}
                style={{
                  cursor: 'pointer',
                  transform: `translate(${node.x}px, ${node.y}px) scale(${isSel ? 1.15 : 0.96})`,
                  transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <rect x={-48} y={-20} width={96} height={40} rx={16} fill={isSel ? BRANCHES[node.k].color : 'var(--bg-elev)'} stroke={BRANCHES[node.k].color} strokeWidth="2.5" />
                <text x={0} y={5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isSel ? '#fff' : 'var(--text)'}>
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div key={active} className="lab-readout-grid pop-enter">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k" style={{ color: b.color }}>{b.name} — หน้าที่หลัก</div>
          <div className="lab-readout-v" style={{ fontSize: '0.9rem' }}>{b.role}</div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">กลไกตรวจสอบถ่วงดุล</div>
          <div className="lab-readout-v" style={{ fontSize: '0.88rem', color: 'var(--primary)' }}>{b.check}</div>
        </div>
      </div>
    </div>
  );
}
