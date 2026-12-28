import React, { useState } from 'react';

const FONT = "'Kanit', 'IBM Plex Sans Thai', 'Plus Jakarta Sans', sans-serif";

const CALLOUT_LABELS = {
  dot: (color) => ({
    display: 'inline-block',
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: color,
    flexShrink: 0,
  }),
};

function CalloutBar({ chips }) {
  return (
    <div className="infographic-callout">
      {chips.map((c, idx) => (
        <span key={idx} className="infographic-callout-chip">
          <span style={CALLOUT_LABELS.dot(c.color)} />
          <span>{c.text}</span>
        </span>
      ))}
    </div>
  );
}

/* ============================================================================
   1. thai-lang — หลักภาษา: ไตรยางศ์ • คำเป็น-คำตาย • การสร้างคำ 4 แบบ
   ============================================================================ */
function ThaiLangInfographic({ accent = '#F59E0B' }) {
  const [tab, setTab] = useState('triyang');

  const tabs = [
    { id: 'triyang', label: 'ไตรยางศ์ & ผันวรรณยุกต์' },
    { id: 'liveDead', label: 'คำเป็น vs คำตาย' },
    { id: 'wordForm', label: 'การสร้างคำ 4 แบบ' },
  ];

  const callouts = {
    triyang: [
      { color: '#0F766E', text: 'กลาง 9 ตัว: คำเป็นผันครบ 5 เสียง (รูปตรงเสียง)' },
      { color: '#D97706', text: 'ต่ำ 24 (14+10): ไม้เอก=เสียงโท • ไม้โท=เสียงตรี!' },
      { color: '#4F46E5', text: 'พยัญชนะ 44 รูป 21 เสียงต้น • วรรณยุกต์ 4 รูป 5 เสียง' },
    ],
    liveDead: [
      { color: '#059669', text: 'เช็กตัวสะกดก่อนสระเสมอ: กิน วัน ลม = คำเป็น' },
      { color: '#0D9488', text: 'รร ไม่มีสะกด=แม่กน (บรรจุ) • รร+ม=แม่กม (กรรม/ธรรม)' },
      { color: '#E11D48', text: 'ดูเสียงอ่านจริง: รถ โกรธ โอกาส (/ด/) • ภาพ (/บ/)' },
    ],
    wordForm: [
      { color: '#D97706', text: 'ประสม = ต่างกันเกิดความหมายใหม่ (พัดลม, ลูกเสือ)' },
      { color: '#0D9488', text: 'ซ้อน = เหมือน/คล้าย/ตรงข้าม (บ้านเรือน, ผิดถูก)' },
      { color: '#E11D48', text: 'คำหลอกไม่ใช่สมาส: ผลไม้ พลเมือง ทุนทรัพย์ ราชวัง' },
    ],
  };

  return (
    <div>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">ผังหลักภาษาไทย ม.4</h3>
          <p className="infographic-sub">ไตรยางศ์ 9/11/24 • กฎคำเป็น-คำตาย &amp; รร • โครงสร้างคำ 4 แบบ</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองหลักภาษาไทย">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab${tab === t.id ? ' active' : ''}`}
            style={tab === t.id ? { background: accent } : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        {tab === 'triyang' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 316"
            role="img"
            aria-label="แผนภาพไตรยางศ์ 3 หมู่ กลาง 9 สูง 11 ต่ำ 24 (ต่ำคู่ 14 ต่ำเดี่ยว 10) และการผันวรรณยุกต์"
            style={{ fontFamily: FONT }}
          >
            <defs>
              <linearGradient id="thai-lang-g-mid" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0D9488" />
                <stop offset="100%" stopColor="#0F766E" />
              </linearGradient>
              <linearGradient id="thai-lang-g-high" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#4338CA" />
              </linearGradient>
              <linearGradient id="thai-lang-g-low" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>

            {/* Top Summary Ribbon */}
            <rect x="16" y="10" width="568" height="30" rx="15" fill="rgba(245,158,11,0.12)" stroke="rgba(245,158,11,0.45)" strokeWidth="1.2" />
            <text x="300" y="30" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text)">
              พยัญชนะ 44 รูป (21 เสียงต้น • 8 มาตราตัวสะกด)  =  กลาง 9  +  สูง 11  +  ต่ำ 24 (14 + 10)
            </text>

            {/* Column 1: อักษรกลาง 9 */}
            <g>
              <rect x="16" y="52" width="180" height="206" rx="16" fill="rgba(13,148,136,0.10)" stroke="#0D9488" strokeWidth="1.5" />
              <rect x="26" y="62" width="160" height="32" rx="12" fill="url(#thai-lang-g-mid)" />
              <text x="106" y="83" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                อักษรกลาง (9)
              </text>
              <text x="106" y="114" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text)">
                ก จ ฎ ฏ ด ต บ ป อ
              </text>
              <text x="106" y="132" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">
                ไก่จิกเด็กตายบนปากโอ่ง
              </text>

              <line x1="30" y1="142" x2="182" y2="142" stroke="var(--border)" strokeWidth="1" />
              <text x="106" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                คำเป็น: ครบ 5 เสียง
              </text>
              {/* 5 tone chips */}
              {[
                { label: 'ปา', x: 26, fill: '#0F766E' },
                { label: 'ป่า', x: 59, fill: '#0D9488' },
                { label: 'ป้า', x: 92, fill: '#14B8A6' },
                { label: 'ป๊า', x: 125, fill: '#0284C7' },
                { label: 'ป๋า', x: 158, fill: '#0369A1' },
              ].map((item, i) => (
                <g key={i}>
                  <rect x={item.x} y="169" width="28" height="26" rx="7" fill={item.fill} />
                  <text x={item.x + 14} y="187" textAnchor="middle" fontSize="11" fontWeight="600" fill="#ffffff">
                    {item.label}
                  </text>
                </g>
              ))}
              <text x="106" y="211" textAnchor="middle" fontSize="10" fill="var(--text-sub)">
                รูปตรงเสียง (สามัญ → จัตวา)
              </text>

              <rect x="28" y="220" width="156" height="28" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
              <text x="106" y="239" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                คำตาย: พื้นเอก (กะ กัด)
              </text>
            </g>

            {/* Column 2: อักษรสูง 11 */}
            <g>
              <rect x="210" y="52" width="180" height="206" rx="16" fill="rgba(99,102,241,0.10)" stroke="#6366F1" strokeWidth="1.5" />
              <rect x="220" y="62" width="160" height="32" rx="12" fill="url(#thai-lang-g-high)" />
              <text x="300" y="83" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                อักษรสูง (11)
              </text>
              <text x="300" y="114" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text)">
                ข ฃ ฉ ถ ฐ ผ ฝ ศ ษ ส ห
              </text>
              <text x="300" y="132" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">
                ผีฝากถุงข้าวสารให้ฉัน
              </text>

              <line x1="224" y1="142" x2="376" y2="142" stroke="var(--border)" strokeWidth="1" />
              <text x="300" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                คำเป็น: 3 เสียง
              </text>
              {[
                { top: '∅', bot: 'จัตวา', sub: 'ขา', x: 222, fill: '#4338CA' },
                { top: '่', bot: 'เอก', sub: 'ข่า', x: 275, fill: '#6366F1' },
                { top: '้', bot: 'โท', sub: 'ข้า', x: 328, fill: '#7C3AED' },
              ].map((item, i) => (
                <g key={i}>
                  <rect x={item.x} y="168" width="49" height="44" rx="9" fill={item.fill} />
                  <text x={item.x + 24.5} y="186" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                    {item.sub} ({item.top})
                  </text>
                  <text x={item.x + 24.5} y="203" textAnchor="middle" fontSize="9.8" fill="#ffffff">
                    เสียง{item.bot}
                  </text>
                </g>
              ))}

              <rect x="222" y="220" width="156" height="28" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
              <text x="300" y="239" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                คำตาย: พื้นเอก (ผัก ขาด)
              </text>
            </g>

            {/* Column 3: อักษรต่ำ 24 (ต่ำคู่ 14 + ต่ำเดี่ยว 10) */}
            <g>
              <rect x="404" y="52" width="180" height="206" rx="16" fill="rgba(217,119,6,0.10)" stroke="#D97706" strokeWidth="1.5" />
              <rect x="414" y="62" width="160" height="32" rx="12" fill="url(#thai-lang-g-low)" />
              <text x="494" y="83" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                อักษรต่ำ (24)
              </text>

              {/* Split Badges: 14 + 10 */}
              <rect x="416" y="102" width="76" height="22" rx="8" fill="rgba(217,119,6,0.18)" stroke="#D97706" strokeWidth="1" />
              <text x="454" y="117" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                ต่ำคู่ 14
              </text>
              <rect x="496" y="102" width="76" height="22" rx="8" fill="rgba(225,29,72,0.16)" stroke="#E11D48" strokeWidth="1" />
              <text x="534" y="117" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                ต่ำเดี่ยว 10
              </text>
              <text x="494" y="136" textAnchor="middle" fontSize="9.8" fill="var(--text-sub)">
                เดี่ยว: ง ญ ณ น ม ย ร ล ว ฬ
              </text>

              <line x1="418" y1="142" x2="570" y2="142" stroke="var(--border)" strokeWidth="1" />
              <text x="494" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                คำเป็น: 3 เสียง (พุ่ง +1!)
              </text>
              {[
                { top: '∅', bot: 'สามัญ', sub: 'คา', x: 416, fill: '#B45309' },
                { top: '่', bot: 'โท!', sub: 'ค่า', x: 469, fill: '#C2410C' },
                { top: '้', bot: 'ตรี!', sub: 'ค้า', x: 522, fill: '#BE123C' },
              ].map((item, i) => (
                <g key={i}>
                  <rect x={item.x} y="168" width="49" height="44" rx="9" fill={item.fill} />
                  <text x={item.x + 24.5} y="186" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                    {item.sub} ({item.top})
                  </text>
                  <text x={item.x + 24.5} y="203" textAnchor="middle" fontSize="9.8" fill="#ffffff">
                    เสียง{item.bot}
                  </text>
                </g>
              ))}

              <rect x="416" y="220" width="156" height="28" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
              <text x="494" y="239" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
                ตาย: สั้น=ตรี(รัก) • ยาว=โท(มาก)
              </text>
            </g>

            {/* Bottom Reminder Strip */}
            <rect x="16" y="270" width="568" height="36" rx="12" fill="rgba(225,29,72,0.10)" stroke="rgba(225,29,72,0.45)" strokeWidth="1.2" />
            <text x="300" y="293" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text)">
              อักษรนำ (ห นำต่ำเดี่ยว / อ นำ ย): ผันเสียงตามตัวหน้า — "หมา" (ห=สูง → จัตวา)  •  "อย่า" (อ=กลาง → เอก)
            </text>
          </svg>
        )}

        {tab === 'liveDead' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 316"
            role="img"
            aria-label="แผนภาพเปรียบเทียบคำเป็น แม่ นมยวง กับคำตาย แม่ กบด และกฎ รร"
            style={{ fontFamily: FONT }}
          >
            <defs>
              <linearGradient id="thai-lang-g-live" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="100%" stopColor="#0D9488" />
              </linearGradient>
              <linearGradient id="thai-lang-g-dead" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#BE123C" />
              </linearGradient>
            </defs>

            {/* Top Decision Banner */}
            <rect x="75" y="10" width="450" height="36" rx="18" fill="rgba(245,158,11,0.14)" stroke="#D97706" strokeWidth="1.4" />
            <text x="300" y="33" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
              ขั้นตอนที่ 1: ดู "เสียงตัวสะกด" ก่อนสระเสมอ! (ถ้าไม่มีค่อยดูสระ)
            </text>
            {/* Connector paths */}
            <path d="M 220 46 Q 160 58 156 68" fill="none" stroke="#059669" strokeWidth="2" />
            <path d="M 380 46 Q 440 58 444 68" fill="none" stroke="#E11D48" strokeWidth="2" />

            {/* Left Card: คำเป็น */}
            <rect x="16" y="68" width="276" height="176" rx="18" fill="rgba(16,185,129,0.10)" stroke="#059669" strokeWidth="1.6" />
            <rect x="30" y="80" width="248" height="32" rx="12" fill="url(#thai-lang-g-live)" />
            <text x="154" y="101" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#ffffff">
              คำเป็น (Live) — นมยวง
            </text>

            <text x="154" y="130" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
              มีตัวสะกด 5 มาตรา (กง กน กม เกย เกอว)
            </text>
            {['ง', 'น', 'ม', 'ย', 'ว'].map((ch, idx) => (
              <g key={ch}>
                <circle cx={60 + idx * 47} cy="156" r="17" fill="#059669" />
                <text x={60 + idx * 47} y="162" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
                  {ch}
                </text>
              </g>
            ))}

            <rect x="30" y="182" width="248" height="24" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            <text x="154" y="199" textAnchor="middle" fontSize="10.8" fill="var(--text)">
              ไร้ตัวสะกด: สระเสียงยาว + อำ ไอ ใอ เอา
            </text>
            <text x="154" y="230" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
              ตัวอย่าง: กิน (สั้น+น!) • น้ำ (อำ) • บุญ • มา
            </text>

            {/* Right Card: คำตาย */}
            <rect x="308" y="68" width="276" height="176" rx="18" fill="rgba(225,29,72,0.10)" stroke="#E11D48" strokeWidth="1.6" />
            <rect x="322" y="80" width="248" height="32" rx="12" fill="url(#thai-lang-g-dead)" />
            <text x="446" y="101" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#ffffff">
              คำตาย (Dead) — กบด
            </text>

            <text x="446" y="130" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
              มีตัวสะกด 3 มาตรา (กก กบ กด)
            </text>
            {[
              { ch: 'ก', sub: 'กก' },
              { ch: 'บ', sub: 'กบ' },
              { ch: 'ด', sub: 'กด' },
            ].map((item, idx) => (
              <g key={item.ch}>
                <circle cx={380 + idx * 66} cy="156" r="17" fill="#E11D48" />
                <text x={380 + idx * 66} y="162" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
                  {item.ch}
                </text>
              </g>
            ))}

            <rect x="322" y="182" width="248" height="24" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            <text x="446" y="199" textAnchor="middle" fontSize="10.8" fill="var(--text)">
              ไร้ตัวสะกด: สระเสียงสั้น (อะ อิ อึ อุ เอะ...)
            </text>
            <text x="446" y="230" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
              ตัวอย่าง: รถ (/ด/) • ภาพ (/บ/) • เมฆ (/ก/) • มะลิ
            </text>

            {/* Bottom รร Special Rule */}
            <rect x="16" y="256" width="568" height="50" rx="14" fill="rgba(79,70,229,0.10)" stroke="#4F46E5" strokeWidth="1.3" />
            <rect x="28" y="268" width="90" height="26" rx="9" fill="#4338CA" />
            <text x="73" y="286" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              กฎ รร (ร หัน)
            </text>
            <rect x="128" y="267" width="215" height="28" rx="9" fill="var(--glass-soft-bg)" stroke="rgba(5,150,105,0.45)" />
            <text x="235.5" y="286" textAnchor="middle" fontSize="10.6" fontWeight="600" fill="var(--text)">
              ไร้ตัวสะกด = /อัน/ แม่กน (บรรจุ = เป็น)
            </text>
            <rect x="353" y="267" width="219" height="28" rx="9" fill="var(--glass-soft-bg)" stroke="rgba(217,119,6,0.5)" />
            <text x="462.5" y="286" textAnchor="middle" fontSize="10.6" fontWeight="600" fill="var(--text)">
              รร + ม สะกด = แม่กม (กรรม, ธรรม = เป็น)
            </text>
          </svg>
        )}

        {tab === 'wordForm' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 316"
            role="img"
            aria-label="แผนภาพการสร้างคำไทย 4 แบบ คำมูล คำประสม คำซ้อน คำซ้ำ และสมาสสนธิ"
            style={{ fontFamily: FONT }}
          >
            <defs>
              <marker id="thai-lang-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1 L 8 5 L 1 9 z" fill={accent} />
              </marker>
            </defs>

            {/* 4 Flow Cards */}
            {[
              {
                x: 14,
                title: '1. คำมูล',
                color: '#0284C7',
                bg: 'rgba(2,132,199,0.10)',
                l1: 'คำดั้งเดิม แยกส่วน',
                l2: 'แล้วเสียความหมาย',
                ex1: 'น้ำ • พ่อ • กะปิ',
                ex2: 'มะละกอ • นาฬิกา',
                foot: 'ระวัง: นานา, จะจะ',
              },
              {
                x: 160,
                title: '2. คำประสม',
                color: '#D97706',
                bg: 'rgba(217,119,6,0.10)',
                l1: 'คำมูลต่างความหมาย',
                l2: 'รวมเกิดความหมายใหม่',
                ex1: 'พัด+ลม • ลูก+เสือ',
                ex2: 'ต้มยำ • น้ำใจ',
                foot: 'ไม่ใช่แค่วลีขยาย',
              },
              {
                x: 306,
                title: '3. คำซ้อน',
                color: '#0D9488',
                bg: 'rgba(13,148,136,0.10)',
                l1: 'เหมือน/คล้าย/ตรงข้าม',
                l2: 'หรือซ้อนเพื่อเสียง',
                ex1: 'บ้านเรือน • ผิดถูก',
                ex2: 'เกะกะ • อ้างว้าง',
                foot: 'หูตา ปากคำ = ซ้อน!',
              },
              {
                x: 452,
                title: '4. คำซ้ำ',
                color: '#7C3AED',
                bg: 'rgba(124,58,237,0.10)',
                l1: 'นำคำเดิมมาซ้ำ 2 ครั้ง',
                l2: 'นิยมใช้ไม้ยมก (ๆ)',
                ex1: 'เด็กๆ (พหูพจน์)',
                ex2: 'แดงๆ (เบา) • ดี๊ดี',
                foot: 'ห้ามใส่ ๆ กับ "นานา"',
              },
            ].map((card, i) => (
              <g key={card.title}>
                <rect x={card.x} y="16" width="134" height="176" rx="16" fill={card.bg} stroke={card.color} strokeWidth="1.5" />
                <rect x={card.x + 8} y="26" width="118" height="30" rx="10" fill={card.color} />
                <text x={card.x + 67} y="46" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
                  {card.title}
                </text>
                <text x={card.x + 67} y="78" textAnchor="middle" fontSize="10.4" fill="var(--text)">
                  {card.l1}
                </text>
                <text x={card.x + 67} y="95" textAnchor="middle" fontSize="10.4" fill="var(--text)">
                  {card.l2}
                </text>
                <rect x={card.x + 8} y="108" width="118" height="44" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <text x={card.x + 67} y="126" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                  {card.ex1}
                </text>
                <text x={card.x + 67} y="143" textAnchor="middle" fontSize="10.2" fill="var(--text-sub)">
                  {card.ex2}
                </text>
                <text x={card.x + 67} y="176" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-sub)">
                  {card.foot}
                </text>
                {i < 3 && (
                  <line
                    x1={card.x + 136}
                    y1="104"
                    x2={card.x + 144}
                    y2="104"
                    stroke={accent}
                    strokeWidth="2"
                    markerEnd="url(#thai-lang-arrow)"
                  />
                )}
              </g>
            ))}

            {/* Decision Check Bar */}
            <rect x="14" y="204" width="572" height="32" rx="12" fill="rgba(245,158,11,0.12)" stroke="rgba(245,158,11,0.45)" />
            <text x="300" y="225" textAnchor="middle" fontSize="11.2" fontWeight="600" fill="var(--text)">
              สูตรแยก 5 วิ:  ก ≠ ข ได้สิ่งใหม่ = ประสม   |   ก ≈ ข หรือตรงข้าม = ซ้อน   |   ก + ก (ๆ) = ซ้ำ
            </text>

            {/* Bottom Strip: สมาส-สนธิ */}
            <rect x="14" y="248" width="572" height="58" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
            <text x="28" y="270" fontSize="11.5" fontWeight="700" fill="var(--text)">
              โบนัสคำยืม บาลี-สันสกฤต: สมาส vs สนธิ
            </text>
            <rect x="28" y="278" width="184" height="22" rx="7" fill="rgba(13,148,136,0.16)" stroke="#0D9488" />
            <text x="120" y="293" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
              สมาสแท้: ประวัติศาสตร์, นิติบัญญัติ
            </text>
            <rect x="220" y="278" width="176" height="22" rx="7" fill="rgba(79,70,229,0.16)" stroke="#4F46E5" />
            <text x="308" y="293" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
              สนธิ: วิทยา+อาลัย = วิทยาลัย
            </text>
            <rect x="404" y="278" width="170" height="22" rx="7" fill="rgba(225,29,72,0.16)" stroke="#E11D48" />
            <text x="489" y="293" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
              ไม่ใช่✗: ผลไม้ พลเมือง วัง
            </text>
          </svg>
        )}
      </div>

      <CalloutBar chips={callouts[tab]} />
    </div>
  );
}

