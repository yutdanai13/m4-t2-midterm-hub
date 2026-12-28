import React, { useState } from 'react';

/* =========================================================
   English Inline Lesson Interactive Labs (16 Labs)
   - eng-tense:   et-1, et-2, et-3, et-4
   - eng-passive: ep-1, ep-2, ep-3, ep-4
   - eng-cond:    ec-1, ec-2, ec-3, ec-4
   - eng-rel:     er-1, er-2, er-3, er-4
   ========================================================= */

const PAL = {
  sky: '#0EA5E9',
  skyDeep: '#0284C7',
  emerald: '#10B981',
  rose: '#E11D48',
  amber: '#D97706',
  indigo: '#6366F1',
  violet: '#7C3AED',
};

const pillBtnStyle = (active, bg) =>
  active && bg ? { background: bg, color: '#ffffff' } : undefined;

/* ---------- 1. et-1: Present Group & Stative Verbs Trap ---------- */
const STATIVE_VERBS = [
  {
    id: 'know',
    label: 'know',
    dual: false,
    category: 'ความคิด (Mental State)',
    simple: 'I know my best friend well.',
    ingBad: 'I am knowing my best friend.',
    fix: 'I know / have known my best friend.',
    note: 'know เป็น Stative Verb แท้ ห้ามเติม -ing เด็ดขาด (ห้าม am knowing / have been knowing)',
  },
  {
    id: 'believe',
    label: 'believe',
    dual: false,
    category: 'ความคิด/ความเชื่อ',
    simple: 'She believes your story.',
    ingBad: 'She is believing your story.',
    fix: 'She believes your story.',
    note: 'believe บอกสภาพความเชื่อ ไม่ใช่การกระทำที่มีจุดเริ่ม-จบ จึงใช้รูป Simple/Perfect เท่านั้น',
  },
  {
    id: 'belong',
    label: 'belong',
    dual: false,
    category: 'ความเป็นเจ้าของ',
    simple: 'This bag belongs to me.',
    ingBad: 'This bag is belonging to me.',
    fix: 'This bag belongs to me.',
    note: 'belong to บอกความเป็นเจ้าของ ห้ามทั้งรูป -ing และห้ามทำเป็น Passive (is belonged to ✗)',
  },
  {
    id: 'have',
    label: 'have',
    dual: true,
    category: 'เป็นเจ้าของ vs กิน/จัดงาน',
    stativeLabel: 'own (เป็นเจ้าของ)',
    actionLabel: 'eat (กำลังกิน)',
    simple: 'I have a red bicycle.',
    ingBad: 'I am having a red bicycle.',
    actionGood: 'I am having lunch now.',
    actionSimple: 'I have lunch at noon.',
    fix: 'I have a red bicycle.',
    note: 'have แปลว่า "มี/เป็นเจ้าของ" ห้ามเติม -ing แต่ถ้าแปลว่า "กิน/อาบน้ำ/จัดงาน" เป็น Action ใช้ -ing ได้!',
  },
  {
    id: 'think',
    label: 'think',
    dual: true,
    category: 'ความเห็น vs ครุ่นคิด',
    stativeLabel: 'opinion (เห็นว่า)',
    actionLabel: 'consider (ครุ่นคิด)',
    simple: 'I think it is a good idea.',
    ingBad: 'I am thinking it is a good idea.',
    actionGood: 'I am thinking about my future.',
    actionSimple: 'I think about my future daily.',
    fix: 'I think it is a good idea.',
    note: 'think แปลว่า "มีความเห็นว่า" ห้ามเติม -ing แต่ถ้าแปลว่า "กำลังครุ่นคิด/พิจารณา" ใช้ -ing ได้!',
  },
  {
    id: 'taste',
    label: 'taste',
    dual: true,
    category: 'มีรสชาติ vs กำลังชิม',
    stativeLabel: 'flavor (มีรสชาติ)',
    actionLabel: 'action (กำลังชิม)',
    simple: 'The soup tastes salty.',
    ingBad: 'The soup is tasting salty.',
    actionGood: 'The chef is tasting the soup.',
    actionSimple: 'The chef tastes every dish.',
    fix: 'The soup tastes salty.',
    note: 'taste แปลว่า "มีรสชาติ..." (สภาพ) ห้ามเติม -ing แต่ถ้าคนกำลังเอาช้อนตักชิม (Action) เติม -ing ได้!',
  },
];

