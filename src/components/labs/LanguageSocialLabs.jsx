import React, { useState } from 'react';

// 1. English Tense Timeline Explorer
const TENSES = [
  {
    id: 'past-simple',
    label: 'Past Simple',
    form: 'S + V.2',
    when: 'เกิดและจบแล้วในอดีต ระบุเวลาชัด',
    example: 'We visited Phuket last month.',
    signals: 'yesterday, last..., ...ago, in 2020',
    visual: 'point-past',
  },
  {
    id: 'pres-perf',
    label: 'Present Perfect',
    form: 'S + have/has + V.3',
    when: 'เริ่มในอดีต ต่อเนื่อง/ส่งผลถึงปัจจุบัน',
    example: 'I have studied here since 2023.',
    signals: 'since, for, already, yet, so far, ever',
    visual: 'bridge-now',
  },
  {
    id: 'past-cont',
    label: 'Past Cont. + Past Simple',
    form: 'was/were V.ing + when/while + V.2',
    when: 'กำลังทำอยู่ในอดีต แล้วอีกเหตุการณ์มาแทรก',
    example: 'While I was reading, the phone rang.',
    signals: 'while, when, at 8 p.m. yesterday',
    visual: 'interrupt',
  },
  {
    id: 'past-perf',
    label: 'Past Perfect + Past Simple',
    form: 'had + V.3 (เกิดก่อน) → V.2 (เกิดหลัง)',
    when: 'เหตุการณ์หนึ่งจบก่อนอีกเหตุการณ์ในอดีต',
    example: 'By the time we arrived, the train had left.',
    signals: 'by the time + V.2, before, after',
    visual: 'two-past',
  },
];

