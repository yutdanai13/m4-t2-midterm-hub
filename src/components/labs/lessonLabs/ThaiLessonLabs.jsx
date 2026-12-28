import React, { useState } from 'react';

const DEEP_AMBER = '#d97706';
const TEAL = '#0d9488';
const BLUE = '#2563eb';
const ROSE = '#e11d48';
const VIOLET = '#7c3aed';
const EMERALD = '#16a36b';

function splitTwoLines(text, maxFirst = 40) {
  const s = String(text || '');
  if (s.length <= maxFirst) return [s, ''];
  const mid = Math.min(maxFirst, Math.ceil(s.length / 2));
  const leftSp = s.lastIndexOf(' ', maxFirst);
  const rightSp = s.indexOf(' ', mid);
  let cut = -1;
  if (leftSp >= 12 && rightSp >= 0 && rightSp <= maxFirst + 10) {
    cut = Math.abs(mid - leftSp) <= Math.abs(rightSp - mid) ? leftSp : rightSp;
  } else if (leftSp >= 10) {
    cut = leftSp;
  } else if (rightSp > 0 && rightSp < s.length - 6) {
    cut = rightSp;
  }
  if (cut > 0) {
    return [s.slice(0, cut).trim(), s.slice(cut + 1).trim()];
  }
  return [s.slice(0, maxFirst), s.slice(maxFirst)];
}

const cardBtnStyle = (selected, tone = 'neutral') => {
  const border =
    tone === 'ok'
      ? 'var(--success)'
      : tone === 'bad'
        ? 'var(--danger)'
        : selected
          ? 'var(--card-accent, #F59E0B)'
          : 'var(--border)';
  const bg =
    tone === 'ok'
      ? 'var(--success-soft)'
      : tone === 'bad'
        ? 'var(--danger-soft)'
        : selected
          ? 'color-mix(in srgb, var(--card-accent, #F59E0B) 14%, var(--bg-elev))'
          : 'var(--bg-elev)';
  return {
    textAlign: 'left',
    padding: '8px 11px',
    borderRadius: 12,
    border: `1.5px solid ${border}`,
    background: bg,
    color: 'var(--text)',
    fontSize: '0.8rem',
    lineHeight: 1.45,
    cursor: 'pointer',
    transition: 'transform 0.22s var(--ease-lab-spring), border-color 0.2s ease, background 0.2s ease',
  };
};

// =========================================================
// 1. tl-1: ระบบเสียง & พยางค์เปิด-ปิด (Syllable Sound Dissector)
// =========================================================
const TL1_WORDS = [
  {
    word: 'กลอง',
    read: '/กลอง/',
    syllables: [
      {
        label: 'กลอง',
        onset: 'กล',
        onsetType: 'ควบแท้',
        vowel: 'ออ',
        vowelType: 'เดี่ยว ยาว',
        coda: 'ง',
        codaName: 'แม่กง',
        isOpen: false,
        tone: 'สามัญ',
      },
    ],
    tip: 'ควบแท้ ออกเสียง /ก/ และ /ล/ กล้ำพร้อมกัน • มีตัวสะกด ง (แม่กง) จึงเป็นพยางค์ปิด',
  },
  {
    word: 'ปลา',
    read: '/ปลา/',
    syllables: [
      {
        label: 'ปลา',
        onset: 'ปล',
        onsetType: 'ควบแท้',
        vowel: 'อา',
        vowelType: 'เดี่ยว ยาว',
        coda: '—',
        codaName: 'แม่ ก กา',
        isOpen: true,
        tone: 'สามัญ',
      },
    ],
    tip: 'ไม่มีเสียงพยัญชนะท้าย (แม่ ก กา) จึงเป็นพยางค์เปิด • ปล เป็นควบแท้',
  },
  {
    word: 'ทราย',
    read: '/ซาย/',
    syllables: [
      {
        label: 'ทราย',
        onset: 'ทร→/ซ/',
        onsetType: 'ควบไม่แท้',
        vowel: 'อา',
        vowelType: 'เดี่ยว ยาว',
        coda: 'ย',
        codaName: 'แม่เกย',
        isOpen: false,
        tone: 'สามัญ',
      },
    ],
    tip: 'ควบไม่แท้: ทร ออกเสียงเป็น /ซ/ เพียงเสียงเดียว • มี ย สะกด = แม่เกย (พยางค์ปิด)',
  },
  {
    word: 'บรรจุ',
    read: '/บัน-จุ/',
    syllables: [
      {
        label: 'บรร',
        onset: 'บ',
        onsetType: 'เดี่ยว',
        vowel: 'อะ (รร)',
        vowelType: 'สั้น',
        coda: 'ร→/น/',
        codaName: 'แม่กน!',
        isOpen: false,
        tone: 'สามัญ',
      },
      {
        label: 'จุ',
        onset: 'จ',
        onsetType: 'เดี่ยว',
        vowel: 'อุ',
        vowelType: 'เดี่ยว สั้น',
        coda: '—',
        codaName: 'แม่ ก กา',
        isOpen: true,
        tone: 'เอก',
      },
    ],
    tip: 'ระวัง! "บรร" มี รร ที่ไม่มีตัวสะกดตาม → อ่าน /บัน/ = แม่กน (พยางค์ปิด, คำเป็น) ส่วน "จุ" ไม่มีตัวสะกด = พยางค์เปิด (คำตาย)',
  },
  {
    word: 'กรรม',
    read: '/กำ/',
    syllables: [
      {
        label: 'กรรม',
        onset: 'ก',
        onsetType: 'เดี่ยว',
        vowel: 'อะ (รร)',
        vowelType: 'สั้น',
        coda: 'ม',
        codaName: 'แม่กม!',
        isOpen: false,
        tone: 'สามัญ',
      },
    ],
    tip: 'ออกสอบทุกปี! รร + ม อ่านว่า /กำ/ = ก+อะ+ม → ตัวสะกดคือแม่กม (พยางค์ปิด, คำเป็น ไม่ใช่แม่ ก กา!)',
  },
  {
    word: 'ธรรม',
    read: '/ทำ/',
    syllables: [
      {
        label: 'ธรรม',
        onset: 'ธ→/ท/',
        onsetType: 'เดี่ยว',
        vowel: 'อะ (รร)',
        vowelType: 'สั้น',
        coda: 'ม',
        codaName: 'แม่กม!',
        isOpen: false,
        tone: 'สามัญ',
      },
    ],
    tip: 'อ่านว่า /ทำ/ = ท+อะ+ม → แม่กม (พยางค์ปิด, คำเป็น) เช่นเดียวกับ "กรรม"',
  },
  {
    word: 'ทราบ',
    read: '/ซาบ/',
    syllables: [
      {
        label: 'ทราบ',
        onset: 'ทร→/ซ/',
        onsetType: 'ควบไม่แท้',
        vowel: 'อา',
        vowelType: 'เดี่ยว ยาว',
        coda: 'บ',
        codaName: 'แม่กบ',
        isOpen: false,
        tone: 'โท',
      },
    ],
    tip: 'ทร ควบไม่แท้ออกเสียง /ซ/ (อักษรต่ำ) + แม่กบ (คำตาย) + สระยาว → พื้นเสียงโท (/ซาบ/)',
  },
  {
    word: 'หมา',
    read: '/หฺมา/',
    syllables: [
      {
        label: 'หมา',
        onset: 'หม',
        onsetType: 'อักษรนำ',
        vowel: 'อา',
        vowelType: 'เดี่ยว ยาว',
        coda: '—',
        codaName: 'แม่ ก กา',
        isOpen: true,
        tone: 'จัตวา',
      },
    ],
    tip: 'อักษรนำ (ห นำต่ำเดี่ยว ม) ผันวรรณยุกต์ตาม "ห" (อักษรสูง) จึงได้พื้นเสียงจัตวา • แม่ ก กา (พยางค์เปิด)',
  },
];

