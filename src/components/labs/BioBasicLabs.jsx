import React, { useState } from 'react';

// 1. Thai 4 Skills Interactive Lab (ฟัง-พูด-อ่าน-เขียน)
export function ThaiCommLab() {
  const [skill, setSkill] = useState('read'); // read | listen | speak | write
  const [pickedSentence, setPickedSentence] = useState(null);
  const [pickedListen, setPickedListen] = useState(null);
  const [pickedSpeak, setPickedSpeak] = useState(null);
  const [pickedWrite, setPickedWrite] = useState(null);

  const sentences = [
    {
      id: 0,
      text: 'การนอนหลับอย่างเพียงพอส่งผลดีต่อความจำและสมาธิในการเรียนของวัยรุ่นอย่างชัดเจน',
      isMain: true,
      note: 'ถูกต้อง! นี่คือ "ใจความสำคัญ" เพราะครอบคลุมประเด็นหลักของทั้งย่อหน้า',
    },
    {
      id: 1,
      text: 'เช่น งานวิจัยพบว่านักเรียนที่นอนครบ 8 ชั่วโมงทำข้อสอบวิเคราะห์ได้แม่นยำขึ้น 20%',
      isMain: false,
      note: 'ประโยคนี้ขึ้นต้นด้วย "เช่น..." เป็น "พลความ" (ยกตัวอย่างขยายความ)',
    },
    {
      id: 2,
      text: 'นอกจากนี้การงดเล่นมือถือก่อนนอน 30 นาทียังช่วยให้หลับสนิทเร็วขึ้นอีกด้วย',
      isMain: false,
      note: 'ขึ้นต้นด้วย "นอกจากนี้..." เป็น "พลความ" (ส่วนเสริมรายละเอียด)',
    },
  ];

  const listenChoices = [
    { id: 0, label: 'ข้อเท็จจริงล้วน 100%', ok: false, msg: 'ยังไม่ใช่ — มีคำกล่าวอ้างเกินจริงและไม่มีหลักฐานรองรับ' },
    { id: 1, label: 'ชวนเชื่อ + กดดันทางสังคม', ok: true, msg: 'เป๊ะ! ใช้คำว่า "สูตรลับ" + "ใครไม่ใช้ถือว่าเชย" เร่งให้เชื่อโดยไม่ตรวจหลักฐาน' },
    { id: 2, label: 'รายงานวิชาการเชิงกลาง', ok: false, msg: 'ไม่ใช่ — น้ำเสียงเร่งเร้าและชี้ชวนให้ซื้อชัดเจน' },
  ];

  const speakItems = [
    { id: 0, label: 'น้ำเสียงหนัก-เบา & สบตาผู้ฟัง', type: 'อวจนภาษา (Non-verbal)', ok: true },
    { id: 1, label: 'ข้อความในสไลด์ & คำพูด', type: 'วจนภาษา (Verbal)', ok: false },
    { id: 2, label: 'จังหวะเว้นวรรค & ท่าทางมือ', type: 'อวจนภาษา (Non-verbal)', ok: true },
  ];

  const writeFixes = [
    { id: 0, label: 'ขาดเอกภาพ (Unity)', ok: true, msg: 'ถูกต้อง! ประโยคขายรองเท้าหลุดออกจากประเด็น "การอ่านหนังสือ" ทำให้ย่อหน้าไม่ได้มีใจความเดียว' },
    { id: 1, label: 'ขาดสัทพจน์', ok: false, msg: 'สัทพจน์คือภาพพจน์เลียนเสียง ไม่ใช่คุณสมบัติของย่อหน้า' },
    { id: 2, label: 'ผิดหลักย่อความ', ok: false, msg: 'โจทย์นี้เป็นย่อหน้าความเรียงที่มีประโยคนอกเรื่อง จึงบกพร่องเรื่องเอกภาพ' },
  ];

  return (
    <div>
      <h3 className="lab-title">ห้องฝึก 4 ทักษะ ฟัง-พูด-อ่าน-เขียน</h3>
      <p className="lab-desc">เลือกทักษะแล้วลองแตะวิเคราะห์โจทย์สั้นๆ พร้อมเฉลยเหตุผลทันที</p>

      <div className="lab-pill-group">
        {[
          { id: 'read', label: '📖 อ่านจับใจความ' },
          { id: 'listen', label: '🎧 ฟังมีวิจารณญาณ' },
          { id: 'speak', label: '🎤 วจน/อวจนภาษา' },
          { id: 'write', label: '✍️ ตรวจงานเขียน' },
        ].map((t) => (
          <button
            key={t.id}
            className={`lab-pill ${skill === t.id ? 'active' : ''}`}
            onClick={() => setSkill(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {skill === 'read' && (
        <div className="lab-canvas-box" style={{ padding: 12, textAlign: 'left' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 8 }}>
            แตะเลือกประโยคที่เป็น "ใจความสำคัญ" ของย่อหน้านี้:
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {sentences.map((s) => {
              const chosen = pickedSentence === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setPickedSentence(s.id)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 14,
                    border: `1.5px solid ${
                      chosen ? (s.isMain ? 'var(--success)' : 'var(--danger)') : 'var(--border)'
                    }`,
                    background: chosen
                      ? s.isMain
                        ? 'var(--success-soft)'
                        : 'var(--danger-soft)'
                      : 'var(--bg-elev)',
                    color: 'var(--text)',
                    fontSize: '0.84rem',
                    lineHeight: 1.5,
                    transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transform: chosen ? 'scale(1.01)' : 'scale(1)',
                  }}
                >
                  {s.text}
                </button>
              );
            })}
          </div>
          {pickedSentence !== null && (
            <div
              className="lab-readout"
              style={{
                marginTop: 10,
                borderColor: sentences[pickedSentence].isMain ? 'var(--success)' : 'var(--warning)',
              }}
            >
              <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
                {sentences[pickedSentence].note}
              </div>
            </div>
          )}
        </div>
      )}

      {skill === 'listen' && (
        <div className="lab-canvas-box" style={{ padding: 12, textAlign: 'left' }}>
          <div style={{ fontSize: '0.84rem', marginBottom: 10, lineHeight: 1.55 }}>
            <b>คลิปโฆษณา:</b> "เซรั่มสูตรลับจากยุโรป ผิวใสใน 48 ชม.! ดาราดังใช้ทุกคน ใครไม่ใช้ถือว่าตกเทรนด์"
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {listenChoices.map((c) => (
              <button
                key={c.id}
                className={`lab-pill ${pickedListen === c.id ? 'active' : ''}`}
                style={{ textAlign: 'left', padding: '10px 12px', borderRadius: 14 }}
                onClick={() => setPickedListen(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          {pickedListen !== null && (
            <div className="lab-readout" style={{ marginTop: 10 }}>
              <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
                {listenChoices[pickedListen].msg}
              </div>
            </div>
          )}
        </div>
      )}

      {skill === 'speak' && (
        <div className="lab-canvas-box" style={{ padding: 12, textAlign: 'left' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 8 }}>
            แตะเช็กแต่ละองค์ประกอบว่าเป็น "วจนภาษา" หรือ "อวจนภาษา":
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {speakItems.map((it) => (
              <button
                key={it.id}
                className={`lab-pill ${pickedSpeak === it.id ? 'active' : ''}`}
                style={{ textAlign: 'left', padding: '10px 12px', borderRadius: 14 }}
                onClick={() => setPickedSpeak(it.id)}
              >
                {it.label}
              </button>
            ))}
          </div>
          {pickedSpeak !== null && (
            <div className="lab-readout" style={{ marginTop: 10 }}>
              <div className="lab-readout-k">ประเภทการสื่อสาร</div>
              <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>
                {speakItems[pickedSpeak].type}
              </div>
            </div>
          )}
        </div>
      )}

      {skill === 'write' && (
        <div className="lab-canvas-box" style={{ padding: 12, textAlign: 'left' }}>
          <div style={{ fontSize: '0.84rem', marginBottom: 10, lineHeight: 1.55 }}>
            <b>ย่อหน้าตัวอย่าง:</b> "การอ่านหนังสือวันละ 30 นาทีช่วยเพิ่มคลังคำศัพท์และฝึกสมาธิได้มาก นอกจากนี้รองเท้าวิ่งรุ่นใหม่ที่ห้างก็กำลังลดราคา 50% ด้วย" — ย่อหน้านี้บกพร่องด้านใด?
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {writeFixes.map((w) => (
              <button
                key={w.id}
                className={`lab-pill ${pickedWrite === w.id ? 'active' : ''}`}
                style={{ textAlign: 'left', padding: '10px 12px', borderRadius: 14 }}
                onClick={() => setPickedWrite(w.id)}
              >
                {w.label}
              </button>
            ))}
          </div>
          {pickedWrite !== null && (
            <div className="lab-readout" style={{ marginTop: 10 }}>
              <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
                {writeFixes[pickedWrite].msg}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// 2. Bio Basic Ch.1: Osmosis & Cell Tonicity Lab (Smooth Spring Scale!)
export function BioBasicCellLab() {
  const [extSolute, setExtSolute] = useState(0.9); // % NaCl (0.0 to 3.0; 0.9 = Isotonic)
  const [cellType, setCellType] = useState('animal'); // animal | plant

  const state =
    extSolute < 0.7
      ? 'hypo'
      : extSolute > 1.1
      ? 'hyper'
      : 'iso';

  const animalScale = state === 'hypo' ? 1.28 : state === 'hyper' ? 0.68 : 1.0;
  const plantInnerScale = state === 'hypo' ? 1.06 : state === 'hyper' ? 0.66 : 0.94;

  const labelMap = {
    hypo: {
      name: 'Hypotonic (สารละลายเจือจางกว่าในเซลล์)',
      flow: 'น้ำออสโมซิสเข้าเซลล์ →',
      result: cellType === 'animal' ? 'เซลล์เม็ดเลือดแดงบวมและแตก (Hemolysis)!' : 'เซลล์พืชเต่งตึง (ไม่แตกเพราะมีผนังเซลล์)',
      color: '#3B82F6',
    },
    iso: {
      name: 'Isotonic (ความเข้มข้นสมดุล ~0.9% NaCl)',
      flow: 'น้ำเข้า-ออกสมดุล ⇄',
      result: cellType === 'animal' ? 'เซลล์เม็ดเลือดแดงรูปร่างปกติ' : 'เซลล์พืชสมดุลปกติ',
      color: '#10B981',
    },
    hyper: {
      name: 'Hypertonic (สารละลายเข้มข้นกว่าในเซลล์)',
      flow: '← น้ำออสโมซิสออกจากเซลล์',
      result: cellType === 'animal' ? 'เซลล์เม็ดเลือดแดงหดเหี่ยว!' : 'เยื่อหุ้มเซลล์หดแยกจากผนังเซลล์ (Plasmolysis)',
      color: '#F59E0B',
    },
  }[state];

  return (
    <div>
      <h3 className="lab-title">ห้องทดลองออสโมซิสและเซลล์ใน 3 สารละลาย</h3>
      <p className="lab-desc">ปรับความเข้มข้นน้ำเกลือภายนอกแล้วดูการพอง-เหี่ยวของเซลล์แบบลื่นๆ</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${cellType === 'animal' ? 'active' : ''}`} onClick={() => setCellType('animal')}>
          🩸 เซลล์สัตว์ (เม็ดเลือดแดง)
        </button>
        <button className={`lab-pill ${cellType === 'plant' ? 'active' : ''}`} onClick={() => setCellType('plant')}>
          🌱 เซลล์พืช (มีผนังเซลล์)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 320 170" className="lab-svg">
          <rect
            x="16"
            y="14"
            width="288"
            height="142"
            rx="22"
            fill={state === 'hypo' ? 'rgba(59,130,246,0.14)' : state === 'hyper' ? 'rgba(245,158,11,0.16)' : 'rgba(16,185,129,0.12)'}
            stroke={labelMap.color}
            strokeWidth="2"
          />
          {cellType === 'animal' ? (
            <g
              style={{
                transform: `translate(160px, 85px) scale(${animalScale})`,
                transition: 'transform 0.48s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              <circle
                cx="0"
                cy="0"
                r="40"
                fill="rgba(239, 68, 68, 0.78)"
                stroke={state === 'hypo' ? '#FCA5A5' : '#DC2626'}
                strokeWidth={state === 'hypo' ? '3' : '2.5'}
                strokeDasharray={state === 'hypo' ? '7 4' : 'none'}
              />
              <ellipse cx="0" cy="0" rx="18" ry="12" fill="rgba(185, 28, 28, 0.45)" />
            </g>
          ) : (
            <g transform="translate(160, 85)">
              <rect x="-56" y="-44" width="112" height="88" rx="18" fill="none" stroke="#059669" strokeWidth="5" />
              <g
                style={{
                  transform: `scale(${plantInnerScale})`,
                  transition: 'transform 0.48s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <rect x="-48" y="-36" width="96" height="72" rx="14" fill="rgba(16, 185, 129, 0.55)" stroke="#047857" strokeWidth="2" />
                <ellipse cx="0" cy="0" rx="28" ry="18" fill="rgba(59, 130, 246, 0.45)" />
              </g>
            </g>
          )}
          <text x="160" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill={labelMap.color}>
            {labelMap.flow}
          </text>
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ความเข้มข้นน้ำเกลือภายนอก (% NaCl)</span>
          <span style={{ color: labelMap.color }}>{extSolute.toFixed(1)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="3"
          step="0.1"
          value={extSolute}
          onChange={(e) => setExtSolute(+e.target.value)}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ชนิดสารละลาย</div>
          <div className="lab-readout-v" style={{ color: labelMap.color, fontSize: '0.84rem' }}>{labelMap.name}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลที่เกิดกับเซลล์</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>{labelMap.result}</div>
        </div>
      </div>
    </div>
  );
}

// 3. Bio Basic Ch.2: Homeostasis & Immunity Simulator
export function BioBasicHomeoLab() {
  const [scenario, setScenario] = useState('dehydrate');

  const scenarios = {
    dehydrate: {
      title: '🏃 เสียเหงื่อ/ขาดน้ำ',
      organ: 'ไฮโพทาลามัส + ต่อมใต้สมอง + ไต',
      signal: 'ฮอร์โมน ADH เพิ่มสูงขึ้น',
      effect: 'ท่อหน่วยไตดูดน้ำกลับมากขึ้น → ปัสสาวะน้อยและสีเข้ม',
      badge: 'ADH ↑ • ดูดกลับน้ำ ↑',
      color: '#F59E0B',
    },
    hydrate: {
      title: '💧 ดื่มน้ำมากเกินพอ',
      organ: 'ไฮโพทาลามัส + ไต',
      signal: 'ฮอร์โมน ADH ลดต่ำลง',
      effect: 'ท่อหน่วยไตดูดน้ำกลับน้อยลง → ปัสสาวะมากและจาง',
      badge: 'ADH ↓ • ขับน้ำออก ↑',
      color: '#3B82F6',
    },
    hot: {
      title: '☀️ อากาศร้อนจัด',
      organ: 'ไฮโพทาลามัส + ผิวหนัง',
      signal: 'หลอดเลือดฝอยผิวหนังขยายตัว',
      effect: 'เลือดพาความร้อนมาระบายที่ผิว + ต่อมเหงื่อหลั่งเหงื่อ',
      badge: 'หลอดเลือดขยาย • เหงื่อออก',
      color: '#EF4444',
    },
    vaccine: {
      title: '💉 ฉีดวัคซีน (Active)',
      organ: 'B-cell & Helper T-cell',
      signal: 'กระตุ้นสร้างแอนติบอดี + Memory cell',
      effect: 'ภูมิคุ้มกันขึ้นช้าแต่อยู่นาน เจอเชื้อจริงครั้งหน้าตอบสนองไวมาก',
      badge: 'Active Immunity (อยู่นาน)',
      color: '#10B981',
    },
    serum: {
      title: '🐍 ฉีดเซรุ่ม (Passive)',
      organ: 'แอนติบอดีสำเร็จรูป',
      signal: 'จับลบล้างพิษ/แอนติเจนทันที',
      effect: 'ออกฤทธิ์ทันทีช่วยชีวิตฉุกเฉิน แต่ไม่เกิด Memory cell จึงอยู่สั้น',
      badge: 'Passive Immunity (ทันใจ)',
      color: '#8B5CF6',
    },
  };

  const cur = scenarios[scenario];

  return (
    <div>
      <h3 className="lab-title">เครื่องจำลองดุลยภาพร่างกาย & ภูมิคุ้มกัน</h3>
      <p className="lab-desc">เลือกสถานการณ์แล้วดูการตอบสนองของสมอง ไต ผิวหนัง และเม็ดเลือดขาว</p>

      <div className="lab-pill-group">
        {Object.entries(scenarios).map(([k, v]) => (
          <button
            key={k}
            className={`lab-pill ${scenario === k ? 'active' : ''}`}
            onClick={() => setScenario(k)}
          >
            {v.title}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box" style={{ padding: 14, textAlign: 'left' }}>
        <div
          className="chip"
          style={{
            background: `${cur.color}22`,
            color: cur.color,
            marginBottom: 10,
          }}
        >
          {cur.badge}
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          <div className="lab-readout">
            <div className="lab-readout-k">อวัยวะ/เซลล์หลักที่ทำงาน</div>
            <div className="lab-readout-v">{cur.organ}</div>
          </div>
          <div className="lab-readout">
            <div className="lab-readout-k">กลไกสั่งการ</div>
            <div className="lab-readout-v" style={{ color: cur.color }}>{cur.signal}</div>
          </div>
          <div className="lab-readout">
            <div className="lab-readout-k">ผลลัพธ์ต่อร่างกาย</div>
            <div className="lab-readout-v" style={{ fontSize: '0.86rem' }}>{cur.effect}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. Bio Basic Ch.3: Photosynthesis Saturation & Plant Hormone Lab
export function BioBasicPlantLab() {
  const [light, setLight] = useState(55);
  const [co2, setCo2] = useState(60);
  const [hormone, setHormone] = useState('auxin');

  const rawRate = Math.min(light * 1.15, co2 * 1.1, 88);
  const rate = Math.round(rawRate);
  const limitedBy = light * 1.15 > co2 * 1.1 ? 'ความเข้มข้น CO₂ (ถึงจุดอิ่มตัวแสงแล้ว)' : 'ความเข้มแสง';

  const hormones = {
    auxin: { name: 'ออกซิน (Auxin)', bend: 24, effect: 'หนีไปด้านมืด → ยอดโค้งเข้าหาแสง + เร่งรากกิ่งปักชำ' },
    cyto: { name: 'ไซโทไคนิน', bend: 0, effect: 'กระตุ้นแบ่งเซลล์ + แตกตาข้างเป็นพุ่ม + ชะลอใบแก่' },
    ga: { name: 'จิบเบอเรลลิน (GA)', bend: 0, effect: 'ยืดปล้องลำต้น + กระตุ้นงอกเมล็ด + องุ่นไร้เมล็ดลูกโต' },
    eth: { name: 'เอทิลีน (แก๊ส)', bend: 0, effect: 'แก๊สเร่งการสุกของผลไม้ + เร่งการหลุดร่วงของใบ/ดอก' },
    aba: { name: 'กรดแอบไซซิก (ABA)', bend: -6, effect: 'สั่งปิดปากใบตอนแล้ง + ยับยั้งการงอกเมล็ด (พักตัว)' },
  };

  const h = hormones[hormone];

  return (
    <div>
      <h3 className="lab-title">ห้องทดลองสังเคราะห์ด้วยแสง & ฮอร์โมนพืช</h3>
      <p className="lab-desc">ปรับความเข้มแสงและ CO₂ ดูจุดอิ่มตัวแสง พร้อมทดสอบผลของฮอร์โมน 5 ชนิด</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>☀️ แสง</span><span>{light}%</span></div>
          <input type="range" min="10" max="100" value={light} onChange={(e) => setLight(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>🌫️ CO₂</span><span>{co2}%</span></div>
          <input type="range" min="10" max="100" value={co2} onChange={(e) => setCo2(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid" style={{ marginBottom: 10 }}>
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราการสังเคราะห์ด้วยแสง</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{rate}% (ปล่อย O₂ จากน้ำ)</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ปัจจัยจำกัดตอนนี้</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>{limitedBy}</div>
        </div>
      </div>

      <div className="lab-pill-group">
        {Object.entries(hormones).map(([k, v]) => (
          <button key={k} className={`lab-pill ${hormone === k ? 'active' : ''}`} onClick={() => setHormone(k)}>
            {v.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box" style={{ padding: 12 }}>
        <svg viewBox="0 0 320 110" className="lab-svg">
          <circle cx="278" cy="24" r="14" fill="#FBBF24" opacity="0.9" />
          <rect x="130" y="84" width="60" height="20" rx="6" fill="#92400E" opacity="0.7" />
          <g
            style={{
              transformOrigin: '160px 84px',
              transform: `rotate(${h.bend}deg) scaleY(${hormone === 'ga' ? 1.24 : 1})`,
              transition: 'transform 0.48s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <line x1="160" y1="84" x2="160" y2="28" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="145" cy="48" rx="14" ry="7" fill="#34D399" transform="rotate(-22 145 48)" />
            <ellipse cx="175" cy="42" rx="14" ry="7" fill="#10B981" transform="rotate(22 175 42)" />
            {hormone === 'eth' && <circle cx="178" cy="56" r="7" fill="#F59E0B" />}
          </g>
        </svg>
        <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text)', marginTop: 4 }}>
          {h.name}: <span style={{ fontWeight: 500, color: 'var(--text-sub)' }}>{h.effect}</span>
        </div>
      </div>
    </div>
  );
}

// 5. Bio Basic Ch.4: Natural Selection Simulator (Peppered Moth)
export function BioBasicGeneLab() {
  const [soot, setSoot] = useState(75); // % dark soot on trees

  const darkSurvival = Math.round(20 + soot * 0.72);
  const lightSurvival = Math.round(92 - soot * 0.72);
  const total = darkSurvival + lightSurvival;
  const darkPct = Math.round((darkSurvival / total) * 100);
  const lightPct = 100 - darkPct;

  return (
    <div>
      <h3 className="lab-title">จำลองการคัดเลือกโดยธรรมชาติ (ผีเสื้อกลางคืน)</h3>
      <p className="lab-desc">ปรับระดับเขม่าควันบนเปลือกไม้ แล้วดูสัดส่วนประชากรผีเสื้อสีอ่อน vs สีเข้มในรุ่นถัดไป</p>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ระดับเขม่าควันบนต้นไม้ (ความเข้มเปลือกไม้)</span>
          <span style={{ color: 'var(--primary)' }}>{soot}%</span>
        </div>
        <input type="range" min="0" max="100" value={soot} onChange={(e) => setSoot(+e.target.value)} className="range-input" />
      </div>

      <div
        className="lab-canvas-box"
        style={{
          padding: 14,
          background: `rgba(${Math.round(230 - soot * 1.9)}, ${Math.round(235 - soot * 1.9)}, ${Math.round(238 - soot * 1.9)}, 0.45)`,
          transition: 'background-color 0.35s ease',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', gap: 12 }}>
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: '1.8rem',
                transform: `scale(${0.75 + (lightPct / 100) * 0.65})`,
                transition: 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              🦋
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>สีอ่อน: {lightPct}%</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: '1.8rem',
                filter: 'brightness(0.28) contrast(1.4)',
                transform: `scale(${0.75 + (darkPct / 100) * 0.65})`,
                transition: 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              🦋
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>สีเข้ม: {darkPct}%</div>
          </div>
        </div>
      </div>

      <div className="lab-readout">
        <div className="lab-readout-k">ข้อสรุปตามทฤษฎีดาร์วิน</div>
        <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
          {soot >= 60
            ? 'ต้นไม้สีเข้ม → ผีเสื้อสีเข้มพรางตัวดีกว่า รอดจากนกและสืบพันธุ์ถ่ายทอดยีนได้มากกว่า!'
            : soot <= 35
            ? 'ต้นไม้สะอาดสีอ่อน → ผีเสื้อสีอ่อนพรางตัวดีกว่า จึงครองประชากรส่วนใหญ่!'
            : 'สภาพแวดล้อมกึ่งกลาง → ทั้งสองสายพันธุ์อยู่รอดในสัดส่วนใกล้เคียงกัน'}
        </div>
      </div>
    </div>
  );
}

// 6. Bio Basic Ch.5: Ecosystem 10% Energy Pyramid Lab
export function BioBasicEcoLab() {
  const [producerKcal, setProducerKcal] = useState(10000);

  const levels = [
    { name: 'ผู้ผลิต (พืช)', val: producerKcal, w: 96, color: '#10B981', toxin: '1x' },
    { name: 'ผู้บริโภคขั้นที่ 1 (ตั๊กแตน)', val: producerKcal * 0.1, w: 74, color: '#3B82F6', toxin: '10x' },
    { name: 'ผู้บริโภคขั้นที่ 2 (กบ)', val: producerKcal * 0.01, w: 54, color: '#8B5CF6', toxin: '100x' },
    { name: 'ผู้บริโภคขั้นที่ 3 (เหยี่ยว)', val: producerKcal * 0.001, w: 38, color: '#EF4444', toxin: '1,000x (สูงสุด!)' },
  ];

  return (
    <div>
      <h3 className="lab-title">พีระมิดพลังงานกฎ 10% & การสะสมสารพิษ</h3>
      <p className="lab-desc">ปรับพลังงานตั้งต้นของผู้ผลิต ดูพลังงานที่หายไป 90% ทุกขั้นเทียบกับการสะสมสารพิษ</p>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>พลังงานผู้ผลิต (Producer)</span>
          <span style={{ color: '#10B981' }}>{producerKcal.toLocaleString()} kcal</span>
        </div>
        <input
          type="range"
          min="1000"
          max="50000"
          step="1000"
          value={producerKcal}
          onChange={(e) => setProducerKcal(+e.target.value)}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box" style={{ padding: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', gap: 6 }}>
          {levels.map((lv) => (
            <div
              key={lv.name}
              style={{
                width: `${lv.w}%`,
                minWidth: 168,
                padding: '7px 10px',
                borderRadius: 12,
                background: `${lv.color}24`,
                border: `1.5px solid ${lv.color}`,
                textAlign: 'center',
                transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: lv.color }}>{lv.name}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 800 }}>
                {lv.val.toLocaleString()} kcal • สารพิษ {lv.toxin}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lab-readout">
        <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
          พลังงานส่งต่อขั้นละ <b>10%</b> (อีก 90% สูญเสียเป็นความร้อน) แต่สารพิษไม่สลายตัวจึงสะสม <b>เข้มข้นสูงสุดที่ยอดพีระมิด!</b>
        </div>
      </div>
    </div>
  );
}