/* ============================================================================
   2. thai-lit — วรรณคดี ม.4: วงล้อภาพพจน์ 8 ชนิด • รสวรรณคดี 4 • ผังโคลงสี่สุภาพ
   ============================================================================ */
const FIGURES_OF_SPEECH = [
  {
    id: 0,
    name: 'อุปมา',
    eng: 'Simile',
    color: '#D97706',
    cue: 'มีคำเชื่อม: เหมือน ดุจ ดั่ง ราว ปาน เพียง',
    example: '"ปัญญาประดุจดังอาวุธ"',
    vs: 'เทียบกับอุปลักษณ์ที่ใช้แค่ "เป็น / คือ"',
  },
  {
    id: 1,
    name: 'อุปลักษณ์',
    eng: 'Metaphor',
    color: '#C2410C',
    cue: 'เปรียบตรง: เป็น / คือ (ไม่มีคำว่าเหมือน)',
    example: '"แม่คือพระอรหันต์ของลูก"',
    vs: 'เทียบกับอุปมาที่มีคำว่า "เหมือน / ดุจ"',
  },
  {
    id: 2,
    name: 'บุคคลวัต',
    eng: 'Personification',
    color: '#BE123C',
    cue: 'สิ่งไม่มีชีวิตทำกิริยา/รู้สึกแบบมนุษย์',
    example: '"สายลมกระซิบ ใบไม้เริงระบำ"',
    vs: 'ต่างจากสัทพจน์ (สัทพจน์ = เลียนเสียง)',
  },
  {
    id: 3,
    name: 'อติพจน์',
    eng: 'Hyperbole',
    color: '#BE185D',
    cue: 'กล่าวเกินจริงสุดขั้วเพื่อเน้นอารมณ์',
    example: '"เรียมร่ำน้ำเนตรท่วมถึงพรหม"',
    vs: 'พบบ่อยมากในนิราศนรินทร์ (บทโศก)',
  },
  {
    id: 4,
    name: 'สัทพจน์',
    eng: 'Onomatopoeia',
    color: '#6D28D9',
    cue: 'คำเลียนเสียงธรรมชาติหรือกิริยา',
    example: '"ฟ้าคำรามดังครืนๆ เปรี้ยงๆ"',
    vs: 'เจอ "ครืนๆ ซู่ซ่า เปรี้ยง" ตอบสัทพจน์!',
  },
  {
    id: 5,
    name: 'สัญลักษณ์',
    eng: 'Symbol',
    color: '#4338CA',
    cue: 'สิ่งหนึ่งแทนคุณค่า/นามธรรมสากล',
    example: '"หงส์ = สูงศักดิ์ • กา = ต่ำต้อย"',
    vs: 'ต่างจากนามนัย (นามนัย = ส่วนใกล้ตัว)',
  },
  {
    id: 6,
    name: 'นามนัย',
    eng: 'Metonymy',
    color: '#0369A1',
    cue: 'ส่วนเด่น/สิ่งใกล้ชิดแทนตัวทั้งหมด',
    example: '"เก้าอี้นายก = ตำแหน่งผู้นำ"',
    vs: 'เช่น เมืองโอ่ง (ราชบุรี), มือที่สาม',
  },
  {
    id: 7,
    name: 'ปฏิพากย์',
    eng: 'Paradox',
    color: '#0F766E',
    cue: 'ถ้อยคำขัดแย้งกันแต่แฝงความจริงลึกซึ้ง',
    example: '"ยิ่งรีบยิ่งช้า • ยิ่งให้ยิ่งได้"',
    vs: 'เรียกอีกชื่อว่า "ปรพากย์" (Paradox)',
  },
];