function Tl1Lab({ accent }) {
  const [idx, setIdx] = useState(0);
  const item = TL1_WORDS[idx];
  const color = accent || '#F59E0B';
  const twoSyl = item.syllables.length === 2;

  return (
    <div>
      <h4 className="lab-title">เครื่องแยกหน่วยเสียงพยางค์ (เปิด vs ปิด)</h4>
      <p className="lab-desc">เลือกคำที่ออกสอบบ่อยเพื่อดูการแตกเสียงอ่านจริง พยัญชนะต้น สระ ตัวสะกด และวรรณยุกต์</p>

      <div className="lab-pill-group">
        {TL1_WORDS.map((w, i) => (
          <button
            key={w.word}
            className={`lab-pill ${idx === i ? 'active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {w.word}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="tl1-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {/* Header word + phonetic reading */}
          <rect x="12" y="10" width="336" height="32" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="26" y="30" fontSize="14" fontWeight="800" fill="var(--text)">
            {item.word}
          </text>
          <text x="86" y="30" fontSize="11.5" fontWeight="600" fill="var(--text-sub)">
            เสียงอ่าน {item.read}
          </text>
          <rect
            x="246"
            y="16"
            width="92"
            height="20"
            rx="10"
            fill={twoSyl ? VIOLET : item.syllables[0].isOpen ? TEAL : DEEP_AMBER}
          />
          <text x="292" y="29.5" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
            {twoSyl ? '2 พยางค์ (ปิด+เปิด)' : item.syllables[0].isOpen ? 'พยางค์เปิด' : 'พยางค์ปิด'}
          </text>

          {/* Dissected syllable rows */}
          {item.syllables.map((s, si) => {
            const topY = twoSyl ? 52 + si * 56 : 58;
            const boxH = twoSyl ? 46 : 74;
            const blocks = [
              { x: 14, w: 80, k: 'พยัญชนะต้น', v: s.onset, sub: s.onsetType, c: BLUE },
              { x: 102, w: 78, k: 'เสียงสระ', v: s.vowel, sub: s.vowelType, c: VIOLET },
              { x: 188, w: 82, k: 'ตัวสะกด', v: s.coda, sub: s.codaName, c: s.isOpen ? TEAL : DEEP_AMBER },
              { x: 278, w: 68, k: 'วรรณยุกต์', v: s.tone, sub: s.isOpen ? 'เปิด' : 'ปิด', c: ROSE },
            ];

            return (
              <g key={s.label} className="svg-spring">
                {blocks.map((b, bi) => (
                  <g key={b.k}>
                    <rect
                      x={b.x}
                      y={topY}
                      width={b.w}
                      height={boxH}
                      rx="10"
                      fill="var(--glass-soft-bg)"
                      stroke={b.c}
                      strokeWidth="1.6"
                    />
                    <rect x={b.x} y={topY} width={b.w} height={twoSyl ? 14 : 18} rx="8" fill={b.c} />
                    <text
                      x={b.x + b.w / 2}
                      y={topY + (twoSyl ? 10 : 12.5)}
                      textAnchor="middle"
                      fontSize={twoSyl ? '8.2' : '9'}
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {b.k}
                    </text>
                    <text
                      x={b.x + b.w / 2}
                      y={topY + (twoSyl ? 28 : 42)}
                      textAnchor="middle"
                      fontSize={twoSyl ? '11.5' : '14'}
                      fontWeight="800"
                      fill="var(--text)"
                    >
                      {b.v}
                    </text>
                    <text
                      x={b.x + b.w / 2}
                      y={topY + (twoSyl ? 40 : 62)}
                      textAnchor="middle"
                      fontSize={twoSyl ? '8.2' : '9.2'}
                      fontWeight="600"
                      fill="var(--text-sub)"
                    >
                      {b.sub}
                    </text>
                    {bi < 3 && (
                      <line
                        x1={b.x + b.w + 1}
                        y1={topY + boxH / 2}
                        x2={blocks[bi + 1].x - 2}
                        y2={topY + boxH / 2}
                        stroke="var(--text-muted)"
                        strokeWidth="1.4"
                        markerEnd="url(#tl1-arr)"
                      />
                    )}
                  </g>
                ))}
              </g>
            );
          })}

          {/* Bottom legend strip */}
          <rect x="14" y="144" width="332" height="22" rx="8" fill="var(--glass-soft-bg)" stroke={color} strokeOpacity="0.45" />
          <text x="180" y="158.5" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-sub)">
            พยางค์เปิด = แม่ ก กา (ไม่มีสะกด)  •  พยางค์ปิด = 8 มาตรา (กก กด กบ กง กน กม เกย เกอว)
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">พยัญชนะต้น / ชนิด</div>
          <div className="lab-readout-v">
            {item.syllables.map((s) => `${s.onset} (${s.onsetType})`).join(' • ')}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตัวสะกดตามเสียงจริง</div>
          <div className="lab-readout-v" style={{ color: item.word === 'บรรจุ' || item.word === 'กรรม' || item.word === 'ธรรม' ? DEEP_AMBER : 'var(--text)' }}>
            {item.syllables.map((s) => s.codaName).join(' + ')}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จุดเน้นออกสอบ:</strong> {item.tip}
      </div>
    </div>
  );
}

// =========================================================
// 2. tl-2: ไตรยางศ์ & ผันวรรณยุกต์ (3-Class Tone Conjugator)
// =========================================================
const TL2_TONES = ['สามัญ', 'เอก', 'โท', 'ตรี', 'จัตวา'];
const TL2_PATHS = [
  'M10,20 L48,20',
  'M10,20 Q28,28 48,30',
  'M10,16 Q24,6 48,28',
  'M10,14 Q30,10 48,5',
  'M10,20 Q26,33 48,8',
];

const TL2_DATA = {
  mid: {
    name: 'อักษรกลาง (9)',
    letters: 'ก จ ด ต ฎ ฏ บ ป อ',
    sub: 'ไก่จิกเด็กตายบนปากโอ่ง',
    color: BLUE,
    modes: {
      live: {
        label: 'คำเป็น',
        sample: 'กา',
        count: 'ครบ 5 เสียง',
        cells: [
          { w: 'กา', mark: 'ไม่มีรูป', mismatch: false },
          { w: 'ก่า', mark: 'ไม้เอก', mismatch: false },
          { w: 'ก้า', mark: 'ไม้โท', mismatch: false },
          { w: 'ก๊า', mark: 'ไม้ตรี', mismatch: false },
          { w: 'ก๋า', mark: 'ไม้จัตวา', mismatch: false },
        ],
        note: 'อักษรกลางคำเป็นผันได้ครบ 5 เสียง และรูปวรรณยุกต์ตรงกับเสียงทุกช่อง!',
      },
      deadShort: {
        label: 'คำตายเสียงสั้น',
        sample: 'กะ',
        count: '4 เสียง (พื้นเอก)',
        cells: [
          null,
          { w: 'กะ', mark: 'ไม่มีรูป→เอก', mismatch: true },
          { w: 'ก้ะ', mark: 'ไม้โท', mismatch: false },
          { w: 'ก๊ะ', mark: 'ไม้ตรี', mismatch: false },
          { w: 'ก๋ะ', mark: 'ไม้จัตวา', mismatch: false },
        ],
        note: 'คำตายไม่มีรูปวรรณยุกต์ แต่พื้นเสียงเป็น "เอก" (กะ จึงรูป ≠ เสียง) และไม่มีเสียงสามัญ',
      },
      deadLong: {
        label: 'คำตายเสียงยาว',
        sample: 'กาด',
        count: '4 เสียง (พื้นเอก)',
        cells: [
          null,
          { w: 'กาด', mark: 'ไม่มีรูป→เอก', mismatch: true },
          { w: 'ก้าด', mark: 'ไม้โท', mismatch: false },
          { w: 'ก๊าด', mark: 'ไม้ตรี', mismatch: false },
          { w: 'ก๋าด', mark: 'ไม้จัตวา', mismatch: false },
        ],
        note: 'เช่น กาด บาป จาบ: พื้นเสียงเป็น "เอก" ไม่มีรูปวรรณยุกต์ (รูป ≠ เสียง) ไม่มีเสียงสามัญ',
      },
    },
  },
  high: {
    name: 'อักษรสูง (11)',
    letters: 'ข ฃ ฉ ถ ฐ ผ ฝ ศ ษ ส ห',
    sub: 'ผีฝากถุงข้าวสารให้ฉัน',
    color: TEAL,
    modes: {
      live: {
        label: 'คำเป็น',
        sample: 'ขา',
        count: '3 เสียง (พื้นจัตวา)',
        cells: [
          null,
          { w: 'ข่า', mark: 'ไม้เอก', mismatch: false },
          { w: 'ข้า', mark: 'ไม้โท', mismatch: false },
          null,
          { w: 'ขา', mark: 'ไม่มีรูป→จัตวา', mismatch: true },
        ],
        note: 'อักษรสูงคำเป็น พื้นเสียงเป็น "จัตวา" โดยไม่ต้องใส่รูป (ขา รูป ≠ เสียง!) ผันได้ เอก-โท-จัตวา',
      },
      deadShort: {
        label: 'คำตายเสียงสั้น',
        sample: 'ขะ',
        count: '2 เสียง (พื้นเอก)',
        cells: [
          null,
          { w: 'ขะ', mark: 'ไม่มีรูป→เอก', mismatch: true },
          { w: 'ข้ะ', mark: 'ไม้โท', mismatch: false },
          null,
          null,
        ],
        note: 'อักษรสูงคำตายสระสั้น (เช่น ขะ ผัก สด) พื้นเสียงเป็น "เอก" (รูป ≠ เสียง) และใส่ไม้โทเป็นเสียงโท',
      },
      deadLong: {
        label: 'คำตายเสียงยาว',
        sample: 'ขาด',
        count: '2 เสียง (พื้นเอก)',
        cells: [
          null,
          { w: 'ขาด', mark: 'ไม่มีรูป→เอก', mismatch: true },
          { w: 'ข้าด', mark: 'ไม้โท', mismatch: false },
          null,
          null,
        ],
        note: 'อักษรสูงคำตายสระยาว (เช่น ขาด ศาก สอบ) พื้นเสียงเป็น "เอก" (รูป ≠ เสียง) เช่นเดียวกับสระสั้น',
      },
    },
  },
  low: {
    name: 'อักษรต่ำ (24)',
    letters: 'ต่ำคู่ 14 + ต่ำเดี่ยว 10',
    sub: 'เดี่ยว: ง ญ ณ น ม ย ร ล ว ฬ • คู่: ค ฅ ฆ ช ซ ฌ ฑ ฒ ท ธ พ ฟ ภ ฮ',
    color: ROSE,
    modes: {
      live: {
        label: 'คำเป็น',
        sample: 'คา',
        count: '3 เสียง (รูป≠เสียง 2!)',
        cells: [
          { w: 'คา', mark: 'ไม่มีรูป', mismatch: false },
          null,
          { w: 'ค่า', mark: 'รูปเอก→โท!', mismatch: true },
          { w: 'ค้า', mark: 'รูปโท→ตรี!', mismatch: true },
          null,
        ],
        note: 'ออกสอบบ่อยสุด! อักษรต่ำคำเป็น: รูปเอก=เสียงโท (ค่า) และรูปโท=เสียงตรี (ค้า) รูปไม่ตรงเสียง 2 ช่อง!',
      },
      deadShort: {
        label: 'คำตายเสียงสั้น',
        sample: 'คะ',
        count: '3 เสียง (พื้นตรี)',
        cells: [
          null,
          null,
          { w: 'ค่ะ', mark: 'รูปเอก→โท!', mismatch: true },
          { w: 'คะ', mark: 'ไม่มีรูป→ตรี!', mismatch: true },
          { w: 'ค๋ะ*', mark: 'ไม้จัตวา', mismatch: false },
        ],
        note: 'อักษรต่ำคำตายสระสั้น (คะ รัก นก) พื้นเสียงเป็น "ตรี" (รูป ≠ เสียง!) และใส่ไม้เอกได้เสียง "โท" (ค่ะ)',
      },
      deadLong: {
        label: 'คำตายเสียงยาว',
        sample: 'คาบ',
        count: '3 เสียง (พื้นโท)',
        cells: [
          null,
          null,
          { w: 'คาบ', mark: 'ไม่มีรูป→โท!', mismatch: true },
          { w: 'ค้าบ', mark: 'รูปโท→ตรี!', mismatch: true },
          { w: 'ค๋าบ*', mark: 'ไม้จัตวา', mismatch: false },
        ],
        note: 'อักษรต่ำคำตายสระยาว (คาบ มาก พาทย์) พื้นเสียงเป็น "โท" (รูป ≠ เสียง!) และใส่ไม้โทได้เสียง "ตรี"',
      },
    },
  },
};

function Tl2Lab({ accent }) {
  const [cls, setCls] = useState('low');
  const [mode, setMode] = useState('live');
  const info = TL2_DATA[cls];
  const m = info.modes[mode];
  const mismatchCount = m.cells.filter((c) => c && c.mismatch).length;

  return (
    <div>
      <h4 className="lab-title">เครื่องผันวรรณยุกต์ไตรยางศ์ 3 หมู่</h4>
      <p className="lab-desc">เลือกหมู่อักษรและชนิดคำ เพื่อจับคู่ช่องเสียงทั้ง 5 พร้อมเตือนจุด "รูป ≠ เสียง"</p>

      <div className="lab-pill-group">
        {[
          { k: 'mid', label: 'อักษรกลาง 9' },
          { k: 'high', label: 'อักษรสูง 11' },
          { k: 'low', label: 'อักษรต่ำ 24' },
        ].map((t) => (
          <button key={t.k} className={`lab-pill ${cls === t.k ? 'active' : ''}`} onClick={() => setCls(t.k)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        {[
          { k: 'live', label: 'คำเป็น' },
          { k: 'deadShort', label: 'คำตายเสียงสั้น' },
          { k: 'deadLong', label: 'คำตายเสียงยาว' },
        ].map((t) => (
          <button
            key={t.k}
            className={`lab-pill ${mode === t.k ? 'active' : ''}`}
            style={mode === t.k ? { background: TEAL } : undefined}
            onClick={() => setMode(t.k)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Class banner */}
          <rect x="10" y="8" width="340" height="32" rx="9" fill="var(--glass-soft-bg)" stroke={info.color} strokeWidth="1.5" />
          <text x="20" y="23" fontSize="10.8" fontWeight="800" fill="var(--text)">
            {info.name} • {m.label}
          </text>
          <text x="20" y="34.5" fontSize="8.3" fill="var(--text-sub)">
            {cls === 'low' ? 'ต่ำคู่ 14 + ต่ำเดี่ยว 10 (รวม 24 ตัว)' : info.letters}
          </text>
          <rect x="262" y="14" width="80" height="20" rx="10" fill={mismatchCount > 0 ? ROSE : EMERALD} />
          <text x="302" y="27.2" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
            {mismatchCount > 0 ? `รูป≠เสียง ${mismatchCount} ช่อง` : 'รูป=เสียง ครบ'}
          </text>

          {/* 5 tone cells */}
          {TL2_TONES.map((toneName, i) => {
            const cell = m.cells[i];
            const x = 10 + i * 69;
            const w = 64;
            const active = !!cell;
            const isMis = cell && cell.mismatch;
            const stroke = !active ? 'var(--border)' : isMis ? ROSE : info.color;

            return (
              <g key={toneName} className="svg-spring" style={{ opacity: active ? 1 : 0.42 }}>
                <rect
                  x={x}
                  y="48"
                  width={w}
                  height="96"
                  rx="10"
                  fill={active ? 'var(--glass-soft-bg)' : 'transparent'}
                  stroke={stroke}
                  strokeWidth={active ? '1.8' : '1'}
                  strokeDasharray={active ? undefined : '3 3'}
                />
                {/* Tone label header */}
                <rect
                  x={x}
                  y="48"
                  width={w}
                  height="20"
                  rx="8"
                  fill={!active ? 'var(--border)' : isMis ? ROSE : info.color}
                />
                <text
                  x={x + w / 2}
                  y="61.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={active ? '#ffffff' : 'var(--text-muted)'}
                >
                  {toneName}
                </text>

                {/* Pitch contour curve */}
                <g transform={`translate(${x + 3}, 72)`}>
                  <line x1="6" y1="20" x2="52" y2="20" stroke="var(--border)" strokeWidth="0.9" strokeDasharray="2 2" />
                  <path
                    d={TL2_PATHS[i]}
                    fill="none"
                    stroke={!active ? 'var(--text-muted)' : isMis ? ROSE : info.color}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Conjugated word */}
                <text
                  x={x + w / 2}
                  y="119"
                  textAnchor="middle"
                  fontSize={active ? '15.5' : '13'}
                  fontWeight="800"
                  fill={active ? 'var(--text)' : 'var(--text-muted)'}
                >
                  {active ? cell.w : '—'}
                </text>
                {active && (
                  <text
                    x={x + w / 2}
                    y="136"
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight="700"
                    fill={isMis ? ROSE : 'var(--text-sub)'}
                  >
                    {cell.mark}
                  </text>
                )}
              </g>
            );
          })}

          {/* Legend */}
          <rect x="10" y="151" width="340" height="19" rx="7" fill="var(--glass-soft-bg)" stroke={accent || '#F59E0B'} strokeOpacity="0.35" />
          <text x="180" y="163.5" textAnchor="middle" fontSize="7.4" fill="var(--text-sub)">
            ขอบแดง = รูป≠เสียง • * พบเฉพาะคำเลียนเสียง • ต่ำคู่ 14 + ต่ำเดี่ยว 10 = 24
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนเสียงที่ผันได้</div>
          <div className="lab-readout-v">{m.count}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตัวอย่างฐาน / คำออกสอบ</div>
          <div className="lab-readout-v" style={{ color: mismatchCount > 0 ? ROSE : EMERALD }}>
            {cls === 'low' && mode === 'live'
              ? 'ค่า(โท) • ค้า(ตรี)'
              : cls === 'low' && mode === 'deadShort'
                ? 'คะ/รัก(ตรี) • ค่ะ(โท)'
                : cls === 'low' && mode === 'deadLong'
                  ? 'มาก/คาบ(โท)'
                  : m.sample}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>หลักจำ:</strong> {m.note}
      </div>
    </div>
  );
}

// =========================================================
// 3. tl-3: คำมูล ประสม ซ้อน ซ้ำ (Word-Formation Sorter)
// =========================================================
const TL3_TYPES = ['คำมูล', 'คำประสม', 'คำซ้อน', 'คำซ้ำ'];
const TL3_ITEMS = [
  {
    word: 'พ่อแม่',
    parts: 'พ่อ + แม่',
    answer: 'คำซ้อน',
    rule: 'ใกล้เคียง/พวกเดียวกัน',
    explain: 'คำมูลที่ความหมายเป็นพวกเดียวกันมาวางคู่กันเพื่อขยายขอบเขตความหมาย (ซ้อนเพื่อความหมาย)',
  },
  {
    word: 'แม่น้ำ',
    parts: 'แม่ + น้ำ',
    answer: 'คำประสม',
    rule: 'ความหมายใหม่',
    explain: 'คำมูลต่างความหมายรวมกันแล้วเกิดสิ่งใหม่ (ลำน้ำสายใหญ่) ไม่ใช่แค่แม่หรือน้ำแยกกัน',
  },
  {
    word: 'เดินๆ',
    parts: 'เดิน × 2 (ๆ)',
    answer: 'คำซ้ำ',
    rule: 'ซ้ำคำเดิม',
    explain: 'นำคำมูลเดิมมาซ้ำ 2 ครั้งด้วยไม้ยมก (ๆ) เพื่อบอกอาการต่อเนื่องหรือไม่เจาะจง',
  },
  {
    word: 'ใจดี',
    parts: 'ใจ + ดี',
    answer: 'คำประสม',
    rule: 'ความหมายใหม่',
    explain: 'คำมูลต่างความหมายรวมแล้วเกิดความหมายใหม่เชิงนิสัย (มีเมตตา เอื้อเฟื้อ)',
  },
  {
    word: 'ดูแล',
    parts: 'ดู + แล',
    answer: 'คำซ้อน',
    rule: 'ใกล้เคียง/เหมือนกัน',
    explain: 'ดู ≈ แล มีความหมายเหมือนกัน/ใกล้เคียงกันมาซ้อนกันเพื่อเน้นความหมายให้ชัดขึ้น',
  },
  {
    word: 'กระดาษ',
    parts: 'แยกพยางค์ไม่ได้',
    answer: 'คำมูล',
    rule: 'คำดั้งเดิมแยกไม่ได้',
    explain: 'มี 2 พยางค์ก็จริง แต่แยก "กระ" กับ "ดาษ" แล้วไม่ได้ความหมายของคำเดิม',
  },
];

function Tl3Lab({ accent }) {
  const [cur, setCur] = useState(0);
  const [picks, setPicks] = useState({});
  const item = TL3_ITEMS[cur];
  const picked = picks[item.word];
  const isRight = picked === item.answer;
  const solvedCount = TL3_ITEMS.filter((it) => picks[it.word] === it.answer).length;
  const answeredCount = Object.keys(picks).length;

  return (
    <div>
      <h4 className="lab-title">เกมคัดแยกการสร้างคำ (มูล ประสม ซ้อน ซ้ำ)</h4>
      <p className="lab-desc">เลือกคำด้านล่างแล้วทายชนิดของคำ เพื่อตรวจกฎความหมายและสะสมคะแนน</p>

      <div className="lab-pill-group">
        {TL3_ITEMS.map((it, i) => {
          const p = picks[it.word];
          const ok = p === it.answer;
          return (
            <button
              key={it.word}
              className={`lab-pill ${cur === i ? 'active' : ''}`}
              style={
                cur !== i && p
                  ? {
                      background: ok ? 'var(--success-soft)' : 'var(--danger-soft)',
                      color: ok ? 'var(--success)' : 'var(--danger)',
                    }
                  : undefined
              }
              onClick={() => setCur(i)}
            >
              {it.word} {p ? (ok ? '✓' : '✗') : ''}
            </button>
          );
        })}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Score bar */}
          <text x="16" y="22" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">
            คะแนนสะสม: {solvedCount} / {TL3_ITEMS.length} ข้อ (ตอบแล้ว {answeredCount})
          </text>
          <rect x="16" y="29" width="328" height="12" rx="6" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect
            x="16"
            y="29"
            width={Math.max(0, (solvedCount / TL3_ITEMS.length) * 328)}
            height="12"
            rx="6"
            fill={solvedCount === TL3_ITEMS.length ? EMERALD : accent || '#F59E0B'}
            className="svg-bar"
          />

          {/* Main challenge card */}
          <rect
            x="16"
            y="52"
            width="328"
            height="78"
            rx="14"
            fill="var(--glass-soft-bg)"
            stroke={!picked ? accent || '#F59E0B' : isRight ? EMERALD : ROSE}
            strokeWidth="2"
          />
          <text x="180" y="88" textAnchor="middle" fontSize="26" fontWeight="800" fill="var(--text)">
            {item.word}
          </text>
          <text x="180" y="112" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-sub)">
            {picked ? `แยกส่วน: ${item.parts}  →  ${item.rule}` : 'ลองแยกองค์ประกอบแล้วเลือกชนิดคำด้านล่าง'}
          </text>

          {/* Rule comparison strip */}
          <rect x="16" y="139" width="158" height="27" rx="9" fill="var(--glass-soft-bg)" stroke={BLUE} strokeOpacity="0.5" />
          <text x="95" y="156" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
            ประสม = ความหมายใหม่
          </text>
          <rect x="186" y="139" width="158" height="27" rx="9" fill="var(--glass-soft-bg)" stroke={TEAL} strokeOpacity="0.5" />
          <text x="265" y="156" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
            ซ้อน = ใกล้เคียง / ตรงข้าม
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 8 }}>
        {TL3_TYPES.map((tp) => {
          const isChosen = picked === tp;
          const tone = !picked ? 'neutral' : tp === item.answer ? 'ok' : isChosen ? 'bad' : 'neutral';
          return (
            <button
              key={tp}
              style={{ ...cardBtnStyle(isChosen, tone), textAlign: 'center', fontWeight: 700, padding: '8px 4px' }}
              onClick={() => setPicks((prev) => ({ ...prev, [item.word]: tp }))}
            >
              {tp}
            </button>
          );
        })}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ผลการตรวจ</div>
          <div className="lab-readout-v" style={{ color: !picked ? 'var(--text-muted)' : isRight ? 'var(--success)' : 'var(--danger)' }}>
            {!picked ? 'รอเลือกคำตอบ' : isRight ? `ถูกต้อง! (${item.answer})` : `ยังไม่ใช่ — ตอบ ${item.answer}`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">กฎความหมาย</div>
          <div className="lab-readout-v">{picked ? item.rule : 'สังเกตคำหน้า–หลัง'}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>คำอธิบาย:</strong> {picked ? item.explain : 'เทียบ "ความหมายใหม่" (คำประสม) กับ "ความหมายใกล้เคียง/ตรงข้าม" (คำซ้อน) • ระวัง "นานา, จะจะ" เป็นคำมูลไม่ใช่คำซ้ำ!'}
      </div>
    </div>
  );
}

// =========================================================
// 4. tl-4: คำยืมต่างประเทศ & สมาส-สนธิ (Loanword Detective)
// =========================================================
const TL4_LANGS = {
  pali: {
    name: 'บาลี',
    color: BLUE,
    clues: ['สะกด-ตามตรงวรรค', 'ใช้ ฬ / ริ', 'สระ อิ อุ เอ โอ'],
    words: [
      { full: 'ปัญญา', hi: 'ญ-ญ', note: 'ตัวสะกดแถว 5 (ญ) ตามด้วยตัวในวรรคเดียวกัน (ญ)' },
      { full: 'กีฬา', hi: 'ฬ', note: 'นิยมใช้ ฬ (กีฬา จุฬา นาฬิกา)' },
      { full: 'พุทธ', hi: 'ท-ธ', note: 'ตัวสะกดแถว 3 (ท) ตามแถว 4 (ธ) วรรคตะ' },
    ],
  },
  sanskrit: {
    name: 'สันสกฤต',
    color: VIOLET,
    clues: ['ใช้ ศ ษ ฤ ฤๅ', 'ใช้ รร / ควบกล้ำ', 'สระ ไอ เอา'],
    words: [
      { full: 'ศาสตร์', hi: 'ศ', note: 'ใช้ ศ ษ และการันต์/ควบกล้ำชัดเจน' },
      { full: 'ฤดู', hi: 'ฤ', note: 'ใช้ตัว ฤ (เช่น ฤดู ฤกษ์ ฤทธิ์)' },
      { full: 'กรรม', hi: 'รร', note: 'ใช้ ร หัน (รร) แทนสระอะ+ตัวสะกด ม' },
    ],
  },
  khmer: {
    name: 'เขมร',
    color: TEAL,
    clues: ['จ ญ ร ล ส สะกด', 'นำ บัง/บัน/บำ/กำ/สำ', 'ราชาศัพท์'],
    words: [
      { full: 'เสด็จ', hi: 'จ สะกด', note: 'คำราชาศัพท์ + สะกดด้วยตัว จ' },
      { full: 'กำเนิด', hi: 'กำ-', note: 'แผลงเติมอุปสรรค กำ- หน้าคำเดิม (เกิด)' },
      { full: 'เจริญ', hi: 'ญ สะกด', note: 'ขึ้นต้นอักษรนำแบบเขมรและสะกดด้วย ญ' },
    ],
  },
  chinese: {
    name: 'จีน',
    color: ROSE,
    clues: ['วรรณยุกต์ ๊ ๋', 'ชื่ออาหาร/เครื่องใช้', 'คำเรียกการค้า'],
    words: [
      { full: 'ก๋วยเตี๋ยว', hi: 'ไม้จัตวา (๋)', note: 'ชื่ออาหาร + ใช้วรรณยุกต์จัตวาทั้งคู่' },
      { full: 'เกี๊ยว', hi: 'ไม้ตรี (๊)', note: 'ชื่ออาหาร + เสียงตรีชัดเจน' },
      { full: 'เถ้าแก่', hi: 'คำการค้า', note: 'ใช้เรียกเจ้าของกิจการ/ผู้ใหญ่ฝ่ายค้าขาย' },
    ],
  },
  english: {
    name: 'อังกฤษ',
    color: DEEP_AMBER,
    clues: ['ทับศัพท์เทคโนโลยี', 'มีตัวการันต์ท้าย', 'พยัญชนะควบแบบฝรั่ง'],
    words: [
      { full: 'คอมพิวเตอร์', hi: '-ร์', note: 'ทับศัพท์พร้อมเครื่องหมายทัณฑฆาตกำกับท้าย' },
      { full: 'กราฟ', hi: 'กร- + ฟ', note: 'ควบกล้ำและสะกดด้วย ฟ (แม่กบ)' },
      { full: 'ฟุตบอล', hi: 'ศัพท์กีฬา', note: 'ทับศัพท์คำเรียกชนิดกีฬาจากต่างประเทศ' },
    ],
  },
};

const TL4_COMPOUNDS = [
  { full: 'ภูมิศาสตร์', a: 'ภูมิ', b: 'ศาสตร์', kind: 'สมาสแท้', ok: true, bridge: 'ไม่กลืนเสียง', note: 'บาลี-สันสกฤตล้วน แปลหลังมาหน้า = ศาสตร์แห่งแผ่นดิน' },
  { full: 'วิทยาลัย', a: 'วิทยา', b: 'อาลัย', kind: 'สมาสแบบมีสนธิ', ok: true, bridge: 'อา+อา→อา', note: 'สระสนธิ: กลืนเสียง อา+อา เหลือ อา ตัวเดียว' },
  { full: 'ราโชวาท', a: 'ราช', b: 'โอวาท', kind: 'สมาสแบบมีสนธิ', ok: true, bridge: 'อะ+โอ→โอ', note: 'สระสนธิ: อะ หน้า โอ กลืนเป็นเสียง โอ' },
  { full: 'มหัศจรรย์', a: 'มหา', b: 'อัศจรรย์', kind: 'สมาสแบบมีสนธิ', ok: true, bridge: 'ตัด อา คง อัศ', note: 'สระสนธิ: ตัด อา หน้าทิ้ง คง อัศ ไว้' },
  { full: 'ผลไม้', a: 'ผล', b: 'ไม้ (ไทย!)', kind: 'ไม่ใช่สมาส!', ok: false, bridge: 'มีคำไทยปน', note: 'กับดักยอดฮิต! "ไม้" เป็นคำไทยแท้ จึงเป็นคำประสมไม่ใช่สมาส' },
];

function Tl4Lab({ accent }) {
  const [tab, setTab] = useState('pali');
  const [wIdx, setWIdx] = useState(0);
  const [cIdx, setCIdx] = useState(1);

  const isCompound = tab === 'compound';
  const lang = TL4_LANGS[tab];
  const curWord = lang ? lang.words[wIdx % lang.words.length] : null;
  const curComp = TL4_COMPOUNDS[cIdx];

  return (
    <div>
      <h4 className="lab-title">นักสืบคำยืม & ตัวแยกสมาส–สนธิ</h4>
      <p className="lab-desc">สลับภาษาเพื่อดูร่องรอยสัณฐานวิทยา หรือเปิดโหมด "สมาส/สนธิ" เพื่อแยกส่วนคำเชื่อม</p>

      <div className="lab-pill-group">
        {[
          { k: 'pali', label: 'บาลี' },
          { k: 'sanskrit', label: 'สันสกฤต' },
          { k: 'khmer', label: 'เขมร' },
          { k: 'chinese', label: 'จีน' },
          { k: 'english', label: 'อังกฤษ' },
          { k: 'compound', label: 'สมาส vs สนธิ' },
        ].map((t) => (
          <button
            key={t.k}
            className={`lab-pill ${tab === t.k ? 'active' : ''}`}
            onClick={() => { setTab(t.k); setWIdx(0); }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {!isCompound ? (
        <div className="lab-pill-group">
          {lang.words.map((w, i) => (
            <button
              key={w.full}
              className={`lab-pill ${wIdx === i ? 'active' : ''}`}
              style={wIdx === i ? { background: lang.color } : undefined}
              onClick={() => setWIdx(i)}
            >
              {w.full}
            </button>
          ))}
        </div>
      ) : (
        <div className="lab-pill-group">
          {TL4_COMPOUNDS.map((c, i) => (
            <button
              key={c.full}
              className={`lab-pill ${cIdx === i ? 'active' : ''}`}
              style={cIdx === i ? { background: c.ok ? VIOLET : ROSE } : undefined}
              onClick={() => setCIdx(i)}
            >
              {c.full}
            </button>
          ))}
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="tl4-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {!isCompound ? (
            <g className="svg-spring">
              <rect x="14" y="12" width="332" height="72" rx="14" fill="var(--glass-soft-bg)" stroke={lang.color} strokeWidth="2" />
              <rect x="24" y="20" width="76" height="20" rx="10" fill={lang.color} />
              <text x="62" y="33.5" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
                คำยืม{lang.name}
              </text>
              <text x="190" y="60" textAnchor="middle" fontSize="25" fontWeight="800" fill="var(--text)">
                {curWord.full}
              </text>
              <rect x="244" y="20" width="90" height="20" rx="10" fill="var(--bg-elev)" stroke={lang.color} strokeWidth="1.2" />
              <text x="289" y="33.2" textAnchor="middle" fontSize="9" fontWeight="700" fill={lang.color}>
                จุดจับ: {curWord.hi}
              </text>

              {/* 3 Morphological clue cards */}
              {lang.clues.map((clue, i) => (
                <g key={clue}>
                  <rect
                    x={14 + i * 112}
                    y="102"
                    width="106"
                    height="56"
                    rx="11"
                    fill="var(--glass-soft-bg)"
                    stroke={lang.color}
                    strokeOpacity="0.6"
                  />
                  <text x={67 + i * 112} y="122" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={lang.color}>
                    เบาะแสที่ {i + 1}
                  </text>
                  <text x={67 + i * 112} y="141" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
                    {clue}
                  </text>
                </g>
              ))}
            </g>
          ) : (
            <g className="svg-spring">
              {/* Two morpheme tiles */}
              <rect x="14" y="18" width="110" height="52" rx="12" fill="var(--glass-soft-bg)" stroke={BLUE} strokeWidth="1.8" />
              <text x="69" y="38" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={BLUE}>คำหน้า</text>
              <text x="69" y="56" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--text)">{curComp.a}</text>

              <text x="180" y="48" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--text-muted)">+</text>

              <rect
                x="236"
                y="18"
                width="110"
                height="52"
                rx="12"
                fill="var(--glass-soft-bg)"
                stroke={curComp.ok ? TEAL : ROSE}
                strokeWidth="1.8"
              />
              <text x="291" y="38" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={curComp.ok ? TEAL : ROSE}>
                คำหลัง
              </text>
              <text x="291" y="56" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--text)">{curComp.b}</text>

              {/* Fusion bridge badge */}
              <line x1="126" y1="44" x2="232" y2="44" stroke={curComp.ok ? VIOLET : ROSE} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#tl4-arr)" />
              <rect x="128" y="64" width="104" height="22" rx="11" fill={curComp.ok ? VIOLET : ROSE} />
              <text x="180" y="78.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">
                {curComp.bridge}
              </text>

              {/* Result card */}
              <rect
                x="44"
                y="102"
                width="272"
                height="58"
                rx="14"
                fill="var(--glass-soft-bg)"
                stroke={curComp.ok ? EMERALD : ROSE}
                strokeWidth="2"
              />
              <text x="180" y="130" textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--text)">
                {curComp.full}
              </text>
              <text x="180" y="149" textAnchor="middle" fontSize="10" fontWeight="700" fill={curComp.ok ? EMERALD : ROSE}>
                {curComp.kind}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{isCompound ? 'ชนิดคำเชื่อม' : 'จุดสังเกตหลัก'}</div>
          <div className="lab-readout-v" style={{ color: isCompound ? (curComp.ok ? VIOLET : ROSE) : lang.color }}>
            {isCompound ? curComp.kind : curWord.hi}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{isCompound ? 'กฎการรวม' : 'ภาษาต้นทาง'}</div>
          <div className="lab-readout-v">{isCompound ? curComp.bridge : lang.name}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>เฉลยข้อสังเกต:</strong> {isCompound ? curComp.note : curWord.note}
        {accent && ''}
      </div>
    </div>
  );
}

// =========================================================
// 5. tlit-1: วรรณคดี ม.4 5 เรื่องหลัก (5-Work Comparator)
// =========================================================
const TLIT1_WORKS = [
  {
    id: 'matri',
    title: 'กัณฑ์มัทรี',
    short: 'มัทรี',
    era: 'ร.1 (2350)',
    x: 42,
    color: TEAL,
    author: 'เจ้าพระยาพระคลัง (หน) • ร่ายยาว (เทศน์มหาชาติ)',
    scene: 'พระนางมัทรีออกหาผลไม้ในป่า ถูกสัตว์ร้ายขวางทางจนค่ำ กลับมาไม่พบสองกุมารจึงคร่ำครวญตามหาทั่วไพรสณฑ์',
    value: 'ความรักอันยิ่งใหญ่ของมารดา การเสียสละร่วมสร้างทานบารมี • เด่นรสสัลลาปังคพิสัยและบุคคลวัตธรรมชาติเศร้า',
  },
  {
    id: 'narin',
    title: 'นิราศนรินทร์',
    short: 'นิราศฯ',
    era: 'ร.2 (2352)',
    x: 112,
    color: BLUE,
    author: 'นายนรินทรธิเบศร์ (อิน) • โคลงสี่สุภาพ 143 บท (+ ร่ายสุภาพ 1 บท)',
    scene: 'ตามเสด็จไปปราบพม่าที่เมืองถลาง พรรณนาเส้นทางและอาลัยรักนาง: "เรียมร่ำน้ำเนตรท่วม ถึงพรหม"',
    value: 'ขนบนิราศ รสสัลลาปังคพิสัย และโวหารอติพจน์/เล่นคำอันยอดเยี่ยมเป็นแบบฉบับโคลงนิราศไทย',
  },
  {
    id: 'inao',
    title: 'อิเหนา',
    short: 'อิเหนา',
    era: 'ร.2 (ศึกฯ)',
    x: 182,
    color: DEEP_AMBER,
    author: 'พระราชนิพนธ์ ร.2 • กลอนบทละคร (ยอดแห่งกลอนบทละครรำ)',
    scene: 'ตอนศึกกะหมังกุหนิง: วิหยาสะกำคลั่งไคล้รูปวาดนางบุษบา ท้าวกะหมังกุหนิงจึงยกทัพมาตีเมืองดาหา อิเหนามาช่วยรบ',
    value: 'ความรักของบิดา เกียรติภูมินักรบ • ออกสอบคำขึ้นต้น: เมื่อนั้น (กษัตริย์) vs บัดนั้น (เสนา) vs มาจะกล่าวบทไป',
  },
  {
    id: 'lilit',
    title: 'ลิลิตตะเลงพ่าย',
    short: 'ตะเลงพ่าย',
    era: 'ร.3 (2375)',
    x: 252,
    color: ROSE,
    author: 'สมเด็จฯ กรมพระปรมานุชิตชิโนรส • ร่ายสุภาพสลับโคลงสี่สุภาพ',
    scene: 'สงครามยุทธหัตถีสมัยอยุธยา (พ.ศ. 2135): สมเด็จพระนเรศวรฯ ทรงชนช้างมีชัยเหนือพระมหาอุปราชา',
    value: 'เชิดชูพระเกียรติยศ คุณธรรมกษัตริย์ ความกล้าหาญ และความรักชาติ • คำประพันธ์แบบ "ลิลิตสุภาพ"',
  },
  {
    id: 'huajai',
    title: 'หัวใจชายหนุ่ม',
    short: 'หัวใจฯ',
    era: 'ร.6 (2464)',
    x: 320,
    color: VIOLET,
    author: 'พระราชนิพนธ์ ร.6 (นามปากกา "รามจิตติ") • จดหมายร้อยแก้ว 18 ฉบับ',
    scene: 'จดหมายของนายประพันธ์ (นักเรียนนอก) ถึงนายประเสริฐ เล่าชีวิตหลังกลับไทยและการเลือกคู่ครอง',
    value: 'ไม่ใช่วรรณคดีร้อยกรอง! สะท้อนค่านิยมนักเรียนนอกและการผสมผสานวัฒนธรรมไทย–ตะวันตกอย่างมีสติ',
  },
];

function Tlit1Lab({ accent }) {
  const [wIdx, setWIdx] = useState(2);
  const [tab, setTab] = useState('author');
  const w = TLIT1_WORKS[wIdx];

  return (
    <div>
      <h4 className="lab-title">ไทม์ไลน์เปรียบเทียบวรรณคดี ม.4 ทั้ง 5 เรื่อง</h4>
      <p className="lab-desc">แตะหมุดบนเส้นเวลาหรือปุ่มชื่อเรื่อง แล้วสลับดูผู้แต่ง ฉากเด่น และจุดที่ออกสอบ</p>

      <div className="lab-pill-group">
        {TLIT1_WORKS.map((it, i) => (
          <button key={it.id} className={`lab-pill ${wIdx === i ? 'active' : ''}`} onClick={() => setWIdx(i)}>
            {it.title}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Timeline track */}
          <line x1="28" y1="62" x2="332" y2="62" stroke="var(--border)" strokeWidth="4" strokeLinecap="round" />
          <line x1="28" y1="62" x2={w.x} y2="62" stroke={w.color} strokeWidth="4" strokeLinecap="round" className="svg-smooth" />

          {TLIT1_WORKS.map((it, i) => {
            const active = i === wIdx;
            return (
              <g key={it.id} onClick={() => setWIdx(i)} style={{ cursor: 'pointer' }}>
                <circle
                  cx={it.x}
                  cy="62"
                  r={active ? 13 : 9}
                  fill={active ? it.color : 'var(--bg-elev)'}
                  stroke={it.color}
                  strokeWidth="2.4"
                  className="svg-spring"
                />
                <text x={it.x} y="65.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={active ? '#ffffff' : 'var(--text)'}>
                  {i + 1}
                </text>
                <text x={it.x} y="41" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={active ? it.color : 'var(--text-muted)'}>
                  {it.era.split(' ')[0]}
                </text>
                <text x={it.x} y="88" textAnchor="middle" fontSize="8.7" fontWeight={active ? '800' : '600'} fill={active ? 'var(--text)' : 'var(--text-sub)'}>
                  {it.short}
                </text>
              </g>
            );
          })}

          {/* Selected work summary box */}
          <rect x="14" y="102" width="332" height="62" rx="13" fill="var(--glass-soft-bg)" stroke={w.color} strokeWidth="1.8" />
          <rect x="24" y="110" width="90" height="18" rx="9" fill={w.color} />
          <text x="69" y="122.2" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#ffffff">
            {w.era}
          </text>
          <text x="124" y="123" fontSize="12" fontWeight="800" fill="var(--text)">
            {w.title}
          </text>
          <text x="24" y="146" fontSize="9.1" fontWeight="600" fill="var(--text-sub)">
            {tab === 'author'
              ? w.author.slice(0, 48)
              : tab === 'scene'
                ? 'ฉากเด่น: ' + w.scene.slice(0, 44) + '…'
                : 'คุณค่า: ' + w.value.slice(0, 46) + '…'}
          </text>
          <text x="24" y="158" fontSize="7.8" fill="var(--text-muted)">
            แตะแท็บด้านล่างเพื่ออ่านฉบับเต็ม • เรียงตามสมัยที่ประพันธ์ (ร.1 → ร.6)
          </text>
        </svg>
      </div>

      <div className="lab-pill-group">
        {[
          { k: 'author', label: 'ผู้แต่ง/ฉันทลักษณ์' },
          { k: 'scene', label: 'ฉากเด่น' },
          { k: 'value', label: 'คุณค่าที่ออกสอบ' },
        ].map((t) => (
          <button
            key={t.k}
            className={`lab-pill ${tab === t.k ? 'active' : ''}`}
            style={tab === t.k ? { background: w.color } : undefined}
            onClick={() => setTab(t.k)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สมัยที่แต่ง</div>
          <div className="lab-readout-v" style={{ color: w.color }}>{w.era}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">หมวดที่กำลังดู</div>
          <div className="lab-readout-v">
            {tab === 'author' ? 'ผู้แต่ง/คำประพันธ์' : tab === 'scene' ? 'ฉากสำคัญ' : 'คุณค่า/ข้อสอบ'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>{w.title}:</strong> {w[tab]}
        {accent && ''}
      </div>
    </div>
  );
}

// =========================================================
// 6. tlit-2: โวหารภาพพจน์ 8 ชนิดใน 3 วิ (Keyword Detector)
// =========================================================
const TLIT2_FIGS = [
  {
    name: 'อุปมา',
    eng: 'Simile',
    color: BLUE,
    before: 'ปัญญา',
    trigger: 'ประดุจดัง',
    after: 'อาวุธ',
    rule: 'เปรียบว่า "เหมือน" มีคำเชื่อมชัดเจน (ดุจ ดั่ง ราว ปาน เพียง)',
    badge: 'eq',
  },
  {
    name: 'อุปลักษณ์',
    eng: 'Metaphor',
    color: VIOLET,
    before: 'ครู',
    trigger: 'คือ',
    after: 'เรือจ้างส่งฝั่ง',
    rule: 'เปรียบตรงว่าเป็นสิ่งนั้นเลย (ใช้ "เป็น / คือ" ไม่มีคำว่าเหมือน)',
    badge: 'is',
  },
  {
    name: 'บุคคลวัต',
    eng: 'Personification',
    color: TEAL,
    before: 'สายลม',
    trigger: 'กระซิบ',
    after: 'ใบไม้เริงระบำ',
    rule: 'สมมติให้สิ่งไม่มีชีวิต/ธรรมชาติทำกิริยาหรือรู้สึกแบบคน',
    badge: 'face',
  },
  {
    name: 'อติพจน์',
    eng: 'Hyperbole',
    color: ROSE,
    before: 'เรียมร่ำ',
    trigger: 'น้ำเนตรท่วมถึงพรหม',
    after: '',
    rule: 'กล่าวเกินความจริงอย่างมากเพื่อเน้นอารมณ์ให้เข้มข้น',
    badge: 'wave',
  },
  {
    name: 'สัทพจน์',
    eng: 'Onomatopoeia',
    color: DEEP_AMBER,
    before: 'ฟ้าคำรามดัง',
    trigger: 'ครืนๆ',
    after: 'เปรี้ยงๆ',
    rule: 'เลียนเสียงธรรมชาติหรือเสียงกิริยา (ครืนๆ ซู่ซ่า จิ๊บๆ)',
    badge: 'sound',
  },
  {
    name: 'สัญลักษณ์',
    eng: 'Symbol',
    color: EMERALD,
    before: 'ถึงเป็น',
    trigger: 'กา',
    after: 'จะกล้าเทียบหงส์',
    rule: 'สิ่งหนึ่งแทนความหมายสากล (กา=ต่ำต้อย, หงส์=สูงศักดิ์, ดอกบัว=ปัญญา)',
    badge: 'star',
  },
  {
    name: 'ปฏิพากย์',
    eng: 'Paradox',
    color: ROSE,
    before: 'ยิ่ง',
    trigger: 'รีบยิ่งช้า',
    after: 'แพ้เป็นพระ',
    rule: 'ถ้อยคำขัดแย้งกันในประโยคเดียวแต่แฝงความจริงเชิงปรัชญา',
    badge: 'swap',
  },
  {
    name: 'นามนัย',
    eng: 'Metonymy',
    color: BLUE,
    before: '',
    trigger: 'เก้าอี้นายก',
    after: 'กำลังสั่นคลอน',
    rule: 'ใช้ส่วนเด่นหรือสิ่งใกล้ชิดมาเรียกแทนทั้งหมด (เก้าอี้=ตำแหน่ง)',
    badge: 'chair',
  },
];

function FigBadgeIcon({ kind, color }) {
  return (
    <g transform="translate(26, 22)">
      <circle cx="20" cy="20" r="20" fill={color} />
      {kind === 'eq' && (
        <g stroke="#fff" strokeWidth="3" strokeLinecap="round">
          <line x1="12" y1="16" x2="28" y2="16" />
          <line x1="12" y1="24" x2="28" y2="24" />
        </g>
      )}
      {kind === 'is' && (
        <text x="20" y="25" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
          คือ
        </text>
      )}
      {kind === 'face' && (
        <g stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <circle cx="20" cy="20" r="9" />
          <circle cx="17" cy="18" r="1.2" fill="#fff" />
          <circle cx="23" cy="18" r="1.2" fill="#fff" />
          <path d="M16,23 Q20,27 24,23" />
        </g>
      )}
      {kind === 'wave' && (
        <path d="M10,24 Q15,10 20,20 T30,14" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      )}
      {kind === 'sound' && (
        <g stroke="#fff" strokeWidth="2.3" fill="none" strokeLinecap="round">
          <path d="M12,17 L16,17 L21,12 L21,28 L16,23 L12,23 Z" fill="#fff" stroke="none" />
          <path d="M25,16 Q28,20 25,24" />
          <path d="M28,13 Q33,20 28,27" />
        </g>
      )}
      {kind === 'star' && (
        <polygon points="20,9 23,17 31,17 24.5,22 27,30 20,25 13,30 15.5,22 9,17 17,17" fill="#fff" />
      )}
      {kind === 'swap' && (
        <g stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M12,16 L27,16 M23,12 L27,16 L23,20" />
          <path d="M28,24 L13,24 M17,20 L13,24 L17,28" />
        </g>
      )}
      {kind === 'chair' && (
        <g stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14,12 L14,22 L26,22 L26,15" />
          <line x1="14" y1="22" x2="14" y2="29" />
          <line x1="26" y1="22" x2="26" y2="29" />
        </g>
      )}
    </g>
  );
}

function Tlit2Lab({ accent }) {
  const [idx, setIdx] = useState(0);
  const f = TLIT2_FIGS[idx];

  return (
    <div>
      <h4 className="lab-title">เครื่องจับคำสำคัญโวหารภาพพจน์ 8 ชนิดใน 3 วิ</h4>
      <p className="lab-desc">เลือกชนิดภาพพจน์เพื่อสแกน "คำกระตุ้น" (Trigger Word) ที่ใช้ตัดชอยส์ในห้องสอบ</p>

      <div className="lab-pill-group">
        {TLIT2_FIGS.map((it, i) => (
          <button key={it.name} className={`lab-pill ${idx === i ? 'active' : ''}`} onClick={() => setIdx(i)}>
            {it.name}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Header with badge */}
          <rect x="12" y="10" width="336" height="64" rx="14" fill="var(--glass-soft-bg)" stroke={f.color} strokeWidth="1.8" />
          <FigBadgeIcon kind={f.badge} color={f.color} />
          <text x="80" y="37" fontSize="16" fontWeight="800" fill="var(--text)">
            {f.name}
          </text>
          <text x="80" y="54" fontSize="10" fontWeight="600" fill={f.color}>
            {f.eng} • โวหารภาพพจน์ที่ {idx + 1}/8
          </text>
          <rect x="262" y="29" width="72" height="22" rx="11" fill={f.color} />
          <text x="298" y="43.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
            จับใน 3 วิ!
          </text>

          {/* Quote strip with trigger highlight */}
          <rect x="12" y="84" width="336" height="54" rx="13" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="180" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
            ตัวอย่างบทกวี / ประโยคออกสอบ
          </text>
          <text x="180" y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
            “{f.before && `${f.before} `}[{f.trigger}]{f.after && ` ${f.after}`}”
          </text>

          {/* Highlighted trigger pill */}
          <rect x="86" y="146" width="188" height="22" rx="11" fill={f.color} />
          <text x="180" y="160.2" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#ffffff">
            คำสังเกต: “{f.trigger}”
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">คำกระตุ้น (Trigger)</div>
          <div className="lab-readout-v" style={{ color: f.color }}>{f.trigger}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">กลุ่มเทียบเคียง</div>
          <div className="lab-readout-v">
            {idx < 2 ? 'เปรียบเทียบ' : idx < 5 ? 'จินตภาพ/เสียง' : 'ความหมายแฝง'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>วิธีแยกขาด:</strong> {f.rule}
        {accent && ''}
      </div>
    </div>
  );
}

// =========================================================
// 7. tlit-3: รสวรรณคดี 4 รส (4-Rasa Mood Analyzer)
// =========================================================
const TLIT3_RASAS = [
  { key: 'sao', label: 'เสาวรจนี', sub: 'ชมโฉม/งาม', color: DEEP_AMBER },
  { key: 'nari', label: 'นารีปราโมทย์', sub: 'เกี้ยว/รัก', color: ROSE },
  { key: 'pirot', label: 'พิโรธวาทัง', sub: 'โกรธ/ประชด', color: VIOLET },
  { key: 'salla', label: 'สัลลาปังคพิสัย', sub: 'โศก/พราก', color: BLUE },
];

const TLIT3_VERSES = [
  {
    verse: 'พิศพักตร์ผ่องเพียงจันทรา งามเนตรดังตาเนื้อทราย',
    cue: 'พิศพักตร์ / งามเนตร',
    answer: 'sao',
    why: 'ชื่นชมความงดงามของใบหน้าและดวงตา → เสาวรจนี (บทชมโฉม)',
  },
  {
    verse: 'ชิชะช่างเจรจาโอหัง ไม่เกรงกำลังกูเลยหรือเหวย',
    cue: 'ชิชะ / โอหัง / เหวย',
    answer: 'pirot',
    why: 'ถ้อยคำดุดัน โกรธเกรี้ยว ท้าทาย → พิโรธวาทัง (บทโกรธ)',
  },
  {
    verse: 'เรียมร่ำน้ำเนตรท่วม ถึงพรหม',
    cue: 'ร่ำ / น้ำเนตร',
    answer: 'salla',
    why: 'คร่ำครวญร้องไห้จากความพลัดพราก (นิราศนรินทร์) → สัลลาปังคพิสัย (บทโศก)',
  },
  {
    verse: 'น้องเอยพี่รักเจ้า ดวงใจพี่เฝ้าถนอม',
    cue: 'น้องเอย / พี่รักเจ้า',
    answer: 'nari',
    why: 'แสดงความรักใคร่ อ่อนหวาน โอ้โลมเกี้ยวพาราสี → นารีปราโมทย์',
  },
  {
    verse: 'ปราสาททองผ่องอำไพ งามวิไลเพริศพริ้งตา',
    cue: 'ผ่องอำไพ / งามวิไล',
    answer: 'sao',
    why: 'กับดัก! เสาวรจนีไม่ใช่ชมแต่ผู้หญิง ชมปราสาท/ธรรมชาติงดงามก็เป็นเสาวรจนี!',
  },
];

function Tlit3Lab({ accent }) {
  const [cur, setCur] = useState(0);
  const [picks, setPicks] = useState({});
  const item = TLIT3_VERSES[cur];
  const picked = picks[cur];
  const ok = picked === item.answer;
  const score = TLIT3_VERSES.filter((v, i) => picks[i] === v.answer).length;
  const ansInfo = TLIT3_RASAS.find((r) => r.key === item.answer);

  return (
    <div>
      <h4 className="lab-title">วิเคราะห์อารมณ์รสวรรณคดี 4 รส</h4>
      <p className="lab-desc">อ่านกลอนแล้วจับอารมณ์หลักกับคำบ่งชี้ เพื่อเลือกรสวรรณคดีที่ถูกต้อง</p>

      <div className="lab-pill-group">
        {TLIT3_VERSES.map((v, i) => {
          const p = picks[i];
          const right = p === v.answer;
          return (
            <button
              key={i}
              className={`lab-pill ${cur === i ? 'active' : ''}`}
              style={
                cur !== i && p
                  ? { background: right ? 'var(--success-soft)' : 'var(--danger-soft)', color: right ? 'var(--success)' : 'var(--danger)' }
                  : undefined
              }
              onClick={() => setCur(i)}
            >
              บทที่ {i + 1} {p ? (right ? '✓' : '✗') : ''}
            </button>
          );
        })}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Quote card */}
          <rect
            x="14"
            y="10"
            width="332"
            height="72"
            rx="14"
            fill="var(--glass-soft-bg)"
            stroke={!picked ? accent || '#F59E0B' : ok ? EMERALD : ROSE}
            strokeWidth="1.9"
          />
          <text x="180" y="30" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
            บทที่ {cur + 1} / {TLIT3_VERSES.length} • คะแนน {score}/{TLIT3_VERSES.length}
          </text>
          {(() => {
            const [v1, v2] = splitTwoLines(item.verse, 36);
            return (
              <>
                <text x="180" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text)">
                  “{v1}{v2 ? '' : '”'}
                </text>
                {v2 && (
                  <text x="180" y="70" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--text)">
                    {v2}”
                  </text>
                )}
                {picked && !v2 && (
                  <text x="180" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={ansInfo.color}>
                    คำบ่งชี้อารมณ์: {item.cue}
                  </text>
                )}
              </>
            );
          })()}

          {/* 4 Mood meters */}
          {TLIT3_RASAS.map((r, i) => {
            const x = 14 + i * 85;
            const isAns = picked && r.key === item.answer;
            const isWrongPick = picked === r.key && r.key !== item.answer;
            const h = isAns ? 54 : isWrongPick ? 28 : 16;
            return (
              <g key={r.key}>
                <rect x={x} y="92" width="77" height="58" rx="9" fill="var(--glass-soft-bg)" stroke={isAns ? r.color : isWrongPick ? ROSE : 'var(--border)'} strokeWidth={isAns || isWrongPick ? '1.8' : '1'} />
                <rect x={x + 8} y={146 - h} width="61" height={h} rx="6" fill={isAns ? r.color : isWrongPick ? ROSE : 'var(--border)'} opacity={isAns ? 0.92 : 0.45} className="svg-bar" />
                <text x={x + 38.5} y="162" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--text-sub)">
                  {r.sub}
                </text>
              </g>
            );
          })}

          {/* Score track */}
          <rect x="14" y="168" width="332" height="5" rx="2.5" fill="var(--border)" />
          <rect x="14" y="168" width={(score / TLIT3_VERSES.length) * 332} height="5" rx="2.5" fill={EMERALD} className="svg-bar" />
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6, marginBottom: 8 }}>
        {TLIT3_RASAS.map((r) => {
          const isChosen = picked === r.key;
          const tone = !picked ? 'neutral' : r.key === item.answer ? 'ok' : isChosen ? 'bad' : 'neutral';
          return (
            <button
              key={r.key}
              style={{ ...cardBtnStyle(isChosen, tone), fontWeight: 700 }}
              onClick={() => setPicks((prev) => ({ ...prev, [cur]: r.key }))}
            >
              {r.label} <span style={{ fontWeight: 500, color: 'var(--text-sub)' }}>({r.sub})</span>
            </button>
          );
        })}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">คำบ่งชี้อารมณ์</div>
          <div className="lab-readout-v" style={{ color: picked ? ansInfo.color : 'var(--text-muted)' }}>
            {picked ? item.cue : 'แตะเลือกคำตอบก่อน'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คะแนนสะสม</div>
          <div className="lab-readout-v">{score} / {TLIT3_VERSES.length}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>วิเคราะห์:</strong> {picked ? item.why : 'สูตรจำสั้น: เสาวรจนี=ชม • นารีปราโมทย์=จีบ/รัก • พิโรธวาทัง=โกรธ/ประชด • สัลลาปังคพิสัย=เศร้า/พลัดพราก'}
      </div>
    </div>
  );
}

// =========================================================
// 8. tlit-4: ฉันทลักษณ์ (Prosody Diagram Builder)
// =========================================================
function Tlit4Lab({ accent }) {
  const [form, setForm] = useState('khlong');
  const [slotInfo, setSlotInfo] = useState('แตะวงกลมใดก็ได้บนผัง เพื่อดูบังคับเอก–โทหรือสัมผัส');

  const selectForm = (f) => {
    setForm(f);
    if (f === 'khlong') setSlotInfo('โคลงสี่สุภาพ: เอก 7 โท 4 (คำตายแทนเอกได้!) • เอกโทษ ค่า←ข้า / โทโทษ เหล้น←เล่น');
    if (f === 'klon') setSlotInfo('กลอนสุภาพ: 4 วรรค (สดับ-รับ-รอง-ส่ง) วรรคละ 7–9 คำ • ท้ายวรรครับห้ามเสียงสามัญ!');
    if (f === 'kap') setSlotInfo('กาพย์ยานี 11: วรรคหน้า 5 คำ + วรรคหลัง 6 คำ = 11 คำ/บาท ไม่บังคับเอก-โท');
    if (f === 'rai') setSlotInfo('ร่ายสุภาพ: วรรคละ ~5 คำ ส่งสัมผัสคำท้ายไปคำที่ 1–3 ของวรรคถัดไป');
  };

  // Canonical Khlong Si Suphap 4 baht (Ek 7, Tho 4)
  // b1: 4=ek, 5=tho | r1=7
  // b2: 2=ek, 6=ek, 7=tho | r1_t=5, r2=7
  // b3: 3=ek, 7=ek | r1_t=5
  // b4: 2=ek, 5=tho, 6=ek, 7=tho | r2_t=5
  const khlongRows = [
    { label: 'บาท 1', counts: [5, 2], ek: [3], tho: [4], rhyme: [6], sroi: true },
    { label: 'บาท 2', counts: [5, 2], ek: [1, 5], tho: [6], rhyme: [4, 6], sroi: false },
    { label: 'บาท 3', counts: [5, 2], ek: [2, 6], tho: [], rhyme: [4], sroi: true },
    { label: 'บาท 4', counts: [5, 4], ek: [1, 5], tho: [4, 6], rhyme: [4], sroi: false },
  ];

  const khlongPos = (bi, wi) => {
    const gap = wi >= 5 ? 16 : 0;
    return { cx: 68 + wi * 24 + gap, cy: 36 + bi * 31 };
  };

  return (
    <div>
      <h4 className="lab-title">ผังฉันทลักษณ์โต้ตอบ (โคลง กลอน กาพย์ ร่าย)</h4>
      <p className="lab-desc">เลือกคำประพันธ์แล้วแตะจุดคำเพื่อดูข้อบังคับเสียงเอก–โท และเส้นโยงสัมผัส</p>

      <div className="lab-pill-group">
        {[
          { k: 'khlong', label: 'โคลงสี่สุภาพ' },
          { k: 'klon', label: 'กลอนสุภาพ' },
          { k: 'kap', label: 'กาพย์ยานี 11' },
          { k: 'rai', label: 'ร่ายสุภาพ' },
        ].map((t) => (
          <button key={t.k} className={`lab-pill ${form === t.k ? 'active' : ''}`} onClick={() => selectForm(t.k)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {form === 'khlong' && (
            <g>
              {/* Rhyme arcs */}
              <path
                d={`M${khlongPos(0, 6).cx},${khlongPos(0, 6).cy} Q264,52 ${khlongPos(1, 4).cx},${khlongPos(1, 4).cy}`}
                fill="none"
                stroke={BLUE}
                strokeWidth="1.6"
                strokeDasharray="3 2"
              />
              <path
                d={`M${khlongPos(1, 4).cx},${khlongPos(1, 4).cy} Q140,84 ${khlongPos(2, 4).cx},${khlongPos(2, 4).cy}`}
                fill="none"
                stroke={BLUE}
                strokeWidth="1.6"
                strokeDasharray="3 2"
              />
              <path
                d={`M${khlongPos(1, 6).cx},${khlongPos(1, 6).cy} Q264,98 ${khlongPos(3, 4).cx},${khlongPos(3, 4).cy}`}
                fill="none"
                stroke={TEAL}
                strokeWidth="1.6"
                strokeDasharray="3 2"
              />

              {khlongRows.map((row, bi) => {
                const total = row.counts[0] + row.counts[1];
                return (
                  <g key={row.label}>
                    <text x="16" y={39 + bi * 31} fontSize="9.2" fontWeight="700" fill="var(--text-sub)">
                      {row.label}
                    </text>
                    {Array.from({ length: total }).map((_, wi) => {
                      const { cx, cy } = khlongPos(bi, wi);
                      const isEk = row.ek.includes(wi);
                      const isTho = row.tho.includes(wi);
                      const isRhyme = row.rhyme.includes(wi);
                      const fill = isEk ? DEEP_AMBER : isTho ? ROSE : 'var(--glass-soft-bg)';
                      const stroke = isRhyme ? BLUE : isEk ? DEEP_AMBER : isTho ? ROSE : 'var(--text-muted)';
                      return (
                        <g
                          key={wi}
                          style={{ cursor: 'pointer' }}
                          onClick={() =>
                            setSlotInfo(
                              isEk
                                ? `${row.label} คำที่ ${wi + 1}: บังคับ "เอก" (ใช้คำตายแทนได้! หรือเอกโทษ เช่น ค่า←ข้า)`
                                : isTho
                                  ? `${row.label} คำที่ ${wi + 1}: บังคับ "โท" (ห้ามใช้คำตายแทน! ใช้โทโทษ เช่น เหล้น←เล่น)`
                                  : isRhyme
                                    ? `${row.label} คำที่ ${wi + 1}: ตำแหน่งส่ง/รับสัมผัสนอกบังคับ!`
                                    : `${row.label} คำที่ ${wi + 1}: คำอิสระ (เลือกเสียงได้ตามความไพเราะ)`
                            )
                          }
                        >
                          <circle cx={cx} cy={cy} r="9.5" fill={fill} stroke={stroke} strokeWidth={isRhyme ? '2.4' : '1.4'} className="svg-spring" />
                          <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="9" fontWeight="800" fill={isEk || isTho ? '#fff' : 'var(--text)'}>
                            {isEk ? '่' : isTho ? '้' : wi + 1}
                          </text>
                        </g>
                      );
                    })}
                    {row.sroi &&
                      [0, 1].map((si) => (
                        <g
                          key={si}
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSlotInfo(`${row.label}: คำสร้อย (เติมได้ 2 คำท้ายบาท 1 และ 3 เช่น เอย พี่เอย แล นา)`)}
                        >
                          <circle cx={256 + si * 22} cy={36 + bi * 31} r="8" fill="transparent" stroke="var(--text-muted)" strokeDasharray="2 2" />
                          <text x={256 + si * 22} y={39 + bi * 31} textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
                            ส
                          </text>
                        </g>
                      ))}
                  </g>
                );
              })}

              {/* Legend */}
              <rect x="14" y="148" width="332" height="21" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <circle cx="32" cy="158.5" r="5" fill={DEEP_AMBER} />
              <text x="41" y="161.5" fontSize="8.4" fontWeight="700" fill="var(--text)">เอก 7 แห่ง</text>
              <circle cx="102" cy="158.5" r="5" fill={ROSE} />
              <text x="111" y="161.5" fontSize="8.4" fontWeight="700" fill="var(--text)">โท 4 แห่ง</text>
              <circle cx="172" cy="158.5" r="5" fill="none" stroke={BLUE} strokeWidth="2" />
              <text x="181" y="161.5" fontSize="8.4" fontWeight="700" fill="var(--text)">สัมผัสนอก</text>
              <text x="284" y="161.5" textAnchor="middle" fontSize="8.1" fill="var(--text-sub)">ส = สร้อย (ไม่บังคับ)</text>
            </g>
          )}

          {form === 'klon' && (
            <g>
              {/* Rhyme arcs */}
              <path d="M292,38 Q220,56 144,68" fill="none" stroke={BLUE} strokeWidth="1.8" />
              <path d="M292,70 Q328,88 292,102" fill="none" stroke={TEAL} strokeWidth="1.8" />
              <path d="M292,102 Q220,120 144,134" fill="none" stroke={TEAL} strokeWidth="1.8" />
              {[
                { name: 'สดับ', rule: 'ท้ายวรรคได้ทุกเสียง', y: 36, c: 'var(--text-muted)' },
                { name: 'รับ', rule: 'ห้ามสามัญ! (นิยมจัตวา/เอก/โท)', y: 68, c: ROSE },
                { name: 'รอง', rule: 'นิยมสามัญ/ตรี', y: 100, c: EMERALD },
                { name: 'ส่ง', rule: 'นิยมสามัญ/ตรี', y: 132, c: EMERALD },
              ].map((line, li) => (
                <g key={line.name}>
                  <text x="16" y={line.y + 4} fontSize="10.2" fontWeight="800" fill="var(--text)">
                    {line.name}
                  </text>
                  {Array.from({ length: 8 }).map((_, wi) => {
                    const cx = 86 + wi * 29;
                    const isEnd = wi === 7;
                    const isRecv = (li === 1 || li === 3) && wi === 2;
                    return (
                      <circle
                        key={wi}
                        cx={cx}
                        cy={line.y}
                        r="9.5"
                        fill={isEnd ? line.c : isRecv ? BLUE : 'var(--glass-soft-bg)'}
                        stroke={isEnd ? line.c : isRecv ? BLUE : 'var(--text-muted)'}
                        style={{ cursor: 'pointer' }}
                        onClick={() =>
                          setSlotInfo(
                            isEnd
                              ? `วรรค${line.name} คำท้าย: ${line.rule}`
                              : isRecv
                                ? `วรรค${line.name} คำที่ 3: รับสัมผัสสระจากคำท้ายวรรคก่อนหน้า (เลื่อนได้คำที่ 1–5)`
                                : `วรรค${line.name} คำที่ ${wi + 1}: กลอนสุภาพนิยม 7–9 คำ (กลอนบทละคร 6–7 คำ)`
                          )
                        }
                      />
                    );
                  })}
                </g>
              ))}
              <rect x="14" y="150" width="332" height="20" rx="7" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="180" y="163.5" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--text-sub)">
                แตะคำท้ายวรรคเพื่อตรวจกฎเสียงวรรณยุกต์ • แดง = ห้ามสามัญ!
              </text>
            </g>
          )}

          {form === 'kap' && (
            <g>
              <path d="M168,54 Q198,38 232,54" fill="none" stroke={BLUE} strokeWidth="1.8" />
              <path d="M322,60 Q320,90 168,108" fill="none" stroke={TEAL} strokeWidth="1.8" />
              <path d="M168,118 Q198,134 232,118" fill="none" stroke={VIOLET} strokeWidth="1.6" strokeDasharray="3 2" />
              {[
                { label: 'บาท 1 (5 + 6)', y: 56, isR1: true },
                { label: 'บาท 2 (5 + 6)', y: 112, isR1: false },
              ].map((b) => (
                <g key={b.label}>
                  <text x="14" y={b.y + 4} fontSize="8.8" fontWeight="700" fill="var(--text-sub)">
                    {b.label}
                  </text>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <circle
                      key={`f${i}`}
                      cx={92 + i * 19}
                      cy={b.y}
                      r="7.8"
                      fill={i === 4 ? (b.isR1 ? BLUE : TEAL) : 'var(--glass-soft-bg)'}
                      stroke={i === 4 ? (b.isR1 ? BLUE : TEAL) : 'var(--text-muted)'}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSlotInfo(`${b.label} วรรคหน้า คำที่ ${i + 1}: จังหวะอ่าน 2–3 • ${i === 4 ? 'ส่งสัมผัสไปคำที่ 3 วรรคหลัง' : 'ไม่บังคับเอก–โท'}`)}
                    />
                  ))}
                  {Array.from({ length: 6 }).map((_, i) => (
                    <circle
                      key={`b${i}`}
                      cx={202 + i * 24}
                      cy={b.y}
                      r="7.8"
                      fill={i === 2 ? BLUE : b.isR1 && i === 5 ? TEAL : 'var(--glass-soft-bg)'}
                      stroke={i === 2 ? BLUE : b.isR1 && i === 5 ? TEAL : 'var(--text-muted)'}
                      style={{ cursor: 'pointer' }}
                      onClick={() =>
                        setSlotInfo(
                          i === 2
                            ? `${b.label} วรรคหลัง คำที่ 3: รับสัมผัสจากคำสุดท้ายวรรคหน้า (นิยมคำที่ 3 หรือ 1)`
                            : b.isR1 && i === 5
                              ? 'คำท้ายบาท 1: ส่งสัมผัสไปคำท้ายวรรคหน้าของบาท 2'
                              : `${b.label} วรรคหลัง คำที่ ${i + 1}: จังหวะอ่าน 3–3 • ไม่บังคับเอก–โท`
                        )
                      }
                    />
                  ))}
                </g>
              ))}
              <rect x="14" y="148" width="332" height="21" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="180" y="162" textAnchor="middle" fontSize="8.9" fontWeight="600" fill="var(--text-sub)">
                หน้า 5 คำ (2-3) + หลัง 6 คำ (3-3) = 11 คำ/บาท • 1 บท = 22 คำ
              </text>
            </g>
          )}

          {form === 'rai' && (
            <g>
              {[0, 1, 2, 3].map((row) => {
                const y = 32 + row * 31;
                return (
                  <g key={row}>
                    <text x="18" y={y + 4} fontSize="9.2" fontWeight="700" fill="var(--text-sub)">
                      วรรค {row + 1}
                    </text>
                    {Array.from({ length: 5 }).map((_, wi) => {
                      const cx = 86 + wi * 38;
                      const isSend = wi === 4 && row < 3;
                      const isRecv = row > 0 && wi <= 2;
                      return (
                        <circle
                          key={wi}
                          cx={cx}
                          cy={y}
                          r="9.5"
                          fill={isSend ? DEEP_AMBER : isRecv && wi === 1 ? TEAL : 'var(--glass-soft-bg)'}
                          stroke={isSend ? DEEP_AMBER : isRecv ? TEAL : 'var(--text-muted)'}
                          strokeDasharray={isRecv && wi !== 1 ? '3 2' : undefined}
                          style={{ cursor: 'pointer' }}
                          onClick={() =>
                            setSlotInfo(
                              isSend
                                ? `วรรค ${row + 1} คำท้าย: ส่งสัมผัสต่อเนื่องไปคำที่ 1, 2 หรือ 3 ของวรรคถัดไป`
                                : isRecv
                                  ? `วรรค ${row + 1} คำที่ ${wi + 1}: ตำแหน่งรับสัมผัสจากคำท้ายวรรคก่อนหน้า`
                                  : 'ร่ายสุภาพ: 5 คำ/วรรค (ร่ายยาวไม่จำกัดคำ ส่งไป 1–5 คำแรก จบด้วย "นั้นแล")'
                            )
                          }
                        />
                      );
                    })}
                    {row < 3 && (
                      <path d={`M238,${y + 9} Q238,${y + 20} 124,${y + 22}`} fill="none" stroke={DEEP_AMBER} strokeWidth="1.6" strokeDasharray="3 2" />
                    )}
                  </g>
                );
              })}
              <rect x="258" y="102" width="88" height="36" rx="10" fill="var(--glass-soft-bg)" stroke={VIOLET} strokeWidth="1.5" />
              <text x="302" y="118" textAnchor="middle" fontSize="8.3" fontWeight="700" fill={VIOLET}>
                ปิดท้ายด้วย
              </text>
              <text x="302" y="131" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
                โคลงสองสุภาพ
              </text>
              <rect x="14" y="150" width="332" height="20" rx="7" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="180" y="163.5" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text-sub)">
                ร่ายสุภาพ ≈ 5 คำ/วรรค • ร่ายยาว (กัณฑ์มัทรี) ไม่จำกัดคำ ลงท้าย "นั้นแล"
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนคำบังคับ / บท</div>
          <div className="lab-readout-v">
            {form === 'khlong' ? '30 คำ (+สร้อยได้ 4)' : form === 'klon' ? '4 วรรค (7–9 คำ)' : form === 'kap' ? '22 คำ (5-6 / 5-6)' : 'ไม่จำกัดวรรค'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดหลอกข้อสอบ</div>
          <div className="lab-readout-v" style={{ color: ROSE }}>
            {form === 'khlong' ? 'คำตายแทนโทไม่ได้!' : form === 'klon' ? 'ท้ายรับห้ามสามัญ' : form === 'kap' ? 'ไม่บังคับเอก–โท' : 'ส่งต่อ 1–3 คำแรก'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กฎที่เลือก:</strong> {slotInfo}
        {form === 'khlong' && ' • ตัวอย่างเอกโทษ: ค่า ← ข้า (ท่า←ถ้า) | โทโทษ: เหล้น ← เล่น (แหม้น←แม่น)'}
        {accent && ''}
      </div>
    </div>
  );
}

// =========================================================
// 9. tc-1: องค์ประกอบการสื่อสาร & อุปสรรค (SMCR Noise Simulator)
// =========================================================
const TC1_NOISES = [
  { key: 'none', label: 'ไม่มีอุปสรรค', target: -1, clarity: 100, color: EMERALD, fix: 'ส่งสารชัดเจน + ผู้รับส่ง Feedback กลับตรงประเด็น = การสื่อสารสัมฤทธิผล!' },
  { key: 'phys', label: 'เสียงรบกวนกายภาพ', target: 2, clarity: 42, color: DEEP_AMBER, fix: 'กระทบ C (ช่องทาง/สิ่งแวดล้อม): ย้ายไปที่เงียบ เพิ่มความดังเสียง หรือใช้สื่อภาพประกอบ' },
  { key: 'jargon', label: 'ศัพท์เทคนิค', target: 1, clarity: 52, color: VIOLET, fix: 'กระทบ M (การเข้ารหัส–ถอดรหัสสาร): อธิบายคำศัพท์ให้เหมาะกับพื้นฐานความรู้ของผู้รับ' },
  { key: 'bias', label: 'อคติผู้รับสาร', target: 3, clarity: 34, color: ROSE, fix: 'กระทบ R (ผู้รับสาร): เปิดใจรับฟังอย่างเป็นกลาง แยกเนื้อหาออกจากตัวบุคคล' },
  { key: 'tech', label: 'สื่อขัดข้อง', target: 2, clarity: 24, color: ROSE, fix: 'กระทบ C (สื่อ/อุปกรณ์): ตรวจสอบไมค์/อินเทอร์เน็ตล่วงหน้า และเตรียมช่องทางสำรอง' },
];

function Tc1Lab({ accent }) {
  const [nKey, setNKey] = useState('none');
  const n = TC1_NOISES.find((x) => x.key === nKey);
  const nodes = [
    { k: 'S', t: 'ผู้ส่งสาร', x: 18 },
    { k: 'M', t: 'สาร', x: 104 },
    { k: 'C', t: 'ช่องทาง', x: 190 },
    { k: 'R', t: 'ผู้รับสาร', x: 276 },
  ];

  return (
    <div>
      <h4 className="lab-title">จำลองอุปสรรคการสื่อสาร (SMCR + Feedback)</h4>
      <p className="lab-desc">เลือกประเภทอุปสรรคเพื่อดูว่ากระทบจุดใดและทำให้ความชัดเจนของสารลดลงกี่เปอร์เซ็นต์</p>

      <div className="lab-pill-group">
        {TC1_NOISES.map((it) => (
          <button
            key={it.key}
            className={`lab-pill ${nKey === it.key ? 'active' : ''}`}
            style={nKey === it.key ? { background: it.color } : undefined}
            onClick={() => setNKey(it.key)}
          >
            {it.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="tc1-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill={n.color} />
            </marker>
            <marker id="tc1-arr-fb" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill={BLUE} />
            </marker>
          </defs>

          {/* Noise strike indicator */}
          {n.target >= 0 && (
            <g className="svg-spring">
              <rect x={nodes[n.target].x - 6} y="8" width="78" height="22" rx="11" fill={n.color} />
              <text x={nodes[n.target].x + 33} y="22.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
                ⚡ อุปสรรค!
              </text>
              <line
                x1={nodes[n.target].x + 33}
                y1="30"
                x2={nodes[n.target].x + 33}
                y2="46"
                stroke={n.color}
                strokeWidth="2.4"
                strokeDasharray="3 2"
              />
            </g>
          )}

          {/* SMCR Nodes */}
          {nodes.map((nd, i) => {
            const hit = i === n.target;
            return (
              <g key={nd.k}>
                <rect
                  x={nd.x}
                  y="48"
                  width="66"
                  height="52"
                  rx="12"
                  fill="var(--glass-soft-bg)"
                  stroke={hit ? n.color : accent || '#F59E0B'}
                  strokeWidth={hit ? '2.5' : '1.4'}
                />
                <text x={nd.x + 33} y="70" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={hit ? n.color : 'var(--text)'}>
                  {nd.k}
                </text>
                <text x={nd.x + 33} y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text-sub)">
                  {nd.t}
                </text>
                {i < 3 && (
                  <line
                    x1={nd.x + 67}
                    y1="74"
                    x2={nodes[i + 1].x - 2}
                    y2="74"
                    stroke={n.color}
                    strokeWidth="2.1"
                    strokeDasharray={n.clarity < 60 && i >= n.target - 1 ? '3 3' : undefined}
                    markerEnd="url(#tc1-arr)"
                  />
                )}
              </g>
            );
          })}

          {/* Feedback loop */}
          <path
            d="M309,102 Q180,136 51,103"
            fill="none"
            stroke={BLUE}
            strokeWidth="1.7"
            strokeDasharray={n.clarity < 50 ? '4 4' : undefined}
            markerEnd="url(#tc1-arr-fb)"
          />
          <text x="180" y="131" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={BLUE}>
            ปฏิกิริยาตอบกลับ (Feedback)
          </text>

          {/* Clarity meter */}
          <text x="18" y="152" fontSize="9.2" fontWeight="700" fill="var(--text-sub)">
            ความชัดเจนของสาร: {n.clarity}%
          </text>
          <rect x="18" y="157" width="324" height="11" rx="5.5" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect x="18" y="157" width={(n.clarity / 100) * 324} height="11" rx="5.5" fill={n.color} className="svg-bar" />
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ความชัดเจนของสาร</div>
          <div className="lab-readout-v" style={{ color: n.color }}>{n.clarity}%</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">องค์ประกอบที่ได้รับผล</div>
          <div className="lab-readout-v">{n.target < 0 ? 'สมบูรณ์ครบ SMCR' : `${nodes[n.target].k} (${nodes[n.target].t})`}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>แนวทางแก้ไข:</strong> {n.fix}
      </div>
    </div>
  );
}

// =========================================================
// 10. tc-2: การพูด & วจนภาษา vs อวจนภาษา (Mixer)
// =========================================================
const TC2_SITS = {
  report: {
    label: 'กล่าวรายงานทางการ',
    goal: 'ถ่ายทอดข้อมูลถูกต้อง ไม่ก้มอ่านสไลด์',
    baseScore: 28,
    weights: { posture: 24, eye: 26, tone: 22 },
    tip: 'ควรยืนตรงผึ่งผาย สบตาครูและเพื่อนทั่วห้อง และใช้น้ำเสียงชัดถ้อยชัดคำ',
  },
  group: {
    label: 'อภิปรายกลุ่ม',
    goal: 'ระดมความคิดหาข้อสรุปร่วมกัน (ไม่มีแพ้–ชนะ)',
    baseScore: 30,
    weights: { posture: 18, eye: 28, tone: 24 },
    tip: 'ต่างจากการโต้วาที! ควรสบตาคู่สนทนา รับฟังด้วยท่าทีเปิดกว้าง และใช้น้ำเสียงเป็นมิตร',
  },
  persuade: {
    label: 'โน้มน้าวใจ',
    goal: 'ชี้ปัญหา + ทางออก + เร้าอารมณ์ร่วม',
    baseScore: 22,
    weights: { posture: 22, eye: 26, tone: 30 },
    tip: 'น้ำเสียงหนัก–เบาและจังหวะเว้นวรรค (อวจนภาษา!) ช่วยตรึงความสนใจได้สูงสุด!',
  },
};

function Tc2Lab({ accent }) {
  const [sit, setSit] = useState('report');
  const [cues, setCues] = useState({ posture: true, eye: true, tone: false });
  const s = TC2_SITS[sit];
  const score = Math.min(
    100,
    s.baseScore + (cues.posture ? s.weights.posture : 0) + (cues.eye ? s.weights.eye : 0) + (cues.tone ? s.weights.tone : 0)
  );
  const arcLen = 220;
  const dash = (score / 100) * arcLen;
  const gaugeColor = score >= 80 ? EMERALD : score >= 55 ? DEEP_AMBER : ROSE;

  const toggleCue = (k) => setCues((prev) => ({ ...prev, [k]: !prev[k] }));

  return (
    <div>
      <h4 className="lab-title">มิกเซอร์การพูด: วจนภาษา vs อวจนภาษา</h4>
      <p className="lab-desc">เลือกสถานการณ์แล้วเปิด–ปิดองค์ประกอบ "อวจนภาษา" ดูผลต่อการมีส่วนร่วมของผู้ฟัง</p>

      <div className="lab-pill-group">
        {Object.entries(TC2_SITS).map(([k, val]) => (
          <button key={k} className={`lab-pill ${sit === k ? 'active' : ''}`} onClick={() => setSit(k)}>
            {val.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Semicircular engagement gauge */}
          <path d="M110,108 A70,70 0 0,1 250,108" fill="none" stroke="var(--border)" strokeWidth="14" strokeLinecap="round" />
          <path
            d="M110,108 A70,70 0 0,1 250,108"
            fill="none"
            stroke={gaugeColor}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${arcLen}`}
            className="svg-smooth"
          />
          <text x="180" y="92" textAnchor="middle" fontSize="24" fontWeight="800" fill="var(--text)">
            {score}%
          </text>
          <text x="180" y="109" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={gaugeColor}>
            ความสนใจผู้ฟัง
          </text>

          {/* Verbal vs Non-verbal badge row */}
          {[
            { k: 'posture', label: 'ท่าทาง/บุคลิก', x: 14 },
            { k: 'eye', label: 'การสบตา', x: 128 },
            { k: 'tone', label: 'น้ำเสียง/จังหวะ', x: 242 },
          ].map((c) => {
            const on = cues[c.k];
            return (
              <g key={c.k} onClick={() => toggleCue(c.k)} style={{ cursor: 'pointer' }}>
                <rect
                  x={c.x}
                  y="124"
                  width="104"
                  height="38"
                  rx="11"
                  fill={on ? gaugeColor : 'var(--glass-soft-bg)'}
                  stroke={on ? gaugeColor : 'var(--border)'}
                  strokeWidth="1.5"
                />
                <text x={c.x + 52} y="140" textAnchor="middle" fontSize="9.4" fontWeight="800" fill={on ? '#fff' : 'var(--text)'}>
                  {on ? '✓ ' : '+ '}{c.label}
                </text>
                <text x={c.x + 52} y="153" textAnchor="middle" fontSize="7.7" fontWeight="600" fill={on ? '#fff' : 'var(--text-muted)'}>
                  อวจนภาษา (+{s.weights[c.k]}%)
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lab-pill-group">
        {[
          { k: 'posture', label: 'ท่าทาง/บุคลิก' },
          { k: 'eye', label: 'การสบตา' },
          { k: 'tone', label: 'น้ำเสียง/จังหวะ' },
        ].map((c) => (
          <button
            key={c.k}
            className={`lab-pill ${cues[c.k] ? 'active' : ''}`}
            style={cues[c.k] ? { background: TEAL } : undefined}
            onClick={() => toggleCue(c.k)}
          >
            {cues[c.k] ? '✓ ' : ''}{c.label}
          </button>
        ))}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">เป้าหมายการพูด</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>{s.goal}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">กับดักข้อสอบ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', color: ROSE }}>น้ำเสียง = อวจนภาษา!</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>คำแนะนำ:</strong> {s.tip} (วจนภาษา = เฉพาะตัวถ้อยคำ/ข้อความสไลด์เท่านั้น!)
        {accent && ''}
      </div>
    </div>
  );
}

// =========================================================
// 11. tc-3: จับใจความ & ตำแหน่งประโยคใจความสำคัญ
// =========================================================
const TC3_STRUCTS = [
  {
    key: 'head',
    label: 'ต้นย่อหน้า',
    band: [0],
    sentences: [
      'การปลูกต้นไม้ในเมืองช่วยลดความร้อนและฟอกอากาศได้อย่างมีประสิทธิภาพ',
      'เช่น ร่มเงาไม้ช่วยลดอุณหภูมิผิวถนนได้ถึง 3–5 องศาเซลเซียส',
      'นอกจากนี้ใบไม้ยังช่วยดักจับฝุ่นละอองขนาดเล็กในอากาศอีกด้วย',
    ],
    ans: 0,
    why: 'แบบนิรนัย (พบบ่อยสุด): ตั้งประเด็นหลักไว้ประโยคแรก แล้วขยายด้วยคำว่า "เช่น / นอกจากนี้"',
  },
  {
    key: 'tail',
    label: 'ท้ายย่อหน้า',
    band: [2],
    sentences: [
      'ขวดน้ำพลาสติกใช้เวลาย่อยสลายนานกว่า 450 ปีในธรรมชาติ',
      'เศษไมโครพลาสติกยังตกค้างในสัตว์น้ำและย้อนกลับเข้าสู่ร่างกายมนุษย์',
      'ดังนั้นเราทุกคนจึงควรลดการใช้พลาสติกแบบใช้ครั้งเดียวทิ้งตั้งแต่วันนี้',
    ],
    ans: 2,
    why: 'แบบอุปนัย: ยกเหตุผลมาก่อนแล้วสรุปด้วยคำสัญญาณ "ดังนั้น...จึง..." ท้ายย่อหน้า',
  },
  {
    key: 'both',
    label: 'ต้น+ท้าย',
    band: [0, 2],
    sentences: [
      'การออกกำลังกายสม่ำเสมอเป็นรากฐานสำคัญของสุขภาพที่ดี',
      'ผู้ที่เคลื่อนไหววันละ 30 นาทีมีระบบภูมิคุ้มกันแข็งแรงและนอนหลับสนิทขึ้น',
      'สรุปได้ว่าหากอยากแข็งแรงระยะยาว เราต้องใส่ใจออกกำลังกายเป็นประจำ',
    ],
    ans: 0,
    isBoth: true,
    why: 'เปิดประเด็นไว้ต้นย่อหน้าและเน้นย้ำซ้ำอีกทีตอนท้ายด้วย "สรุปได้ว่า..." (เลือกต้นหรือท้ายก็สื่อใจความเดียวกัน!)',
  },
  {
    key: 'mid',
    label: 'กลางย่อหน้า',
    band: [1],
    sentences: [
      'หลายคนชอบรอให้อารมณ์พร้อมก่อนจึงค่อยลงมืออ่านหนังสือสอบ',
      'แต่ความจริงแล้ววินัยและการแบ่งเวลาอ่านวันละนิดคือหัวใจของความสำเร็จ',
      'ตัวอย่างเช่น การอ่านวันละ 45 นาทีสม่ำเสมอช่วยให้จำแม่นกว่าอ่านโต้รุ่งคืนเดียว',
    ],
    ans: 1,
    why: 'เปิดด้วยเกริ่นนำก่อนหักมุมด้วย "แต่ความจริงแล้ว..." กลางย่อหน้า แล้วปิดท้ายด้วยตัวอย่าง',
  },
  {
    key: 'implicit',
    label: 'สรุปเอง',
    band: [0, 1, 2],
    sentences: [
      'ทุกเช้าแม่ตื่นตีสี่เพื่อเตรียมอาหารใส่บาตรและทำกับข้าวให้ลูกก่อนไปโรงเรียน',
      'ตอนเย็นแม่ยังช่วยทบทวนบทเรียนและดูแลทุกคนในบ้านไม่เคยบ่นเหน็ดเหนื่อย',
      'เมื่อลูกป่วยแม่เฝ้าไข้ตลอดทั้งคืนจนลูกหายดีเป็นปกติ',
    ],
    ans: 'implicit',
    why: 'ไม่มีประโยคเดียวที่ครอบคลุมทั้งหมด! ต้องสรุปเองว่า "แม่มีความเสียสละและดูแลลูกด้วยความรักเสมอมา"',
  },
];

function Tc3Lab({ accent }) {
  const [sIdx, setSIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const st = TC3_STRUCTS[sIdx];
  const isOk =
    picked !== null &&
    (st.ans === 'implicit'
      ? picked === 'implicit'
      : st.isBoth
        ? picked === 0 || picked === 2
        : picked === st.ans);

  const switchStruct = (i) => {
    setSIdx(i);
    setPicked(null);
  };

  return (
    <div>
      <h4 className="lab-title">สแกนเนอร์ตำแหน่งใจความสำคัญ 5 รูปแบบ</h4>
      <p className="lab-desc">เลือกโครงสร้างย่อหน้า แล้วแตะประโยคที่คุณคิดว่าเป็น "ใจความสำคัญ" (ไม่ใช่พลความ)</p>

      <div className="lab-pill-group">
        {TC3_STRUCTS.map((it, i) => (
          <button key={it.key} className={`lab-pill ${sIdx === i ? 'active' : ''}`} onClick={() => switchStruct(i)}>
            {it.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <text x="18" y="22" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">
            แผนผังย่อหน้า: {st.label}
          </text>
          {[0, 1, 2].map((li) => {
            const isMain = st.band.includes(li);
            const reveal = picked !== null;
            const y = 34 + li * 40;
            const h = 30;
            const fill = !reveal
              ? 'var(--glass-soft-bg)'
              : isMain
                ? st.ans === 'implicit'
                  ? VIOLET
                  : EMERALD
                : 'var(--glass-soft-bg)';
            return (
              <g key={li} className="svg-spring">
                <rect
                  x="18"
                  y={y}
                  width="324"
                  height={h}
                  rx="8"
                  fill={fill}
                  stroke={reveal && isMain ? (st.ans === 'implicit' ? VIOLET : EMERALD) : 'var(--border)'}
                  strokeWidth={reveal && isMain ? '2' : '1.2'}
                />
                {/* Skeleton lines inside paragraph map */}
                <rect x="30" y={y + 10} width={li === 2 ? 220 : 258} height="10" rx="5" fill={reveal && isMain ? 'rgba(255,255,255,0.45)' : 'var(--border)'} />
                <text x="330" y={y + 19} textAnchor="end" fontSize="8.8" fontWeight="700" fill={reveal && isMain ? '#fff' : 'var(--text-sub)'}>
                  {reveal ? (st.ans === 'implicit' ? 'รวมกัน' : isMain ? 'ใจความ' : 'พลความ') : `ป.${li + 1}`}
                </text>
              </g>
            );
          })}

          <rect x="18" y="150" width="324" height="19" rx="7" fill="var(--glass-soft-bg)" stroke={accent || '#F59E0B'} strokeOpacity="0.4" />
          <text x="180" y="162.8" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text-sub)">
            {picked === null ? 'แตะเลือกประโยคด้านล่างเพื่อเฉลยแถบสีในผัง' : isOk ? '✓ จับตำแหน่งใจความสำคัญได้แม่นยำ!' : '✗ ลองดูแถบสีเขียว/ม่วงในผังด้านบน'}
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gap: 6, marginBottom: 8 }}>
        {st.sentences.map((txt, i) => {
          const isChosen = picked === i;
          const rightLine = st.ans !== 'implicit' && (st.isBoth ? i === 0 || i === 2 : i === st.ans);
          const tone = picked === null ? 'neutral' : rightLine ? 'ok' : isChosen ? 'bad' : 'neutral';
          return (
            <button key={i} style={cardBtnStyle(isChosen, tone)} onClick={() => setPicked(i)}>
              <strong>ป.{i + 1}:</strong> {txt}
            </button>
          );
        })}
        <button
          style={{
            ...cardBtnStyle(picked === 'implicit', picked === null ? 'neutral' : st.ans === 'implicit' ? 'ok' : picked === 'implicit' ? 'bad' : 'neutral'),
            textAlign: 'center',
            fontWeight: 700,
          }}
          onClick={() => setPicked('implicit')}
        >
          ไม่มีประโยคเดียวที่ครอบคลุม (ต้องสรุปเอง)
        </button>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ตำแหน่งใจความสำคัญ</div>
          <div className="lab-readout-v" style={{ color: picked === null ? 'var(--text-muted)' : EMERALD }}>
            {picked === null ? 'รอเลือกคำตอบ' : st.label}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คำสัญญาณที่ต้องจับ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
            {st.key === 'tail' ? 'ดังนั้น / จึง' : st.key === 'head' ? 'ตัด "เช่น / นอกจากนี้"' : st.key === 'both' ? 'สรุปได้ว่า' : st.key === 'mid' ? 'แต่ความจริงแล้ว' : 'สังเคราะห์เอง'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>เฉลยโครงสร้าง:</strong> {picked === null ? 'ลองตัดประโยคที่มี "เช่น / ตัวอย่างเช่น / นอกจากนี้" ทิ้งก่อนเสมอ!' : st.why}
      </div>
    </div>
  );
}

// =========================================================
// 12. tc-4: ระดับภาษา 5 ระดับ (Register Shifter)
// =========================================================
const TC4_LEVELS = [
  {
    lv: 1,
    name: 'พิธีการ',
    color: VIOLET,
    text: 'ข้าพเจ้าใคร่ขอความอนุเคราะห์ท่านทั้งหลายโปรดทบทวนบทเรียนด้วยความวิริยะก่อนการทดสอบ',
    scene: 'พระราชพิธี • สุนทรพจน์ • กล่าวเปิดงานใหญ่',
    feature: 'สละสลวย ทางการสูงสุด ใช้ศัพท์แบบแผน',
  },
  {
    lv: 2,
    name: 'ทางการ',
    color: BLUE,
    text: 'ขอให้นักเรียนทุกคนทบทวนเนื้อหาบทเรียนอย่างละเอียดก่อนวันสอบกลางภาค',
    scene: 'หนังสือราชการ • ตำรา • รายงานวิชาการ',
    feature: 'ตรงไปตรงมา รัดกุม ไร้คำภาษาพูด',
  },
  {
    lv: 3,
    name: 'กึ่งทางการ',
    color: TEAL,
    text: 'วันนี้ขอฝากทุกคนช่วยกันทบทวนบทเรียนก่อนสอบกันด้วยนะครับ',
    scene: 'บทความทั่วไป • ข่าว • บรรยายหน้าชั้น',
    feature: 'สุภาพ เข้าใจง่าย เป็นกันเองพอเหมาะ',
  },
  {
    lv: 4,
    name: 'สนทนา',
    color: DEEP_AMBER,
    text: 'อย่าลืมอ่านทวนหนังสือก่อนสอบนะ จะได้ทำได้',
    scene: 'พูดคุยเพื่อน • ครอบครัว • จดหมายส่วนตัว',
    feature: 'ภาษาพูดสุภาพ กระชับธรรมชาติ',
  },
  {
    lv: 5,
    name: 'กันเอง',
    color: ROSE,
    text: 'เฮ้ย แก อย่าลืมปั่นชีตก่อนสอบล่ะ เดี๋ยวหลุดหมด!',
    scene: 'เพื่อนสนิทมาก • กลุ่มเฉพาะส่วนตัว',
    feature: 'คำสแลง/อุทาน ไม่ใช้ในงานเขียนทางการ',
  },
];

function Tc4Lab() {
  const [lv, setLv] = useState(3);
  const info = TC4_LEVELS[lv - 1];
  const markerX = 36 + (lv - 1) * 72;

  return (
    <div>
      <h4 className="lab-title">สไลเดอร์แปลงระดับภาษา 5 ระดับ</h4>
      <p className="lab-desc">เลื่อนแถบจากพิธีการไปจนถึงกันเอง เพื่อเปรียบเทียบประโยคเดียวกันในทั้ง 5 กาลเทศะ</p>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ระดับภาษาปัจจุบัน</span>
          <span style={{ color: info.color }}>{lv}. {info.name}</span>
        </div>
        <input
          className="range-input"
          type="range"
          min="1"
          max="5"
          step="1"
          value={lv}
          onChange={(e) => setLv(Number(e.target.value))}
        />
      </div>

      <div className="lab-pill-group">
        {TC4_LEVELS.map((t) => (
          <button
            key={t.lv}
            className={`lab-pill ${lv === t.lv ? 'active' : ''}`}
            style={lv === t.lv ? { background: t.color } : undefined}
            onClick={() => setLv(t.lv)}
          >
            {t.lv}. {t.name}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="tc4-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={VIOLET} />
              <stop offset="25%" stopColor={BLUE} />
              <stop offset="50%" stopColor={TEAL} />
              <stop offset="75%" stopColor={DEEP_AMBER} />
              <stop offset="100%" stopColor={ROSE} />
            </linearGradient>
          </defs>

          {/* Formality Gauge */}
          <text x="20" y="22" fontSize="9" fontWeight="700" fill="var(--text-sub)">ทางการสูงสุด</text>
          <text x="340" y="22" textAnchor="end" fontSize="9" fontWeight="700" fill="var(--text-sub)">สนิทสนม/ปาก</text>
          <rect x="20" y="30" width="320" height="14" rx="7" fill="url(#tc4-grad)" opacity="0.88" />

          {TC4_LEVELS.map((t, i) => (
            <circle key={t.lv} cx={36 + i * 72} cy="37" r="4" fill="#ffffff" opacity={lv === t.lv ? 1 : 0.6} />
          ))}

          {/* Animated marker */}
          <g className="svg-smooth" style={{ transform: `translate(${markerX}px, 37px)` }}>
            <circle r="11" fill="#ffffff" stroke={info.color} strokeWidth="3.5" />
            <text y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill={info.color}>{lv}</text>
          </g>

          {/* Register label */}
          <text x="180" y="72" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={info.color}>
            ระดับที่ {lv}: {info.name}
          </text>

          {/* Transformed sentence card */}
          <rect x="14" y="82" width="332" height="60" rx="13" fill="var(--glass-soft-bg)" stroke={info.color} strokeWidth="1.8" />
          {(() => {
            const [t1, t2] = splitTwoLines(info.text, 44);
            return (
              <>
                <text x="180" y={t2 ? '108' : '116'} textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  “{t1}{t2 ? '' : '”'}
                </text>
                {t2 && (
                  <text x="180" y="126" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
                    {t2}”
                  </text>
                )}
              </>
            );
          })()}

          {/* Bottom feature */}
          <text x="180" y="160" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-sub)">
            ลักษณะเด่น: {info.feature}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">โอกาสที่เหมาะสม</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>{info.scene}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ระดับปัจจุบัน</div>
          <div className="lab-readout-v" style={{ color: info.color }}>{info.name}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ประโยคเต็ม:</strong> “{info.text}” — ระวัง! ข้อสอบชอบให้เลือกคำที่เหมาะกับกาลเทศะ (เช่น งานประชุมใช้ "ทางการ" ไม่ใช่ "กันเอง")
      </div>
    </div>
  );
}

// =========================================================
// 13. tw-1: โวหารการเขียน 5 ชนิด (5-Discourse Comparator)
// =========================================================
const TW1_STYLES = [
  {
    key: 'narr',
    label: 'บรรยาย',
    eng: 'Narration',
    color: BLUE,
    marker: 'ตามลำดับเวลา',
    text: 'สมชายตื่นตีห้าทุกวันเพื่อทบทวนบทเรียนเป็นเวลาหนึ่งเดือนจนสอบติดคณะแพทย์ได้สำเร็จ',
    tip: 'เล่าเหตุการณ์ตรงไปตรงมา กระชับ บอก ใคร ทำอะไร ที่ไหน เมื่อไร อย่างไร',
    badge: 'timeline',
  },
  {
    key: 'desc',
    label: 'พรรณนา',
    eng: 'Description',
    color: TEAL,
    marker: 'คำวิเศษณ์ + จินตภาพ',
    text: 'ใต้แสงโคมไฟสีนวลยามดึกสงัด เสียงพลิกหน้ากระดาษดังแผ่วเบาเคียงคู่ความมุ่งมั่นอันแรงกล้า',
    tip: 'ละเมียดละไม สร้างภาพ เสียง กลิ่น และอารมณ์ซาบซึ้งคล้อยตาม',
    badge: 'brush',
  },
  {
    key: 'didac',
    label: 'เทศนา',
    eng: 'Didactic',
    color: VIOLET,
    marker: 'พึง / ควร / ย่อม',
    text: 'เยาวชนพึงหมั่นเพียรศึกษาหาความรู้ เพราะความขยันย่อมนำพาชีวิตไปสู่ความเจริญ',
    tip: 'มุ่งสั่งสอน ชี้คุณ–โทษ ผิด–ถูก เพื่อโน้มน้าวให้ปฏิบัติตาม',
    badge: 'scale',
  },
  {
    key: 'illus',
    label: 'สาธก',
    eng: 'Illustration',
    color: DEEP_AMBER,
    marker: 'ดังนิทาน (ไม่ใช่ ดั่ง!)',
    text: 'ความเพียรสร้างความสำเร็จได้ ดังนิทานเรื่องเต่ากับกระต่ายที่เต่าเดินไม่หยุดจนเข้าเส้นชัยก่อน',
    tip: 'ยกนิทาน เรื่องจริง หรือตัวอย่างมาประกอบ • สำคัญมาก: ใช้ "ดังนิทาน / ดังเช่น" ไม่ใช่ "ดั่ง"!',
    badge: 'book',
  },
  {
    key: 'anal',
    label: 'อุปมา',
    eng: 'Analogy',
    color: ROSE,
    marker: 'เปรียบเสมือน / ดั่ง / ดุจ',
    text: 'ความพยายามของคนเราเปรียบเสมือนหยดน้ำที่หยดลงหินทุกวัน วันหนึ่งหินก็ย่อมกร่อนได้',
    tip: 'นำสองสิ่งมาเปรียบเทียบความเหมือนด้วยคำว่า ดุจ ดั่ง เหมือน ราวกับ เปรียบเสมือน',
    badge: 'compare',
  },
];

function Tw1Lab() {
  const [idx, setIdx] = useState(3);
  const st = TW1_STYLES[idx];

  return (
    <div>
      <h4 className="lab-title">เปรียบเทียบโวหารการเขียน 5 ชนิด (แกนเรื่องเดียวกัน)</h4>
      <p className="lab-desc">เปลี่ยนโวหารเพื่อดูว่าแกนเรื่อง "ความเพียร" แปลงร่างและใช้คำสัญญาณต่างกันอย่างไร</p>

      <div className="lab-pill-group">
        {TW1_STYLES.map((it, i) => (
          <button
            key={it.key}
            className={`lab-pill ${idx === i ? 'active' : ''}`}
            style={idx === i ? { background: it.color } : undefined}
            onClick={() => setIdx(i)}
          >
            {it.label}โวหาร
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="tw1-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#ffffff" />
            </marker>
          </defs>

          {/* Structure badge header */}
          <rect x="14" y="10" width="332" height="54" rx="13" fill={st.color} />
          <text x="28" y="34" fontSize="15" fontWeight="800" fill="#ffffff">
            {st.label}โวหาร ({st.eng})
          </text>
          <text x="28" y="51" fontSize="9.4" fontWeight="600" fill="rgba(255,255,255,0.9)">
            คำสัญญาณเด่น: {st.marker}
          </text>

          {/* Graphic schema icon */}
          {st.badge === 'timeline' && (
            <g transform="translate(268, 22)">
              <line x1="0" y1="14" x2="54" y2="14" stroke="#fff" strokeWidth="2.5" markerEnd="url(#tw1-arr)" />
              <circle cx="8" cy="14" r="4" fill="#fff" />
              <circle cx="27" cy="14" r="4" fill="#fff" />
              <circle cx="46" cy="14" r="4" fill="#fff" />
            </g>
          )}
          {st.badge === 'brush' && (
            <g transform="translate(274, 18)" stroke="#fff" strokeWidth="2.2" fill="none">
              <circle cx="26" cy="16" r="14" strokeDasharray="3 2" />
              <circle cx="26" cy="16" r="6" fill="#fff" stroke="none" />
            </g>
          )}
          {st.badge === 'scale' && (
            <g transform="translate(274, 19)" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round">
              <line x1="26" y1="4" x2="26" y2="28" />
              <line x1="8" y1="10" x2="44" y2="10" />
              <path d="M8,10 L3,21 L13,21 Z" />
              <path d="M44,10 L39,21 L49,21 Z" />
            </g>
          )}
          {st.badge === 'book' && (
            <g transform="translate(276, 20)" stroke="#fff" strokeWidth="2" fill="none">
              <rect x="6" y="4" width="18" height="24" rx="2" />
              <rect x="24" y="4" width="18" height="24" rx="2" />
              <line x1="11" y1="11" x2="19" y2="11" />
              <line x1="29" y1="11" x2="37" y2="11" />
            </g>
          )}
          {st.badge === 'compare' && (
            <g transform="translate(272, 21)" stroke="#fff" strokeWidth="2.2" fill="none">
              <circle cx="14" cy="14" r="10" />
              <circle cx="38" cy="14" r="10" />
              <line x1="22" y1="14" x2="30" y2="14" strokeWidth="3" />
            </g>
          )}

          {/* Transformed prose */}
          <rect x="14" y="76" width="332" height="62" rx="13" fill="var(--glass-soft-bg)" stroke={st.color} strokeWidth="1.6" />
          {(() => {
            const [p1, p2] = splitTwoLines(st.text, 46);
            return (
              <>
                <text x="180" y={p2 ? '102' : '111'} textAnchor="middle" fontSize={p1.length > 48 ? '9.4' : '10.6'} fontWeight="700" fill="var(--text)">
                  “{p1}{p2 ? '' : '”'}
                </text>
                {p2 && (
                  <text x="180" y="121" textAnchor="middle" fontSize={p2.length > 52 ? '9.2' : '10.4'} fontWeight="700" fill="var(--text)">
                    {p2}”
                  </text>
                )}
              </>
            );
          })()}

          {/* Bottom warning pill */}
          <rect x="14" y="147" width="332" height="21" rx="8" fill={st.key === 'illus' ? ROSE : 'var(--glass-soft-bg)'} stroke={st.key === 'illus' ? ROSE : 'var(--border)'} />
          <text x="180" y="160.8" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={st.key === 'illus' ? '#ffffff' : 'var(--text-sub)'}>
            {st.key === 'illus'
              ? 'เน้นออกสอบ: สาธก ใช้ "ดังนิทาน / ดังเช่น" (ไม่มีไม้เอก!) ไม่ใช่ "ดั่ง"!'
              : 'ระวัง! หากมีอุปมาแทรก 1 วลีในพรรณนา โวหารหลักยังเป็น "พรรณนา"'}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">จุดสังเกต / คำเชื่อม</div>
          <div className="lab-readout-v" style={{ color: st.color }}>{st.marker}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">โวหารที่มักจำสลับ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
            {idx < 2 ? 'บรรยาย ↔ พรรณนา' : 'สาธก ↔ อุปมา'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>หลักจำ:</strong> {st.tip}
      </div>
    </div>
  );
}

// =========================================================
// 14. tw-2: โครงสร้างเรียงความ ย่อความ บันทึก จดหมายกิจธุระ
// =========================================================
const TW2_DOCS = {
  essay: {
    label: 'เรียงความ 3 ส่วน',
    color: BLUE,
    zones: [
      { id: 'intro', label: '1. คำนำ', x: 74, y: 18, w: 212, h: 32, rule: 'เปิดประเด็นดึงความสนใจ ปูพื้นเรื่อง • ห้ามขึ้นต้นซ้ำซาก เช่น "ในปัจจุบันนี้..."' },
      { id: 'body', label: '2. เนื้อเรื่อง (เอกภาพ-สัมพันธภาพ-สารัตถภาพ)', x: 74, y: 58, w: 212, h: 60, rule: 'ขยายใจความสำคัญ: 1 ย่อหน้า 1 ประเด็นหลัก (เอกภาพ), เชื่อมลื่นไหล (สัมพันธภาพ), เน้นสาระเด่น (สารัตถภาพ)' },
      { id: 'end', label: '3. สรุป', x: 74, y: 126, w: 212, h: 32, rule: 'ประมวลสาระและฝากข้อคิดประทับใจ • ห้ามเปิดประเด็นใหม่ในย่อหน้าสรุป!' },
    ],
  },
  summary: {
    label: 'ขึ้นต้นย่อความ',
    color: TEAL,
    zones: [
      { id: 'type', label: 'ย่อ [ประเภท] เรื่อง [ชื่อเรื่อง]', x: 54, y: 20, w: 252, h: 30, rule: 'ระบุประเภทต้นฉบับ เช่น นิทาน บทความ ข่าว จดหมาย พร้อมชื่อเรื่องเต็ม' },
      { id: 'src', label: 'ของ [ผู้แต่ง] จาก [แหล่งที่มา] ความว่า', x: 54, y: 58, w: 252, h: 30, rule: 'ต้องปิดส่วนนำด้วยคำว่า "ความว่า" ก่อนขึ้นเนื้อเรื่องย่อ' },
      { id: 'content', label: 'เนื้อความย่อหน้าเดียว (สำนวนตนเอง)', x: 54, y: 98, w: 252, h: 58, rule: 'เปลี่ยนสรรพนาม 1–2 เป็นบุรุษที่ 3 • คงคำราชาศัพท์ • ห้ามใส่อักษรย่อและความเห็นส่วนตัว!' },
    ],
  },
  memo: {
    label: 'บันทึกข้อความ',
    color: DEEP_AMBER,
    zones: [
      { id: 'garuda', label: 'ตราครุฑ + บันทึกข้อความ', x: 70, y: 16, w: 220, h: 26, rule: 'ใช้ติดต่อราชการ/ภายในองค์กร มีตราครุฑมุมซ้ายบนขนาดมาตรฐาน' },
      { id: 'meta', label: 'ส่วนราชการ / ที่ / วันที่', x: 70, y: 48, w: 220, h: 26, rule: 'กรอกชื่อหน่วยงาน เลขที่หนังสือ และวันเดือนปีเต็ม (ไม่ย่อ)' },
      { id: 'subj', label: 'เรื่อง / เรียน', x: 70, y: 80, w: 220, h: 24, rule: 'ระบุหัวเรื่องกระชับ และคำขึ้นต้น "เรียน [ตำแหน่งผู้รับ]"' },
      { id: 'body', label: 'เนื้อความ (ความเดิม + จุดประสงค์)', x: 70, y: 110, w: 220, h: 28, rule: 'แบ่งย่อหน้าชัด: เหตุผล/ที่มา → สิ่งที่ขออนุมัติหรือแจ้งให้ทราบ' },
      { id: 'sign', label: 'ลงชื่อ / ตำแหน่ง', x: 168, y: 143, w: 122, h: 22, rule: 'ลงลายมือชื่อพร้อมวงเล็บชื่อเต็มและตำแหน่งด้านล่าง' },
    ],
  },
  letter: {
    label: 'จดหมายกิจธุระ',
    color: VIOLET,
    zones: [
      { id: 'addr', label: 'ที่อยู่ผู้ส่ง / วันที่', x: 166, y: 16, w: 124, h: 28, rule: 'วางที่อยู่ผู้ส่งด้านขวาบน และวันที่กลางหน้ากระดาษ' },
      { id: 'head', label: 'เรื่อง / เรียน / สิ่งที่ส่งมาด้วย', x: 70, y: 50, w: 220, h: 26, rule: 'ใช้ "เรียน ..." ถึงบุคคลทั่วไป • "นมัสการ ..." ถึงพระสงฆ์!' },
      { id: 'body', label: 'เนื้อความ (สุภาพ กระชับ ครบถ้วน)', x: 70, y: 82, w: 220, h: 42, rule: 'ภาษาระดับทางการ/กึ่งทางการ ระบุวัน–เวลา–สถานที่–วัตถุประสงค์ครบ' },
      { id: 'close', label: 'คำลงท้าย + ลงชื่อ', x: 150, y: 132, w: 140, h: 30, rule: 'บุคคลทั่วไป: "ขอแสดงความนับถือ" • พระสงฆ์: "ขอนมัสการด้วยความเคารพ"' },
    ],
  },
};

function Tw2Lab({ accent }) {
  const [docKey, setDocKey] = useState('essay');
  const [zoneIdx, setZoneIdx] = useState(0);
  const doc = TW2_DOCS[docKey];
  const activeZone = doc.zones[zoneIdx % doc.zones.length];

  return (
    <div>
      <h4 className="lab-title">พิมพ์เขียวรูปแบบงานเขียนทางการ & กิจธุระ</h4>
      <p className="lab-desc">เลือกประเภทเอกสาร แล้วแตะแต่ละส่วนบนหน้ากระดาษเพื่อตรวจกฎบังคับ</p>

      <div className="lab-pill-group">
        {Object.entries(TW2_DOCS).map(([k, val]) => (
          <button
            key={k}
            className={`lab-pill ${docKey === k ? 'active' : ''}`}
            style={docKey === k ? { background: val.color } : undefined}
            onClick={() => { setDocKey(k); setZoneIdx(0); }}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Paper frame */}
          <rect x="44" y="8" width="272" height="162" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.6" />
          {doc.zones.map((z, i) => {
            const on = i === zoneIdx % doc.zones.length;
            return (
              <g key={z.id} onClick={() => setZoneIdx(i)} style={{ cursor: 'pointer' }}>
                <rect
                  x={z.x}
                  y={z.y}
                  width={z.w}
                  height={z.h}
                  rx="7"
                  fill={on ? doc.color : 'var(--bg-elev)'}
                  stroke={on ? doc.color : 'var(--border)'}
                  strokeWidth={on ? '2' : '1.2'}
                  className="svg-spring"
                />
                <text
                  x={z.x + z.w / 2}
                  y={z.y + z.h / 2 + 3.5}
                  textAnchor="middle"
                  fontSize={z.label.length > 26 ? '8.4' : '9.3'}
                  fontWeight="700"
                  fill={on ? '#ffffff' : 'var(--text)'}
                >
                  {z.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ส่วนที่เลือก</div>
          <div className="lab-readout-v" style={{ color: doc.color, fontSize: '0.86rem' }}>{activeZone.label}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คำเตือนราชาศัพท์</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', color: ROSE }}>ห้าม "ทรงเสวย/ตรัส"</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กฎบังคับ:</strong> {activeZone.rule}
        {accent && ''}
      </div>
    </div>
  );
}

// =========================================================
// 15. tw-3: นิรนัย vs อุปนัย & ข้อเท็จจริง vs ข้อคิดเห็น
// =========================================================
const TW3_STATEMENTS = [
  { text: 'น้ำแข็งละลายเมื่อได้รับความร้อน', isFact: true, why: 'พิสูจน์ตรวจสอบได้ตามหลักวิทยาศาสตร์ → ข้อเท็จจริง' },
  { text: 'ประเทศไทยมี 80 จังหวัด', isFact: true, why: 'กับดัก! แม้ข้อมูลจะผิด (จริงมี 77) แต่ตรวจสอบได้ว่าเป็นเท็จ จึงยังเป็น "ข้อเท็จจริง"' },
  { text: 'นักเรียนทุกคนควรนอนก่อนสี่ทุ่ม', isFact: false, why: 'มีคำว่า "ควร" เป็นข้อเสนอแนะส่วนบุคคล → ข้อคิดเห็น' },
  { text: 'พรุ่งนี้ฝนน่าจะตกหนักตอนเย็น', isFact: false, why: 'การคาดคะเนอนาคต + คำว่า "น่าจะ" → ข้อคิดเห็น' },
  { text: 'อาหารไทยอร่อยที่สุดในโลก', isFact: false, why: 'คำประเมินค่าส่วนบุคคล "อร่อยที่สุด" → ข้อคิดเห็น' },
];

function Tw3Lab() {
  const [mode, setMode] = useState('ded'); // ded | ind
  const [sIdx, setSIdx] = useState(0);
  const [picks, setPicks] = useState({});
  const st = TW3_STATEMENTS[sIdx];
  const picked = picks[sIdx];
  const ok = picked === st.isFact;

  return (
    <div>
      <h4 className="lab-title">พีระมิดนิรนัย–อุปนัย & ทดสอบข้อเท็จจริง–ข้อคิดเห็น</h4>
      <p className="lab-desc">สลับทิศทางการให้เหตุผลบนพีระมิด แล้วฝึกแยกข้อเท็จจริงออกจากข้อคิดเห็น 5 ข้อ</p>

      <div className="lab-pill-group">
        <button
          className={`lab-pill ${mode === 'ded' ? 'active' : ''}`}
          style={mode === 'ded' ? { background: BLUE } : undefined}
          onClick={() => setMode('ded')}
        >
          นิรนัย (ใหญ่ → ย่อย)
        </button>
        <button
          className={`lab-pill ${mode === 'ind' ? 'active' : ''}`}
          style={mode === 'ind' ? { background: TEAL } : undefined}
          onClick={() => setMode('ind')}
        >
          อุปนัย (ย่อย → ใหญ่)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="tw3-arr-down" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill={BLUE} />
            </marker>
            <marker id="tw3-arr-up" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill={TEAL} />
            </marker>
          </defs>

          {mode === 'ded' ? (
            <g className="svg-spring">
              {/* Inverted pyramid: Wide top -> narrow conclusion */}
              <polygon points="48,18 312,18 180,128" fill="rgba(37,99,235,0.12)" stroke={BLUE} strokeWidth="2" />
              <rect x="74" y="26" width="212" height="28" rx="9" fill={BLUE} />
              <text x="180" y="44" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#ffffff">
                กฎใหญ่: คนไทย 18+ เลือกตั้งได้ทุกคน
              </text>
              <line x1="180" y1="56" x2="180" y2="75" stroke={BLUE} strokeWidth="2.4" markerEnd="url(#tw3-arr-down)" />
              <text x="180" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                สมชายอายุ 20 ปี
              </text>
              <rect x="108" y="106" width="144" height="28" rx="10" fill="var(--glass-soft-bg)" stroke={BLUE} strokeWidth="1.8" />
              <text x="180" y="124" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--text)">
                ∴ สมชายเลือกตั้งได้ (แน่นอน!)
              </text>
              <text x="180" y="158" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={BLUE}>
                นิรนัย (Deduction): กฎใหญ่ → สรุปย่อย (จริง 100% ถ้าข้อตั้งต้นจริง)
              </text>
            </g>
          ) : (
            <g className="svg-spring">
              {/* Upright pyramid: Small cases -> broad rule */}
              <polygon points="180,18 48,128 312,128" fill="rgba(13,148,136,0.12)" stroke={TEAL} strokeWidth="2" />
              <rect x="92" y="24" width="176" height="32" rx="10" fill={TEAL} />
              <text x="180" y="44" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#ffffff">
                ∴ ผลไม้ทุกชนิดมีเมล็ด? (น่าจะเป็น)
              </text>
              <line x1="180" y1="84" x2="180" y2="60" stroke={TEAL} strokeWidth="2.4" markerEnd="url(#tw3-arr-up)" />
              {['มะม่วง', 'ส้ม', 'ฝรั่ง'].map((fr, i) => (
                <g key={fr}>
                  <rect x={82 + i * 68} y="92" width="60" height="28" rx="8" fill="var(--glass-soft-bg)" stroke={TEAL} strokeWidth="1.6" />
                  <text x={112 + i * 68} y="110" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
                    {fr}
                  </text>
                </g>
              ))}
              <text x="180" y="158" textAnchor="middle" fontSize="9.3" fontWeight="700" fill={TEAL}>
                อุปนัย (Induction): อุ้มตัวอย่างย่อยขึ้นไปสรุปกฎใหญ่ (อาจมีข้อยกเว้น!)
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* 5-statement Fact vs Opinion tester */}
      <div className="lab-pill-group">
        {TW3_STATEMENTS.map((x, i) => {
          const p = picks[i];
          const right = p === x.isFact;
          return (
            <button
              key={i}
              className={`lab-pill ${sIdx === i ? 'active' : ''}`}
              style={
                sIdx !== i && p !== undefined
                  ? { background: right ? 'var(--success-soft)' : 'var(--danger-soft)', color: right ? 'var(--success)' : 'var(--danger)' }
                  : undefined
              }
              onClick={() => setSIdx(i)}
            >
              ข้อ {i + 1} {p !== undefined ? (right ? '✓' : '✗') : ''}
            </button>
          );
        })}
      </div>

      <div className="lab-readout" style={{ marginBottom: 8 }}>
        <div className="lab-readout-k">ประโยคที่ {sIdx + 1}/5</div>
        <div className="lab-readout-v" style={{ fontSize: '0.9rem', marginTop: 2 }}>“{st.text}”</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
        <button
          style={{
            ...cardBtnStyle(picked === true, picked === undefined ? 'neutral' : st.isFact ? 'ok' : picked === true ? 'bad' : 'neutral'),
            textAlign: 'center',
            fontWeight: 700,
          }}
          onClick={() => setPicks((prev) => ({ ...prev, [sIdx]: true }))}
        >
          ข้อเท็จจริง (Fact)
        </button>
        <button
          style={{
            ...cardBtnStyle(picked === false, picked === undefined ? 'neutral' : !st.isFact ? 'ok' : picked === false ? 'bad' : 'neutral'),
            textAlign: 'center',
            fontWeight: 700,
          }}
          onClick={() => setPicks((prev) => ({ ...prev, [sIdx]: false }))}
        >
          ข้อคิดเห็น (Opinion)
        </button>
      </div>

      <div className="lesson-lab-note">
        <strong>{picked === undefined ? 'คำใบ้:' : ok ? 'ถูกต้อง!' : 'ระวัง!'}</strong>{' '}
        {picked === undefined ? 'ตรวจสอบจริง/เท็จได้ = ข้อเท็จจริง • ความรู้สึก/คาดเดา/ควร/น่าจะ = ข้อคิดเห็น' : st.why}
      </div>
    </div>
  );
}

// =========================================================
// 16. tw-4: ตรรกะวิบัติ & การโต้แย้ง (Logical Fallacy Detector)
// =========================================================
const TW4_FALLACIES = [
  'โจมตีตัวบุคคล',
  'อ้างคนหมู่มาก',
  'ด่วนสรุป',
  'ทางเลือกปลอม',
  'อ้างผู้รู้ผิดสาขา',
  'หุ่นฟาง',
];

const TW4_CASES = [
  {
    arg: '“ข้อเสนอลดขยะพลาสติกของเขาเชื่อไม่ได้หรอก เพราะเขายังแต่งตัวไม่เรียบร้อยเลย”',
    ans: 'โจมตีตัวบุคคล',
    counter: 'ควรพิจารณาข้อมูลและประโยชน์ของนโยบายลดขยะโดยตรง แทนการตำหนิรูปลักษณ์ผู้เสนอ',
  },
  {
    arg: '“ครีมตัวนี้คนทั้งประเทศใช้กันหมด แสดงว่าปลอดภัยและดีที่สุดแน่นอน”',
    ans: 'อ้างคนหมู่มาก',
    counter: 'ความนิยมไม่ได้รับรองความปลอดภัย ต้องตรวจผลวิจัยและเลข อย. เป็นหลัก',
  },
  {
    arg: '“ฉันเจอคนเมืองนี้ 2 คนพูดเสียงดัง แสดงว่าคนเมืองนี้ทุกคนพูดเสียงดังหมด”',
    ans: 'ด่วนสรุป',
    counter: 'ตัวอย่างเพียง 2 คนน้อยเกินไปที่จะสรุปเหมารวมประชากรทั้งเมืองได้',
  },
  {
    arg: '“ถ้าเธอไม่สนับสนุนแผนนี้ทั้งหมด ก็แปลว่าเธอไม่อยากให้โรงเรียนพัฒนาเลย”',
    ans: 'ทางเลือกปลอม',
    counter: 'ยังมีทางเลือกตรงกลาง เช่น ปรับปรุงแผนบางข้อหรือทดลองนำร่องก่อน',
  },
  {
    arg: '“ดาราชื่อดังแนะนำให้กินอาหารเสริมนี้เพื่อรักษาโรคไต แสดงว่าต้องหายแน่”',
    ans: 'อ้างผู้รู้ผิดสาขา',
    counter: 'ดาราไม่ใช่แพทย์เฉพาะทาง จึงควรฟังความเห็นจากแพทย์หรือหลักฐานทางการแพทย์',
  },
  {
    arg: '“ครูเสนอให้ลดเวลาเล่นมือถือในคาบเรียน ก็แปลว่าครูจะยึดมือถือห้ามติดต่อพ่อแม่”',
    ans: 'หุ่นฟาง',
    counter: 'ครูเพียงขอให้งดใช้ระหว่างเรียน ไม่ได้ห้ามติดต่อครอบครัวตอนพักหรือเหตุฉุกเฉิน',
  },
];

function Tw4Lab() {
  const [cur, setCur] = useState(0);
  const [picks, setPicks] = useState({});
  const item = TW4_CASES[cur];
  const picked = picks[cur];
  const isOk = picked === item.ans;
  const score = TW4_CASES.filter((c, i) => picks[i] === c.ans).length;

  return (
    <div>
      <h4 className="lab-title">เครื่องจับผิดตรรกะวิบัติ & หักล้างอย่างมีเหตุผล</h4>
      <p className="lab-desc">อ่านข้ออ้างทั้ง 6 กรณี แล้ววินิจฉัยชนิดตรรกะวิบัติเพื่อเปิดแนวทางโต้แย้งที่สุภาพ</p>

      <div className="lab-pill-group">
        {TW4_CASES.map((c, i) => {
          const p = picks[i];
          const right = p === c.ans;
          return (
            <button
              key={i}
              className={`lab-pill ${cur === i ? 'active' : ''}`}
              style={
                cur !== i && p
                  ? { background: right ? 'var(--success-soft)' : 'var(--danger-soft)', color: right ? 'var(--success)' : 'var(--danger)' }
                  : undefined
              }
              onClick={() => setCur(i)}
            >
              กรณี {i + 1} {p ? (right ? '✓' : '✗') : ''}
            </button>
          );
        })}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="tw4-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill={ROSE} />
            </marker>
          </defs>

          {/* Argument text box */}
          <rect x="14" y="10" width="332" height="62" rx="13" fill="var(--glass-soft-bg)" stroke={!picked ? ROSE : isOk ? EMERALD : ROSE} strokeWidth="1.8" />
          <text x="180" y="29" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
            ข้อโต้แย้งที่ {cur + 1}/6 • จับผิดได้ {score}/{TW4_CASES.length}
          </text>
          {(() => {
            const [a1, a2] = splitTwoLines(item.arg, 44);
            return (
              <>
                <text x="180" y={a2 ? '48' : '55'} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
                  {a1}
                </text>
                {a2 && (
                  <text x="180" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    {a2}
                  </text>
                )}
              </>
            );
          })()}

          {/* Broken logic bridge */}
          <rect x="14" y="88" width="96" height="42" rx="10" fill="var(--glass-soft-bg)" stroke={BLUE} strokeWidth="1.5" />
          <text x="62" y="113" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--text)">
            ข้อสนับสนุน
          </text>

          <rect x="126" y="84" width="108" height="50" rx="11" fill={picked ? (isOk ? EMERALD : ROSE) : ROSE} />
          <text x="180" y="104" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="rgba(255,255,255,0.9)">
            รอยร้าวทางตรรกะ
          </text>
          <text x="180" y="121" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#ffffff">
            {picked ? item.ans : '???'}
          </text>

          <rect x="250" y="88" width="96" height="42" rx="10" fill="var(--glass-soft-bg)" stroke={DEEP_AMBER} strokeWidth="1.5" />
          <text x="298" y="113" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--text)">
            ข้อสรุป
          </text>

          <line x1="111" y1="109" x2="124" y2="109" stroke={ROSE} strokeWidth="2" markerEnd="url(#tw4-arr)" />
          <line x1="235" y1="109" x2="248" y2="109" stroke={ROSE} strokeWidth="2" markerEnd="url(#tw4-arr)" />

          {/* Score bar */}
          <rect x="14" y="152" width="332" height="10" rx="5" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect x="14" y="152" width={(score / TW4_CASES.length) * 332} height="10" rx="5" fill={EMERALD} className="svg-bar" />
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6, marginBottom: 8 }}>
        {TW4_FALLACIES.map((f) => {
          const isChosen = picked === f;
          const tone = !picked ? 'neutral' : f === item.ans ? 'ok' : isChosen ? 'bad' : 'neutral';
          return (
            <button
              key={f}
              style={{ ...cardBtnStyle(isChosen, tone), textAlign: 'center', fontWeight: 700, padding: '7px 6px' }}
              onClick={() => setPicks((prev) => ({ ...prev, [cur]: f }))}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ชนิดตรรกะวิบัติ</div>
          <div className="lab-readout-v" style={{ color: !picked ? 'var(--text-muted)' : isOk ? EMERALD : ROSE }}>
            {!picked ? 'รอวินิจฉัย' : item.ans}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คะแนนจับผิด</div>
          <div className="lab-readout-v">{score} / {TW4_CASES.length}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>แนวทางโต้แย้งสุภาพ:</strong> {picked ? item.counter : 'โต้แย้งที่เหตุผลและหลักฐาน ห้ามโจมตีตัวบุคคลและห้ามบิดเบือนคำพูดอีกฝ่าย!'}
      </div>
    </div>
  );
}

export const THAI_LESSON_LABS = {
  'tl-1': Tl1Lab,
  'tl-2': Tl2Lab,
  'tl-3': Tl3Lab,
  'tl-4': Tl4Lab,
  'tlit-1': Tlit1Lab,
  'tlit-2': Tlit2Lab,
  'tlit-3': Tlit3Lab,
  'tlit-4': Tlit4Lab,
  'tc-1': Tc1Lab,
  'tc-2': Tc2Lab,
  'tc-3': Tc3Lab,
  'tc-4': Tc4Lab,
  'tw-1': Tw1Lab,
  'tw-2': Tw2Lab,
  'tw-3': Tw3Lab,
  'tw-4': Tw4Lab,
};

export default function ThaiLessonLabSwitch({ lessonId, accent }) {
  const LabComp = THAI_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