export function EngTenseLab() {
  const [selected, setSelected] = useState(TENSES[1].id);
  const t = TENSES.find((x) => x.id === selected);

  return (
    <div>
      <h3 className="lab-title">เส้นเวลา Tense Timeline แบบเห็นภาพ</h3>
      <p className="lab-desc">แตะเลือก Tense เพื่อดูตำแหน่งเหตุการณ์บนเส้นเวลา Past — NOW — Future</p>

      <div className="lab-pill-group">
        {TENSES.map((item) => (
          <button
            key={item.id}
            className={`lab-pill ${selected === item.id ? 'active' : ''}`}
            onClick={() => setSelected(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 320 96" className="lab-svg">
          <line x1={20} y1={52} x2={300} y2={52} stroke="var(--text-muted)" strokeWidth="2.5" />
          <line x1={210} y1={22} x2={210} y2={80} stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
          <text x={35} y={84} fontSize="11" fill="var(--text-muted)" fontWeight="600">PAST</text>
          <text x={210} y={16} textAnchor="middle" fontSize="11" fill="var(--danger)" fontWeight="700">NOW</text>
          <text x={265} y={84} fontSize="11" fill="var(--text-muted)" fontWeight="600">FUTURE</text>

          {t.visual === 'point-past' && (
            <>
              <circle cx={105} cy={52} r="9" fill="#4f6ef7" />
              <text x={105} y={35} textAnchor="middle" fontSize="10" fontWeight="700" fill="#4f6ef7">จบในอดีต (V.2)</text>
            </>
          )}
          {t.visual === 'bridge-now' && (
            <>
              <line x1={85} y1={52} x2={210} y2={52} stroke="#10b981" strokeWidth="7" strokeLinecap="round" />
              <circle cx={85} cy={52} r="6" fill="#10b981" />
              <circle cx={210} cy={52} r="6" fill="#10b981" />
              <text x={148} y={36} textAnchor="middle" fontSize="10" fontWeight="700" fill="#10b981">ต่อเนื่องถึงตอนนี้</text>
            </>
          )}
          {t.visual === 'interrupt' && (
            <>
              <path d="M 55 52 Q 70 40 85 52 T 115 52 T 145 52" fill="none" stroke="#8b5cf6" strokeWidth="4" />
              <circle cx={118} cy={52} r="7" fill="#f59e0b" />
              <text x={100} y={30} textAnchor="middle" fontSize="10" fontWeight="700" fill="#8b5cf6">was/were V.ing</text>
              <text x={118} y={74} textAnchor="middle" fontSize="10" fontWeight="700" fill="#f59e0b">V.2 แทรก!</text>
            </>
          )}
          {t.visual === 'two-past' && (
            <>
              <circle cx={72} cy={52} r="8" fill="#ec4899" />
              <circle cx={152} cy={52} r="8" fill="#4f6ef7" />
              <text x={72} y={34} textAnchor="middle" fontSize="10" fontWeight="700" fill="#ec4899">1) had V.3</text>
              <text x={152} y={34} textAnchor="middle" fontSize="10" fontWeight="700" fill="#4f6ef7">2) V.2</text>
            </>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">โครงสร้าง ({t.when})</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>{t.form}</div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ตัวอย่างประโยค & คำบอกเวลา</div>
          <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{t.example}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-sub)', marginTop: 3 }}>Signals: {t.signals}</div>
        </div>
      </div>
    </div>
  );
}

// 2. Passive Voice Active -> Passive Transformer
const PASSIVE_CASES = [
  { tense: 'Present Simple', s: 'The chef', v: 'cooks', o: 'the soup', pv: 'is cooked' },
  { tense: 'Past Simple', s: 'The chef', v: 'cooked', o: 'the soup', pv: 'was cooked' },
  { tense: 'Present Cont.', s: 'The chef', v: 'is cooking', o: 'the soup', pv: 'is being cooked' },
  { tense: 'Present Perfect', s: 'The chef', v: 'has cooked', o: 'the soup', pv: 'has been cooked' },
  { tense: 'Modal (must)', s: 'The chef', v: 'must cook', o: 'the soup', pv: 'must be cooked' },
];

export function EngPassiveLab() {
  const [idx, setIdx] = useState(2);
  const [isPassive, setIsPassive] = useState(true);
  const item = PASSIVE_CASES[idx];

  return (
    <div>
      <h3 className="lab-title">เครื่องแปลง Active ↔ Passive แบบสีแยกส่วน</h3>
      <p className="lab-desc">เลือก Tense แล้วสลับปุ่ม Active / Passive เพื่อดูการย้ายกรรมขึ้นเป็นประธานและผัน Be + V.3</p>

      <div className="lab-pill-group">
        {PASSIVE_CASES.map((c, i) => (
          <button key={c.tense} className={`lab-pill ${idx === i ? 'active' : ''}`} onClick={() => setIdx(i)}>
            {c.tense}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box" style={{ padding: 14, textAlign: 'center' }}>
        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 8 }}>
          {isPassive ? 'PASSIVE VOICE (กรรมถูกกระทำ)' : 'ACTIVE VOICE (ประธานกระทำเอง)'}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 7, fontWeight: 700, fontSize: '1.02rem' }}>
          {!isPassive ? (
            <>
              <span className="chip primary">{item.s}</span>
              <span className="chip warning">{item.v}</span>
              <span className="chip success">{item.o}</span>
            </>
          ) : (
            <>
              <span className="chip success">The soup</span>
              <span className="chip danger">{item.pv}</span>
              <span className="chip primary">by the chef</span>
            </>
          )}
        </div>
      </div>

      <button className="btn btn-primary btn-full btn-sm" onClick={() => setIsPassive((v) => !v)}>
        {isPassive ? '↺ กลับไปดูประโยค Active' : '⇄ แปลงเป็น Passive Voice'}
      </button>
    </div>
  );
}

// 3. Conditionals & Wish Builder
const COND_TYPES = [
  {
    id: 't0',
    label: 'Type 0 (ความจริง)',
    ifPart: 'If you heat water to 100°C,',
    mainPart: 'it boils.',
    inv: '(ไม่มีรูป Inversion)',
    wish: 'ใช้กับข้อเท็จจริงทั่วไป ไม่ใช้กับ Wish',
  },
  {
    id: 't1',
    label: 'Type 1 (เป็นไปได้)',
    ifPart: 'If you study hard,',
    mainPart: 'you will pass the exam.',
    inv: 'Should you study hard, you will pass the exam.',
    wish: 'อนาคต/ความเป็นไปได้ ใช้ If + V.1, will + V.1',
  },
  {
    id: 't2',
    label: 'Type 2 (สมมติตอนนี้)',
    ifPart: 'If I were rich,',
    mainPart: 'I would travel the world.',
    inv: 'Were I rich, I would travel the world.',
    wish: 'I wish I were rich. (ตรงข้ามความจริงตอนนี้ → V.2 / were)',
  },
  {
    id: 't3',
    label: 'Type 3 (เสียดายอดีต)',
    ifPart: 'If she had woken up early,',
    mainPart: 'she would have caught the bus.',
    inv: 'Had she woken up early, she would have caught the bus.',
    wish: 'She wishes she had woken up early. (เสียดายอดีต → had + V.3)',
  },
];

export function EngCondLab() {
  const [tid, setTid] = useState('t2');
  const cur = COND_TYPES.find((c) => c.id === tid);

  return (
    <div>
      <h3 className="lab-title">ตัวเทียบ If-Clause • Inversion • Wish</h3>
      <p className="lab-desc">เลือกสถานการณ์เงื่อนไขเพื่อเทียบประโยคปกติ รูปละ If และประโยค Wish คู่กัน</p>

      <div className="lab-pill-group">
        {COND_TYPES.map((c) => (
          <button key={c.id} className={`lab-pill ${tid === c.id ? 'active' : ''}`} onClick={() => setTid(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ประโยค If-Clause ปกติ</div>
          <div className="lab-readout-v">
            <span style={{ color: 'var(--primary)' }}>{cur.ifPart}</span>{' '}
            <span style={{ color: 'var(--success)' }}>{cur.mainPart}</span>
          </div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">รูปละ If (Inversion)</div>
          <div className="lab-readout-v" style={{ fontSize: '0.9rem' }}>{cur.inv}</div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ประโยค Wish / If only คู่กัน</div>
          <div className="lab-readout-v" style={{ fontSize: '0.9rem', color: 'var(--warning)' }}>{cur.wish}</div>
        </div>
      </div>
    </div>
  );
}

// 4. Thai Live/Dead Syllable Analyzer (คำเป็น-คำตาย)
const THAI_SAMPLES = [
  { word: 'กิน', type: 'คำเป็น', reason: 'สะกดด้วย น (แม่กน = กลุ่ม นมยวง) แม้สระอิจะเป็นเสียงสั้นก็ยังเป็นคำเป็น!' },
  { word: 'รัก', type: 'คำตาย', reason: 'สะกดด้วย ก (แม่กก = กลุ่ม กบด)' },
  { word: 'น้ำ', type: 'คำเป็น', reason: 'ประสมสระเกิน อำ (อำ ไอ ใอ เอา เป็นคำเป็นทั้งหมด)' },
  { word: 'มะ', type: 'คำตาย', reason: 'ไม่มีตัวสะกด และประสมสระเสียงสั้น (อะ)' },
  { word: 'ปลา', type: 'คำเป็น', reason: 'ไม่มีตัวสะกด และประสมสระเสียงยาว (อา)' },
  { word: 'รถ', type: 'คำตาย', reason: 'สะกดด้วย ถ ออกเสียงแม่กด (กลุ่ม กบด)' },
  { word: 'ธรรม', type: 'คำเป็น', reason: 'อ่านว่า "ทำ" ออกเสียงสะกดแม่กม (กลุ่ม นมยวง)' },
  { word: 'ใจ', type: 'คำเป็น', reason: 'ประสมสระเกิน ใอ (กลุ่ม อำ ไอ ใอ เอา)' },
];

function analyzeThaiWord(raw) {
  const w = raw.trim();
  if (!w) return null;
  const preset = THAI_SAMPLES.find((s) => s.word === w);
  if (preset) return preset;
  // Heuristic single-syllable analyzer
  const stripped = w.replace(/[่้๊๋็์]/g, '');
  if (/[ำใไ]/.test(stripped) || (/เ/.test(stripped) && /า/.test(stripped) && !/ะ/.test(stripped))) {
    return { word: w, type: 'คำเป็น', reason: 'ประสมสระเกิน (อำ / ไอ / ใอ / เอา)' };
  }
  const lastChar = stripped.slice(-1);
  if (/[งนมยรลฬวญณ]/.test(lastChar) && stripped.length >= 2) {
    return { word: w, type: 'คำเป็น', reason: `ตัวสะกด "${lastChar}" อยู่ในกลุ่ม นมยวง (กง กน กม เกย เกอว)` };
  }
  if (/[กขคฆบปพฟภดจชซฎฏฐฑฒตถทธศษส]/.test(lastChar) && stripped.length >= 2 && !/[ะาิีึืุูเแโใไ]/.test(lastChar)) {
    return { word: w, type: 'คำตาย', reason: `ตัวสะกด "${lastChar}" ออกเสียงในกลุ่ม กบด (กก กบ กด)` };
  }
  if (/[ะิึุ]/.test(stripped)) {
    return { word: w, type: 'คำตาย', reason: 'ไม่มีตัวสะกด และประสมสระเสียงสั้น' };
  }
  return { word: w, type: 'คำเป็น', reason: 'ไม่มีตัวสะกด และประสมสระเสียงยาว' };
}

export function ThaiLangLab() {
  const [input, setInput] = useState('กิน');
  const res = analyzeThaiWord(input);

  return (
    <div>
      <h3 className="lab-title">เครื่องแยก "คำเป็น - คำตาย" อัตโนมัติ</h3>
      <p className="lab-desc">แตะคำตัวอย่างที่ออกสอบบ่อย หรือพิมพ์คำไทย 1 พยางค์เพื่อวิเคราะห์ทันที</p>

      <div className="lab-pill-group">
        {THAI_SAMPLES.map((s) => (
          <button key={s.word} className={`lab-pill ${input === s.word ? 'active' : ''}`} onClick={() => setInput(s.word)}>
            {s.word}
          </button>
        ))}
      </div>

      <input
        className="soft-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="พิมพ์คำไทย 1 พยางค์ เช่น เป็ด, ฟ้า, ข้าว, กรรม..."
      />

      {res && (
        <div className="lab-readout-grid" style={{ marginTop: 10 }}>
          <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
            <div className="lab-readout-k">ผลการวิเคราะห์คำว่า "{res.word}"</div>
            <div
              className="lab-readout-v"
              style={{ color: res.type === 'คำเป็น' ? 'var(--success)' : 'var(--danger)', fontSize: '1.15rem' }}
            >
              {res.type}
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-sub)', marginTop: 4 }}>{res.reason}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// 5. Thai Literary Figure of Speech & Flavor Explorer
const LIT_CARDS = [
  {
    quote: 'เรียมร่ำน้ำเนตรท่วม ถึงพรหม',
    source: 'นิราศนรินทร์',
    keyword: 'น้ำเนตรท่วม ถึงพรหม',
    figure: 'อติพจน์ (กล่าวเกินจริง)',
    flavor: 'สัลลาปังคพิสัย (บทโศก)',
  },
  {
    quote: 'พิศพักตร์ผ่องเพียงจันทรา งามเนตรดังตาเนื้อทราย',
    source: 'บทชมโฉม',
    keyword: 'เพียง / ดัง',
    figure: 'อุปมา (เปรียบเหมือน)',
    flavor: 'เสาวรจนี (บทชมโฉม)',
  },
  {
    quote: 'ชิชะช่างเจรจาโอหัง ไม่เกรงกำลังกูเลยหรือเหวย',
    source: 'บทละคร',
    keyword: 'ชิชะ / โอหัง / เหวย',
    figure: 'โวหารตัดพ้อ-ประชดประชัน',
    flavor: 'พิโรธวาทัง (บทโกรธ)',
  },
  {
    quote: 'สายลมพัดกระซิบเบาๆ ใบไม้ต่างพากันเริงระบำ',
    source: 'พรรณนาธรรมชาติ',
    keyword: 'กระซิบ / เริงระบำ',
    figure: 'บุคคลวัต (ของทำท่าแบบคน)',
    flavor: 'เสาวรจนี (ชมธรรมชาติ)',
  },
];

export function ThaiLitLab() {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const card = LIT_CARDS[idx];

  return (
    <div>
      <h3 className="lab-title">การ์ดฝึกวิเคราะห์ภาพพจน์ & รสวรรณคดี</h3>
      <p className="lab-desc">ลองอ่านกลอนก่อนแล้วทายในใจ จากนั้นแตะปุ่ม "เปิดเฉลยคีย์เวิร์ด"</p>

      <div className="lab-pill-group">
        {LIT_CARDS.map((_, i) => (
          <button
            key={i}
            className={`lab-pill ${idx === i ? 'active' : ''}`}
            onClick={() => { setIdx(i); setRevealed(false); }}
          >
            ตัวอย่างที่ {i + 1}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box" style={{ padding: 16, textAlign: 'center' }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>
          ที่มา: {card.source}
        </div>
        <div style={{ fontSize: '1.08rem', fontWeight: 700, lineHeight: 1.6, marginBottom: 12 }}>
          “{card.quote}”
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setRevealed((v) => !v)}>
          {revealed ? 'ซ่อนเฉลย' : 'เปิดเฉลยภาพพจน์ & รสวรรณคดี'}
        </button>
      </div>

      {revealed && (
        <div className="lab-readout-grid">
          <div className="lab-readout">
            <div className="lab-readout-k">ภาพพจน์ (คำสังเกต: {card.keyword})</div>
            <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>{card.figure}</div>
          </div>
          <div className="lab-readout">
            <div className="lab-readout-k">รสวรรณคดี</div>
            <div className="lab-readout-v" style={{ color: 'var(--success)' }}>{card.flavor}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// 6. Social Economics: Supply & Demand + Price Control Lab
export function SocEconLab() {
  const [dShift, setDShift] = useState(0); // -20 to +20
  const [sShift, setSShift] = useState(0); // -20 to +20
  const [control, setControl] = useState('none'); // none | floor | ceiling

  // Demand: P = (100 + dShift) - Q
  // Supply: P = (20 - sShift) + Q
  // Equilibrium: 2Q = 80 + dShift + sShift => Qe = 40 + (dShift + sShift)/2
  const qe = 40 + (dShift + sShift) / 2;
  const pe = 100 + dShift - qe;

  const controlP = control === 'floor' ? Math.min(95, pe + 18) : control === 'ceiling' ? Math.max(15, pe - 18) : pe;
  const qdAtP = Math.max(0, 100 + dShift - controlP);
  const qsAtP = Math.max(0, controlP - (20 - sShift));

  const toX = (q) => 36 + (q / 100) * 255;
  const toY = (p) => 175 - (p / 110) * 155;

  return (
    <div>
      <h3 className="lab-title">กราฟอุปสงค์-อุปทาน & แทรกแซงราคา</h3>
      <p className="lab-desc">ลองเลื่อนเส้น D / S และกดตั้งราคาขั้นต่ำหรือเพดาน ดูภาวะสินค้าล้นตลาด vs ขาดตลาด</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${control === 'none' ? 'active' : ''}`} onClick={() => setControl('none')}>
          ปล่อยตามตลาดเสรี
        </button>
        <button className={`lab-pill ${control === 'floor' ? 'active' : ''}`} onClick={() => setControl('floor')}>
          ราคาขั้นต่ำ (Floor)
        </button>
        <button className={`lab-pill ${control === 'ceiling' ? 'active' : ''}`} onClick={() => setControl('ceiling')}>
          ราคาเพดาน (Ceiling)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 310 195" className="lab-svg">
          {/* Axes */}
          <line x1={36} y1={175} x2={298} y2={175} stroke="var(--text-muted)" strokeWidth="2" />
          <line x1={36} y1={15} x2={36} y2={175} stroke="var(--text-muted)" strokeWidth="2" />
          <text x={14} y={24} fontSize="11" fontWeight="700" fill="var(--text-sub)">P</text>
          <text x={286} y={190} fontSize="11" fontWeight="700" fill="var(--text-sub)">Q</text>

          {/* Demand line */}
          <line
            x1={toX(0)}
            y1={toY(100 + dShift)}
            x2={toX(95)}
            y2={toY(5 + dShift)}
            stroke="#4f6ef7"
            strokeWidth="3"
            style={{ transition: 'all 0.42s cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <text x={toX(84)} y={toY(18 + dShift)} fontSize="11" fontWeight="700" fill="#4f6ef7">D</text>

          {/* Supply line */}
          <line
            x1={toX(0)}
            y1={toY(20 - sShift)}
            x2={toX(90)}
            y2={toY(110 - sShift)}
            stroke="#10b981"
            strokeWidth="3"
            style={{ transition: 'all 0.42s cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <text x={toX(78)} y={toY(98 - sShift)} fontSize="11" fontWeight="700" fill="#10b981">S</text>

          {/* Equilibrium point */}
          <g
            style={{
              transform: `translate(${toX(qe)}px, ${toY(pe)}px)`,
              transition: 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <circle cx={0} cy={0} r="6" fill="#ec4899" />
          </g>

          {/* Price control line */}
          {control !== 'none' && (
            <>
              <line x1={36} y1={toY(controlP)} x2={290} y2={toY(controlP)} stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" />
              <line
                x1={toX(Math.min(qdAtP, qsAtP))}
                y1={toY(controlP)}
                x2={toX(Math.max(qdAtP, qsAtP))}
                y2={toY(controlP)}
                stroke="#ef4444"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>เลื่อน Demand (D)</span><span>{dShift >= 0 ? `+${dShift}` : dShift}</span></div>
          <input type="range" min="-20" max="20" step="5" value={dShift} onChange={(e) => setDShift(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>เลื่อน Supply (S)</span><span>{sShift >= 0 ? `+${sShift}` : sShift}</span></div>
          <input type="range" min="-20" max="20" step="5" value={sShift} onChange={(e) => setSShift(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ดุลยภาพ (Pe, Qe)</div>
          <div className="lab-readout-v">{pe.toFixed(0)} บาท / {qe.toFixed(0)} ชิ้น</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลกระทบต่อตลาด</div>
          <div
            className="lab-readout-v"
            style={{ color: control === 'none' ? 'var(--success)' : 'var(--danger)' }}
          >
            {control === 'none'
              ? 'สมดุล (Qd = Qs)'
              : control === 'floor'
              ? `สินค้าล้นตลาด +${(qsAtP - qdAtP).toFixed(0)} ชิ้น`
              : `สินค้าขาดตลาด -${(qdAtP - qsAtP).toFixed(0)} ชิ้น`}
          </div>
        </div>
      </div>
    </div>
  );
}

// 7. Social GIS Layer Overlay + Civil/Criminal Classifier
export function SocLawGisLab() {
  const [layers, setLayers] = useState({ roads: true, river: true, flood: true, sites: true });

  const toggle = (k) => setLayers((prev) => ({ ...prev, [k]: !prev[k] }));
  const allOn = layers.roads && layers.river && layers.flood && layers.sites;

  return (
    <div>
      <h3 className="lab-title">จำลองการซ้อนทับชั้นข้อมูล GIS (Layer Overlay)</h3>
      <p className="lab-desc">กดเปิด-ปิดแต่ละชั้นข้อมูลเพื่อวิเคราะห์ว่าจุด A หรือจุด B เหมาะสร้างโรงพยาบาลมากกว่า</p>

      <div className="lab-pill-group">
        {[
          { k: 'roads', label: '🛣 ถนนหลัก' },
          { k: 'river', label: '🌊 แม่น้ำ' },
          { k: 'flood', label: '⚠️ เขตน้ำท่วมซ้ำ' },
          { k: 'sites', label: '📍 ทำเล A/B' },
        ].map((item) => (
          <button
            key={item.k}
            className={`lab-pill ${layers[item.k] ? 'active' : ''}`}
            onClick={() => toggle(item.k)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 320 155" className="lab-svg">
          <rect x={0} y={0} width={320} height={155} rx={14} fill="var(--bg-elev)" />
          {/* Flood zone layer */}
          {layers.flood && (
            <path d="M 0 95 Q 110 70 190 110 T 320 120 L 320 155 L 0 155 Z" fill="rgba(239, 68, 68, 0.22)" />
          )}
          {/* River layer */}
          {layers.river && (
            <path d="M 0 118 Q 110 96 190 132 T 320 140" fill="none" stroke="#0ea5e9" strokeWidth="9" strokeLinecap="round" />
          )}
          {/* Roads layer */}
          {layers.roads && (
            <>
              <line x1={25} y1={42} x2={295} y2={42} stroke="#64748b" strokeWidth="4" strokeDasharray="8 4" />
              <line x1={160} y1={15} x2={160} y2={145} stroke="#64748b" strokeWidth="4" strokeDasharray="8 4" />
            </>
          )}
          {/* Candidate sites */}
          {layers.sites && (
            <>
              <circle cx={110} cy={42} r="12" fill="#10b981" />
              <text x={110} y={46} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">A</text>
              <circle cx={160} cy={120} r="12" fill="#ef4444" />
              <text x={160} y={124} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">B</text>
            </>
          )}
        </svg>
      </div>

      <div className="lab-readout">
        <div className="lab-readout-k">ผลวิเคราะห์จาก GIS Overlay</div>
        <div className="lab-readout-v" style={{ fontSize: '0.88rem', color: allOn ? 'var(--success)' : 'var(--text-sub)' }}>
          {allOn
            ? 'จุด A เหมาะสมกว่า! ติดถนนหลักและอยู่นอกเขตน้ำท่วมซ้ำซาก (จุด B อยู่ในโซนสีแดงเสี่ยงน้ำท่วม)'
            : 'ลองเปิดชั้นข้อมูลครบทั้ง 4 ชั้นเพื่อเห็นความสามารถการซ้อนทับของ GIS!'}
        </div>
      </div>
    </div>
  );
}