function ThaiLitInfographic({ accent = '#F59E0B' }) {
  const [tab, setTab] = useState('figures');
  const [activeFig, setActiveFig] = useState(0);

  const tabs = [
    { id: 'figures', label: 'วงล้อภาพพจน์ 8 ชนิด' },
    { id: 'tastes', label: 'รสวรรณคดี 4 รส' },
    { id: 'khlong', label: 'ผังโคลงสี่สุภาพ' },
  ];

  const callouts = {
    figures: [
      { color: '#D97706', text: 'มา-เหมือน • ลักษณ์-คือ • วัต-คน • อติ-เวอร์' },
      { color: '#6D28D9', text: 'สัท-เสียง • สัญ-สากล • นัย-ส่วนเด่น • ปฏิ-ขัดแย้ง' },
      { color: '#BE123C', text: 'แตะกลีบดอกหรือปุ่มด้านขวาเพื่อดูตัวอย่าง' },
    ],
    tastes: [
      { color: '#E11D48', text: 'เสาวรจนี ชมได้ทั้งคน ปราสาท และธรรมชาติ' },
      { color: '#DC2626', text: 'ตัดพ้อ/ประชดประชัน จัดเป็นรส "พิโรธวาทัง"' },
      { color: '#4F46E5', text: 'หัวใจชายหนุ่ม (ร.6/รามจิตติ) = จดหมายร้อยแก้ว 18 ฉบับ!' },
    ],
    khlong: [
      { color: '#D97706', text: 'บังคับเอก 7 โท 4 — คำตายแทนเอกได้ (ห้ามแทนโท!)' },
      { color: '#BE123C', text: 'เอกโทษ: ข้า→ค่า, ถ้า→ท่า • โทโทษ: เล่น→เหล้น' },
      { color: '#0D9488', text: 'บาท 1–3 เติมคำสร้อยท้ายบาทได้ 2 คำ' },
    ],
  };

  // Compute radial petal geometry centered at (185, 160)
  const cx = 185;
  const cy = 160;
  const selectedFig = FIGURES_OF_SPEECH[activeFig];

  const buildPetalPath = (index) => {
    const angleDeg = index * 45 - 90;
    const rad = (angleDeg * Math.PI) / 180;
    const half = (18 * Math.PI) / 180;
    const rIn = 42;
    const rMid = 76;
    const rOut = 92;
    const x1 = cx + rIn * Math.cos(rad - half * 0.85);
    const y1 = cy + rIn * Math.sin(rad - half * 0.85);
    const x2 = cx + rMid * Math.cos(rad - half * 1.15);
    const y2 = cy + rMid * Math.sin(rad - half * 1.15);
    const xt = cx + rOut * Math.cos(rad);
    const yt = cy + rOut * Math.sin(rad);
    const x3 = cx + rMid * Math.cos(rad + half * 1.15);
    const y3 = cy + rMid * Math.sin(rad + half * 1.15);
    const x4 = cx + rIn * Math.cos(rad + half * 0.85);
    const y4 = cy + rIn * Math.sin(rad + half * 0.85);
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${x2.toFixed(1)} ${y2.toFixed(1)} ${xt.toFixed(1)} ${yt.toFixed(1)} Q ${x3.toFixed(1)} ${y3.toFixed(1)} ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
  };

  const labelOffsets = [
    { x: 185, y: 34, anchor: 'middle' },   // 0 top: อุปมา
    { x: 282, y: 72, anchor: 'start' },    // 1 top-right: อุปลักษณ์
    { x: 304, y: 164, anchor: 'start' },   // 2 right: บุคคลวัต
    { x: 282, y: 256, anchor: 'start' },   // 3 bot-right: อติพจน์
    { x: 185, y: 294, anchor: 'middle' },  // 4 bot: สัทพจน์
    { x: 88, y: 256, anchor: 'end' },      // 5 bot-left: สัญลักษณ์
    { x: 66, y: 164, anchor: 'end' },      // 6 left: นามนัย
    { x: 88, y: 72, anchor: 'end' },       // 7 top-left: ปฏิพากย์
  ];

  // Authentic โคลงสี่สุภาพ pattern ("เสียงลือเสียงเล่าอ้าง")
  const khlongRows = [
    {
      baht: 'บาท 1',
      words: [
        { t: 'เสียง', kind: 'plain' },
        { t: 'ลือ', kind: 'plain' },
        { t: 'เสียง', kind: 'plain' },
        { t: 'เล่า', kind: 'ek', num: '1' },
        { t: 'อ้าง', kind: 'tho', num: '1' },
        { t: 'อัน', kind: 'plain', sep: true },
        { t: 'ใด', kind: 'rhyme1' },
        { t: 'พี่', kind: 'soi', sep: true },
        { t: 'เอย', kind: 'soi' },
      ],
    },
    {
      baht: 'บาท 2',
      words: [
        { t: 'เสียง', kind: 'plain' },
        { t: 'ย่อม', kind: 'ek', num: '2' },
        { t: 'ยอ', kind: 'plain' },
        { t: 'ยศ', kind: 'plain' },
        { t: 'ใคร', kind: 'rhyme1' },
        { t: 'ทั่ว', kind: 'ek', num: '3', sep: true },
        { t: 'หล้า', kind: 'thoRhyme2', num: '2' },
      ],
    },
    {
      baht: 'บาท 3',
      words: [
        { t: 'สอง', kind: 'plain' },
        { t: 'เขือ', kind: 'plain' },
        { t: 'พี่', kind: 'ek', num: '4' },
        { t: 'หลับ', kind: 'plain' },
        { t: 'ไหล', kind: 'rhyme1' },
        { t: 'ลืม', kind: 'plain', sep: true },
        { t: 'ตื่น', kind: 'ek', num: '5' },
        { t: 'ฤๅ', kind: 'soi', sep: true },
        { t: 'พี่', kind: 'soi' },
      ],
    },
    {
      baht: 'บาท 4',
      words: [
        { t: 'สอง', kind: 'plain' },
        { t: 'พี่', kind: 'ek', num: '6' },
        { t: 'คิด', kind: 'plain' },
        { t: 'เอง', kind: 'plain' },
        { t: 'อ้า', kind: 'thoRhyme2', num: '3' },
        { t: 'อย่า', kind: 'ek', num: '7', sep: true },
        { t: 'ได้', kind: 'tho', num: '4' },
        { t: 'ถาม', kind: 'plain' },
        { t: 'เผือ', kind: 'plain' },
      ],
    },
  ];

  // Fixed X coordinates for columns 0..8 (giving subtle gap before วรรคหลัง col 5 and สร้อย col 7)
  const slotX = [72, 121, 170, 219, 268, 330, 379, 438, 487];
  const rowY = [66, 118, 170, 222];

  return (
    <div>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">ผังวรรณคดี ภาพพจน์ &amp; ฉันทลักษณ์ ม.4</h3>
          <p className="infographic-sub">วงล้อภาพพจน์ 8 ชนิด • รสวรรณคดี 4 รส • แผนผังโคลงสี่สุภาพ เอก 7 โท 4</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองวรรณคดีไทย">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab${tab === t.id ? ' active' : ''}`}
            style={tab === t.id ? { background: accent } : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        {tab === 'figures' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 320"
            role="img"
            aria-label="วงล้อภาพพจน์ 8 ชนิด อุปมา อุปลักษณ์ บุคคลวัต อติพจน์ สัทพจน์ สัญลักษณ์ นามนัย ปฏิพากย์"
            style={{ fontFamily: FONT }}
          >
            <defs>
              <linearGradient id="thai-lit-hub" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>

            {/* Subtle Orbital Rings */}
            <circle cx={cx} cy={cy} r="110" fill="none" stroke="var(--border)" strokeDasharray="4 4" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="58" fill="none" stroke="var(--border)" strokeWidth="1" />

            {/* 8 Petals */}
            {FIGURES_OF_SPEECH.map((fig, i) => {
              const isSelected = activeFig === i;
              const angleRad = ((i * 45 - 90) * Math.PI) / 180;
              const nx = cx + 68 * Math.cos(angleRad);
              const ny = cy + 68 * Math.sin(angleRad);
              const lx = cx + 98 * Math.cos(angleRad);
              const ly = cy + 98 * Math.sin(angleRad);
              const lp = labelOffsets[i];
              return (
                <g
                  key={fig.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveFig(i)}
                >
                  <path
                    d={buildPetalPath(i)}
                    fill={fig.color}
                    fillOpacity={isSelected ? 0.96 : 0.72}
                    stroke={isSelected ? 'var(--text)' : '#ffffff'}
                    strokeWidth={isSelected ? 2 : 1}
                  />
                  <text
                    x={nx}
                    y={ny + 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {i + 1}
                  </text>
                  <circle cx={lx} cy={ly} r="2.8" fill={fig.color} />
                  <text
                    x={lp.x}
                    y={lp.y}
                    textAnchor={lp.anchor}
                    fontSize={isSelected ? '12.5' : '11.2'}
                    fontWeight={isSelected ? '700' : '600'}
                    fill="var(--text)"
                  >
                    {fig.name}
                  </text>
                </g>
              );
            })}

            {/* Center Hub */}
            <circle cx={cx} cy={cy} r="36" fill="url(#thai-lit-hub)" stroke="#ffffff" strokeWidth="2.5" />
            <text x={cx} y={cy - 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
              ภาพพจน์
            </text>
            <text x={cx} y={cy + 14} textAnchor="middle" fontSize="11" fontWeight="600" fill="#ffffff">
              8 ชนิด
            </text>

            {/* Right Interactive Focus Panel */}
            <rect x="374" y="20" width="212" height="172" rx="16" fill="var(--glass-soft-bg)" stroke={selectedFig.color} strokeWidth="1.8" />
            <rect x="386" y="32" width="188" height="36" rx="11" fill={selectedFig.color} />
            <text x="480" y="51" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#ffffff">
              {selectedFig.id + 1}. {selectedFig.name}
            </text>
            <text x="480" y="64" textAnchor="middle" fontSize="9.5" fill="#ffffff" fillOpacity="0.92">
              {selectedFig.eng}
            </text>

            <text x="480" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">
              จุดสังเกตสำคัญ
            </text>
            <text x="480" y="106" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text)">
              {selectedFig.cue}
            </text>

            <rect x="386" y="118" width="188" height="34" rx="9" fill="rgba(245,158,11,0.12)" stroke="rgba(245,158,11,0.35)" />
            <text x="480" y="139" textAnchor="middle" fontSize="10.4" fontWeight="600" fill="var(--text)">
              {selectedFig.example}
            </text>

            <text x="480" y="175" textAnchor="middle" fontSize="9.6" fill="var(--text-sub)">
              {selectedFig.vs}
            </text>

            {/* Quick Click Pills (2 cols x 4 rows) */}
            {FIGURES_OF_SPEECH.map((fig, i) => {
              const col = i % 2;
              const row = Math.floor(i / 2);
              const px = 374 + col * 109;
              const py = 204 + row * 26;
              const active = activeFig === i;
              return (
                <g key={fig.id} style={{ cursor: 'pointer' }} onClick={() => setActiveFig(i)}>
                  <rect
                    x={px}
                    y={py}
                    width="103"
                    height="22"
                    rx="11"
                    fill={active ? fig.color : 'var(--glass-soft-bg)'}
                    stroke={fig.color}
                    strokeWidth={active ? 1.5 : 1}
                  />
                  <text
                    x={px + 51.5}
                    y={py + 15}
                    textAnchor="middle"
                    fontSize="10.2"
                    fontWeight="600"
                    fill={active ? '#ffffff' : 'var(--text)'}
                  >
                    {i + 1}. {fig.name}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {tab === 'tastes' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 320"
            role="img"
            aria-label="รสวรรณคดี 4 รส เสาวรจนี นารีปราโมทย์ พิโรธวาทัง สัลลาปังคพิสัย และวรรณคดีเด่น ม.4"
            style={{ fontFamily: FONT }}
          >
            {/* 2x2 Cards */}
            {[
              {
                x: 16,
                y: 16,
                title: '1. เสาวรจนี',
                tag: 'ชมโฉม / งดงาม',
                color: '#BE185D',
                bg: 'rgba(219,39,119,0.10)',
                cues: 'คำเด่น: พิศพักตร์, งามดั่ง, เพริศพริ้ง',
                note: 'ชมได้ทั้งคน ปราสาท กองทัพ ธรรมชาติ',
                lit: 'ตัวอย่าง: ชมโฉมนางบุษบา (อิเหนา)',
              },
              {
                x: 310,
                y: 16,
                title: '2. นารีปราโมทย์',
                tag: 'เกี้ยวพาราสี / รัก',
                color: '#D97706',
                bg: 'rgba(217,119,6,0.10)',
                cues: 'คำเด่น: น้องเอย, พี่รัก, โฉมยง, ครองคู่',
                note: 'โอ้โลมปฏิโลม หยอกเย้า บอกรักอ่อนหวาน',
                lit: 'ตัวอย่าง: อิเหนาเกี้ยวบุษบา',
              },
              {
                x: 16,
                y: 142,
                title: '3. พิโรธวาทัง',
                tag: 'โกรธ / ตัดพ้อ',
                color: '#BE123C',
                bg: 'rgba(225,29,72,0.10)',
                cues: 'คำเด่น: ชิชะ, เหวย, โอหัง, แค้น, ไยจึง',
                note: 'รวมถึงบทตัดพ้อ ประชดประชัน เสียดสี',
                lit: 'ตัวอย่าง: บทโกรธในศึกกะหมังกุหนิง',
              },
              {
                x: 310,
                y: 142,
                title: '4. สัลลาปังคพิสัย',
                tag: 'เศร้า / พลัดพราก',
                color: '#4338CA',
                bg: 'rgba(79,70,229,0.10)',
                cues: 'คำเด่น: น้ำเนตร, โศกา, อาลัย, อกเอ๋ย',
                note: 'คร่ำครวญทุกข์ใจจากการจากลา/สูญเสีย',
                lit: 'ตัวอย่าง: นิราศนรินทร์, กัณฑ์มัทรี',
              },
            ].map((card) => (
              <g key={card.title}>
                <rect x={card.x} y={card.y} width="274" height="112" rx="16" fill={card.bg} stroke={card.color} strokeWidth="1.5" />
                <rect x={card.x + 12} y={card.y + 12} width="136" height="28" rx="10" fill={card.color} />
                <text x={card.x + 80} y={card.y + 31} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
                  {card.title}
                </text>
                <rect x={card.x + 156} y={card.y + 14} width="106" height="24" rx="12" fill="var(--glass-soft-bg)" stroke={card.color} strokeWidth="1" />
                <text x={card.x + 209} y={card.y + 30} textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text)">
                  {card.tag}
                </text>

                <text x={card.x + 14} y={card.y + 62} fontSize="10.8" fontWeight="600" fill="var(--text)">
                  {card.cues}
                </text>
                <text x={card.x + 14} y={card.y + 81} fontSize="10.3" fill="var(--text-sub)">
                  {card.note}
                </text>
                <text x={card.x + 14} y={card.y + 99} fontSize="10" fontWeight="600" fill="var(--text-muted)">
                  {card.lit}
                </text>
              </g>
            ))}

            {/* Bottom Key Works Strip */}
            <rect x="16" y="266" width="568" height="42" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
            <text x="28" y="292" fontSize="10.4" fontWeight="600" fill="var(--text)">
              วรรณคดีเด่น:  อิเหนา (ร.2 กลอนบทละคร)  •  นิราศนรินทร์ (โคลง 4)  •  หัวใจชายหนุ่ม (ร.6 จดหมายร้อยแก้ว)  •  กัณฑ์มัทรี (ร่ายยาว)
            </text>
          </svg>
        )}

        {tab === 'khlong' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 320"
            role="img"
            aria-label="ผังโคลงสี่สุภาพ เอก 7 โท 4 และเส้นโยงสัมผัส พร้อมเอกโทษ ข้า→ค่า และโทโทษ"
            style={{ fontFamily: FONT }}
          >
            <defs>
              <linearGradient id="thai-lit-ek" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
              <linearGradient id="thai-lit-tho" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#BE123C" />
              </linearGradient>
            </defs>

            {/* Legend Top Bar */}
            <rect x="16" y="10" width="568" height="32" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            <rect x="28" y="18" width="16" height="16" rx="5" fill="url(#thai-lit-ek)" />
            <text x="50" y="31" fontSize="10.8" fontWeight="600" fill="var(--text)">เอก 7 แห่ง (คำตายแทนได้)</text>
            <rect x="192" y="18" width="16" height="16" rx="5" fill="url(#thai-lit-tho)" />
            <text x="214" y="31" fontSize="10.8" fontWeight="600" fill="var(--text)">โท 4 แห่ง (ห้ามตายแทน!)</text>
            <line x1="354" y1="26" x2="378" y2="26" stroke="#0D9488" strokeWidth="2.8" />
            <text x="384" y="31" fontSize="10.6" fontWeight="600" fill="var(--text)">สัมผัส 1</text>
            <line x1="440" y1="26" x2="464" y2="26" stroke="#4F46E5" strokeWidth="2.8" />
            <text x="470" y="31" fontSize="10.6" fontWeight="600" fill="var(--text)">สัมผัส 2</text>
            <text x="530" y="31" fontSize="10.2" fill="var(--text-sub)">30 คำ</text>

            {/* Column Headers */}
            <text x="191" y="57" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-muted)">
              วรรคหน้า (5 คำ)
            </text>
            <text x="376" y="57" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-muted)">
              วรรคหลัง (2 คำ / บาท 4 มี 4)
            </text>
            <text x="484" y="57" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-muted)">
              สร้อย
            </text>

            {/* Rhyme Arcs (clean orthogonal paths strictly in gutters — zero crossings!) */}
            {/* Rhyme 1: B1W7 (400, 102) -> gutter y=110 -> B2W5 (289, 118) -> B3W5 (289, 170) */}
            <path d="M 400 102 L 400 106 Q 400 110 396 110 L 293 110 Q 289 110 289 114 L 289 118" fill="none" stroke="#0D9488" strokeWidth="2.2" />
            <line x1="289" y1="154" x2="289" y2="170" stroke="#0D9488" strokeWidth="2.2" />
            <circle cx="345" cy="110" r="9.5" fill="#0F766E" />
            <text x="345" y="113.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">ส1</text>

            {/* Rhyme 2: B2W7 (421, 136) -> right gutter x=550 -> gutter y=214 -> B4W5 (289, 222) */}
            <path d="M 421 136 L 542 136 Q 550 136 550 144 L 550 206 Q 550 214 542 214 L 293 214 Q 289 214 289 218 L 289 222" fill="none" stroke="#4F46E5" strokeWidth="2.1" strokeDasharray="5 3" />
            <circle cx="550" cy="175" r="10.5" fill="#4338CA" />
            <text x="550" y="179" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">ส2</text>

            {/* Grid Rows */}
            {khlongRows.map((row, rIdx) => {
              const y = rowY[rIdx];
              return (
                <g key={row.baht}>
                  <rect x="16" y={y + 4} width="48" height="28" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                  <text x="40" y={y + 23} textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    {row.baht}
                  </text>

                  {row.words.map((w, cIdx) => {
                    const x = slotX[cIdx];
                    const isEk = w.kind === 'ek';
                    const isTho = w.kind === 'tho' || w.kind === 'thoRhyme2';
                    const isR1 = w.kind === 'rhyme1';
                    const isR2 = w.kind === 'thoRhyme2';
                    const isSoi = w.kind === 'soi';
                    const fill = isEk
                      ? 'url(#thai-lit-ek)'
                      : isTho
                      ? 'url(#thai-lit-tho)'
                      : isR1
                      ? 'rgba(13,148,136,0.18)'
                      : 'var(--glass-soft-bg)';
                    const stroke = isEk
                      ? '#B45309'
                      : isR2
                      ? '#4F46E5'
                      : isTho
                      ? '#BE123C'
                      : isR1
                      ? '#0D9488'
                      : 'var(--border)';
                    const textFill = isEk || isTho ? '#ffffff' : 'var(--text)';
                    return (
                      <g key={cIdx}>
                        <rect
                          x={x}
                          y={y}
                          width="42"
                          height="36"
                          rx="9"
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={isR2 || isR1 ? 2.2 : 1.1}
                          strokeDasharray={isSoi ? '3 2' : undefined}
                        />
                        <text
                          x={x + 21}
                          y={y + 23}
                          textAnchor="middle"
                          fontSize="11.5"
                          fontWeight={isEk || isTho || isR1 ? '700' : '500'}
                          fill={textFill}
                        >
                          {w.t}
                        </text>
                        {(isEk || isTho) && (
                          <g>
                            <circle cx={x + 36} cy={y + 5} r="7.5" fill={isEk ? '#0F766E' : '#4338CA'} stroke="#ffffff" strokeWidth="1" />
                            <text x={x + 36} y={y + 8.5} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
                              {w.num}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* Bottom เอกโทษ / โทโทษ Strip */}
            <rect x="16" y="270" width="568" height="39" rx="13" fill="rgba(217,119,6,0.10)" stroke="#D97706" strokeWidth="1.2" />
            <text x="30" y="294" fontSize="11" fontWeight="600" fill="var(--text)">
              เอกโทษ:  ข้า→ค่า,  ถ้า→ท่า   •   โทโทษ:  เล่น→เหล้น,  แม่น→แหม้น   •   สลับเอก-โท บาท 1 คำ 4–5 ได้
            </text>
          </svg>
        )}
      </div>

      <CalloutBar chips={callouts[tab]} />
    </div>
  );
}

/* ============================================================================
   3. thai-comm — หลักการสื่อสาร: SMCR • ระดับภาษา 5 • ตำแหน่งใจความสำคัญ
   ============================================================================ */
const REGISTERS = [
  {
    level: '1. พิธีการ',
    color: '#6D28D9',
    w: 98,
    use: 'งานพระราชพิธี • สุนทรพจน์เปิดงานใหญ่',
    sample: 'ข้าพเจ้าขอขอบพระคุณท่านประธานเป็นอย่างสูง',
  },
  {
    level: '2. ทางการ',
    color: '#4338CA',
    w: 142,
    use: 'หนังสือราชการ • รายงานวิชาการ • กฎหมาย',
    sample: 'อนึ่ง การดำเนินการดังกล่าวจักต้องเป็นไปตาม...',
  },
  {
    level: '3. กึ่งทางการ',
    color: '#0369A1',
    w: 186,
    use: 'ข่าวสาร • บทความทั่วไป • บรรยายหน้าชั้น',
    sample: 'วันนี้เราจะมาแลกเปลี่ยนเรื่องการลดขยะ...',
  },
  {
    level: '4. สนทนา',
    color: '#0F766E',
    w: 230,
    use: 'คุยกับเพื่อน คนรู้จัก ครอบครัว (ภาษาพูดสุภาพ)',
    sample: 'เย็นนี้ไปทำการบ้านที่ห้องสมุดกันไหม',
  },
  {
    level: '5. กันเอง (ปาก)',
    color: '#D97706',
    w: 274,
    use: 'เพื่อนสนิทมาก • มีคำสแลง (ห้ามใช้ในงานเขียน!)',
    sample: 'เฮ้ย งานนี้ตึงจัดเลย รีบปั่นด่วน!',
  },
];

function ThaiCommInfographic({ accent = '#F59E0B' }) {
  const [tab, setTab] = useState('smcr');
  const [activeReg, setActiveReg] = useState(0);

  const tabs = [
    { id: 'smcr', label: 'SMCR + Feedback' },
    { id: 'register', label: 'ระดับภาษา 5 ระดับ' },
    { id: 'mainIdea', label: 'ตำแหน่งใจความสำคัญ' },
  ];

  const callouts = {
    smcr: [
      { color: '#0D9488', text: 'น้ำเสียง จังหวะ สายตา ท่าทาง = อวจนภาษา (ไม่ใช่วจน!)' },
      { color: '#4338CA', text: 'ฟังมีวิจารณญาณ: จับ → ตี → วิเคราะห์ → ประเมินค่า' },
      { color: '#D97706', text: 'อภิปราย = หาทางออกร่วมกัน • โต้วาที = เสนอ vs ค้าน' },
    ],
    register: [
      { color: '#6D28D9', text: 'เรียงสูง→ต่ำ: พิธี → ทาง → กึ่ง → สนทนา → กันเอง' },
      { color: '#0369A1', text: 'เสวนา/บรรยายหน้าชั้น & ข่าวสาร ใช้ "กึ่งทางการ"' },
      { color: '#D97706', text: 'แตะชั้นพีระมิดเพื่อไฮไลต์ตัวอย่างการใช้' },
    ],
    mainIdea: [
      { color: '#059669', text: 'ตัด "เช่น / ได้แก่ / นอกจากนี้" ทิ้ง (นั่นคือพลความ)' },
      { color: '#D97706', text: 'หาคำเชื่อมสรุป "ดังนั้น / จึง / สรุปได้ว่า"' },
      { color: '#4338CA', text: '3 เสาหลักเขียนดี: เอกภาพ • สัมพันธภาพ • สารัตถภาพ' },
    ],
  };

  return (
    <div>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">ผังการสื่อสาร ฟัง พูด อ่าน เขียน</h3>
          <p className="infographic-sub">โมเดล SMCR • พีระมิดระดับภาษา 5 ระดับ • ตัวชี้ตำแหน่งใจความสำคัญ</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองหลักการสื่อสาร">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab${tab === t.id ? ' active' : ''}`}
            style={tab === t.id ? { background: accent } : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        {tab === 'smcr' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 310"
            role="img"
            aria-label="แผนภาพกระบวนการสื่อสาร S M C R พร้อมผลสะท้อนกลับ Feedback และอุปสรรคในการสื่อสาร"
            style={{ fontFamily: FONT }}
          >
            <defs>
              <marker id="thai-comm-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1 L 8 5 L 1 9 z" fill={accent} />
              </marker>
              <marker id="thai-comm-fb" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1 L 8 5 L 1 9 z" fill="#059669" />
              </marker>
              <marker id="thai-comm-noise" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 1 1 L 8 5 L 1 9 z" fill="#E11D48" />
              </marker>
            </defs>

            {/* Noise Pill at Top */}
            <rect x="175" y="10" width="250" height="32" rx="16" fill="rgba(225,29,72,0.12)" stroke="#E11D48" strokeDasharray="4 3" strokeWidth="1.3" />
            <text x="300" y="31" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
              อุปสรรค (Noise): เสียงดัง • อคติ • ศัพท์ต่างกัน
            </text>
            <line x1="250" y1="42" x2="232" y2="66" stroke="#E11D48" strokeWidth="1.4" strokeDasharray="3 2" markerEnd="url(#thai-comm-noise)" />
            <line x1="350" y1="42" x2="368" y2="66" stroke="#E11D48" strokeWidth="1.4" strokeDasharray="3 2" markerEnd="url(#thai-comm-noise)" />

            {/* 4 SMCR Nodes */}
            {[
              { x: 18, code: 'S', title: 'ผู้ส่งสาร', sub: 'Sender', desc: 'เข้ารหัสความคิด', desc2: 'กำหนดจุดมุ่งหมาย', color: '#D97706', bg: 'rgba(217,119,6,0.11)' },
              { x: 162, code: 'M', title: 'สาร', sub: 'Message', desc: 'เนื้อหา • เจตนา', desc2: 'ความรู้/โน้มน้าว/บันเทิง', color: '#BE123C', bg: 'rgba(225,29,72,0.11)' },
              { x: 306, code: 'C', title: 'ช่องทาง/สื่อ', sub: 'Channel', desc: 'เสียง • สิ่งพิมพ์', desc2: 'สื่อดิจิทัล / ท่าทาง', color: '#0F766E', bg: 'rgba(13,148,136,0.11)' },
              { x: 450, code: 'R', title: 'ผู้รับสาร', sub: 'Receiver', desc: 'ถอดรหัสและ', desc2: 'ฟังมีวิจารณญาณ', color: '#4338CA', bg: 'rgba(79,70,229,0.11)' },
            ].map((node, i) => (
              <g key={node.code}>
                <rect x={node.x} y="68" width="132" height="104" rx="16" fill={node.bg} stroke={node.color} strokeWidth="1.6" />
                <circle cx={node.x + 66} cy="93" r="16" fill={node.color} />
                <text x={node.x + 66} y="99" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#ffffff">
                  {node.code}
                </text>
                <text x={node.x + 66} y="124" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                  {node.title}
                </text>
                <text x={node.x + 66} y="139" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                  {node.sub}
                </text>
                <text x={node.x + 66} y="154" textAnchor="middle" fontSize="9.5" fontWeight="500" fill="var(--text-sub)">
                  {node.desc}
                </text>
                <text x={node.x + 66} y="166" textAnchor="middle" fontSize="9.2" fill="var(--text-sub)">
                  {node.desc2}
                </text>
                {i < 3 && (
                  <line
                    x1={node.x + 134}
                    y1="120"
                    x2={node.x + 142}
                    y2="120"
                    stroke={accent}
                    strokeWidth="2.4"
                    markerEnd="url(#thai-comm-arr)"
                  />
                )}
              </g>
            ))}

            {/* Feedback Return Arc */}
            <path
              d="M 516 174 C 516 218, 84 218, 84 176"
              fill="none"
              stroke="#059669"
              strokeWidth="2.4"
              strokeDasharray="6 3"
              markerEnd="url(#thai-comm-fb)"
            />
            <rect x="206" y="191" width="188" height="28" rx="14" fill="#059669" />
            <text x="300" y="210" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              ↺ ผลสะท้อนกลับ (Feedback)
            </text>

            {/* Bottom 4-Step Critical Listening Flow */}
            <rect x="18" y="232" width="564" height="66" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
            <text x="300" y="252" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              4 ขั้นการฟัง / ดูอย่างมีวิจารณญาณ (จากพื้นฐาน → ขั้นสูงสุด)
            </text>
            {[
              { x: 30, text: '1. จับใจความ', color: '#0369A1' },
              { x: 168, text: '2. ตีความนัย', color: '#0F766E' },
              { x: 306, text: '3. วิเคราะห์จริง/เห็น', color: '#D97706' },
              { x: 444, text: '4. ประเมินค่า ★', color: '#BE123C' },
            ].map((s, idx) => (
              <g key={s.text}>
                <rect x={s.x} y="261" width="124" height="27" rx="9" fill={s.color} />
                <text x={s.x + 62} y="279" textAnchor="middle" fontSize="10.6" fontWeight="600" fill="#ffffff">
                  {s.text}
                </text>
                {idx < 3 && (
                  <line x1={s.x + 125} y1="274.5" x2={s.x + 135} y2="274.5" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#thai-comm-arr)" />
                )}
              </g>
            ))}
          </svg>
        )}

        {tab === 'register' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 310"
            role="img"
            aria-label="พีระมิดระดับภาษา 5 ระดับ พิธีการ ทางการ กึ่งทางการ สนทนา กันเอง"
            style={{ fontFamily: FONT }}
          >
            {/* Left Vertical Formality Axis */}
            <line x1="28" y1="28" x2="28" y2="278" stroke="var(--text-muted)" strokeWidth="1.8" />
            <polygon points="28,22 23,32 33,32" fill="var(--text-muted)" />
            <polygon points="28,284 23,274 33,274" fill="var(--text-muted)" />
            <text x="16" y="155" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-sub)" transform="rotate(-90 16 155)">
              ความทางการ (สูง ↑ → ↓ ต่ำ)
            </text>

            {/* 5 Tiers Pyramid + Paired Right Detail Rows */}
            {REGISTERS.map((reg, i) => {
              const y = 20 + i * 54;
              const h = 44;
              const cx = 186;
              const isActive = activeReg === i;
              return (
                <g
                  key={reg.level}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveReg(i)}
                >
                  {/* Pyramid Trapezoid Bar */}
                  <rect
                    x={cx - reg.w / 2}
                    y={y}
                    width={reg.w}
                    height={h}
                    rx="11"
                    fill={reg.color}
                    fillOpacity={isActive ? 1 : 0.84}
                    stroke={isActive ? 'var(--text)' : '#ffffff'}
                    strokeWidth={isActive ? 2 : 1}
                  />
                  <text
                    x={cx}
                    y={y + 27}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {reg.level}
                  </text>

                  {/* Connector Line */}
                  <line
                    x1={cx + reg.w / 2}
                    y1={y + h / 2}
                    x2="342"
                    y2={y + h / 2}
                    stroke={reg.color}
                    strokeWidth={isActive ? 2.2 : 1.2}
                    strokeDasharray={isActive ? undefined : '3 3'}
                  />
                  <circle cx="342" cy={y + h / 2} r="3.5" fill={reg.color} />

                  {/* Right Detail Card */}
                  <rect
                    x="348"
                    y={y}
                    width="238"
                    height={h}
                    rx="11"
                    fill={isActive ? 'rgba(245,158,11,0.14)' : 'var(--glass-soft-bg)'}
                    stroke={isActive ? reg.color : 'var(--border)'}
                    strokeWidth={isActive ? 1.8 : 1}
                  />
                  <text x="360" y={y + 18} fontSize="10.4" fontWeight="700" fill="var(--text)">
                    {reg.use}
                  </text>
                  <text x="360" y={y + 34} fontSize="9.8" fill="var(--text-sub)">
                    "{reg.sample}"
                  </text>
                </g>
              );
            })}

            <text x="300" y="302" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
              การย่อความ: เปลี่ยนบุรุษ 1–2 → บุรุษ 3 • คงคำราชาศัพท์ • ห้ามใช้อักษรย่อและความเห็นส่วนตัว
            </text>
          </svg>
        )}

        {tab === 'mainIdea' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 310"
            role="img"
            aria-label="แผนภาพ 5 รูปแบบตำแหน่งใจความสำคัญในย่อหน้า"
            style={{ fontFamily: FONT }}
          >
            {/* Legend */}
            <rect x="16" y="8" width="568" height="28" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            <rect x="34" y="16" width="22" height="12" rx="4" fill="#D97706" />
            <text x="64" y="26" fontSize="10.6" fontWeight="600" fill="var(--text)">ใจความสำคัญ (Main Idea)</text>
            <rect x="218" y="16" width="22" height="12" rx="4" fill="var(--border)" stroke="var(--text-muted)" strokeWidth="0.8" />
            <text x="248" y="26" fontSize="10.6" fontWeight="600" fill="var(--text)">พลความ / ตัวอย่าง</text>
            <rect x="380" y="16" width="22" height="12" rx="4" fill="rgba(79,70,229,0.28)" stroke="#4F46E5" strokeWidth="1" strokeDasharray="3 2" />
            <text x="410" y="26" fontSize="10.6" fontWeight="600" fill="var(--text)">แฝงทั่วทั้งย่อหน้า (สรุปเอง)</text>

            {/* 5 Patterns */}
            {[
              {
                num: '1. ต้นย่อหน้า',
                sub: 'นิรนัย (พบบ่อยสุด)',
                color: '#D97706',
                bars: ['main', 'sup', 'sup', 'sup'],
                tip: 'เปิดประเด็นก่อน แล้วตามด้วย "เช่น / ได้แก่..."',
              },
              {
                num: '2. ท้ายย่อหน้า',
                sub: 'อุปนัย (สรุปจบ)',
                color: '#0F766E',
                bars: ['sup', 'sup', 'sup', 'main'],
                tip: 'สังเกตคำนำหน้าสรุป: "ดังนั้น / จึง / สรุปได้ว่า"',
              },
              {
                num: '3. ต้น + ท้าย',
                sub: 'เปิด & เน้นซ้ำ',
                color: '#BE123C',
                bars: ['main', 'sup', 'sup', 'main'],
                tip: 'ตั้งประเด็นไว้ต้นย่อหน้า แล้วย้ำปิดท้ายอีกครั้ง',
              },
              {
                num: '4. กลางย่อหน้า',
                sub: 'แทรกกลาง (พบน้อย)',
                color: '#0369A1',
                bars: ['sup', 'main', 'sup', 'sup'],
                tip: 'ปูบริบทก่อน → วางประโยคหลักตรงกลาง → ขยายต่อ',
              },
              {
                num: '5. แฝงทั้งย่อหน้า',
                sub: 'สรุปเรียบเรียงเอง',
                color: '#4338CA',
                bars: ['imp', 'imp', 'imp', 'imp'],
                tip: 'ไม่มีประโยคเดียวตรงๆ ต้องรวมทุกประโยคมาสรุปเอง',
              },
            ].map((p, i) => {
              const y = 46 + i * 44;
              return (
                <g key={p.num}>
                  <rect x="16" y={y} width="568" height="37" rx="11" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
                  <rect x="24" y={y + 6} width="118" height="25" rx="8" fill={p.color} />
                  <text x="83" y={y + 23} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                    {p.num}
                  </text>

                  {/* Mini Paragraph Bar Locator */}
                  <g transform={`translate(154, ${y + 6})`}>
                    <rect x="0" y="0" width="170" height="25" rx="6" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="0.9" />
                    {p.bars.map((kind, bIdx) => {
                      const bx = 6 + bIdx * 40;
                      const bw = 36;
                      return (
                        <rect
                          key={bIdx}
                          x={bx}
                          y="7"
                          width={bw}
                          height="11"
                          rx="3.5"
                          fill={
                            kind === 'main'
                              ? p.color
                              : kind === 'imp'
                              ? 'rgba(79,70,229,0.28)'
                              : 'var(--border)'
                          }
                          stroke={kind === 'imp' ? '#4F46E5' : 'none'}
                          strokeDasharray={kind === 'imp' ? '3 2' : undefined}
                        />
                      );
                    })}
                  </g>

                  <text x="336" y={y + 16} fontSize="9.8" fontWeight="700" fill="var(--text-sub)">
                    {p.sub}
                  </text>
                  <text x="336" y={y + 30} fontSize="10.2" fontWeight="500" fill="var(--text)">
                    {p.tip}
                  </text>
                </g>
              );
            })}

            {/* Bottom 3 Pillars Strip */}
            <rect x="16" y="270" width="568" height="32" rx="12" fill="rgba(13,148,136,0.12)" stroke="#0D9488" strokeWidth="1.2" />
            <text x="300" y="291" textAnchor="middle" fontSize="11.2" fontWeight="600" fill="var(--text)">
              3 เสาหลักงานเขียนดี:  เอกภาพ (1 เรื่องหลัก)  •  สัมพันธภาพ (เชื่อมลื่นไหล)  •  สารัตถภาพ (เน้นจุดสำคัญ)
            </text>
          </svg>
        )}
      </div>

      <CalloutBar chips={callouts[tab]} />
    </div>
  );
}

/* ============================================================================
   4. thai-write — การเขียน: โวหาร 5 ชนิด • นิรนัย vs อุปนัย • กับดักตรรกะวิบัติ
   ============================================================================ */
const FALLACIES = [
  {
    id: 0,
    title: '1. ด่วนสรุป / เหมารวม',
    eng: 'Hasty Generalization',
    color: '#BE123C',
    desc: 'เจอแค่ 1–2 ตัวอย่าง → เหมาว่า "ทุกคน/ทั้งหมด"',
    rx: 132,
    ry: 82,
  },
  {
    id: 1,
    title: '2. โจมตีตัวบุคคล',
    eng: 'Ad Hominem',
    color: '#C2410C',
    desc: 'ไม่หักล้างเหตุผล แต่ด่านิสัย/หน้าตาผู้พูด',
    rx: 215,
    ry: 122,
  },
  {
    id: 2,
    title: '3. อ้างคนหมู่มาก / ดารา',
    eng: 'Bandwagon / Authority',
    color: '#D97706',
    desc: '"ใครๆ ก็ทำ / คนดังใช้" โดยไร้หลักฐานจริง',
    rx: 196,
    ry: 210,
  },
  {
    id: 3,
    title: '4. เหตุผลวกวน',
    eng: 'Circular Reasoning',
    color: '#6D28D9',
    desc: 'เอาข้อสรุปเดิมมาอ้างเป็นเหตุผลซ้ำวนไปมา',
    rx: 96,
    ry: 202,
  },
  {
    id: 4,
    title: '5. ภาษาเร้าอารมณ์ / อคติ',
    eng: 'Emotional Appeal / Bias',
    color: '#0369A1',
    desc: 'ปลุกความกลัว/สงสาร/เหมารวมแทนข้อเท็จจริง',
    rx: 84,
    ry: 124,
  },
];

function ThaiWriteInfographic({ accent = '#F59E0B' }) {
  const [tab, setTab] = useState('styles');
  const [activeFallacy, setActiveFallacy] = useState(0);

  const tabs = [
    { id: 'styles', label: 'โวหาร 5 ชนิด' },
    { id: 'reasoning', label: 'นิรนัย vs อุปนัย' },
    { id: 'fallacy', label: 'กับดักตรรกะวิบัติ' },
  ];

  const callouts = {
    styles: [
      { color: '#0F766E', text: 'สาธก = ยกตัวอย่าง/นิทาน ("ดังนิทานเรื่อง...")' },
      { color: '#6D28D9', text: 'อุปมา = เปรียบเทียบ ("ดุจ ดั่ง เหมือน ราวกับ")' },
      { color: '#BE185D', text: 'ดูเจตนาหลักทั้งย่อหน้าก่อนตอบโวหารหลัก!' },
    ],
    reasoning: [
      { color: '#4338CA', text: 'นิรนัย (ใหญ่→ย่อย): แน่นอน 100% หากข้อตั้งต้นจริง' },
      { color: '#0F766E', text: 'อุปนัย (ย่อย→ใหญ่): "อุป" = อุ้มของย่อยขึ้นสรุปใหญ่' },
      { color: '#D97706', text: 'ข้อเท็จจริงพิสูจน์ได้ • ข้อคิดเห็นมักมี "ควร/น่าจะ/ที่สุด"' },
    ],
    fallacy: [
      { color: '#BE123C', text: 'โครงสร้างทรรศนะดี: ที่มา → ข้อสนับสนุน → ข้อสรุป' },
      { color: '#C2410C', text: 'โต้แย้งที่ดีต้องแย้งที่ "เหตุผล" ไม่ใช่ตัวบุคคล' },
      { color: '#4338CA', text: 'ราชาศัพท์: ห้าม ทรงเสวย✗ ทรงบรรทม✗ ทรงตรัส✗ ทรงเสด็จ✗' },
    ],
  };

  return (
    <div>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">ผังการเขียน โวหาร &amp; ตรรกะเหตุผล</h3>
          <p className="infographic-sub">โวหาร 5 ชนิด • พีระมิดคู่นิรนัย vs อุปนัย • เรดาร์จับผิดตรรกะวิบัติ</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองการเขียนและเหตุผล">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab${tab === t.id ? ' active' : ''}`}
            style={tab === t.id ? { background: accent } : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        {tab === 'styles' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 316"
            role="img"
            aria-label="แผนภาพโวหารการเขียน 5 ชนิด บรรยาย พรรณนา เทศนา สาธก อุปมา"
            style={{ fontFamily: FONT }}
          >
            {/* Top Row: 3 cards */}
            {[
              {
                x: 16,
                title: '1. บรรยายโวหาร',
                color: '#0369A1',
                bg: 'rgba(2,132,199,0.10)',
                l1: 'เล่าตรงไปตรงมาตามเวลา',
                cue: 'ใคร ทำอะไร ที่ไหน เมื่อไร',
                ex: 'ข่าว • ประวัติศาสตร์ • ตำรา',
              },
              {
                x: 210,
                title: '2. พรรณนาโวหาร',
                color: '#BE185D',
                bg: 'rgba(219,39,119,0.10)',
                l1: 'ละเอียดละไม สร้างจินตภาพ',
                cue: 'คำวิเศษณ์ • เห็นภาพ/อารมณ์',
                ex: 'ชมธรรมชาติ • ความโศกเศร้า',
              },
              {
                x: 404,
                title: '3. เทศนาโวหาร',
                color: '#D97706',
                bg: 'rgba(217,119,6,0.10)',
                l1: 'สั่งสอน ชี้คุณ-โทษ โน้มน้าว',
                cue: 'พึง • ควร • ย่อม • อย่า',
                ex: 'คติสอนใจ • พระธรรมเทศนา',
              },
            ].map((c) => (
              <g key={c.title}>
                <rect x={c.x} y="16" width="180" height="114" rx="16" fill={c.bg} stroke={c.color} strokeWidth="1.5" />
                <rect x={c.x + 10} y="26" width="160" height="30" rx="10" fill={c.color} />
                <text x={c.x + 90} y="46" textAnchor="middle" fontSize="12.2" fontWeight="700" fill="#ffffff">
                  {c.title}
                </text>
                <text x={c.x + 90} y="75" textAnchor="middle" fontSize="10.6" fontWeight="600" fill="var(--text)">
                  {c.l1}
                </text>
                <rect x={c.x + 10} y="84" width="160" height="22" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <text x={c.x + 90} y="99" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-sub)">
                  {c.cue}
                </text>
                <text x={c.x + 90} y="121" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
                  {c.ex}
                </text>
              </g>
            ))}

            {/* Bottom Row: 2 wide cards */}
            {[
              {
                x: 16,
                title: '4. สาธกโวหาร (ยกตัวอย่าง)',
                color: '#0F766E',
                bg: 'rgba(13,148,136,0.10)',
                l1: 'ยกนิทาน สุภาษิต หรือเรื่องจริงมาประกอบคำสอน',
                cue: 'เช่น • ดังเช่น • ตัวอย่างเช่น • ดังนิทานเรื่อง...',
                ex: 'ตัวอย่าง: ดังนิทานเรื่องมัดไม้ • โทมัส เอดิสัน',
              },
              {
                x: 308,
                title: '5. อุปมาโวหาร (เปรียบเทียบ)',
                color: '#6D28D9',
                bg: 'rgba(124,58,237,0.10)',
                l1: 'เปรียบเทียบสิ่งหนึ่งกับอีกสิ่งที่มีลักษณะคล้ายกัน',
                cue: 'ดุจ • ดั่ง • เหมือน • ราวกับ • เปรียบเสมือน',
                ex: 'ตัวอย่าง: ความเพียรเสมือนหยดน้ำหยดลงหินทุกวัน',
              },
            ].map((c) => (
              <g key={c.title}>
                <rect x={c.x} y="142" width="276" height="114" rx="16" fill={c.bg} stroke={c.color} strokeWidth="1.5" />
                <rect x={c.x + 12} y="152" width="252" height="30" rx="10" fill={c.color} />
                <text x={c.x + 138} y="172" textAnchor="middle" fontSize="12.2" fontWeight="700" fill="#ffffff">
                  {c.title}
                </text>
                <text x={c.x + 138} y="201" textAnchor="middle" fontSize="10.4" fontWeight="600" fill="var(--text)">
                  {c.l1}
                </text>
                <rect x={c.x + 12} y="210" width="252" height="22" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <text x={c.x + 138} y="225" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-sub)">
                  {c.cue}
                </text>
                <text x={c.x + 138} y="247" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
                  {c.ex}
                </text>
              </g>
            ))}

            {/* Bottom Trap Banner */}
            <rect x="16" y="268" width="568" height="38" rx="13" fill="rgba(225,29,72,0.10)" stroke="rgba(225,29,72,0.45)" strokeWidth="1.2" />
            <text x="300" y="292" textAnchor="middle" fontSize="11.2" fontWeight="600" fill="var(--text)">
              กับดักยอดฮิต: ย่อหน้าชมธรรมชาติที่แทรก "ดุจเพชร" 1 วลี → โวหารหลักคือ "พรรณนา" (อุปมาเป็นแค่โวหารแทรก!)
            </text>
          </svg>
        )}

        {tab === 'reasoning' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 316"
            role="img"
            aria-label="พีระมิดคู่เปรียบเทียบนิรนัย ใหญ่ไปย่อย กับอุปนัย ย่อยไปใหญ่"
            style={{ fontFamily: FONT }}
          >
            <defs>
              <linearGradient id="thai-write-ded-1" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#4338CA" />
                <stop offset="100%" stopColor="#6366F1" />
              </linearGradient>
              <linearGradient id="thai-write-ind-1" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0F766E" />
                <stop offset="100%" stopColor="#14B8A6" />
              </linearGradient>
            </defs>

            {/* Left Container: นิรนัย (Inverted Pyramid: ใหญ่ -> ย่อย) */}
            <rect x="16" y="14" width="268" height="242" rx="18" fill="rgba(79,70,229,0.09)" stroke="#4338CA" strokeWidth="1.5" />
            <text x="150" y="39" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
              นิรนัย (Deduction)
            </text>
            <text x="150" y="56" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="var(--text-sub)">
              ใหญ่  ↓  ย่อย (กฎเกณฑ์ → กรณีเฉพาะ)
            </text>

            {/* Wide Top */}
            <polygon points="34,68 266,68 242,114 58,114" fill="url(#thai-write-ded-1)" />
            <text x="150" y="88" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
              กฎใหญ่ / ความจริงทั่วไป
            </text>
            <text x="150" y="105" textAnchor="middle" fontSize="9.6" fill="#ffffff">
              คนไทยอายุ 18+ เลือกตั้งได้
            </text>

            {/* Mid */}
            <polygon points="61,119 239,119 216,164 84,164" fill="#4F46E5" />
            <text x="150" y="139" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
              กรณีเฉพาะเจาะจง
            </text>
            <text x="150" y="155" textAnchor="middle" fontSize="9.5" fill="#ffffff">
              สมชายอายุ 20 ปี
            </text>

            {/* Point Bottom */}
            <polygon points="88,169 212,169 150,214" fill="#6366F1" />
            <text x="150" y="187" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
              ข้อสรุปย่อย
            </text>

            <rect x="38" y="222" width="224" height="24" rx="12" fill="var(--glass-soft-bg)" stroke="#4338CA" strokeWidth="1.2" />
            <text x="150" y="238" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
              ✓ จริงแน่นอน 100% (ถ้าข้อตั้งจริง)
            </text>

            {/* Center VS Badge */}
            <circle cx="300" cy="135" r="19" fill={accent === '#F59E0B' ? '#D97706' : accent} stroke="#ffffff" strokeWidth="2.5" />
            <text x="300" y="140" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
              VS
            </text>

            {/* Right Container: อุปนัย (Upright Pyramid: ย่อย -> ใหญ่) */}
            <rect x="316" y="14" width="268" height="242" rx="18" fill="rgba(13,148,136,0.09)" stroke="#0F766E" strokeWidth="1.5" />
            <text x="450" y="39" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
              อุปนัย (Induction)
            </text>
            <text x="450" y="56" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="var(--text-sub)">
              ย่อย  ↑  ใหญ่ (ตัวอย่าง → สรุปกฎ)
            </text>

            {/* Point Top */}
            <polygon points="450,68 388,114 512,114" fill="#0D9488" />
            <text x="450" y="102" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#ffffff">
              สรุปกฎใหญ่
            </text>

            {/* Mid */}
            <polygon points="384,119 516,119 539,164 361,164" fill="#0F766E" />
            <text x="450" y="139" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
              สังเกตความเหมือนซ้ำๆ
            </text>
            <text x="450" y="155" textAnchor="middle" fontSize="9.5" fill="#ffffff">
              "ล้วนมีเมล็ดเหมือนกัน"
            </text>

            {/* Wide Base */}
            <polygon points="357,169 543,169 566,214 334,214" fill="url(#thai-write-ind-1)" />
            <text x="450" y="189" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
              ตัวอย่างย่อย 1, 2, 3...
            </text>
            <text x="450" y="205" textAnchor="middle" fontSize="9.6" fill="#ffffff">
              มะม่วง • ส้ม • ฝรั่ง • แอปเปิล
            </text>

            <rect x="338" y="222" width="224" height="24" rx="12" fill="var(--glass-soft-bg)" stroke="#0F766E" strokeWidth="1.2" />
            <text x="450" y="238" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
              ≈ ความน่าจะเป็น (อาจมีข้อยกเว้น!)
            </text>

            {/* Bottom Mnemonic Strip */}
            <rect x="16" y="268" width="568" height="38" rx="13" fill="rgba(245,158,11,0.12)" stroke="#D97706" strokeWidth="1.2" />
            <text x="300" y="292" textAnchor="middle" fontSize="11.2" fontWeight="600" fill="var(--text)">
              สูตรจำไม่สลับ: "อุป" = อุ้มตัวอย่างย่อยขึ้นสรุปใหญ่ (↑)  •  ระวัง: "กล้วยไร้เมล็ด" คือข้อยกเว้นของอุปนัย!
            </text>
          </svg>
        )}

        {tab === 'fallacy' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 316"
            role="img"
            aria-label="เรดาร์จับผิดตรรกะวิบัติ 5 แบบที่ออกสอบบ่อย"
            style={{ fontFamily: FONT }}
          >
            <defs>
              <radialGradient id="thai-write-radar-bg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(225,29,72,0.22)" />
                <stop offset="70%" stopColor="rgba(245,158,11,0.08)" />
                <stop offset="100%" stopColor="rgba(245,158,11,0.02)" />
              </radialGradient>
            </defs>

            {/* Radar Rings centered at (154, 144) */}
            <circle cx="154" cy="144" r="118" fill="url(#thai-write-radar-bg)" stroke="var(--border)" strokeWidth="1.2" />
            <circle cx="154" cy="144" r="84" fill="none" stroke="rgba(225,29,72,0.28)" strokeDasharray="4 4" strokeWidth="1.2" />
            <circle cx="154" cy="144" r="50" fill="none" stroke="rgba(217,119,6,0.34)" strokeWidth="1.2" />
            {/* Crosshairs */}
            <line x1="36" y1="144" x2="272" y2="144" stroke="var(--border)" strokeWidth="1" />
            <line x1="154" y1="26" x2="154" y2="262" stroke="var(--border)" strokeWidth="1" />

            {/* Sweep wedge */}
            <path d="M 154 144 L 154 26 A 118 118 0 0 1 256 85 Z" fill="rgba(245,158,11,0.12)" />

            {/* Center Badge */}
            <circle cx="154" cy="144" r="28" fill="#BE123C" stroke="#ffffff" strokeWidth="2" />
            <text x="154" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
              จับผิด!
            </text>
            <text x="154" y="155" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#ffffff">
              5 กับดัก
            </text>

            {/* Radar Blip Dots */}
            {FALLACIES.map((f, i) => {
              const active = activeFallacy === i;
              return (
                <g
                  key={f.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveFallacy(i)}
                >
                  {active && (
                    <circle cx={f.rx} cy={f.ry} r="20" fill={f.color} fillOpacity="0.22" />
                  )}
                  <circle
                    cx={f.rx}
                    cy={f.ry}
                    r={active ? 14 : 11.5}
                    fill={f.color}
                    stroke="#ffffff"
                    strokeWidth={active ? 2.2 : 1.4}
                  />
                  <text
                    x={f.rx}
                    y={f.ry + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {i + 1}
                  </text>
                </g>
              );
            })}

            {/* Right Stack of 5 Fallacy Radar Chips */}
            {FALLACIES.map((f, i) => {
              const y = 22 + i * 47;
              const active = activeFallacy === i;
              return (
                <g
                  key={f.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveFallacy(i)}
                >
                  <rect
                    x="294"
                    y={y}
                    width="290"
                    height="41"
                    rx="12"
                    fill={active ? 'rgba(245,158,11,0.14)' : 'var(--glass-soft-bg)'}
                    stroke={active ? f.color : 'var(--border)'}
                    strokeWidth={active ? 1.8 : 1}
                  />
                  <rect x="302" y={y + 8} width="6" height="25" rx="3" fill={f.color} />
                  <text x="316" y={y + 18} fontSize="11" fontWeight="700" fill="var(--text)">
                    {f.title}
                  </text>
                  <text x="576" y={y + 18} textAnchor="end" fontSize="8.8" fill="var(--text-muted)">
                    {f.eng}
                  </text>
                  <text x="316" y={y + 33} fontSize="9.8" fill="var(--text-sub)">
                    {f.desc}
                  </text>
                </g>
              );
            })}

            {/* Bottom Strip */}
            <rect x="16" y="270" width="568" height="36" rx="12" fill="rgba(79,70,229,0.10)" stroke="#4338CA" strokeWidth="1.2" />
            <text x="300" y="293" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
              ทรรศนะดี 3 ส่วน: ที่มา → ข้อสนับสนุน → ข้อสรุป   |   ราชาศัพท์: ทรงพระอักษร✓  ทรงพระประชวร✓  ทรงเสวย✗
            </text>
          </svg>
        )}
      </div>

      <CalloutBar chips={callouts[tab]} />
    </div>
  );
}

export const THAI_INFOGRAPHICS = {
  'thai-lang': ThaiLangInfographic,
  'thai-lit': ThaiLitInfographic,
  'thai-comm': ThaiCommInfographic,
  'thai-write': ThaiWriteInfographic,
};