function Et1Lab({ accent = PAL.sky }) {
  const [verbId, setVerbId] = useState('have');
  const [useIng, setUseIng] = useState(true);
  const [meaning, setMeaning] = useState('stative');

  const v = STATIVE_VERBS.find((x) => x.id === verbId) || STATIVE_VERBS[0];
  const isActionMode = v.dual && meaning === 'action';
  const isValid = !useIng || isActionMode;

  const displayedSentence = !useIng
    ? isActionMode
      ? v.actionSimple
      : v.simple
    : isActionMode
      ? v.actionGood
      : v.ingBad;

  const statusColor = isValid ? PAL.emerald : PAL.rose;
  const statusTextVar = isValid ? 'var(--success)' : 'var(--danger)';

  return (
    <div>
      <h4 className="lab-title">เครื่องจับกับดัก Stative Verbs (-ing Trap)</h4>
      <p className="lab-desc">เลือกกริยา แล้วลองสลับรูป Continuous (-ing) เพื่อเช็กว่าถูกหรือผิดไวยากรณ์</p>

      <div className="lab-pill-group">
        {STATIVE_VERBS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${verbId === item.id ? 'active' : ''}`}
            style={pillBtnStyle(verbId === item.id, accent)}
            onClick={() => {
              setVerbId(item.id);
              setMeaning('stative');
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${!useIng ? 'active' : ''}`}
          style={pillBtnStyle(!useIng, PAL.emerald)}
          onClick={() => setUseIng(false)}
        >
          Simple (V.1)
        </button>
        <button
          type="button"
          className={`lab-pill ${useIng ? 'active' : ''}`}
          style={pillBtnStyle(useIng, isActionMode ? PAL.emerald : PAL.rose)}
          onClick={() => setUseIng(true)}
        >
          Continuous (-ing)
        </button>
        {v.dual && (
          <button
            type="button"
            className={`lab-pill ${meaning === 'action' ? 'active' : ''}`}
            style={pillBtnStyle(meaning === 'action', PAL.violet)}
            onClick={() => setMeaning((m) => (m === 'stative' ? 'action' : 'stative'))}
          >
            ความหมาย: {meaning === 'stative' ? v.stativeLabel : v.actionLabel}
          </button>
        )}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Stative Verb Checker">
          <defs>
            <linearGradient id="et1-card-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={statusColor} stopOpacity="0.18" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <rect
            x="14"
            y="14"
            width="332"
            height="147"
            rx="16"
            fill="url(#et1-card-grad)"
            stroke={statusColor}
            strokeWidth="2"
            className="svg-smooth"
          />

          <rect x="26" y="25" width="110" height="24" rx="12" fill={statusColor} className="svg-spring" />
          <text x="81" y="41" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            {isValid ? '✓ VALID' : '✗ ERROR TRAP'}
          </text>

          <rect x="210" y="25" width="124" height="24" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x="272" y="41" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            {isActionMode ? 'Dynamic / Action' : 'Stative Verb'}
          </text>

          <text x="180" y="76" textAnchor="middle" fontSize="13.2" fontWeight="800" fill={isValid ? 'var(--text)' : 'var(--danger)'} textDecoration={isValid ? undefined : 'line-through'}>
            {displayedSentence}
          </text>

          <line x1="30" y1="95" x2="330" y2="95" stroke="var(--border)" strokeWidth="1.2" />

          {isValid ? (
            <g className="svg-spring">
              <text x="180" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill={statusTextVar}>
                {isActionMode && useIng ? 'เติม -ing ได้ เพราะเป็นกริยาแสดงการกระทำ!' : 'ใช้รูป Simple / Perfect ถูกต้องตามหลัก'}
              </text>
              <text x="180" y="141" textAnchor="middle" fontSize="10.2" fill="var(--text-sub)">
                {v.category}
              </text>
            </g>
          ) : (
            <g className="svg-spring">
              <text x="180" y="116" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
                แก้เป็น: {v.fix}
              </text>
              <rect x="74" y="126" width="212" height="23" rx="11" fill={PAL.emerald} />
              <text x="180" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                ✓ ใช้ Simple หรือ have/has + V.3 แทน
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ประเภทของกริยา "{v.label}"</div>
          <div className="lab-readout-v" style={{ color: isActionMode ? 'var(--primary)' : statusTextVar, fontSize: '0.88rem' }}>
            {v.category}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลการตรวจ</div>
          <div className="lab-readout-v" style={{ color: statusTextVar, fontSize: '0.92rem' }}>
            {isValid ? 'ใช้ได้ถูกต้อง ✓' : 'ผิด! ห้ามเติม -ing ✗'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำแม่น:</strong> {v.note}
      </div>
    </div>
  );
}

/* ---------- 2. et-2: Past Group & ซ้อนเหตุการณ์ ---------- */
const PAST_MODES = [
  { id: 'perf', label: 'เกิดก่อนจบแล้ว → Past Perfect' },
  { id: 'cont', label: 'กำลังเกิดแล้วถูกแทรก → Past Cont + Simple' },
];
const PAST_CONNS = ['When', 'While', 'Before', 'After'];

function getPastScenario(mode, conn) {
  if (mode === 'perf') {
    if (conn === 'After') {
      return {
        valid: true,
        sentence1: 'After the train had left,',
        sentence2: 'we arrived at the station.',
        e1: 'had left (เกิดก่อน)',
        e2: 'arrived (เกิดทีหลัง)',
        rule: 'After + Past Perfect (had + V.3), Past Simple (V.2)',
        note: 'หลัง After ตามด้วยเหตุการณ์ที่เกิดเสร็จก่อนเสมอ (had left)',
      };
    }
    if (conn === 'Before') {
      return {
        valid: true,
        sentence1: 'Before we arrived at the station,',
        sentence2: 'the train had left.',
        e1: 'had left (เกิดก่อน)',
        e2: 'arrived (เกิดทีหลัง)',
        rule: 'Before + Past Simple (V.2), Past Perfect (had + V.3)',
        note: 'หลัง Before ตามด้วยเหตุการณ์เกิดทีหลัง (arrived) อีกฝั่งคือ had left',
      };
    }
    if (conn === 'When') {
      return {
        valid: true,
        sentence1: 'When we arrived at the station,',
        sentence2: 'the train had already left.',
        e1: 'had left (เกิดก่อน)',
        e2: 'arrived (เกิดทีหลัง)',
        rule: 'When + S + V.2, S + had already + V.3',
        note: 'เทียบกับ By the time + V.2 → ฝั่งที่เกิดก่อนใช้ had + V.3 เสมอ',
      };
    }
    return {
      valid: false,
      sentence1: 'While the train had left... (ไม่เป็นธรรมชาติ!)',
      sentence2: 'ใช้ After / Before แทน While',
      e1: 'had left (จบแล้ว)',
      e2: 'arrived (แทรก)',
      rule: 'While ใช้กับเหตุการณ์ "กำลังดำเนิน" (was/were V.ing) ไม่ใช่จบไปแล้ว',
      note: 'กับดัก: อย่าใช้ While คู่ Past Perfect ให้สลับโหมดเป็น Past Cont หรือเปลี่ยนเป็น After/Before!',
    };
  }
  // cont mode (interrupted action)
  if (conn === 'While') {
    return {
      valid: true,
      sentence1: 'While I was studying,',
      sentence2: 'my phone suddenly rang.',
      e1: 'was studying (กำลังทำ)',
      e2: 'rang (แทรก!)',
      rule: 'While + Past Cont. (was/were V.ing), Past Simple (V.2)',
      note: 'หลัง While เน้นการกระทำต่อเนื่องยาว (was studying) ส่วนเสียงดังเข้ามาแทรกใช้ V.2 (rang)',
    };
  }
  if (conn === 'When') {
    return {
      valid: true,
      sentence1: 'When my phone rang,',
      sentence2: 'I was studying in my room.',
      e1: 'was studying (กำลังทำ)',
      e2: 'rang (แทรก!)',
      rule: 'When + Past Simple (V.2), Past Cont. (was/were V.ing)',
      note: 'หลัง When มักวางเหตุการณ์สั้นที่แทรกเข้ามา (rang = V.2)',
    };
  }
  return {
    valid: false,
    sentence1: `${conn} I was studying, my phone rang. (ไม่ตรงคู่!)`,
    sentence2: 'ใช้ While หรือ When กับเหตุการณ์แทรก',
    e1: 'was studying',
    e2: 'rang',
    rule: `${conn} ใช้จัดลำดับก่อน-หลัง (Past Perfect) มากกว่าเหตุการณ์แทรก`,
    note: 'จำคู่ทองคำ: กำลังทำ+แทรกใช้ While / When • เกิดก่อน+หลังใช้ After / Before / By the time',
  };
}

function Et2Lab({ accent = PAL.sky }) {
  const [mode, setMode] = useState('perf');
  const [conn, setConn] = useState('Before');
  const s = getPastScenario(mode, conn);

  return (
    <div>
      <h4 className="lab-title">เส้นเวลาอดีตซ้อน 2 เหตุการณ์ (Past Timeline)</h4>
      <p className="lab-desc">เลือกความสัมพันธ์ 2 เหตุการณ์ในอดีต แล้วจับคู่กับ When / While / Before / After</p>

      <div className="lab-pill-group">
        {PAST_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`lab-pill ${mode === m.id ? 'active' : ''}`}
            style={pillBtnStyle(mode === m.id, accent)}
            onClick={() => {
              setMode(m.id);
              setConn(m.id === 'perf' ? 'Before' : 'While');
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        {PAST_CONNS.map((c) => (
          <button
            key={c}
            type="button"
            className={`lab-pill ${conn === c ? 'active' : ''}`}
            style={pillBtnStyle(conn === c, s.valid ? PAL.indigo : PAL.rose)}
            onClick={() => setConn(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Past Events Timeline">
          <defs>
            <marker id="et2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
            <linearGradient id="et2-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={PAL.violet} />
              <stop offset="100%" stopColor={PAL.sky} />
            </linearGradient>
          </defs>

          {/* Status badge */}
          <rect x="16" y="10" width="90" height="22" rx="11" fill={s.valid ? PAL.emerald : PAL.rose} />
          <text x="61" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
            {s.valid ? '✓ คู่ถูกต้อง' : '⚠ คู่ไม่เหมาะ'}
          </text>
          <text x="342" y="25" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            {conn} + {mode === 'perf' ? 'Past Perfect' : 'Interrupted'}
          </text>

          {/* Timeline Axis */}
          <line x1="22" y1="92" x2="338" y2="92" stroke="var(--text-muted)" strokeWidth="2.5" markerEnd="url(#et2-arr)" />
          <line x1="286" y1="54" x2="286" y2="118" stroke={PAL.rose} strokeWidth="2" strokeDasharray="4 3" />
          <text x="286" y="47" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">NOW</text>
          <text x="30" y="114" fontSize="9.5" fill="var(--text-muted)" fontWeight="600">PAST</text>
          <text x="315" y="114" fontSize="9.5" fill="var(--text-muted)" fontWeight="600">FUTURE</text>

          {mode === 'perf' ? (
            <g className="svg-spring">
              <circle cx="90" cy="92" r="10" fill={PAL.violet} />
              <text x="90" y="96" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">1</text>
              <text x="90" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--primary)">had left (V.3)</text>

              <path d="M 104 92 Q 150 68 194 92" fill="none" stroke="url(#et2-grad)" strokeWidth="2.2" strokeDasharray="4 3" />
              <text x="150" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-sub)">จบก่อน</text>

              <circle cx="206" cy="92" r="10" fill={PAL.skyDeep} />
              <text x="206" y="96" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">2</text>
              <text x="206" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">arrived (V.2)</text>
            </g>
          ) : (
            <g className="svg-spring">
              <path
                d="M 54 92 Q 70 76 86 92 T 118 92 T 150 92 T 182 92 T 214 92"
                fill="none"
                stroke={PAL.violet}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <text x="134" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--primary)">was studying (ต่อเนื่อง)</text>

              <line x1="154" y1="54" x2="154" y2="92" stroke={PAL.amber} strokeWidth="2.5" strokeDasharray="3 2" />
              <circle cx="154" cy="92" r="9" fill={PAL.amber} />
              <text x="154" y="96" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">!</text>
              <text x="154" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warning)">rang (แทรก V.2)</text>
            </g>
          )}

          {/* Sentence preview box */}
          <rect
            x="16"
            y="128"
            width="328"
            height="38"
            rx="12"
            fill="var(--glass-soft-bg)"
            stroke={s.valid ? 'var(--border)' : PAL.rose}
            strokeWidth="1.5"
          />
          <text x="180" y="144" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={s.valid ? 'var(--text)' : 'var(--danger)'}>
            {s.sentence1}
          </text>
          <text x="180" y="159" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text-sub)">
            {s.sentence2}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">สูตรจับคู่</div>
          <div className="lab-readout-v" style={{ color: s.valid ? 'var(--success)' : 'var(--danger)', fontSize: '0.88rem' }}>
            {s.rule}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรจำ:</strong> {s.note}
      </div>
    </div>
  );
}

/* ---------- 3. et-3: Future Group & ห้าม will ใน Time Clause ---------- */
const TIME_CONNS = ['When', 'As soon as', 'Before', 'Until', 'By the time'];

function Et3Lab({ accent = PAL.sky }) {
  const [conn, setConn] = useState('As soon as');
  const [useWillTrap, setUseWillTrap] = useState(true);
  const [futureAspect, setFutureAspect] = useState('perf'); // 'cont' | 'perf'

  const mainClause =
    futureAspect === 'perf'
      ? conn === 'Until'
        ? 'we will have waited all day.'
        : 'we will have finished the task.'
      : conn === 'By the time'
        ? 'I will be taking the exam.'
        : conn === 'Until'
          ? 'I will be waiting here.'
          : 'I will be studying at home.';

  const verbWord = useWillTrap ? 'will arrive' : 'arrives';
  const guardOk = !useWillTrap;

  return (
    <div>
      <h4 className="lab-title">ด่านกันกับดัก will ใน Time Clause & Future Timeline</h4>
      <p className="lab-desc">เลือกคำเชื่อมเวลาอนาคต ทดลองเปิด/ปิด "will arrive" และเทียบ Future Cont กับ Future Perfect</p>

      <div className="lab-pill-group">
        {TIME_CONNS.map((c) => (
          <button
            key={c}
            type="button"
            className={`lab-pill ${conn === c ? 'active' : ''}`}
            style={pillBtnStyle(conn === c, accent)}
            onClick={() => setConn(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${useWillTrap ? 'active' : ''}`}
          style={pillBtnStyle(useWillTrap, PAL.rose)}
          onClick={() => setUseWillTrap(true)}
        >
          "will arrive" (ลองใส่ will!)
        </button>
        <button
          type="button"
          className={`lab-pill ${!useWillTrap ? 'active' : ''}`}
          style={pillBtnStyle(!useWillTrap, PAL.emerald)}
          onClick={() => setUseWillTrap(false)}
        >
          "arrives" (Present Simple)
        </button>
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${futureAspect === 'cont' ? 'active' : ''}`}
          style={pillBtnStyle(futureAspect === 'cont', PAL.violet)}
          onClick={() => setFutureAspect('cont')}
        >
          Future Cont (at 5 p.m.)
        </button>
        <button
          type="button"
          className={`lab-pill ${futureAspect === 'perf' ? 'active' : ''}`}
          style={pillBtnStyle(futureAspect === 'perf', PAL.skyDeep)}
          onClick={() => setFutureAspect('perf')}
        >
          Future Perf (by 5 p.m.)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Future Time Clause Guard">
          <defs>
            <marker id="et3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
            <marker id="et3-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={PAL.emerald} />
            </marker>
          </defs>

          {/* Top Time-Clause Guard Banner */}
          <rect
            x="14"
            y="12"
            width="332"
            height="62"
            rx="14"
            fill="var(--glass-soft-bg)"
            stroke={guardOk ? PAL.emerald : PAL.rose}
            strokeWidth="2"
          />
          <rect x="24" y="20" width="96" height="20" rx="10" fill={guardOk ? PAL.emerald : PAL.rose} />
          <text x="72" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            {guardOk ? '✓ TIME CLAUSE' : '✗ ห้ามใส่ WILL!'}
          </text>
          <text x="334" y="34" textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--text-sub)">
            {guardOk ? 'ใช้ V.1 (Present Simple)' : 'กับดักออกสอบทุกปี'}
          </text>

          <text x="180" y="61" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text)">
            {conn} she{' '}
            <tspan
              fill={guardOk ? 'var(--success)' : 'var(--danger)'}
              fontWeight="900"
              textDecoration={useWillTrap ? 'line-through' : undefined}
            >
              {verbWord}
            </tspan>
            , ...
          </text>

          {/* Bottom Timeline: Future Cont vs Future Perfect */}
          <line x1="22" y1="126" x2="338" y2="126" stroke="var(--text-muted)" strokeWidth="2.2" markerEnd="url(#et3-arr)" />
          <line x1="78" y1="98" x2="78" y2="142" stroke={PAL.rose} strokeWidth="2" strokeDasharray="4 3" />
          <text x="78" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">NOW</text>
          <line x1="262" y1="96" x2="262" y2="142" stroke={PAL.amber} strokeWidth="2" strokeDasharray="4 3" />
          <text x="262" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warning)">
            {futureAspect === 'perf' ? 'by 5 p.m.' : 'at 5 p.m.'}
          </text>

          {futureAspect === 'perf' ? (
            <g className="svg-spring">
              <rect x="92" y="114" width="160" height="24" rx="12" fill={PAL.skyDeep} className="svg-bar" />
              <text x="172" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                ✓ เสร็จก่อน 5 โมง (will have V.3)
              </text>
            </g>
          ) : (
            <g className="svg-spring">
              <path
                d="M 200 126 Q 216 111 232 126 T 264 126 T 296 126 T 320 126"
                fill="none"
                stroke={PAL.violet}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="262" cy="126" r="6" fill={PAL.amber} />
              <text x="262" y="150" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--primary)">
                กำลังดำเนิน ณ เวลานั้น (will be V.ing)
              </text>
            </g>
          )}

          {futureAspect === 'perf' && (
            <text x="180" y="160" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-sub)">
              Main: {mainClause}
            </text>
          )}
          {futureAspect === 'cont' && (
            <text x="180" y="166" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-sub)">
              Main: {mainClause}
            </text>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ประโยคเต็มที่ถูกต้อง</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)', fontSize: '0.84rem' }}>
            {conn} she arrives, {mainClause}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คีย์เวิร์ดเวลา</div>
          <div className="lab-readout-v" style={{ fontSize: '0.86rem', color: 'var(--primary)' }}>
            {futureAspect === 'perf' ? 'by + อนาคต → will have V.3' : 'at + อนาคต → will be V.ing'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กฎเหล็ก Time Clause:</strong> หลัง when, as soon as, before, after, until, by the time ห้ามใส่ <strong>will</strong> เด็ดขาด ให้ลดรูปเป็น Present Simple (V.1) เช่น <em>as soon as she arrives</em>!
      </div>
    </div>
  );
}

/* ---------- 4. et-4: Time Markers & Error Identification Drill ---------- */
const ET4_QUESTIONS = [
  {
    parts: [
      { key: 'A', text: 'have seen' },
      { key: 'B', text: 'my cousin' },
      { key: 'C', text: 'at the mall' },
      { key: 'D', text: 'yesterday.' },
    ],
    prefix: 'I',
    answer: 'A',
    fix: 'saw',
    rule: 'ห้ามใช้ Present Perfect (have seen) คู่กับ yesterday! อดีตจบชัดเจนต้องใช้ Past Simple (saw)',
  },
  {
    parts: [
      { key: 'A', text: 'has studied' },
      { key: 'B', text: 'here' },
      { key: 'C', text: 'since' },
      { key: 'D', text: 'four years.' },
    ],
    prefix: 'Ploy',
    answer: 'C',
    fix: 'for',
    rule: 'four years เป็น "ระยะเวลา" ต้องใช้ for (ส่วน since ใช้กับจุดเริ่มต้น เช่น since 2022)',
  },
  {
    parts: [
      { key: 'A', text: 'will call' },
      { key: 'B', text: 'as soon as' },
      { key: 'C', text: 'the plane' },
      { key: 'D', text: 'will land.' },
    ],
    prefix: 'I',
    answer: 'D',
    fix: 'lands',
    rule: 'หลัง Time Clause (as soon as) ห้ามใส่ will เด็ดขาด! ต้องใช้ Present Simple (lands)',
  },
  {
    parts: [
      { key: 'A', text: 'Hardly' },
      { key: 'B', text: 'we had arrived' },
      { key: 'C', text: 'when the bell' },
      { key: 'D', text: 'rang.' },
    ],
    prefix: '',
    answer: 'B',
    fix: 'had we arrived',
    rule: 'Hardly ขึ้นต้นประโยคต้องกลับรูป Inversion: Hardly + had + S + V.3 + when + S + V.2',
  },
  {
    parts: [
      { key: 'A', text: 'have gone' },
      { key: 'B', text: 'to Japan' },
      { key: 'C', text: 'twice' },
      { key: 'D', text: 'so far.' },
    ],
    prefix: 'My parents',
    answer: 'A',
    fix: 'have been',
    rule: 'พูดถึงประสบการณ์ที่เคยไปและกลับมาแล้ว ใช้ have been to (ส่วน have gone to = ยังค้างอยู่ที่นั่น)',
  },
  {
    parts: [
      { key: 'A', text: 'we arrived,' },
      { key: 'B', text: 'the last train' },
      { key: 'C', text: 'has already left' },
      { key: 'D', text: 'the station.' },
    ],
    prefix: 'By the time',
    answer: 'C',
    fix: 'had already left',
    rule: 'By the time + V.2 (arrived) อีกฝั่งคือเหตุการณ์เกิดก่อนในอดีต ต้องใช้ Past Perfect (had already left)',
  },
];

function Et4Lab({ accent = PAL.sky }) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});

  const q = ET4_QUESTIONS[idx];
  const picked = answers[idx];
  const isRight = picked === q.answer;

  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = ET4_QUESTIONS.reduce((sum, item, i) => sum + (answers[i] === item.answer ? 1 : 0), 0);
  const barWidth = Math.round((totalCorrect / ET4_QUESTIONS.length) * 280);

  return (
    <div>
      <h4 className="lab-title">มินิดริลจับจุดผิด Error Identification (6 ข้อ)</h4>
      <p className="lab-desc">แตะเลือกส่วนที่ขีดเส้นใต้ [A] [B] [C] [D] ที่ผิดไวยากรณ์ เพื่อรับคำอธิบายและดูคะแนนทันที</p>

      <div className="lab-pill-group">
        {ET4_QUESTIONS.map((_, i) => {
          const a = answers[i];
          const doneColor = a ? (a === ET4_QUESTIONS[i].answer ? PAL.emerald : PAL.rose) : undefined;
          return (
            <button
              key={i}
              type="button"
              className={`lab-pill ${idx === i ? 'active' : ''}`}
              style={idx === i ? pillBtnStyle(true, doneColor || accent) : doneColor ? { border: `1.5px solid ${doneColor}`, color: doneColor } : undefined}
              onClick={() => setIdx(i)}
            >
              ข้อ {i + 1}
            </button>
          );
        })}
        <button
          type="button"
          className="lab-pill"
          onClick={() => {
            setAnswers({});
            setIdx(0);
          }}
        >
          รีเซ็ต
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Error ID Scoreboard">
          <defs>
            <linearGradient id="et4-bar-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={PAL.sky} />
              <stop offset="100%" stopColor={PAL.emerald} />
            </linearGradient>
          </defs>

          {/* Progress bar header */}
          <text x="20" y="26" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
            คะแนนสะสม: {totalCorrect} / {ET4_QUESTIONS.length} (ตอบแล้ว {totalAnswered} ข้อ)
          </text>
          <rect x="20" y="34" width="280" height="12" rx="6" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <rect x="20" y="34" width={barWidth} height="12" rx="6" fill="url(#et4-bar-grad)" className="svg-bar" />
          <text x="340" y="44" textAnchor="end" fontSize="11" fontWeight="800" fill="var(--success)">
            {Math.round((totalCorrect / ET4_QUESTIONS.length) * 100)}%
          </text>

          {/* Sentence card */}
          <rect x="16" y="60" width="328" height="72" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="180" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
            ข้อที่ {idx + 1} — เลือกจุดที่ผิดไวยากรณ์
          </text>
          <text x="180" y="106" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
            {q.prefix ? `${q.prefix} ` : ''}
            {q.parts.slice(0, 2).map((p) => `[${p.key}] ${p.text}`).join(' ')}
          </text>
          <text x="180" y="122" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
            {q.parts.slice(2).map((p) => `[${p.key}] ${p.text}`).join(' ')}
          </text>

          {/* Result chip row */}
          {ET4_QUESTIONS.map((item, i) => {
            const a = answers[i];
            const fill = !a ? 'var(--glass-soft-bg)' : a === item.answer ? PAL.emerald : PAL.rose;
            const label = !a ? `${i + 1}` : a === item.answer ? '✓' : '✗';
            return (
              <g key={i} className="svg-spring">
                <rect x={28 + i * 52} y={142} width={44} height={22} rx={11} fill={fill} stroke={!a ? 'var(--border)' : 'none'} />
                <text x={50 + i * 52} y={157} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={a ? '#ffffff' : 'var(--text-muted)'}>
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Clickable [A] [B] [C] [D] underlined buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 10 }}>
        {q.parts.map((p) => {
          const isPicked = picked === p.key;
          const isAns = p.key === q.answer;
          let bg = 'var(--glass-soft-bg)';
          let border = 'var(--border)';
          let color = 'var(--text)';
          if (picked) {
            if (isAns) {
              bg = PAL.emerald;
              border = PAL.emerald;
              color = '#ffffff';
            } else if (isPicked && !isAns) {
              bg = PAL.rose;
              border = PAL.rose;
              color = '#ffffff';
            }
          }
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => setAnswers((prev) => ({ ...prev, [idx]: p.key }))}
              style={{
                flex: '1 1 44%',
                padding: '8px 10px',
                borderRadius: 12,
                border: `1.5px solid ${border}`,
                background: bg,
                color,
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span style={{ opacity: 0.85, marginRight: 5 }}>[{p.key}]</span>
              <span style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>{p.text}</span>
            </button>
          );
        })}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">{picked ? (isRight ? 'ตอบถูก! ✓' : `ยังไม่ถูก — คำตอบคือ [${q.answer}]`) : 'สถานะ'}</div>
          <div
            className="lab-readout-v"
            style={{ fontSize: '0.88rem', color: !picked ? 'var(--text-sub)' : isRight ? 'var(--success)' : 'var(--danger)' }}
          >
            {picked ? `แก้ [${q.answer}] → "${q.fix}" • ${q.rule}` : 'แตะเลือกตัวเลือก [A]–[D] ด้านบนเพื่อตรวจคำตอบ'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริกสแกน Error:</strong> วงคำบอกเวลา (yesterday, since/for, so far, by the time) → เช็ก Inversion (Hardly) → เช็ก Time Clause ห้าม will!
      </div>
    </div>
  );
}

/* ---------- 5. ep-1: Active → Passive Step Shifter ---------- */
const EP1_CASES = [
  {
    id: 'pres',
    label: 'Present Simple',
    subj: 'They',
    actV: 'clean',
    obj: 'the rooms',
    passObj: 'The rooms',
    passV: 'are cleaned',
    note: 'ประธานใหม่ "The rooms" เป็นพหูพจน์ ต้องใช้ are (ไม่ใช่ is!)',
  },
  {
    id: 'past',
    label: 'Past Simple',
    subj: 'They',
    actV: 'built',
    obj: 'the tower',
    passObj: 'The tower',
    passV: 'was built',
    note: 'Past Simple ใช้ was/were + V.3 และห้ามเขียน "by they" เด็ดขาด ต้องเปลี่ยนเป็น "by them"',
  },
  {
    id: 'perf',
    label: 'Present Perfect',
    subj: 'They',
    actV: 'have built',
    obj: 'a new lab',
    passObj: 'A new lab',
    passV: 'has been built',
    note: 'ประธานใหม่ "A new lab" เป็นเอกพจน์ เปลี่ยนจาก have → has แล้วเติม been + V.3!',
  },
  {
    id: 'fut',
    label: 'Future will',
    subj: 'They',
    actV: 'will send',
    obj: 'the letter',
    passObj: 'The letter',
    passV: 'will be sent',
    note: 'หลัง will / Modal ใช้ "be" รูปเดิม + V.3 → will be sent',
  },
];

const EP1_STEPS = [
  '0: Active เดิม',
  '1: ย้ายกรรมขึ้นต้น',
  '2: V → be + V.3',
  '3: ใส่ by them',
];

function Ep1Lab({ accent = PAL.sky }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [step, setStep] = useState(3);
  const c = EP1_CASES[caseIdx];

  const isObjMoved = step >= 1;
  const isVerbChanged = step >= 2;
  const isAgentAdded = step >= 3;

  return (
    <div>
      <h4 className="lab-title">เครื่องสลับ Active → Passive 3 ขั้นตอน</h4>
      <p className="lab-desc">เลือก Tense และเลื่อนแถบขั้นตอนเพื่อดูลูกศรย้ายกรรม เปลี่ยนกริยาเป็น be + V.3 และแก้กรรมหลัง by</p>

      <div className="lab-pill-group">
        {EP1_CASES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${caseIdx === i ? 'active' : ''}`}
            style={pillBtnStyle(caseIdx === i, accent)}
            onClick={() => setCaseIdx(i)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ขั้นตอนการแปลง</span>
          <span style={{ color: 'var(--primary)' }}>{EP1_STEPS[step]}</span>
        </div>
        <input
          type="range"
          min="0"
          max="3"
          step="1"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          className="range-input"
          aria-label="Passive conversion step"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Active to Passive Shift">
          <defs>
            <marker id="ep1-arr-obj" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={PAL.emerald} />
            </marker>
            <marker id="ep1-arr-subj" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={PAL.skyDeep} />
            </marker>
          </defs>

          {/* Row 1: Active */}
          <text x="18" y="20" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">ACTIVE:</text>
          <rect x="18" y="28" width="90" height="32" rx="10" fill={PAL.skyDeep} />
          <text x="63" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">{c.subj}</text>

          <rect x="120" y="28" width="112" height="32" rx="10" fill={PAL.amber} />
          <text x="176" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">{c.actV}</text>

          <rect x="244" y="28" width="98" height="32" rx="10" fill={PAL.emerald} />
          <text x="293" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">{c.obj}</text>

          {/* Crossing Swap Arrows */}
          {isObjMoved && (
            <path
              d="M 293 62 C 293 90, 68 78, 68 104"
              fill="none"
              stroke={PAL.emerald}
              strokeWidth="2.4"
              markerEnd="url(#ep1-arr-obj)"
              className="svg-smooth"
            />
          )}
          {isVerbChanged && (
            <line x1="176" y1="62" x2="176" y2="104" stroke={PAL.rose} strokeWidth="2.4" strokeDasharray="4 3" />
          )}
          {isAgentAdded && (
            <path
              d="M 63 62 C 63 92, 293 78, 293 104"
              fill="none"
              stroke={PAL.skyDeep}
              strokeWidth="2.4"
              markerEnd="url(#ep1-arr-subj)"
              className="svg-smooth"
            />
          )}

          {/* Row 2: Passive Result */}
          <text x="18" y="101" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
            {step === 0 ? 'กดเลื่อนขั้นตอน →' : 'PASSIVE:'}
          </text>

          <g className="svg-spring" style={{ opacity: isObjMoved ? 1 : 0.22 }}>
            <rect x="18" y="108" width="96" height="34" rx="10" fill={isObjMoved ? PAL.emerald : 'var(--glass-soft-bg)'} stroke={PAL.emerald} strokeWidth="1.5" />
            <text x="66" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill={isObjMoved ? '#ffffff' : 'var(--text-muted)'}>
              {isObjMoved ? c.passObj : '1) กรรม'}
            </text>
          </g>

          <g className="svg-spring" style={{ opacity: isVerbChanged ? 1 : 0.22 }}>
            <rect x="122" y="108" width="114" height="34" rx="10" fill={isVerbChanged ? PAL.rose : 'var(--glass-soft-bg)'} stroke={PAL.rose} strokeWidth="1.5" />
            <text x="179" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill={isVerbChanged ? '#ffffff' : 'var(--text-muted)'}>
              {isVerbChanged ? c.passV : '2) be + V.3'}
            </text>
          </g>

          <g className="svg-spring" style={{ opacity: isAgentAdded ? 1 : 0.22 }}>
            <rect x="244" y="108" width="98" height="34" rx="10" fill={isAgentAdded ? PAL.skyDeep : 'var(--glass-soft-bg)'} stroke={PAL.skyDeep} strokeWidth="1.5" />
            <text x="293" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill={isAgentAdded ? '#ffffff' : 'var(--text-muted)'}>
              {isAgentAdded ? 'by them ✓' : '3) by + กรรม'}
            </text>
          </g>

          {/* Trap Pill */}
          <rect x="86" y="149" width="188" height="20" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.rose} strokeWidth="1.2" />
          <text x="180" y="163" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
            ✗ ห้าม "by they"! ต้องใช้ "by them"
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ประโยค Passive สมบูรณ์ (ละ by them ได้)</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)', fontSize: '0.92rem' }}>
            {c.passObj} {c.passV} (by them).
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จุดระวัง:</strong> {c.note}
      </div>
    </div>
  );
}

/* ---------- 6. ep-2: Modal, Infinitive/Gerund & Impersonal Passive ---------- */
const EP2_MODES = [
  {
    id: 'modal',
    label: 'Modal Passive',
    formula: 'Modal + be + V.3',
    active: 'Someone must do the task.',
    passive: 'The task must be done.',
    slotA: 'must',
    slotB: 'be',
    slotC: 'done (V.3)',
    trap: '✗ must been done / must is done',
    note: 'หลัง Modal (must, can, should, will) ใช้ "be" รูปเดิมเท่านั้น (อดีตใช้ must have been done)',
  },
  {
    id: 'inf',
    label: 'Infinitive',
    formula: 'to be + V.3',
    active: 'She expects to invite us.',
    passive: 'She expects to be invited.',
    slotA: 'expects',
    slotB: 'to be',
    slotC: 'invited (V.3)',
    trap: '✗ expects to invited',
    note: 'ใช้หลัง want, hope, expect, need เมื่อประธาน "ถูกกระทำ" (เช่น wants to be chosen)',
  },
  {
    id: 'gerund',
    label: 'Gerund',
    formula: 'being + V.3',
    active: 'He hates people laughing at him.',
    passive: 'He hates being laughed at.',
    slotA: 'hates',
    slotB: 'being',
    slotC: 'laughed at',
    trap: '✗ hates laughed at',
    note: 'ใช้หลัง hate, enjoy, avoid, mind หรือคำบุพบท เมื่อมีความหมายถูกกระทำ อย่าลืมบุพบท at!',
  },
  {
    id: 'imp',
    label: 'Impersonal',
    formula: 'It is said that ↔ S is said to',
    active: 'It is said that he speaks Thai.',
    passive: 'He is said to speak Thai.',
    slotA: 'He',
    slotB: 'is said',
    slotC: 'to speak',
    trap: 'อดีต → to have V.3 (เช่น to have built)',
    note: 'แบบ It is said that... กับ He is said to... ความหมายเดียวกัน ถ้าเหตุการณ์หลัง that เป็นอดีตใช้ to have + V.3!',
  },
];

function Ep2Lab({ accent = PAL.sky }) {
  const [modeId, setModeId] = useState('modal');
  const [toggled, setToggled] = useState(true); // true = Passive / S is said to...

  const m = EP2_MODES.find((x) => x.id === modeId) || EP2_MODES[0];
  const isImp = m.id === 'imp';

  return (
    <div>
      <h4 className="lab-title">บล็อกโครงสร้าง Modal, Infinitive/Gerund & Impersonal Passive</h4>
      <p className="lab-desc">เลือกชนิดโครงสร้าง แล้วสลับเปรียบเทียบรูป Active / แบบขึ้นต้น It กับ Passive</p>

      <div className="lab-pill-group">
        {EP2_MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${modeId === item.id ? 'active' : ''}`}
            style={pillBtnStyle(modeId === item.id, accent)}
            onClick={() => {
              setModeId(item.id);
              setToggled(true);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${!toggled ? 'active' : ''}`}
          style={pillBtnStyle(!toggled, PAL.indigo)}
          onClick={() => setToggled(false)}
        >
          {isImp ? 'It is said that...' : 'Active Voice'}
        </button>
        <button
          type="button"
          className={`lab-pill ${toggled ? 'active' : ''}`}
          style={pillBtnStyle(toggled, PAL.emerald)}
          onClick={() => setToggled(true)}
        >
          {isImp ? 'He is said to...' : 'Passive Voice'}
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Passive Structure Slots">
          <defs>
            <marker id="ep2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={PAL.emerald} />
            </marker>
          </defs>

          {/* Header Pill */}
          <rect x="20" y="12" width="150" height="22" rx="11" fill={toggled ? PAL.emerald : PAL.indigo} />
          <text x="95" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
            {isImp ? (toggled ? 'แบบที่ 2: ดึงประธานขึ้นหน้า' : 'แบบที่ 1: ขึ้นต้นด้วย It') : toggled ? 'PASSIVE FORM' : 'ACTIVE FORM'}
          </text>
          <text x="340" y="27" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            {m.formula}
          </text>

          {/* Active / Form 1 Row */}
          <rect
            x="16"
            y="44"
            width="328"
            height="36"
            rx="12"
            fill="var(--glass-soft-bg)"
            stroke={!toggled ? PAL.indigo : 'var(--border)'}
            strokeWidth={!toggled ? 2 : 1}
          />
          <text x="180" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
            {toggled ? m.passive : m.active}
          </text>

          {/* Arrow Down */}
          <line x1="180" y1="84" x2="180" y2="100" stroke={PAL.emerald} strokeWidth="2.2" markerEnd="url(#ep2-arr)" />

          {/* Slot Blocks */}
          <g className="svg-spring">
            <rect x="16" y="106" width="102" height="36" rx="11" fill={PAL.skyDeep} />
            <text x="67" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              {m.slotA}
            </text>
            <text x="124" y="128" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--text-muted)">+</text>
            <rect x="132" y="106" width="96" height="36" rx="11" fill={PAL.violet} />
            <text x="180" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              {m.slotB}
            </text>
            <text x="234" y="128" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--text-muted)">+</text>
            <rect x="242" y="106" width="102" height="36" rx="11" fill={PAL.rose} />
            <text x="293" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              {m.slotC}
            </text>
          </g>

          <text x="180" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
            {m.trap}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{isImp ? 'It is said that...' : 'Active'}</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>{m.active}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{isImp ? 'He is said to...' : 'Passive'}</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', color: 'var(--success)' }}>{m.passive}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>สรุปจำไว:</strong> {m.note}
      </div>
    </div>
  );
}

/* ---------- 7. ep-3: Causative have/get/make/let & be made to V.1 ---------- */
const CAUS_VERBS = [
  {
    id: 'have',
    label: 'have',
    meaning: 'จ้าง / มอบหมายให้ทำ',
    personObj: 'the mechanic',
    personVerb: 'fix',
    personForm: 'V.1 (ไม่มี to)',
    personEx: 'I had the mechanic fix my car.',
    thingObj: 'my car',
    thingVerb: 'fixed',
    thingForm: 'V.3',
    thingEx: 'I had my car fixed.',
    note: 'have + คน + V.1 (ไม่มี to!) • have + สิ่งของ + V.3',
  },
  {
    id: 'get',
    label: 'get',
    meaning: 'ขอร้อง / เกลี้ยกล่อม',
    personObj: 'my brother',
    personVerb: 'to clean',
    personForm: 'to + V.1 (มี to!)',
    personEx: 'I got my brother to clean the room.',
    thingObj: 'the room',
    thingVerb: 'cleaned',
    thingForm: 'V.3',
    thingEx: 'I got the room cleaned.',
    note: 'ตัวเดียวในกลุ่มหลักที่ตามด้วย "คน" แล้วต้องมี "to" → get + คน + to V.1!',
  },
  {
    id: 'make',
    label: 'make',
    meaning: 'บังคับให้ทำ',
    personObj: 'him',
    personVerb: 'stay',
    personForm: 'V.1 (ไม่มี to)',
    personEx: 'She made him stay late.',
    thingObj: 'the rules',
    thingVerb: 'clear / understood',
    thingForm: 'Adj / V.3',
    thingEx: 'She made the rules understood.',
    passiveEx: 'He was made to stay late.',
    note: 'กับดักทองคำ: Active ใช้ make + คน + V.1 (ไม่มี to) แต่ Passive "was made" ต้องคืน "to" → was made to V.1!',
  },
  {
    id: 'let',
    label: 'let',
    meaning: 'อนุญาตให้ทำ',
    personObj: 'us',
    personVerb: 'go',
    personForm: 'V.1 (ไม่มี to)',
    personEx: 'They let us go early.',
    thingObj: 'the gate',
    thingVerb: 'be opened',
    thingForm: 'be + V.3',
    thingEx: 'They let the gate be opened.',
    note: 'let + คน + V.1 (Passive ใช้ be allowed to V.1) • let + สิ่งของ + be V.3',
  },
];

function Ep3Lab({ accent = PAL.sky }) {
  const [verbId, setVerbId] = useState('make');
  const [objType, setObjType] = useState('person'); // 'person' | 'thing'
  const [passiveMake, setPassiveMake] = useState(false);

  const c = CAUS_VERBS.find((x) => x.id === verbId) || CAUS_VERBS[2];
  const isPassMake = c.id === 'make' && passiveMake;

  const slot1 = isPassMake ? 'He' : 'Subject';
  const slot2 = isPassMake ? 'was made' : c.label;
  const slot3 = isPassMake ? 'to stay' : objType === 'person' ? c.personObj : c.thingObj;
  const slot4 = isPassMake ? 'late' : objType === 'person' ? c.personVerb : c.thingVerb;
  const formTag = isPassMake ? 'to + V.1!' : objType === 'person' ? c.personForm : c.thingForm;
  const fullEx = isPassMake ? c.passiveEx : objType === 'person' ? c.personEx : c.thingEx;

  return (
    <div>
      <h4 className="lab-title">สล็อตสูตร Causative (have / get / make / let)</h4>
      <p className="lab-desc">เลือกกริยา สลับกรรมเป็น "คน" vs "สิ่งของ" และลองกดปุ่ม Passive ของ make!</p>

      <div className="lab-pill-group">
        {CAUS_VERBS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${verbId === item.id ? 'active' : ''}`}
            style={pillBtnStyle(verbId === item.id, accent)}
            onClick={() => {
              setVerbId(item.id);
              if (item.id !== 'make') setPassiveMake(false);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${!isPassMake && objType === 'person' ? 'active' : ''}`}
          style={pillBtnStyle(!isPassMake && objType === 'person', PAL.indigo)}
          onClick={() => {
            setObjType('person');
            setPassiveMake(false);
          }}
        >
          คน (Active)
        </button>
        <button
          type="button"
          className={`lab-pill ${!isPassMake && objType === 'thing' ? 'active' : ''}`}
          style={pillBtnStyle(!isPassMake && objType === 'thing', PAL.emerald)}
          onClick={() => {
            setObjType('thing');
            setPassiveMake(false);
          }}
        >
          สิ่งของ (Passive V.3)
        </button>
        <button
          type="button"
          className={`lab-pill ${isPassMake ? 'active' : ''}`}
          style={pillBtnStyle(isPassMake, PAL.rose)}
          onClick={() => {
            setVerbId('make');
            setObjType('person');
            setPassiveMake((v) => !v);
          }}
        >
          ★ Passive make
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Causative Formula Slots">
          <defs>
            <marker id="ep3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
          </defs>

          <rect x="16" y="12" width="136" height="22" rx="11" fill={isPassMake ? PAL.rose : PAL.skyDeep} />
          <text x="84" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
            {isPassMake ? 'PASSIVE: was made to' : c.meaning}
          </text>
          <text x="342" y="27" textAnchor="end" fontSize="10" fontWeight="700" fill={isPassMake || (c.id === 'get' && objType === 'person') ? 'var(--danger)' : 'var(--success)'}>
            {formTag}
          </text>

          {/* 3-slot or Passive formula row */}
          <g className="svg-spring">
            {!isPassMake ? (
              <>
                <rect x="16" y="54" width="76" height="44" rx="12" fill={PAL.skyDeep} />
                <text x="54" y="73" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{slot2}</text>
                <text x="54" y="88" textAnchor="middle" fontSize="8.8" fill="#ffffff" opacity="0.9">กริยา</text>

                <line x1="94" y1="76" x2="108" y2="76" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#ep3-arr)" />

                <rect x="112" y="54" width="110" height="44" rx="12" fill={objType === 'person' ? PAL.indigo : PAL.emerald} />
                <text x="167" y="73" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">{slot3}</text>
                <text x="167" y="88" textAnchor="middle" fontSize="8.8" fill="#ffffff" opacity="0.9">
                  {objType === 'person' ? 'คน (someone)' : 'ของ (something)'}
                </text>

                <line x1="224" y1="76" x2="238" y2="76" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#ep3-arr)" />

                <rect x="242" y="54" width="102" height="44" rx="12" fill={c.id === 'get' && objType === 'person' ? PAL.rose : PAL.amber} />
                <text x="293" y="73" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#ffffff">{slot4}</text>
                <text x="293" y="88" textAnchor="middle" fontSize="8.8" fill="#ffffff" opacity="0.9">{formTag}</text>
              </>
            ) : (
              <>
                <rect x="16" y="54" width="54" height="44" rx="12" fill={PAL.indigo} />
                <text x="43" y="80" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{slot1}</text>

                <rect x="78" y="54" width="102" height="44" rx="12" fill={PAL.rose} />
                <text x="129" y="74" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">{slot2}</text>
                <text x="129" y="89" textAnchor="middle" fontSize="8.8" fill="#ffffff">Passive</text>

                <rect x="188" y="54" width="96" height="44" rx="12" fill={PAL.emerald} />
                <text x="236" y="74" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">to V.1 ✓</text>
                <text x="236" y="89" textAnchor="middle" fontSize="8.8" fill="#ffffff">คืน "to"!</text>

                <rect x="292" y="54" width="52" height="44" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <text x="318" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">{slot4}</text>
              </>
            )}
          </g>

          {/* Example Sentence Box */}
          <rect
            x="16"
            y="114"
            width="328"
            height="46"
            rx="13"
            fill="var(--glass-soft-bg)"
            stroke={isPassMake ? PAL.rose : 'var(--border)'}
            strokeWidth="1.5"
          />
          <text x="180" y="135" textAnchor="middle" fontSize="12.2" fontWeight="800" fill="var(--text)">
            {fullEx}
          </text>
          <text x="180" y="151" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={isPassMake ? 'var(--danger)' : 'var(--text-sub)'}>
            {isPassMake ? 'ห้ามเขียน "He was made stay late." (ขาด to ✗)' : 'สูตรจำ: ของใช้ V.3 • คนมีแค่ get และ be made ที่ขอ to!'}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ประโยคตัวอย่าง</div>
          <div className="lab-readout-v" style={{ color: isPassMake ? 'var(--danger)' : 'var(--success)', fontSize: '0.94rem' }}>
            {fullEx}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จุดหลอกออกสอบ:</strong> {c.note}
      </div>
    </div>
  );
}

/* ---------- 8. ep-4: กริยาอกรรมห้าม Passive & -ed vs -ing ---------- */
const INTRANS_VERBS = [
  { id: 'happen', label: 'happen', good: 'The accident happened.', bad: 'The accident was happened.', thai: 'เกิดขึ้น' },
  { id: 'occur', label: 'occur', good: 'An error occurred at 9 p.m.', bad: 'An error was occurred.', thai: 'เกิดขึ้น' },
  { id: 'arrive', label: 'arrive', good: 'The train arrived early.', bad: 'The train was arrived.', thai: 'มาถึง' },
  { id: 'die', label: 'die', good: 'He died in 1995.', bad: 'He was died in 1995.', thai: 'ตาย / เสียชีวิต' },
  { id: 'consist', label: 'consist of', good: 'Water consists of H and O.', bad: 'Water is consisted of H and O.', thai: 'ประกอบด้วย (≠ be composed of)' },
];

const ADJ_PAIRS = [
  { id: 'bore', ing: 'boring', ed: 'bored', cause: 'The movie', person: 'The student', thaiIng: 'น่าเบื่อ', thaiEd: 'รู้สึกเบื่อ' },
  { id: 'excite', ing: 'exciting', ed: 'excited', cause: 'The match', person: 'The fans', thaiIng: 'น่าตื่นเต้น', thaiEd: 'รู้สึกตื่นเต้น' },
  { id: 'confuse', ing: 'confusing', ed: 'confused', cause: 'The problem', person: 'The students', thaiIng: 'น่าสับสน', thaiEd: 'รู้สึกสับสน' },
];

function Ep4Lab({ accent = PAL.sky }) {
  const [tab, setTab] = useState('intrans'); // 'intrans' | 'adj'
  const [verbId, setVerbId] = useState('happen');
  const [tryPassive, setTryPassive] = useState(true);
  const [adjId, setAdjId] = useState('confuse');

  const v = INTRANS_VERBS.find((x) => x.id === verbId) || INTRANS_VERBS[0];
  const a = ADJ_PAIRS.find((x) => x.id === adjId) || ADJ_PAIRS[2];

  return (
    <div>
      <h4 className="lab-title">แล็บคู่: กริยาอกรรมห้าม Passive & -ed vs -ing</h4>
      <p className="lab-desc">สลับโหมดเพื่อทดสอบกริยาที่ห้ามเขียน be + V.3 และเทียบคำคุณศัพท์ "รู้สึก (-ed)" กับ "น่า... (-ing)"</p>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${tab === 'intrans' ? 'active' : ''}`}
          style={pillBtnStyle(tab === 'intrans', accent)}
          onClick={() => setTab('intrans')}
        >
          1) กริยาอกรรม (ห้าม Passive)
        </button>
        <button
          type="button"
          className={`lab-pill ${tab === 'adj' ? 'active' : ''}`}
          style={pillBtnStyle(tab === 'adj', PAL.violet)}
          onClick={() => setTab('adj')}
        >
          2) -ed vs -ing
        </button>
      </div>

      {tab === 'intrans' ? (
        <>
          <div className="lab-pill-group">
            {INTRANS_VERBS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`lab-pill ${verbId === item.id ? 'active' : ''}`}
                style={pillBtnStyle(verbId === item.id, PAL.skyDeep)}
                onClick={() => setVerbId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="lab-pill-group">
            <button
              type="button"
              className={`lab-pill ${!tryPassive ? 'active' : ''}`}
              style={pillBtnStyle(!tryPassive, PAL.emerald)}
              onClick={() => setTryPassive(false)}
            >
              Active (✓)
            </button>
            <button
              type="button"
              className={`lab-pill ${tryPassive ? 'active' : ''}`}
              style={pillBtnStyle(tryPassive, PAL.rose)}
              onClick={() => setTryPassive(true)}
            >
              Passive be+V.3 (ลอง!)
            </button>
          </div>
        </>
      ) : (
        <div className="lab-pill-group">
          {ADJ_PAIRS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`lab-pill ${adjId === item.id ? 'active' : ''}`}
              style={pillBtnStyle(adjId === item.id, PAL.violet)}
              onClick={() => setAdjId(item.id)}
            >
              {item.ed} / {item.ing}
            </button>
          ))}
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Intransitive and Participial Adjective Lab">
          <defs>
            <marker id="ep4-arr-feel" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={PAL.violet} />
            </marker>
          </defs>

          {tab === 'intrans' ? (
            <g className="svg-spring">
              <rect
                x="14"
                y="16"
                width="332"
                height="143"
                rx="16"
                fill="var(--glass-soft-bg)"
                stroke={tryPassive ? PAL.rose : PAL.emerald}
                strokeWidth="2.2"
              />
              <rect x="28" y="28" width="132" height="24" rx="12" fill={tryPassive ? PAL.rose : PAL.emerald} />
              <text x="94" y="44" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#ffffff">
                {tryPassive ? '✗ PASSIVE ผิดเสมอ!' : '✓ ACTIVE เท่านั้น'}
              </text>
              <text x="332" y="44" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text-sub)">
                {v.label} = {v.thai}
              </text>

              <text
                x="180"
                y="88"
                textAnchor="middle"
                fontSize="13.2"
                fontWeight="800"
                fill={tryPassive ? 'var(--danger)' : 'var(--text)'}
                textDecoration={tryPassive ? 'line-through' : undefined}
              >
                {tryPassive ? v.bad : v.good}
              </text>

              <text x="180" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
                {tryPassive ? 'ไม่มีกรรมรองรับ → สร้าง Passive ไม่ได้เด็ดขาด!' : 'กริยาอกรรมสมบูรณ์ในตัวเอง ใช้ Active เสมอ'}
              </text>

              <rect x="52" y="124" width="256" height="24" rx="12" fill={PAL.emerald} />
              <text x="180" y="140" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#ffffff">
                ✓ ใช้ถูก: {v.good}
              </text>
            </g>
          ) : (
            <g className="svg-spring">
              <rect x="16" y="34" width="130" height="84" rx="16" fill={PAL.amber} />
              <text x="81" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">ตัวกระตุ้น (Cause)</text>
              <text x="81" y="79" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">{a.cause}</text>
              <text x="81" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">is {a.ing} ({a.thaiIng})</text>

              <line x1="150" y1="76" x2="206" y2="76" stroke={PAL.violet} strokeWidth="3.2" markerEnd="url(#ep4-arr-feel)" />
              <text x="178" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--primary)">ทำให้เกิด</text>

              <rect x="214" y="34" width="130" height="84" rx="16" fill={PAL.violet} />
              <text x="279" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">ผู้รับความรู้สึก</text>
              <text x="279" y="79" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">{a.person}</text>
              <text x="279" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">felt {a.ed} ({a.thaiEd})</text>

              <rect x="22" y="132" width="316" height="28" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="180" y="150" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
                {a.person} felt <tspan fill="var(--primary)">{a.ed}</tspan> because {a.cause.toLowerCase()} was <tspan fill="var(--warning)">{a.ing}</tspan>.
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{tab === 'intrans' ? 'รูปที่ถูกต้อง ✓' : 'V.ing (ตัวกระตุ้น)'}</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)', fontSize: '0.86rem' }}>
            {tab === 'intrans' ? v.good : `${a.ing} = ${a.thaiIng}`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{tab === 'intrans' ? 'รูปต้องห้าม ✗' : 'V.ed (ผู้รับอารมณ์)'}</div>
          <div className="lab-readout-v" style={{ color: tab === 'intrans' ? 'var(--danger)' : 'var(--primary)', fontSize: '0.86rem' }}>
            {tab === 'intrans' ? v.bad : `${a.ed} = ${a.thaiEd}`}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        {tab === 'intrans' ? (
          <><strong>จำแม่น:</strong> กริยา <em>happen, occur, take place, arrive, die, belong to, consist of</em> ห้ามเขียน Passive! (แต่ <em>be composed of / be made up of</em> ใช้ Passive ได้)</>
        ) : (
          <><strong>อย่าจำแค่ "คน=-ed, ของ=-ing"!</strong> คนก็น่าเบื่อได้ เช่น <em>He is a boring speaker</em> → แปลความหมายเสมอว่า <strong>น่า... (-ing)</strong> หรือ <strong>รู้สึก... (-ed)</strong></>
        )}
      </div>
    </div>
  );
}

/* ---------- 9. ec-1: If-Clause Type 0 vs Type 1 ---------- */
const EC1_MODALS = [
  { id: 'will', label: 'will', ifPart: 'If it rains tomorrow,', mainPart: 'we will stay home.', tag: 'อนาคตเป็นไปได้' },
  { id: 'can', label: 'can', ifPart: 'If you finish early,', mainPart: 'you can go home.', tag: 'อนุญาต/ความสามารถ' },
  { id: 'may', label: 'may', ifPart: 'If she studies hard,', mainPart: 'she may win the prize.', tag: 'อาจเกิดขึ้น' },
  { id: 'imp', label: 'imperative', ifPart: 'If anyone calls,', mainPart: 'please take a message.', tag: 'คำสั่ง/ขอร้อง' },
];

function Ec1Lab({ accent = PAL.sky }) {
  const [condType, setCondType] = useState(1); // 0 | 1
  const [modalId, setModalId] = useState('will');

  const m = EC1_MODALS.find((x) => x.id === modalId) || EC1_MODALS[0];
  const isT0 = condType === 0;

  const ifText = isT0 ? 'If you heat ice,' : m.ifPart;
  const mainText = isT0 ? 'it melts.' : m.mainPart;
  const mainFormula = isT0 ? 'S + V.1 (Present Simple)' : m.id === 'imp' ? '(Please) + V.1' : `S + ${m.label} + V.1`;
  const probPct = isT0 ? 100 : m.id === 'may' ? 50 : 75;

  return (
    <div>
      <h4 className="lab-title">หน้าปัดความเป็นจริง If-Clause Type 0 vs Type 1</h4>
      <p className="lab-desc">เลื่อนหน้าปัดสลับ Type 0 (ความจริงวิทย์ 100%) กับ Type 1 (เป็นไปได้จริง) และเลือก Modal/คำสั่ง</p>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${isT0 ? 'active' : ''}`}
          style={pillBtnStyle(isT0, PAL.emerald)}
          onClick={() => setCondType(0)}
        >
          Type 0: ความจริงวิทย์ 100%
        </button>
        <button
          type="button"
          className={`lab-pill ${!isT0 ? 'active' : ''}`}
          style={pillBtnStyle(!isT0, accent)}
          onClick={() => setCondType(1)}
        >
          Type 1: เป็นไปได้จริง
        </button>
      </div>

      {!isT0 && (
        <div className="lab-pill-group">
          {EC1_MODALS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`lab-pill ${modalId === item.id ? 'active' : ''}`}
              style={pillBtnStyle(modalId === item.id, PAL.indigo)}
              onClick={() => setModalId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Type 0 vs Type 1 Conditionals">
          <defs>
            <marker id="ec1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={isT0 ? PAL.emerald : PAL.skyDeep} />
            </marker>
          </defs>

          {/* Reality Meter */}
          <text x="18" y="24" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            ระดับความเป็นจริง: {isT0 ? '100% ทุกครั้งที่เป็นกฎ' : `~${probPct}% (${m.tag})`}
          </text>
          <rect x="18" y="31" width="324" height="12" rx="6" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect
            x="18"
            y="31"
            width={Math.round((probPct / 100) * 324)}
            height="12"
            rx="6"
            fill={isT0 ? PAL.emerald : PAL.skyDeep}
            className="svg-bar"
          />

          {/* If Block */}
          <g className="svg-spring">
            <rect x="16" y="58" width="146" height="70" rx="14" fill={PAL.skyDeep} />
            <text x="89" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff" opacity="0.9">
              IF-CLAUSE (ห้าม will!)
            </text>
            <text x="89" y="99" textAnchor="middle" fontSize="11.2" fontWeight="800" fill="#ffffff">
              {ifText}
            </text>
            <text x="89" y="117" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff" opacity="0.92">
              If + S + V.1
            </text>
          </g>

          <line x1="164" y1="93" x2="192" y2="93" stroke={isT0 ? PAL.emerald : PAL.skyDeep} strokeWidth="3" markerEnd="url(#ec1-arr)" />

          {/* Main Clause Block */}
          <g className="svg-spring">
            <rect x="198" y="58" width="146" height="70" rx="14" fill={isT0 ? PAL.emerald : PAL.indigo} />
            <text x="271" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff" opacity="0.9">
              MAIN CLAUSE (ผลลัพธ์)
            </text>
            <text x="271" y="99" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#ffffff">
              {mainText}
            </text>
            <text x="271" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff" opacity="0.92">
              {mainFormula}
            </text>
          </g>

          {/* Guard Pill */}
          <rect x="52" y="141" width="256" height="22" rx="11" fill="var(--glass-soft-bg)" stroke={PAL.rose} strokeWidth="1.2" />
          <text x="180" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
            {isT0 ? 'ใช้ when แทน if ได้! เช่น When you heat ice, it melts.' : '✗ ห้าม "If it will rain tomorrow" → ใช้ "If it rains"'}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">If-Clause</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)', fontSize: '0.88rem' }}>If + S + V.1</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">Main Clause</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)', fontSize: '0.88rem' }}>{mainFormula}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริกแยกไว:</strong> Type 0 = ความจริงเสมอ 100% (ใช้ V.1 ทั้งสองฝั่ง) • Type 1 = เหตุการณ์เฉพาะหน้าที่มีโอกาสเกิดจริง (ใช้ will / can / may / คำสั่ง) และแบบสุภาพใช้ <em>If you should + V.1</em> ได้!
      </div>
    </div>
  );
}

/* ---------- 10. ec-2: If-Clause Type 2 vs Type 3 ---------- */
function Ec2Lab({ accent = PAL.sky }) {
  const [condType, setCondType] = useState(2); // 2 | 3
  const [focus, setFocus] = useState('both'); // 'fact' | 'both' | 'if'

  const isT2 = condType === 2;
  const realTitle = isT2 ? 'ความจริงตอนนี้ (Present Fact)' : 'ความจริงในอดีต (Past Fact)';
  const realText = isT2 ? "I am not rich (−), so I don't travel (−)." : "He didn't wear a helmet (−), so he got hurt (+).";
  const ifText = isT2 ? 'If I were rich (+), I would travel (+).' : "If he had worn a helmet (+), he wouldn't have gotten hurt (−).";
  const ifFormula = isT2 ? 'If + V.2 / were, would + V.1' : 'If + had + V.3, would have + V.3';
  const shiftTag = isT2 ? 'ถอย Tense: V.1 → V.2 / were' : 'ถอย Tense: V.2 → had + V.3';

  return (
    <div>
      <h4 className="lab-title">ไทม์แมชชีนสมมติ Type 2 vs Type 3</h4>
      <p className="lab-desc">สลับ Type 2 (ขัดความจริงตอนนี้) กับ Type 3 (เสียดายอดีต) เพื่อดูการถอย Tense และสลับเครื่องหมาย + ↔ −</p>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${isT2 ? 'active' : ''}`}
          style={pillBtnStyle(isT2, PAL.amber)}
          onClick={() => setCondType(2)}
        >
          Type 2: สมมติขัดตอนนี้
        </button>
        <button
          type="button"
          className={`lab-pill ${!isT2 ? 'active' : ''}`}
          style={pillBtnStyle(!isT2, PAL.rose)}
          onClick={() => setCondType(3)}
        >
          Type 3: เสียดายอดีต
        </button>
      </div>

      <div className="lab-pill-group">
        {[
          { id: 'both', label: 'เทียบคู่กัน' },
          { id: 'fact', label: 'เน้นความจริง' },
          { id: 'if', label: 'เน้น If-Clause' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            className={`lab-pill ${focus === f.id ? 'active' : ''}`}
            style={pillBtnStyle(focus === f.id, accent)}
            onClick={() => setFocus(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Type 2 and Type 3 Timeline Comparison">
          <defs>
            <marker id="ec2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={isT2 ? PAL.amber : PAL.rose} />
            </marker>
          </defs>

          {/* Timeline Top Reference */}
          <line x1="28" y1="22" x2="332" y2="22" stroke="var(--border)" strokeWidth="2" />
          <circle cx="98" cy="22" r={isT2 ? 4 : 7} fill={isT2 ? 'var(--text-muted)' : PAL.rose} className="svg-spring" />
          <text x="98" y="13" textAnchor="middle" fontSize="9" fontWeight="700" fill={isT2 ? 'var(--text-muted)' : 'var(--danger)'}>PAST</text>
          <circle cx="232" cy="22" r={isT2 ? 7 : 4} fill={isT2 ? PAL.amber : 'var(--text-muted)'} className="svg-spring" />
          <text x="232" y="13" textAnchor="middle" fontSize="9" fontWeight="700" fill={isT2 ? 'var(--warning)' : 'var(--text-muted)'}>NOW</text>

          {/* Real Fact Card */}
          <g className="svg-smooth" style={{ opacity: focus === 'if' ? 0.35 : 1 }}>
            <rect x="16" y="34" width="328" height="48" rx="13" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.5" />
            <text x="28" y="51" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
              REAL FACT: {realTitle}
            </text>
            <text x="180" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              {realText}
            </text>
          </g>

          {/* Flip Arrow */}
          <line x1="180" y1="84" x2="180" y2="104" stroke={isT2 ? PAL.amber : PAL.rose} strokeWidth="2.5" markerEnd="url(#ec2-arr)" />
          <rect x="110" y="85" width="140" height="17" rx="8.5" fill={isT2 ? PAL.amber : PAL.rose} />
          <text x="180" y="97" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">
            สลับ + ↔ − & ถอย Tense
          </text>

          {/* If-Clause Card */}
          <g className="svg-smooth" style={{ opacity: focus === 'fact' ? 0.35 : 1 }}>
            <rect
              x="16"
              y="108"
              width="328"
              height="54"
              rx="13"
              fill={isT2 ? PAL.amber : PAL.rose}
            />
            <text x="180" y="125" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff" opacity="0.92">
              {ifFormula}
            </text>
            <text x="180" y="144" textAnchor="middle" fontSize={isT2 ? '11.4' : '9.7'} fontWeight="800" fill="#ffffff">
              {ifText}
            </text>
            <text x="180" y="157" textAnchor="middle" fontSize="8.8" fill="#ffffff" opacity="0.9">
              {isT2 ? '★ ใช้ "were" กับทุกประธาน (If I/he/she were)' : '✗ ห้าม "If he would have worn..."!'}
            </text>
          </g>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">การถอย Tense</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)', fontSize: '0.84rem' }}>{shiftTag}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">รูปย่อ 'd ระวัง!</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>'d + V.1 = would • 'd + V.3 = had</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>หลัก Paraphrasing ออกสอบบ่อย:</strong> ความจริงเป็นปัจจุบัน → ใช้ <strong>Type 2</strong> | ความจริงเป็นอดีต → ใช้ <strong>Type 3</strong> และอย่าลืมสลับ บอกเล่า (+) ↔ ปฏิเสธ (−) ทั้ง 2 ฝั่งเสมอ!
      </div>
    </div>
  );
}

/* ---------- 11. ec-3: Mixed, Inversion & คำเชื่อมแทน If ---------- */
const EC3_MODES = [
  {
    id: 't1',
    label: 'Type 1 (Should)',
    normalPrefix: 'If',
    aux: 'should',
    subj: 'you',
    rest: 'need help, call us.',
    invAux: 'Should',
    invRest: 'you need help, call us.',
    formula: 'Should + S + V.1, ...',
    note: 'แทน If you should need help... มักใช้ในประกาศ/ภาษาสุภาพเป็นทางการ',
  },
  {
    id: 't2',
    label: 'Type 2 (Were)',
    normalPrefix: 'If',
    aux: 'were',
    subj: 'she',
    rest: 'to know, she\'d be shocked.',
    invAux: 'Were',
    invRest: 'she to know, she\'d be shocked.',
    formula: 'Were + S + (to V.1 / Adj / N), ...',
    note: 'Type 2 Inversion กับกริยาแท้ต้องมี "to" เสมอ → Were she to discover! (หรือ Were I you)',
  },
  {
    id: 't3',
    label: 'Type 3 (Had)',
    normalPrefix: 'If',
    aux: 'had',
    subj: 'I',
    rest: "not left early, I'd have been late.",
    invAux: 'Had',
    invRest: "I not left early, I'd have been late.",
    formula: 'Had + S + (not) + V.3, ...',
    note: 'รูปปฏิเสธห้ามย่อ n\'t ขึ้นหน้า! ต้องเป็น "Had I not left..." (ห้าม Hadn\'t I left!)',
  },
  {
    id: 'link',
    label: 'Unless / Provided',
    normalPrefix: 'Unless',
    aux: '',
    subj: 'you study,',
    rest: 'you will fail.',
    invAux: 'Provided that',
    invRest: 'you study, you will pass.',
    formula: 'Unless (= If...not) | Provided that (= If)',
    note: 'Unless แปลว่า "ถ้าไม่" ห้ามใส่ not ซ้อนหลัง unless เช่น "unless you don\'t study" ✗',
  },
];

function Ec3Lab({ accent = PAL.sky }) {
  const [modeId, setModeId] = useState('t3');
  const [inverted, setInverted] = useState(true);

  const m = EC3_MODES.find((x) => x.id === modeId) || EC3_MODES[2];
  const isLink = m.id === 'link';

  return (
    <div>
      <h4 className="lab-title">เครื่องแปลง Inversion (ละ If) & คำเชื่อมแทน If</h4>
      <p className="lab-desc">กดสลับ Normal If ↔ Inverted เพื่อดูการตัด "If" และดึงกริยาช่วย Should / Were / Had มาขึ้นต้นประโยค</p>

      <div className="lab-pill-group">
        {EC3_MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${modeId === item.id ? 'active' : ''}`}
            style={pillBtnStyle(modeId === item.id, accent)}
            onClick={() => setModeId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${!inverted ? 'active' : ''}`}
          style={pillBtnStyle(!inverted, PAL.indigo)}
          onClick={() => setInverted(false)}
        >
          {isLink ? 'Unless (= If...not)' : 'Normal If'}
        </button>
        <button
          type="button"
          className={`lab-pill ${inverted ? 'active' : ''}`}
          style={pillBtnStyle(inverted, PAL.emerald)}
          onClick={() => setInverted(true)}
        >
          {isLink ? 'Provided that (= โดยมีเงื่อนไขว่า)' : 'Inverted (ละ If)'}
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Conditional Inversion Transformer">
          <defs>
            <marker id="ec3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={PAL.emerald} />
            </marker>
          </defs>

          {!isLink ? (
            <>
              <rect x="16" y="12" width="132" height="22" rx="11" fill={inverted ? PAL.emerald : PAL.indigo} />
              <text x="82" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
                {inverted ? 'INVERTED (ละ If ✓)' : 'NORMAL IF-CLAUSE'}
              </text>
              <text x="342" y="27" textAnchor="end" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">
                {m.formula}
              </text>

              {/* Animated Word Tiles */}
              <g
                className="svg-spring"
                style={{ opacity: inverted ? 0.25 : 1, transform: inverted ? 'translateY(-6px) scale(0.92)' : 'translateY(0)' }}
              >
                <rect x="18" y="54" width="44" height="36" rx="10" fill={inverted ? 'var(--glass-soft-bg)' : PAL.rose} stroke={PAL.rose} strokeWidth="1.5" />
                <text x="40" y="76" textAnchor="middle" fontSize="12" fontWeight="800" fill={inverted ? 'var(--danger)' : '#ffffff'}>
                  If
                </text>
                {inverted && <line x1="22" y1="72" x2="58" y2="72" stroke={PAL.rose} strokeWidth="2.5" />}
              </g>

              {/* Subject Tile */}
              <g
                className="svg-spring"
                style={{ transform: inverted ? 'translateX(36px)' : 'translateX(0)' }}
              >
                <rect x="68" y="54" width="54" height="36" rx="10" fill={PAL.indigo} />
                <text x="95" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                  {m.subj}
                </text>
              </g>

              {/* Fronting Auxiliary Tile */}
              <g
                className="svg-spring"
                style={{ transform: inverted ? 'translateX(-110px)' : 'translateX(0)' }}
              >
                <rect x="128" y="54" width="76" height="36" rx="10" fill={PAL.emerald} />
                <text x="166" y="76" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
                  {inverted ? m.invAux : m.aux}
                </text>
              </g>

              {/* Remainder Tile */}
              <rect x="16" y="102" width="328" height="32" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.4" />
              <text x="180" y="122" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
                {m.rest}
              </text>

              {inverted && (
                <path d="M 166 48 Q 108 32 56 49" fill="none" stroke={PAL.emerald} strokeWidth="2.2" markerEnd="url(#ec3-arr)" />
              )}

              {/* Bottom Combined Readout inside SVG */}
              <rect x="16" y="142" width="328" height="24" rx="10" fill="var(--glass-soft-bg)" stroke={inverted ? PAL.emerald : 'var(--border)'} strokeWidth="1.3" />
              <text x="180" y="158" textAnchor="middle" fontSize="10.3" fontWeight="700" fill="var(--text)">
                {inverted ? `${m.invAux} ${m.invRest}` : `If ${m.subj} ${m.aux} ${m.rest}`}
              </text>
            </>
          ) : (
            <g className="svg-spring">
              <rect x="18" y="24" width="324" height="58" rx="14" fill={inverted ? PAL.emerald : PAL.indigo} />
              <text x="180" y="45" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff" opacity="0.9">
                {inverted ? 'Provided that / As long as (= โดยมีเงื่อนไขว่า)' : 'Unless (= If ... not / ถ้าไม่)'}
              </text>
              <text x="180" y="67" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
                {inverted ? 'Provided that you study, you will pass.' : 'Unless you study, you will fail.'}
              </text>

              <rect x="18" y="96" width="324" height="32" rx="12" fill="var(--glass-soft-bg)" stroke={PAL.emerald} strokeWidth="1.5" />
              <text x="180" y="116" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--success)">
                {inverted ? '= If you study, you will pass. ✓' : '= If you do NOT study, you will fail. ✓'}
              </text>

              <rect x="18" y="137" width="324" height="26" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.rose} strokeWidth="1.2" />
              <text x="180" y="154" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
                ✗ ห้าม: "Unless you don't study..." (ซ้อนปฏิเสธผิด!)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">Mixed Conditional (3+2) เสริมความจำ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', color: 'var(--primary)' }}>
            If + had + V.3 (อดีต), S + would + V.1 + now/today!
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรจำ:</strong> {m.note}
      </div>
    </div>
  );
}

/* ---------- 12. ec-4: Wish / If only & สำนวนถอย Tense ---------- */
const EC4_ITEMS = [
  {
    id: 'now',
    label: 'Wish ปัจจุบัน',
    formula: 'Wish + S + V.2 / were',
    example: 'I wish I were taller.',
    reality: 'ความจริงตอนนี้: I am short. (Present → V.2/were)',
    fromX: 250,
    toX: 145,
    color: PAL.amber,
    note: 'ปรารถนาขัดความจริงปัจจุบัน ใช้ V.2 / were / could V.1 (ห้าม I wish I am!)',
  },
  {
    id: 'past',
    label: 'Wish อดีต',
    formula: 'Wish + S + had + V.3',
    example: 'I wish I had studied harder.',
    reality: 'ความจริงอดีต: I didn\'t study. (Past → had V.3)',
    fromX: 145,
    toX: 54,
    color: PAL.rose,
    note: 'เสียดายสิ่งที่ผ่านมาแล้วในอดีต ถอยจาก Past Simple เป็น Past Perfect (had + V.3)',
  },
  {
    id: 'annoy',
    label: 'Wish บ่น/อนาคต',
    formula: 'Wish + S + would + V.1',
    example: 'If only it would stop raining!',
    reality: 'รำคาญ/อยากให้สิ่งอื่นหรือคนอื่นเปลี่ยน (ห้าม I wish I would!)',
    fromX: 250,
    toX: 320,
    color: PAL.violet,
    note: 'ใช้ would + V.1 เมื่อประธานต่างกันเท่านั้น! ถ้าประธานเดียวกันให้ใช้ could แทน (I wish I could fly)',
  },
  {
    id: 'time',
    label: "It's high time",
    formula: "It's high time + S + V.2",
    example: "It's high time we went home.",
    reality: 'แปลว่า "ถึงเวลาสมควรแล้วที่..." บังคับถอยเป็น V.2!',
    fromX: 250,
    toX: 145,
    color: PAL.skyDeep,
    note: 'แม้พูดถึงตอนนี้ แต่หลัง It\'s (high/about) time + S ต้องใช้ V.2 เสมอ (ห้าม we go!)',
  },
  {
    id: 'rather',
    label: 'would rather',
    formula: 'S1 + would rather + S2 + V.2',
    example: "I'd rather you stayed home.",
    reality: '2 ประธาน → ถอยเป็น V.2 (ตอนนี้) / had V.3 (อดีต)',
    fromX: 250,
    toX: 145,
    color: PAL.emerald,
    note: 'ระวัง! ถ้า 1 ประธานใช้ V.1 (I\'d rather stay) แต่ถ้า 2 ประธานต้องถอย Tense!',
  },
];

function Ec4Lab({ accent = PAL.sky }) {
  const [idx, setIdx] = useState(0);
  const item = EC4_ITEMS[idx];
  const isForward = item.toX > item.fromX;

  return (
    <div>
      <h4 className="lab-title">หน้าปัดถอย Tense: Wish / If only & Subjunctive</h4>
      <p className="lab-desc">เลื่อนแถบหรือแตะเลือกสำนวนเพื่อดูลูกศรการถอย Tense บนเส้นเวลา Past — Now — Future</p>

      <div className="lab-pill-group">
        {EC4_ITEMS.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className={`lab-pill ${idx === i ? 'active' : ''}`}
            style={pillBtnStyle(idx === i, x.color || accent)}
            onClick={() => setIdx(i)}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>Backshift Dial</span>
          <span style={{ color: item.color }}>{item.formula}</span>
        </div>
        <input
          type="range"
          min="0"
          max={EC4_ITEMS.length - 1}
          step="1"
          value={idx}
          onChange={(e) => setIdx(Number(e.target.value))}
          className="range-input"
          aria-label="Backshift Dial"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Wish Tense Backshift Diagram">
          <defs>
            <marker id="ec4-arr-back" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={item.color} />
            </marker>
          </defs>

          {/* 3-zone Timeline */}
          <line x1="22" y1="84" x2="338" y2="84" stroke="var(--text-muted)" strokeWidth="2.2" />
          {[
            { x: 54, label: 'had V.3', sub: 'PAST PERF' },
            { x: 145, label: 'V.2 / were', sub: 'PAST SIMPLE' },
            { x: 250, label: 'V.1 (จริง)', sub: 'NOW' },
            { x: 320, label: 'would V.1', sub: 'CHANGE' },
          ].map((node) => {
            const activeTarget = node.x === item.toX;
            return (
              <g key={node.sub} className="svg-spring">
                <circle
                  cx={node.x}
                  cy={84}
                  r={activeTarget ? 10 : 6}
                  fill={activeTarget ? item.color : 'var(--glass-soft-bg)'}
                  stroke={activeTarget ? item.color : 'var(--text-muted)'}
                  strokeWidth="2"
                />
                <text x={node.x} y={104} textAnchor="middle" fontSize="9.8" fontWeight={activeTarget ? '800' : '600'} fill={activeTarget ? 'var(--text)' : 'var(--text-muted)'}>
                  {node.label}
                </text>
                <text x={node.x} y={116} textAnchor="middle" fontSize="8" fill="var(--text-muted)">
                  {node.sub}
                </text>
              </g>
            );
          })}

          {/* Curved Backshift Arrow */}
          <path
            d={`M ${item.fromX} 72 Q ${(item.fromX + item.toX) / 2} 18 ${item.toX + (isForward ? -10 : 10)} 70`}
            fill="none"
            stroke={item.color}
            strokeWidth="3.2"
            markerEnd="url(#ec4-arr-back)"
            className="svg-smooth"
          />
          <rect x={(item.fromX + item.toX) / 2 - 44} y="24" width="88" height="20" rx="10" fill={item.color} className="svg-spring" />
          <text x={(item.fromX + item.toX) / 2} y="37.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
            {isForward ? 'บ่นอยากเปลี่ยน' : '← ถอย 1 ขั้น'}
          </text>

          {/* Example Card */}
          <rect x="16" y="126" width="328" height="40" rx="12" fill="var(--glass-soft-bg)" stroke={item.color} strokeWidth="1.6" />
          <text x="180" y="143" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text)">
            {item.example}
          </text>
          <text x="180" y="158" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--text-sub)">
            {item.reality}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สูตร</div>
          <div className="lab-readout-v" style={{ color: item.color, fontSize: '0.86rem' }}>{item.formula}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตัวอย่าง</div>
          <div className="lab-readout-v" style={{ fontSize: '0.86rem' }}>{item.example}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำแม่น:</strong> {item.note}
      </div>
    </div>
  );
}

/* ---------- 13. er-1: Relative Pronouns, Adverbs & Prep + which/whom ---------- */
const ER1_TYPES = [
  {
    id: 'person',
    label: 'Person (คน)',
    antecedent: 'The friend',
    normalPron: 'who / whom',
    normalSent: 'The friend whom I studied with helped me.',
    prepPron: 'with whom',
    prepSent: 'The friend with whom I studied helped me.',
    trap: '✗ with who / with that',
    note: 'คน + บุพบทข้างหน้า ต้องใช้ "whom" เท่านั้น! ห้าม with who หรือ with that',
  },
  {
    id: 'thing',
    label: 'Thing (สิ่งของ)',
    antecedent: 'The bag',
    normalPron: 'which / that',
    normalSent: 'The bag which I kept my keys in is red.',
    prepPron: 'in which',
    prepSent: 'The bag in which I kept my keys is red.',
    trap: '✗ in that',
    note: 'สิ่งของ + บุพบทข้างหน้า ต้องใช้ "which" เท่านั้น! ห้าม in that เด็ดขาด',
  },
  {
    id: 'place',
    label: 'Place (สถานที่)',
    antecedent: 'The hotel',
    normalPron: 'where',
    normalSent: 'The hotel where we stayed was clean.',
    prepPron: 'in which',
    prepSent: 'The hotel in which we stayed was clean.',
    trap: '✗ in that / where we visited',
    note: 'stay in → where / in which (ถ้าเป็นกริยามีกรรมตรงอย่าง "visit" ต้องใช้ which ห้าม where!)',
  },
  {
    id: 'time',
    label: 'Time (เวลา)',
    antecedent: 'The year',
    normalPron: 'when',
    normalSent: 'The year when we first met was 2022.',
    prepPron: 'in which',
    prepSent: 'The year in which we first met was 2022.',
    trap: '✗ in that',
    note: 'when = in/on/at which ต้องตามด้วยประโยคที่มี S + V ครบสมบูรณ์เสมอ',
  },
  {
    id: 'poss',
    label: 'Possession (เจ้าของ)',
    antecedent: 'The friend',
    normalPron: 'whose + N',
    normalSent: 'The friend whose car we rode in smiled.',
    prepPron: 'in whose + N',
    prepSent: 'The friend in whose car we rode smiled.',
    trap: "✗ who's / in that",
    note: 'whose + คำนาม แสดงความเป็นเจ้าของ ใช้ได้ทั้งคนและสิ่งของ (ห้ามสลับกับ who\'s = who is!)',
  },
];

function Er1Lab({ accent = PAL.sky }) {
  const [typeId, setTypeId] = useState('place');
  const [prepFront, setPrepFront] = useState(true);

  const t = ER1_TYPES.find((x) => x.id === typeId) || ER1_TYPES[2];
  const activePron = prepFront ? t.prepPron : t.normalPron;
  const activeSent = prepFront ? t.prepSent : t.normalSent;

  return (
    <div>
      <h4 className="lab-title">สะพานเชื่อม Relative Pronouns & Prep + which/whom</h4>
      <p className="lab-desc">เลือกชนิดคำนามข้างหน้า (Antecedent) แล้วลองเปิดสวิตช์ย้าย Preposition มาวางหน้าตัวเชื่อม</p>

      <div className="lab-pill-group">
        {ER1_TYPES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${typeId === item.id ? 'active' : ''}`}
            style={pillBtnStyle(typeId === item.id, accent)}
            onClick={() => setTypeId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${!prepFront ? 'active' : ''}`}
          style={pillBtnStyle(!prepFront, PAL.indigo)}
          onClick={() => setPrepFront(false)}
        >
          ปกติ (Relative Pronoun / Adverb)
        </button>
        <button
          type="button"
          className={`lab-pill ${prepFront ? 'active' : ''}`}
          style={pillBtnStyle(prepFront, PAL.emerald)}
          onClick={() => setPrepFront(true)}
        >
          Preposition นำหน้า (ทางการ)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Antecedent Connector Bridge">
          <defs>
            <marker id="er1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={prepFront ? PAL.emerald : PAL.indigo} />
            </marker>
          </defs>

          {/* Left: Antecedent */}
          <rect x="16" y="34" width="102" height="50" rx="13" fill={PAL.skyDeep} />
          <text x="67" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff" opacity="0.9">Antecedent</text>
          <text x="67" y="72" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">{t.antecedent}</text>

          {/* Bridge */}
          <line x1="118" y1="59" x2="132" y2="59" stroke={prepFront ? PAL.emerald : PAL.indigo} strokeWidth="2.5" markerEnd="url(#er1-arr)" />
          <rect
            x="136"
            y="30"
            width="98"
            height="58"
            rx="14"
            fill={prepFront ? PAL.emerald : PAL.indigo}
            className="svg-spring"
          />
          <text x="185" y="50" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff" opacity="0.9">
            {prepFront ? 'PREP + PRON' : 'ตัวเชื่อม'}
          </text>
          <text x="185" y="71" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
            {activePron}
          </text>
          <line x1="234" y1="59" x2="248" y2="59" stroke={prepFront ? PAL.emerald : PAL.indigo} strokeWidth="2.5" markerEnd="url(#er1-arr)" />

          {/* Right: Clause */}
          <rect x="252" y="34" width="92" height="50" rx="13" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.6" />
          <text x="298" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">Clause</text>
          <text x="298" y="71" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
            {prepFront ? 'S + V (ไม่มี prep)' : 'S + V'}
          </text>

          {/* Full sentence box */}
          <rect x="16" y="102" width="328" height="34" rx="12" fill="var(--glass-soft-bg)" stroke={prepFront ? PAL.emerald : 'var(--border)'} strokeWidth="1.5" />
          <text x="180" y="123" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
            {activeSent}
          </text>

          {/* Trap warning */}
          <rect x="58" y="143" width="244" height="22" rx="11" fill="var(--glass-soft-bg)" stroke={PAL.rose} strokeWidth="1.2" />
          <text x="180" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
            {t.trap} (ห้ามเด็ดขาด!)
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ประโยคตัวอย่าง ({prepFront ? 'Prep + which/whom' : 'รูปปกติ'})</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)', fontSize: '0.9rem' }}>
            {activeSent}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรระวัง:</strong> {t.note}
      </div>
    </div>
  );
}

/* ---------- 14. er-2: Defining vs Non-defining & Sentential , which ---------- */
const ER2_SCENARIOS = [
  { id: 'trap', label: 'กับดัก ", that"' },
  { id: 'brother', label: 'มีพี่ชายกี่คน?' },
  { id: 'sent', label: 'Sentential ", which"' },
];

function Er2Lab({ accent = PAL.sky }) {
  const [scenario, setScenario] = useState('trap');
  const [commasOn, setCommasOn] = useState(true);
  const [useThat, setUseThat] = useState(true);

  let isValid = true;
  let sentenceLine1 = '';
  let sentenceLine2 = '';
  let badge = '✓ VALID';
  let explanation = '';

  if (scenario === 'trap') {
    if (commasOn && useThat) {
      isValid = false;
      badge = '✗ , that ผิด!';
      sentenceLine1 = 'My car, that I bought,';
      sentenceLine2 = 'is very reliable.';
      explanation = 'เจอคอมมา ( , ... , ) ห้ามใช้ "that" เด็ดขาด! ต้องเปลี่ยนเป็น "which"';
    } else if (commasOn && !useThat) {
      isValid = true;
      badge = '✓ NON-DEFINING';
      sentenceLine1 = 'My car, which I bought,';
      sentenceLine2 = 'is very reliable.';
      explanation = 'ถูกต้อง! มีคอมมาคั่นข้อมูลเสริม และใช้ which (ห้ามละ which ทิ้งด้วย)';
    } else {
      isValid = true;
      badge = '✓ DEFINING';
      sentenceLine1 = `The car ${useThat ? 'that' : 'which'} I bought`;
      sentenceLine2 = 'is very reliable.';
      explanation = 'ไม่มีคอมมา (Defining Clause) ใช้ that หรือ which แทนกันได้ และละตัวเชื่อมได้เมื่อเป็นกรรม!';
    }
  } else if (scenario === 'brother') {
    isValid = true;
    if (commasOn) {
      badge = 'มีพี่ชาย 1 คน!';
      sentenceLine1 = 'My brother, who lives in';
      sentenceLine2 = 'Chiang Mai, is a doctor.';
      explanation = 'มีคอมมา (Non-defining) = ให้ข้อมูลเสริม แปลว่ามีพี่ชาย "เพียงคนเดียว"!';
    } else {
      badge = 'มีพี่ชายหลายคน!';
      sentenceLine1 = 'My brother who lives in';
      sentenceLine2 = 'Chiang Mai is a doctor.';
      explanation = 'ไม่มีคอมมา (Defining) = ชี้เฉพาะเจาะจง แปลว่ามีพี่ชาย "หลายคน" (ระบุว่าคนไหน)!';
    }
  } else {
    // sentential , which
    if (commasOn) {
      isValid = true;
      badge = '✓ ขยายทั้งประโยค';
      sentenceLine1 = 'He passed the exam,';
      sentenceLine2 = 'which surprised everyone.';
      explanation = '", which + V เอกพจน์" อ้างถึงเนื้อความทั้งประโยคข้างหน้า (ห้ามใช้ that/what!)';
    } else {
      isValid = false;
      badge = '✗ ความหมายเพี้ยน!';
      sentenceLine1 = 'He passed the exam';
      sentenceLine2 = 'which surprised everyone.';
      explanation = 'ถ้าเอาคอมมาออก "which" จะขยายแค่คำว่า "exam" แทนที่จะขยาย "การที่เขาสอบผ่าน"!';
    }
  }

  return (
    <div>
      <h4 className="lab-title">สวิตช์คอมมา (, ... ,): Defining vs Non-defining & ", which"</h4>
      <p className="lab-desc">เปิด/ปิดเครื่องหมายคอมมา เพื่อดูความผิดของ ", that" ความหมายจำนวนพี่ชาย และ Sentential ", which"</p>

      <div className="lab-pill-group">
        {ER2_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            className={`lab-pill ${scenario === sc.id ? 'active' : ''}`}
            style={pillBtnStyle(scenario === sc.id, accent)}
            onClick={() => {
              setScenario(sc.id);
              setCommasOn(true);
            }}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${!commasOn ? 'active' : ''}`}
          style={pillBtnStyle(!commasOn, PAL.indigo)}
          onClick={() => setCommasOn(false)}
        >
          คอมมา (, ... ,): OFF
        </button>
        <button
          type="button"
          className={`lab-pill ${commasOn ? 'active' : ''}`}
          style={pillBtnStyle(commasOn, isValid ? PAL.emerald : PAL.rose)}
          onClick={() => setCommasOn(true)}
        >
          คอมมา (, ... ,): ON
        </button>
        {scenario === 'trap' && (
          <button
            type="button"
            className={`lab-pill ${!useThat ? 'active' : ''}`}
            style={pillBtnStyle(!useThat, PAL.emerald)}
            onClick={() => setUseThat((v) => !v)}
          >
            ใช้: {useThat ? 'that' : 'which'}
          </button>
        )}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Comma Toggle Relative Clause">
          <defs>
            <marker id="er2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={PAL.emerald} />
            </marker>
          </defs>

          <rect x="16" y="14" width="328" height="148" rx="16" fill="var(--glass-soft-bg)" stroke={isValid ? PAL.emerald : PAL.rose} strokeWidth="2" />

          <rect x="28" y="26" width="136" height="24" rx="12" fill={isValid ? PAL.emerald : PAL.rose} />
          <text x="96" y="42" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#ffffff">
            {badge}
          </text>
          <text x="330" y="42" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            {commasOn ? 'มีคอมมา ( , )' : 'ไม่มีคอมมา'}
          </text>

          {/* Sentence Render */}
          <text x="180" y="84" textAnchor="middle" fontSize="13.2" fontWeight="800" fill={isValid ? 'var(--text)' : 'var(--danger)'}>
            {!isValid && scenario === 'trap' ? (
              <>
                My car,{' '}
                <tspan fill="var(--danger)" textDecoration="line-through">that</tspan>
                {' '}I bought,
              </>
            ) : (
              sentenceLine1
            )}
          </text>
          <text x="180" y="106" textAnchor="middle" fontSize="13.2" fontWeight="800" fill={isValid ? 'var(--text)' : 'var(--danger)'}>
            {sentenceLine2}
          </text>

          {/* Sentential visual arc showing whole clause reference */}
          {scenario === 'sent' && commasOn && (
            <g className="svg-spring">
              <rect x="88" y="66" width="180" height="24" rx="6" fill="none" stroke={PAL.emerald} strokeWidth="1.5" strokeDasharray="4 2" />
              <path d="M 118 112 Q 70 112 86 80" fill="none" stroke={PAL.emerald} strokeWidth="2.2" markerEnd="url(#er2-arr)" />
            </g>
          )}

          {/* Meaning / Count indicator */}
          <rect x="30" y="122" width="300" height="28" rx="11" fill={isValid ? PAL.skyDeep : PAL.rose} />
          <text x="180" y="140" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
            {scenario === 'brother'
              ? commasOn
                ? '👤 พี่ชายมี 1 คน (ข้อมูลเสริมในคอมมา)'
                : '👥 พี่ชายมีหลายคน (ชี้เฉพาะคนที่อยู่เชียงใหม่)'
              : scenario === 'trap'
                ? isValid
                  ? commasOn
                    ? '✓ Non-defining ใช้ which และห้ามละตัวเชื่อม!'
                    : '✓ Defining ไม่มีคอมมา ใช้ that/which ได้'
                  : 'กดปุ่มเปลี่ยน "that" → "which" เพื่อให้ถูก!'
                : commasOn
                  ? '✓ ลูกศรชี้ขยาย "ทั้งประโยคข้างหน้า" + V เอกพจน์'
                  : '✗ ไม่มีคอมมา → which ไปขยายแค่คำว่า exam!'}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">คำอธิบายความหมาย & ไวยากรณ์</div>
          <div className="lab-readout-v" style={{ color: isValid ? 'var(--success)' : 'var(--danger)', fontSize: '0.88rem' }}>
            {explanation}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กฎเหล็กคอมมา:</strong> เจอคอมมา (<code>, _____</code>) ตัด <strong>that</strong> ทิ้งทันที! และห้ามละ Relative Pronoun ใน Non-defining Clause
      </div>
    </div>
  );
}

/* ---------- 15. er-3: Reduced Relative Clauses ---------- */
const ER3_MODES = [
  {
    id: 'act',
    label: 'Active (V.ing)',
    before: 'The boy',
    cut: 'who is',
    verbFull: 'sitting',
    verbRed: 'sitting',
    after: 'by the window smiled.',
    rule: 'Active (ทำเอง) → ตัด who/which/that (+ be) → V.ing',
    note: 'แม้ประโยคเดิมเป็น "who sits" ก็ลดรูปเป็น "sitting" (V.ing) เสมอ!',
  },
  {
    id: 'pass',
    label: 'Passive (V.3)',
    before: 'The bridge',
    cut: 'which was',
    verbFull: 'built',
    verbRed: 'built',
    after: 'in 1932 is still safe.',
    rule: 'Passive (ถูกทำ) → ตัด who/which/that + be → เหลือ V.3',
    note: 'ระวัง! ประโยคมี Main Verb "is still safe" แล้ว ห้ามใส่ "was built" ซ้อนโดยไม่มี which!',
  },
  {
    id: 'ord',
    label: 'the first / only (to V.1)',
    before: 'She is the first',
    cut: 'who',
    verbFull: 'arrived',
    verbRed: 'to arrive',
    after: 'at the lab.',
    rule: 'มี the first / last / only / ขั้นสูงสุด → ลดเป็น to V.1',
    note: 'ถ้าเป็น Passive หลัง the first/only ให้ใช้ "to be + V.3" (เช่น the only file to be saved)',
  },
];

function Er3Lab({ accent = PAL.sky }) {
  const [modeId, setModeId] = useState('pass');
  const [reduced, setReduced] = useState(true);

  const m = ER3_MODES.find((x) => x.id === modeId) || ER3_MODES[1];

  return (
    <div>
      <h4 className="lab-title">เครื่องย่อรูป Reduced Relative Clauses</h4>
      <p className="lab-desc">เลือกแบบ Active / Passive / the first แล้วสลับ Full Clause ↔ Reduced เพื่อดูตัวที่ถูกขีดฆ่าทิ้ง!</p>

      <div className="lab-pill-group">
        {ER3_MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${modeId === item.id ? 'active' : ''}`}
            style={pillBtnStyle(modeId === item.id, accent)}
            onClick={() => setModeId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${!reduced ? 'active' : ''}`}
          style={pillBtnStyle(!reduced, PAL.indigo)}
          onClick={() => setReduced(false)}
        >
          Full Clause (รูปเต็ม)
        </button>
        <button
          type="button"
          className={`lab-pill ${reduced ? 'active' : ''}`}
          style={pillBtnStyle(reduced, PAL.emerald)}
          onClick={() => setReduced(true)}
        >
          Reduced (ลดรูปแล้ว!)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Reduced Relative Clause Visualizer">
          <defs>
            <marker id="er3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={PAL.emerald} />
            </marker>
          </defs>

          <rect x="16" y="12" width="132" height="22" rx="11" fill={reduced ? PAL.emerald : PAL.indigo} />
          <text x="82" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
            {reduced ? 'REDUCED CLAUSE' : 'FULL CLAUSE'}
          </text>
          <text x="342" y="27" textAnchor="end" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">
            {m.label}
          </text>

          {/* Word Tokens Row */}
          <rect x="14" y="50" width="92" height="38" rx="10" fill={PAL.skyDeep} />
          <text x="60" y="73" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#ffffff">{m.before}</text>

          {/* Cut token (crossed out when reduced) */}
          <g className="svg-spring" style={{ opacity: reduced ? 0.34 : 1 }}>
            <rect x="114" y="50" width="84" height="38" rx="10" fill={reduced ? 'var(--glass-soft-bg)' : PAL.rose} stroke={PAL.rose} strokeWidth="1.6" />
            <text x="156" y="73" textAnchor="middle" fontSize="11.2" fontWeight="800" fill={reduced ? 'var(--danger)' : '#ffffff'}>
              {m.cut}
            </text>
            {reduced && (
              <>
                <line x1="118" y1="56" x2="194" y2="82" stroke={PAL.rose} strokeWidth="2.8" />
                <line x1="194" y1="56" x2="118" y2="82" stroke={PAL.rose} strokeWidth="2.8" />
              </>
            )}
          </g>

          {/* Verb morph token */}
          <rect x="206" y="50" width="76" height="38" rx="10" fill={reduced ? PAL.emerald : PAL.amber} className="svg-spring" />
          <text x="244" y="73" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
            {reduced ? m.verbRed : m.verbFull}
          </text>

          <rect x="288" y="50" width="58" height="38" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="317" y="73" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">...</text>

          <line x1="180" y1="92" x2="180" y2="110" stroke={PAL.emerald} strokeWidth="2.2" markerEnd="url(#er3-arr)" />

          {/* Result Sentence Box */}
          <rect x="16" y="114" width="328" height="46" rx="13" fill="var(--glass-soft-bg)" stroke={reduced ? PAL.emerald : 'var(--border)'} strokeWidth="1.6" />
          <text x="180" y="135" textAnchor="middle" fontSize="11.2" fontWeight="800" fill="var(--text)">
            {m.before} {reduced ? m.verbRed : `${m.cut} ${m.verbFull}`} {m.after}
          </text>
          <text x="180" y="151" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={reduced ? 'var(--success)' : 'var(--text-sub)'}>
            {reduced ? `ตัด "${m.cut}" ออก เหลือรูป ${m.verbRed} ✓` : 'ประโยคเต็มยังมี Relative Pronoun เป็นประธาน'}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">สูตรลดรูป</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)', fontSize: '0.88rem' }}>{m.rule}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรจำ:</strong> {m.note}
      </div>
    </div>
  );
}

/* ---------- 16. er-4: Connectors & Structures (+Clause vs +Noun/V.ing) ---------- */
const ER4_CATS = {
  contrast: {
    label: 'Contrast (ขัดแย้ง)',
    clauseText: 'it rained heavily',
    nounText: 'the heavy rain',
    items: [
      { id: 'although', label: 'Although', kind: 'clause', validWord: true, display: 'Although', rule: 'Although / Even though + S + V' },
      { id: 'despite', label: 'Despite ✓', kind: 'noun', validWord: true, display: 'Despite', rule: 'Despite / In spite of + Noun / V.ing (ไม่มี of!)' },
      { id: 'despite-of', label: 'Despite of', kind: 'never', validWord: false, display: 'Despite of', rule: '✗ ผิด 100%! ห้ามใส่ "of" หลัง Despite (ต้อง Despite หรือ In spite of)' },
      { id: 'however', label: 'However', kind: 'trans', validWord: true, display: '; however,', rule: 'Transition ข้ามประโยค: . / ; however, + S + V' },
    ],
  },
  cause: {
    label: 'Cause (เหตุผล)',
    clauseText: 'the fog was thick',
    nounText: 'the thick fog',
    items: [
      { id: 'because', label: 'Because', kind: 'clause', validWord: true, display: 'Because', rule: 'Because / Since / As + S + V' },
      { id: 'because-of', label: 'Because of', kind: 'noun', validWord: true, display: 'Because of', rule: 'Because of / Due to / Owing to + Noun / V.ing' },
      { id: 'due-to', label: 'Due to', kind: 'noun', validWord: true, display: 'Due to', rule: 'Due to + Noun / V.ing (ห้ามตามด้วย S + V)' },
    ],
  },
  result: {
    label: 'Result (ผลลัพธ์)',
    clauseText: 'we stayed indoors',
    nounText: 'staying indoors',
    items: [
      { id: 'so', label: ', so', kind: 'clause', validWord: true, display: ', so', rule: 'Coordinating Conj: , so + S + V' },
      { id: 'therefore', label: '; therefore,', kind: 'trans', validWord: true, display: '; therefore,', rule: 'Transition: . / ; therefore, + S + V' },
    ],
  },
};

function Er4Lab({ accent = PAL.sky }) {
  const [catId, setCatId] = useState('contrast');
  const [connId, setConnId] = useState('despite');
  const [slot, setSlot] = useState('noun'); // 'clause' | 'noun'

  const cat = ER4_CATS[catId];
  const conn = cat.items.find((x) => x.id === connId) || cat.items[0];
  const slotText = slot === 'clause' ? cat.clauseText : cat.nounText;

  const isMatch =
    conn.validWord &&
    ((conn.kind === 'clause' && slot === 'clause') ||
      (conn.kind === 'trans' && slot === 'clause') ||
      (conn.kind === 'noun' && slot === 'noun'));

  const reason = !conn.validWord
    ? 'ห้ามเขียน "Despite of" เด็ดขาด! ต้องตัด "of" ทิ้งเป็น "Despite"'
    : isMatch
      ? conn.kind === 'trans'
        ? `ใช้ถูก! มี ; คั่นหน้า และ , หลัง "${conn.label.toLowerCase()}" + S + V`
        : 'โครงสร้างตรงคู่ 100%!'
      : conn.kind === 'noun'
        ? `ผิด! "${conn.label}" เป็น Preposition ต้องตามด้วย Noun / V.ing เท่านั้น`
        : `ผิด! "${conn.label}" ต้องตามด้วย Clause (S + V) ห้ามตามด้วย Noun เดี่ยวๆ`;

  const exampleLine =
    conn.id === 'however'
      ? `It rained heavily; however, ${slot === 'clause' ? 'we kept going.' : `${slotText}.`}`
      : conn.kind === 'trans'
        ? `It rained${conn.display} ${slotText}.`
        : catId === 'result'
          ? `It rained${conn.display} ${slotText}.`
          : catId === 'cause'
            ? `The flight was delayed ${conn.display.toLowerCase()} ${slotText}.`
            : `${conn.display} ${slotText}, we kept going.`;

  return (
    <div>
      <h4 className="lab-title">ตัวตรวจโครงสร้าง Connectors (+Clause vs +Noun/V.ing)</h4>
      <p className="lab-desc">เลือกกลุ่มความหมาย ตัวเชื่อม และส่วนที่ตามหลัง เพื่อตรวจสอบว่าเข้าคู่ไวยากรณ์กันหรือไม่!</p>

      <div className="lab-pill-group">
        {Object.entries(ER4_CATS).map(([k, val]) => (
          <button
            key={k}
            type="button"
            className={`lab-pill ${catId === k ? 'active' : ''}`}
            style={pillBtnStyle(catId === k, accent)}
            onClick={() => {
              setCatId(k);
              setConnId(val.items[0].id);
            }}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        {cat.items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lab-pill ${conn.id === item.id ? 'active' : ''}`}
            style={pillBtnStyle(conn.id === item.id, item.validWord ? PAL.indigo : PAL.rose)}
            onClick={() => setConnId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${slot === 'clause' ? 'active' : ''}`}
          style={pillBtnStyle(slot === 'clause', PAL.skyDeep)}
          onClick={() => setSlot('clause')}
        >
          ตามด้วย Clause (S + V)
        </button>
        <button
          type="button"
          className={`lab-pill ${slot === 'noun' ? 'active' : ''}`}
          style={pillBtnStyle(slot === 'noun', PAL.emerald)}
          onClick={() => setSlot('noun')}
        >
          ตามด้วย Noun / V.ing
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg" role="img" aria-label="Connector Grammar Compatibility">
          <defs>
            <marker id="er4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={isMatch ? PAL.emerald : PAL.rose} />
            </marker>
          </defs>

          {/* Left block: Connector */}
          <rect x="16" y="34" width="132" height="58" rx="14" fill={conn.validWord ? PAL.indigo : PAL.rose} />
          <text x="82" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff" opacity="0.9">
            {!conn.validWord ? 'INVALID WORD!' : conn.kind === 'noun' ? 'Preposition' : conn.kind === 'trans' ? 'Transition' : 'Conjunction'}
          </text>
          <text x="82" y="75" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">
            {conn.display}
          </text>

          {/* Lock / Mismatch Indicator */}
          <line
            x1="150"
            y1="63"
            x2="206"
            y2="63"
            stroke={isMatch ? PAL.emerald : PAL.rose}
            strokeWidth="3"
            strokeDasharray={isMatch ? undefined : '5 3'}
            markerEnd="url(#er4-arr)"
          />
          <circle cx="178" cy="63" r="13" fill={isMatch ? PAL.emerald : PAL.rose} className="svg-spring" />
          <text x="178" y="68" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">
            {isMatch ? '✓' : '✗'}
          </text>

          {/* Right block: Follow-up slot */}
          <rect x="212" y="34" width="132" height="58" rx="14" fill={isMatch ? PAL.emerald : 'var(--glass-soft-bg)'} stroke={isMatch ? PAL.emerald : PAL.rose} strokeWidth="2" />
          <text x="278" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={isMatch ? '#ffffff' : 'var(--text-muted)'}>
            {slot === 'clause' ? 'Clause (S + V)' : 'Noun / V.ing'}
          </text>
          <text x="278" y="74" textAnchor="middle" fontSize="10.8" fontWeight="800" fill={isMatch ? '#ffffff' : 'var(--text)'}>
            {slotText}
          </text>

          {/* Sentence Output */}
          <rect x="16" y="108" width="328" height="52" rx="13" fill="var(--glass-soft-bg)" stroke={isMatch ? PAL.emerald : PAL.rose} strokeWidth="1.6" />
          <text
            x="180"
            y="129"
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="800"
            fill={isMatch ? 'var(--text)' : 'var(--danger)'}
            textDecoration={isMatch ? undefined : 'line-through'}
          >
            {exampleLine}
          </text>
          <text x="180" y="148" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={isMatch ? 'var(--success)' : 'var(--danger)'}>
            {reason}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">กฎโครงสร้างของ "{conn.label}"</div>
          <div className="lab-readout-v" style={{ color: isMatch ? 'var(--success)' : 'var(--danger)', fontSize: '0.88rem' }}>
            {conn.rule}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>3 กับดักห้ามพลาด:</strong> (1) ห้าม <strong>Despite of</strong> (ใช้ Despite เฉยๆ หรือ In spite of) (2) ห้ามใช้ <strong>Although ... but ...</strong> ซ้อนกัน (3) Transition (<code>however, therefore</code>) ต้องมี <code>.</code> หรือ <code>;</code> ข้างหน้า!
      </div>
    </div>
  );
}

/* =========================================================
   Export Registry & Switcher
   ========================================================= */
export const ENGLISH_LESSON_LABS = {
  'et-1': Et1Lab,
  'et-2': Et2Lab,
  'et-3': Et3Lab,
  'et-4': Et4Lab,
  'ep-1': Ep1Lab,
  'ep-2': Ep2Lab,
  'ep-3': Ep3Lab,
  'ep-4': Ep4Lab,
  'ec-1': Ec1Lab,
  'ec-2': Ec2Lab,
  'ec-3': Ec3Lab,
  'ec-4': Ec4Lab,
  'er-1': Er1Lab,
  'er-2': Er2Lab,
  'er-3': Er3Lab,
  'er-4': Er4Lab,
};

export default function EnglishLessonLabSwitch({ lessonId, accent }) {
  const LabComp = ENGLISH_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
