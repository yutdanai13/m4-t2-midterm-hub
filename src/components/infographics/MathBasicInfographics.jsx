import React, { useState } from 'react';

const COUNT_TABS = [
  { id: 'rules', label: 'กฎบวก-คูณ' },
  { id: 'pc', label: 'P vs C' },
  { id: 'special', label: 'วงกลม & มัดติด' },
];

const COUNT_CALLOUTS = {
  rules: [
    'ยังไม่เสร็จ (และ) → คูณ (×)',
    'แยกกรณีจบในตัว (หรือ) → บวก (+)',
    'มีเลข 0 + เลขคู่ไม่ซ้ำ → แยก 2 กรณี (20 + 32 = 52)',
  ],
  pc: [
    'P = Position (สนลำดับ AB ≠ BA)',
    'C = Choose (ไม่สนลำดับ AB = BA)',
    'เส้นทแยงมุมรูป n เหลี่ยม = Cₙ,₂ − n',
  ],
  special: [
    'ติดกันให้มัด แล้วอย่าลืมคูณสลับในมัด!',
    'ห้ามติด 3+ คน → ใช้แทรกช่องว่างเสมอ',
    'วงกลมตรึง 1 ตัว: (n − 1)! • พลิกได้หาร 2',
  ],
};

function MathCountInfographic({ accent = '#2563EB' }) {
  const [tab, setTab] = useState('rules');

  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">แผนภาพตัดสินใจหลักการนับเบื้องต้น</h3>
          <p className="infographic-sub">
            ไล่ตามคำถามคัดแยกทีละขั้น: กฎบวก–คูณ → P vs C → เงื่อนไขพิเศษออกสอบบ่อย
          </p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองหลักการนับเบื้องต้น">
        {COUNT_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab${tab === t.id ? ' active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 318"
          role="img"
          aria-label={
            tab === 'rules'
              ? 'แผนภาพตัดสินใจระหว่างกฎการคูณและกฎการบวก พร้อมตัวอย่างสร้างเลขคู่ 3 หลักเมื่อมีเลข 0'
              : tab === 'pc'
              ? 'แผนภาพเปรียบเทียบการเรียงสับเปลี่ยน P และการจัดหมู่ C พร้อมความสัมพันธ์แฟกทอเรียลและทวินาม'
              : 'แผนภาพสูตรพิเศษ: มัดติดกัน แทรกช่องว่างห้ามติดกัน เรียงวงกลม และเรียงของซ้ำ'
          }
        >
          <defs>
            <pattern id="math-count-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="var(--border)" opacity="0.7" />
            </pattern>
            <linearGradient id="math-count-blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="math-count-greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <linearGradient id="math-count-violetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="math-count-amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="math-count-tealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>
            <linearGradient id="math-count-roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
            <marker id="math-count-arrowBlue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill={accent} />
            </marker>
            <marker id="math-count-arrowGreen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#10B981" />
            </marker>
            <marker id="math-count-arrowViolet" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#8B5CF6" />
            </marker>
            <marker id="math-count-arrowAmber" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#F59E0B" />
            </marker>
          </defs>

          <rect x="0" y="0" width="600" height="318" rx="14" fill="url(#math-count-dots)" />

          {tab === 'rules' && (
            <g>
              {/* Root Decision Node */}
              <rect
                x="118"
                y="14"
                width="364"
                height="48"
                rx="24"
                fill="rgba(37,99,235,0.14)"
                stroke={accent}
                strokeWidth="1.8"
              />
              <text x="300" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
                คำถามคัดแยกแรก (เริ่มนับทุกโจทย์)
              </text>
              <text x="300" y="51" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                หลังทำขั้นที่ 1 งานเสร็จสมบูรณ์หรือยัง?
              </text>

              {/* Branch Connectors */}
              <path
                d="M225,62 C225,84 156,74 156,96"
                fill="none"
                stroke={accent}
                strokeWidth="2.2"
                markerEnd="url(#math-count-arrowBlue)"
              />
              <rect x="92" y="68" width="128" height="22" rx="11" fill="url(#math-count-blueGrad)" />
              <text x="156" y="83" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                ยังไม่เสร็จ • &quot;และ&quot;
              </text>

              <path
                d="M375,62 C375,84 444,74 444,96"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.2"
                markerEnd="url(#math-count-arrowGreen)"
              />
              <rect x="382" y="68" width="124" height="22" rx="11" fill="url(#math-count-greenGrad)" />
              <text x="444" y="83" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                เสร็จแล้ว • &quot;หรือ&quot;
              </text>

              {/* Left Card: Multiplication Rule */}
              <rect
                x="24"
                y="102"
                width="264"
                height="124"
                rx="16"
                fill="rgba(37,99,235,0.10)"
                stroke={accent}
                strokeWidth="1.6"
              />
              <rect x="42" y="114" width="132" height="26" rx="13" fill="url(#math-count-blueGrad)" />
              <text x="108" y="131" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
                กฎการคูณ (×)
              </text>
              <text x="184" y="131" fontSize="11.5" fontWeight="600" fill="var(--text-sub)">
                ทำต่อเนื่องกัน
              </text>
              <rect
                x="42"
                y="148"
                width="228"
                height="28"
                rx="10"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <text x="156" y="166" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                n₁ × n₂ × ... × nₖ
              </text>
              {/* Visual Mini Dots Example: 3 shirts × 4 pants = 12 */}
              <circle cx="58" cy="193" r="5.5" fill={accent} />
              <circle cx="73" cy="193" r="5.5" fill={accent} opacity="0.82" />
              <circle cx="88" cy="193" r="5.5" fill={accent} opacity="0.64" />
              <text x="106" y="197" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-sub)">
                ×
              </text>
              <circle cx="123" cy="193" r="5.5" fill="#14B8A6" />
              <circle cx="138" cy="193" r="5.5" fill="#14B8A6" opacity="0.85" />
              <circle cx="153" cy="193" r="5.5" fill="#14B8A6" opacity="0.7" />
              <circle cx="168" cy="193" r="5.5" fill="#14B8A6" opacity="0.55" />
              <text x="184" y="197" fontSize="12" fontWeight="700" fill="var(--text)">
                = 12 ชุด
              </text>
              <text x="156" y="216" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                เสื้อ 3 ตัว และ กางเกง 4 ตัว
              </text>

              {/* Right Card: Addition Rule */}
              <rect
                x="312"
                y="102"
                width="264"
                height="124"
                rx="16"
                fill="rgba(16,185,129,0.10)"
                stroke="#10B981"
                strokeWidth="1.6"
              />
              <rect x="330" y="114" width="132" height="26" rx="13" fill="url(#math-count-greenGrad)" />
              <text x="396" y="131" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
                กฎการบวก (+)
              </text>
              <text x="472" y="131" fontSize="11.5" fontWeight="600" fill="var(--text-sub)">
                แยกกรณีไม่ซ้ำ
              </text>
              <rect
                x="330"
                y="148"
                width="228"
                height="28"
                rx="10"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <text x="444" y="166" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                n₁ + n₂ + ... + nₖ
              </text>
              {/* Visual Mini Bars Example: 3 buses + 2 trains = 5 */}
              <rect x="346" y="186" width="16" height="14" rx="4" fill="#10B981" />
              <rect x="365" y="186" width="16" height="14" rx="4" fill="#10B981" opacity="0.82" />
              <rect x="384" y="186" width="16" height="14" rx="4" fill="#10B981" opacity="0.64" />
              <text x="412" y="197" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-sub)">
                +
              </text>
              <rect x="424" y="186" width="16" height="14" rx="4" fill="#F59E0B" />
              <rect x="443" y="186" width="16" height="14" rx="4" fill="#F59E0B" opacity="0.8" />
              <text x="470" y="197" fontSize="12" fontWeight="700" fill="var(--text)">
                = 5 วิธี
              </text>
              <text x="444" y="216" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                รถเมล์ 3 สาย หรือ รถไฟฟ้า 2 สาย
              </text>

              {/* Bottom Combined Case Strip: 3-digit Even Number with Zero */}
              <rect
                x="24"
                y="236"
                width="552"
                height="70"
                rx="16"
                fill="rgba(245,158,11,0.10)"
                stroke="#F59E0B"
                strokeWidth="1.4"
                strokeDasharray="5 3"
              />
              <rect x="38" y="246" width="136" height="22" rx="11" fill="url(#math-count-amberGrad)" />
              <text x="106" y="261" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                โจทย์กับดักยอดฮิต
              </text>
              <text x="186" y="261" fontSize="12" fontWeight="700" fill="var(--text)">
                สร้างเลขคู่ 3 หลักไม่ซ้ำ จาก &#123;0, 1, 2, 3, 4, 5&#125; → แยก 2 กรณี!
              </text>

              {/* Case 1 */}
              <rect
                x="38"
                y="273"
                width="178"
                height="26"
                rx="9"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
              />
              <text x="127" y="290" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                ลงท้าย 0: 5 × 4 × 1 = 20
              </text>

              {/* Plus Circle */}
              <circle cx="233" cy="286" r="11" fill="url(#math-count-greenGrad)" />
              <text x="233" y="290" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
                +
              </text>

              {/* Case 2 */}
              <rect
                x="250"
                y="273"
                width="196"
                height="26"
                rx="9"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
              />
              <text x="348" y="290" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                ลงท้าย 2, 4: 4 × 4 × 2 = 32
              </text>

              {/* Total Pill */}
              <rect x="460" y="273" width="102" height="26" rx="13" fill="url(#math-count-blueGrad)" />
              <text x="511" y="290" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                = 52 จำนวน
              </text>
            </g>
          )}

          {tab === 'pc' && (
            <g>
              {/* Decision Tree Root */}
              <rect
                x="110"
                y="14"
                width="380"
                height="48"
                rx="24"
                fill="rgba(124,58,237,0.13)"
                stroke="#8B5CF6"
                strokeWidth="1.8"
              />
              <text x="300" y="33" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-sub)">
                เลือกสิ่งของ r ชิ้น จากของต่างกัน n ชิ้น
              </text>
              <text x="300" y="51" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                สนใจ &quot;ลำดับหรือตำแหน่ง&quot; หรือไม่?
              </text>

              {/* Left Branch: P */}
              <path
                d="M220,62 C220,82 150,74 150,94"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="2.2"
                markerEnd="url(#math-count-arrowViolet)"
              />
              <rect x="88" y="67" width="124" height="22" rx="11" fill="url(#math-count-violetGrad)" />
              <text x="150" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                สนลำดับ (Position)
              </text>

              {/* Right Branch: C */}
              <path
                d="M380,62 C380,82 450,74 450,94"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.2"
                markerEnd="url(#math-count-arrowAmber)"
              />
              <rect x="382" y="67" width="136" height="22" rx="11" fill="url(#math-count-amberGrad)" />
              <text x="450" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                ไม่สนลำดับ (Choose)
              </text>

              {/* Left Card: P */}
              <rect
                x="22"
                y="100"
                width="244"
                height="136"
                rx="16"
                fill="rgba(139,92,246,0.11)"
                stroke="#8B5CF6"
                strokeWidth="1.6"
              />
              <rect x="38" y="112" width="138" height="26" rx="13" fill="url(#math-count-violetGrad)" />
              <text x="107" y="129" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
                เรียงสับเปลี่ยน Pₙ,ᵣ
              </text>
              <text x="190" y="129" fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
                AB ≠ BA
              </text>
              <rect
                x="38"
                y="146"
                width="212"
                height="30"
                rx="10"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
              />
              <text x="144" y="166" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                Pₙ,ᵣ = n! / (n − r)!
              </text>
              <text x="144" y="191" textAnchor="middle" fontSize="11.5" fill="var(--text-sub)">
                ยืนแถวตรง • ประธาน–รองฯ • รหัสผ่าน
              </text>
              <rect x="38" y="200" width="212" height="24" rx="8" fill="rgba(139,92,246,0.16)" />
              <text x="144" y="216" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                P₅,₂ = 5!/3! = 20  •  เรียงหมด = n!
              </text>

              {/* Center Bridge: ÷ r! */}
              <path
                d="M270,168 L328,168"
                fill="none"
                stroke={accent}
                strokeWidth="2.2"
                markerEnd="url(#math-count-arrowBlue)"
              />
              <rect x="275" y="142" width="50" height="22" rx="11" fill="url(#math-count-blueGrad)" />
              <text x="300" y="157" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                ÷ r!
              </text>
              <text x="300" y="185" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                ตัดลำดับซ้ำ
              </text>

              {/* Right Card: C */}
              <rect
                x="334"
                y="100"
                width="244"
                height="136"
                rx="16"
                fill="rgba(245,158,11,0.11)"
                stroke="#F59E0B"
                strokeWidth="1.6"
              />
              <rect x="350" y="112" width="124" height="26" rx="13" fill="url(#math-count-amberGrad)" />
              <text x="412" y="129" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
                การจัดหมู่ Cₙ,ᵣ
              </text>
              <text x="488" y="129" fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
                AB = BA
              </text>
              <rect
                x="350"
                y="146"
                width="212"
                height="30"
                rx="10"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
              />
              <text x="456" y="166" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
                Cₙ,ᵣ = n! / [(n − r)! · r!]
              </text>
              <text x="456" y="191" textAnchor="middle" fontSize="11.5" fill="var(--text-sub)">
                เลือกกรรมการ • จับมือ • สร้าง △
              </text>
              <rect x="350" y="200" width="212" height="24" rx="8" fill="rgba(245,158,11,0.16)" />
              <text x="456" y="216" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                C₈,₃ = 56 รูป  •  จับมือ C₈,₂ = 28
              </text>

              {/* Bottom Formula Strip: Factorials, Symmetry & Binomial */}
              <rect
                x="22"
                y="248"
                width="174"
                height="56"
                rx="14"
                fill="rgba(20,184,166,0.10)"
                stroke="#14B8A6"
                strokeWidth="1.4"
              />
              <text x="109" y="269" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#14B8A6">
                แฟกทอเรียลต้องจำ
              </text>
              <text x="109" y="290" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                0! = 1 • 4!=24 • 5!=120
              </text>

              <rect
                x="208"
                y="248"
                width="176"
                height="56"
                rx="14"
                fill="rgba(37,99,235,0.10)"
                stroke={accent}
                strokeWidth="1.4"
              />
              <text x="296" y="269" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={accent}>
                สมบัติสมมาตรของ C
              </text>
              <text x="296" y="290" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                Cₙ,ᵣ = Cₙ,ₙ₋ᵣ  |  ∑C = 2ⁿ
              </text>

              <rect
                x="396"
                y="248"
                width="182"
                height="56"
                rx="14"
                fill="rgba(244,63,94,0.10)"
                stroke="#F43F5E"
                strokeWidth="1.4"
              />
              <text x="487" y="269" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#F43F5E">
                ทวินาม (พจน์ที่ k → r = k−1)
              </text>
              <text x="487" y="290" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--text)">
                Tᵣ₊₁ = Cₙ,ᵣ · aⁿ⁻ʳ · bʳ
              </text>
            </g>
          )}

          {tab === 'special' && (
            <g>
              {/* Card 1: Bundle (มัดติดกัน) */}
              <rect
                x="20"
                y="16"
                width="272"
                height="138"
                rx="16"
                fill="rgba(37,99,235,0.10)"
                stroke={accent}
                strokeWidth="1.6"
              />
              <rect x="34" y="27" width="128" height="24" rx="12" fill="url(#math-count-blueGrad)" />
              <text x="98" y="43" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                1. มัดติดกัน (แถวตรง)
              </text>
              {/* Visual Bundle Diagram: [A|B] C D E */}
              <rect
                x="38"
                y="60"
                width="92"
                height="34"
                rx="11"
                fill="rgba(37,99,235,0.20)"
                stroke={accent}
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              <rect x="44" y="66" width="28" height="22" rx="6" fill="url(#math-count-blueGrad)" />
              <text x="58" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                A
              </text>
              <text x="84" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill={accent}>
                ⇄
              </text>
              <rect x="96" y="66" width="28" height="22" rx="6" fill="url(#math-count-blueGrad)" />
              <text x="110" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                B
              </text>
              {['C', 'D', 'E'].map((ch, idx) => (
                <g key={ch}>
                  <rect
                    x={144 + idx * 42}
                    y="66"
                    width="32"
                    height="22"
                    rx="6"
                    fill="var(--glass-soft-bg)"
                    stroke="var(--border)"
                    strokeWidth="1.2"
                  />
                  <text x={160 + idx * 42} y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                    {ch}
                  </text>
                </g>
              ))}
              <text x="156" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                (จำนวนก้อน)! × (สลับในมัด)!
              </text>
              <text x="156" y="137" textAnchor="middle" fontSize="11.2" fontWeight="600" fill="var(--text-sub)">
                5 คน, A–B ติดกัน → 4! × 2! = 48 วิธี
              </text>

              {/* Card 2: Gap Insertion (ห้ามติดกัน) */}
              <rect
                x="308"
                y="16"
                width="272"
                height="138"
                rx="16"
                fill="rgba(245,158,11,0.10)"
                stroke="#F59E0B"
                strokeWidth="1.6"
              />
              <rect x="322" y="27" width="144" height="24" rx="12" fill="url(#math-count-amberGrad)" />
              <text x="394" y="43" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                2. แทรกช่อง (ห้ามติดกัน)
              </text>
              {/* Visual Gap Slots: _ ช _ ช _ ช _ ช _ (centered around x=444) */}
              {[0, 1, 2, 3, 4].map((slotIdx) => (
                <rect
                  key={`gap-${slotIdx}`}
                  x={329 + slotIdx * 52}
                  y="66"
                  width="22"
                  height="22"
                  rx="7"
                  fill="rgba(245,158,11,0.20)"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
              ))}
              {[0, 1, 2, 3].map((manIdx) => (
                <g key={`man-${manIdx}`}>
                  <circle cx={366 + manIdx * 52} cy="77" r="10.5" fill="url(#math-count-blueGrad)" />
                  <text x={366 + manIdx * 52} y="81" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                    ช
                  </text>
                </g>
              ))}
              <text x="444" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                k! × P_(k+1),m  (k คนเกิด k+1 ช่อง)
              </text>
              <text x="444" y="137" textAnchor="middle" fontSize="11.2" fontWeight="600" fill="var(--text-sub)">
                ชาย 4 หญิง 3 → 4! × P₅,₃ = 1,440 วิธี
              </text>

              {/* Card 3: Circular Permutation */}
              <rect
                x="20"
                y="168"
                width="272"
                height="136"
                rx="16"
                fill="rgba(20,184,166,0.10)"
                stroke="#14B8A6"
                strokeWidth="1.6"
              />
              <rect x="34" y="179" width="128" height="24" rx="12" fill="url(#math-count-tealGrad)" />
              <text x="98" y="195" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                3. เรียงวงกลม
              </text>
              {/* Circular Table with 5 seats, top seat pinned */}
              <circle cx="88" cy="249" r="30" fill="none" stroke="#14B8A6" strokeWidth="2" strokeDasharray="5 3" />
              <circle cx="88" cy="219" r="9.5" fill="url(#math-count-roseGrad)" />
              <text x="88" y="223" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                1
              </text>
              {[
                { cx: 117, cy: 239, label: '2' },
                { cx: 106, cy: 274, label: '3' },
                { cx: 70, cy: 274, label: '4' },
                { cx: 59, cy: 239, label: '5' },
              ].map((s) => (
                <g key={s.label}>
                  <circle cx={s.cx} cy={s.cy} r="9" fill="url(#math-count-tealGrad)" />
                  <text x={s.cx} y={s.cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                    {s.label}
                  </text>
                </g>
              ))}
              <text x="88" y="253" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-sub)">
                ตรึง 1
              </text>
              {/* Formulas next to circle */}
              <text x="206" y="226" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                (n − 1)!
              </text>
              <text x="206" y="246" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                โต๊ะกลม 5 คน = 4! = 24
              </text>
              <rect x="134" y="258" width="144" height="32" rx="10" fill="rgba(244,63,94,0.14)" stroke="#F43F5E" strokeWidth="1" />
              <text x="206" y="272" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                พลิกได้ (สร้อย, n ≥ 3)
              </text>
              <text x="206" y="286" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#F43F5E">
                (n − 1)! / 2
              </text>

              {/* Card 4: Repeated Objects (ของซ้ำ) */}
              <rect
                x="308"
                y="168"
                width="272"
                height="136"
                rx="16"
                fill="rgba(139,92,246,0.10)"
                stroke="#8B5CF6"
                strokeWidth="1.6"
              />
              <rect x="322" y="179" width="128" height="24" rx="12" fill="url(#math-count-violetGrad)" />
              <text x="386" y="195" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                4. เรียงของซ้ำ
              </text>
              {/* Letter Tiles: B A N A N A */}
              {[
                { ch: 'B', bg: 'url(#math-count-blueGrad)' },
                { ch: 'A', bg: 'url(#math-count-amberGrad)' },
                { ch: 'N', bg: 'url(#math-count-violetGrad)' },
                { ch: 'A', bg: 'url(#math-count-amberGrad)' },
                { ch: 'N', bg: 'url(#math-count-violetGrad)' },
                { ch: 'A', bg: 'url(#math-count-amberGrad)' },
              ].map((tile, idx) => (
                <g key={`tile-${idx}`}>
                  <rect x={338 + idx * 36} y="213" width="30" height="28" rx="8" fill={tile.bg} />
                  <text x={353 + idx * 36} y="232" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#ffffff">
                    {tile.ch}
                  </text>
                </g>
              ))}
              <text x="444" y="262" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
                n! / (n₁! · n₂! · ... · nₖ!)
              </text>
              <rect x="326" y="271" width="236" height="22" rx="9" fill="rgba(139,92,246,0.16)" />
              <text x="444" y="286" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
                BANANA: 6! / (3! · 2! · 1!) = 60 วิธี
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="infographic-callout">
        {COUNT_CALLOUTS[tab].map((text) => (
          <span key={text} className="infographic-callout-chip">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

const PROB_TABS = [
  { id: 'venn', label: 'เวนน์ & สูตรบวก' },
  { id: 'scale', label: 'สเกลโอกาส' },
  { id: 'sample', label: 'แซมเปิลสเปซ' },
];

const VENN_MODES = [
  { id: 'union', label: 'A ∪ B' },
  { id: 'inter', label: 'A ∩ B' },
  { id: 'comp', label: "A′" },
  { id: 'disjoint', label: 'Disjoint' },
];

const VENN_DETAILS = {
  union: {
    keyword: 'คำเชื่อม: "หรือ" (อย่างน้อย 1)',
    title: 'P(A ∪ B)',
    formula: 'P(A) + P(B) − P(A ∩ B)',
    calc: '0.65 + 0.50 − 0.30 = 0.85',
    note: 'ลบส่วนซ้ำ 1 ครั้ง กันนับเบิ้ล',
    badgeColor: '#2563EB',
  },
  inter: {
    keyword: 'คำเชื่อม: "และ" (เกิดพร้อมกัน)',
    title: 'P(A ∩ B)',
    formula: 'ส่วนซ้ำตรงกลางวง A และ B',
    calc: 'ตัวอย่าง: P(A ∩ B) = 0.30',
    note: 'ใส่ค่าตรงกลางก่อนวาดวงอื่นเสมอ',
    badgeColor: '#0D9488',
  },
  comp: {
    keyword: 'คำเชื่อม: "ไม่เกิด A" (เติมเต็ม)',
    title: "P(A′)",
    formula: '1 − P(A)',
    calc: '1 − 0.65 = 0.35 (รวม B−A + นอกวง)',
    note: 'พื้นที่ 0.20 + 0.15 = 0.35',
    badgeColor: '#E11D48',
  },
  disjoint: {
    keyword: 'ไม่เกิดร่วมกัน (A ∩ B = ∅)',
    title: 'P(A ∪ B)',
    formula: 'P(A) + P(B)  (P(A∩B) = 0)',
    calc: '0.35 + 0.45 = 0.80  •  นอกวง 0.20',
    note: 'ระวัง! ไม่ใช่อิสระ P(A)P(B)',
    badgeColor: '#7C3AED',
  },
};

const PROB_CALLOUTS = {
  venn: [
    'หรือ = ∪ (ลบส่วนซ้ำ) • และ = ∩',
    'ไม่เกิดทั้งคู่: P(A′∩B′) = 1 − P(A∪B)',
    'Disjoint → P(A∩B) = 0 ทันที',
  ],
  scale: [
    'ขอบเขต: 0 ≤ P(E) ≤ 1 เสมอ',
    'อย่างน้อย 1 = 1 − P(ไม่ได้เลย)',
    'เต๋า 2 ลูก: แต้มรวม 7 มากสุด (6/36 = 1/6)',
  ],
  sample: [
    'ไพ่ 52 ใบ: หน้าคน J/Q/K = 12, A = 4',
    'รวมไพ่ตัวอักษร (J, Q, K, A) = 16 ใบ',
    'หยิบพร้อมกัน = ทีละลูกไม่ใส่คืน (ไม่สนลำดับ)',
  ],
};

// Exact counts of sums 2..12 for 2 fair dice (n(S) = 36)
const DICE_SUMS = [
  { sum: 2, count: 1 },
  { sum: 3, count: 2 },
  { sum: 4, count: 3 },
  { sum: 5, count: 4 },
  { sum: 6, count: 5 },
  { sum: 7, count: 6 },
  { sum: 8, count: 5 },
  { sum: 9, count: 4 },
  { sum: 10, count: 3 },
  { sum: 11, count: 2 },
  { sum: 12, count: 1 },
];

function MathProbInfographic({ accent = '#2563EB' }) {
  const [tab, setTab] = useState('venn');
  const [vennMode, setVennMode] = useState('union');
  const vInfo = VENN_DETAILS[vennMode];

  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">แผนภาพความน่าจะเป็น (Venn • สเกล • แซมเปิลสเปซ)</h3>
          <p className="infographic-sub">
            คลิกสลับดูเวนน์ไดอะแกรม 4 แบบ, เส้นสเกล 0–1 พร้อมพีระมิดแต้มเต๋า และโครงสร้างไพ่ 52 ใบ
          </p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองความน่าจะเป็น">
        {PROB_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab${tab === t.id ? ' active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 318"
          role="img"
          aria-label={
            tab === 'venn'
              ? 'แผนภาพเวนน์แบบโต้ตอบ แสดง A ยูเนียน B, A อินเตอร์เซก B, คอมพลีเมนต์ A′ และเหตุการณ์ไม่เกิดร่วมกัน'
              : tab === 'scale'
              ? 'สเกลความน่าจะเป็น 0 ถึง 0.5 ถึง 1 พร้อมกราฟพีระมิดแต้มรวมลูกเต๋า 2 ลูกและทริคอย่างน้อย 1'
              : 'การ์ดแซมเปิลสเปซของเหรียญ ลูกเต๋า ไพ่ 52 ใบ และการหยิบบอล 3 รูปแบบ'
          }
        >
          <defs>
            <pattern id="math-prob-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="var(--border)" opacity="0.7" />
            </pattern>
            <linearGradient id="math-prob-blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="math-prob-violetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="math-prob-tealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>
            <linearGradient id="math-prob-roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
            <linearGradient id="math-prob-amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="math-prob-scaleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <clipPath id="math-prob-clipA">
              <circle cx="144" cy="150" r="62" />
            </clipPath>
            <mask id="math-prob-maskCompA">
              <rect x="0" y="0" width="600" height="318" fill="white" />
              <circle cx="144" cy="150" r="62" fill="black" />
            </mask>
          </defs>

          <rect x="0" y="0" width="600" height="318" rx="14" fill="url(#math-prob-dots)" />

          {tab === 'venn' && (
            <g>
              {/* Interactive Venn Region Selector Pills */}
              {VENN_MODES.map((m, idx) => {
                const isActive = vennMode === m.id;
                const px = 24 + idx * 140;
                return (
                  <g
                    key={m.id}
                    role="button"
                    tabIndex={0}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setVennMode(m.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setVennMode(m.id);
                      }
                    }}
                  >
                    <rect
                      x={px}
                      y="13"
                      width="130"
                      height="28"
                      rx="14"
                      fill={isActive ? VENN_DETAILS[m.id].badgeColor : 'var(--glass-soft-bg)'}
                      stroke={isActive ? 'transparent' : 'var(--border)'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={px + 65}
                      y="31"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill={isActive ? '#ffffff' : 'var(--text-sub)'}
                    >
                      {m.label}
                    </text>
                  </g>
                );
              })}

              {/* Universal Box S */}
              <rect
                x="24"
                y="54"
                width="318"
                height="190"
                rx="16"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
                strokeWidth="1.6"
              />
              {/* Complement shaded mask */}
              {vennMode === 'comp' && (
                <rect
                  x="24"
                  y="54"
                  width="318"
                  height="190"
                  rx="16"
                  fill="rgba(225,29,72,0.22)"
                  mask="url(#math-prob-maskCompA)"
                />
              )}
              <text x="40" y="76" fontSize="12" fontWeight="700" fill="var(--text-sub)">
                S (พื้นที่รวม = 1)
              </text>

              {vennMode !== 'disjoint' ? (
                <g>
                  {/* Circle A */}
                  <circle
                    cx="144"
                    cy="150"
                    r="62"
                    fill={
                      vennMode === 'union'
                        ? 'rgba(37,99,235,0.28)'
                        : vennMode === 'inter'
                        ? 'rgba(37,99,235,0.08)'
                        : 'var(--glass-soft-bg)'
                    }
                    stroke={vennMode === 'comp' ? '#E11D48' : accent}
                    strokeWidth={vennMode === 'comp' ? '2' : '2.2'}
                    strokeDasharray={vennMode === 'comp' ? '5 3' : undefined}
                  />
                  {/* Circle B */}
                  <circle
                    cx="222"
                    cy="150"
                    r="62"
                    fill={
                      vennMode === 'union'
                        ? 'rgba(124,58,237,0.28)'
                        : vennMode === 'inter'
                        ? 'rgba(124,58,237,0.08)'
                        : 'rgba(225,29,72,0.06)'
                    }
                    stroke="#8B5CF6"
                    strokeWidth="2.2"
                  />
                  {/* Intersection Lens clipped to A */}
                  {(vennMode === 'union' || vennMode === 'inter') && (
                    <circle
                      cx="222"
                      cy="150"
                      r="62"
                      clipPath="url(#math-prob-clipA)"
                      fill={vennMode === 'inter' ? 'rgba(13,148,136,0.58)' : 'rgba(13,148,136,0.34)'}
                      stroke={vennMode === 'inter' ? '#0D9488' : 'none'}
                      strokeWidth={vennMode === 'inter' ? '2' : '0'}
                    />
                  )}
                  {/* Circle Headings */}
                  <text x="115" y="128" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                    A
                  </text>
                  <text x="115" y="156" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                    0.35
                  </text>
                  <text x="115" y="173" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                    A อย่างเดียว
                  </text>

                  <text x="183" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                    A ∩ B
                  </text>
                  <text x="183" y="165" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                    0.30
                  </text>

                  <text x="251" y="128" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                    B
                  </text>
                  <text x="251" y="156" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                    0.20
                  </text>
                  <text x="251" y="173" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                    B อย่างเดียว
                  </text>

                  {/* Outside Label */}
                  <rect
                    x="248"
                    y="214"
                    width="82"
                    height="22"
                    rx="11"
                    fill="var(--glass-soft-bg)"
                    stroke="var(--border)"
                  />
                  <text x="289" y="229" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                    นอกวง 0.15
                  </text>
                </g>
              ) : (
                <g>
                  {/* Disjoint Separated Circles */}
                  <circle
                    cx="114"
                    cy="150"
                    r="50"
                    fill="rgba(37,99,235,0.26)"
                    stroke={accent}
                    strokeWidth="2.2"
                  />
                  <text x="114" y="144" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
                    A
                  </text>
                  <text x="114" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                    0.35
                  </text>

                  <circle
                    cx="252"
                    cy="150"
                    r="50"
                    fill="rgba(124,58,237,0.26)"
                    stroke="#8B5CF6"
                    strokeWidth="2.2"
                  />
                  <text x="252" y="144" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
                    B
                  </text>
                  <text x="252" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                    0.45
                  </text>

                  {/* Gap Ø indicator */}
                  <rect x="167" y="137" width="32" height="24" rx="12" fill="url(#math-prob-violetGrad)" />
                  <text x="183" y="154" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                    ∅
                  </text>

                  <rect
                    x="248"
                    y="214"
                    width="82"
                    height="22"
                    rx="11"
                    fill="var(--glass-soft-bg)"
                    stroke="var(--border)"
                  />
                  <text x="289" y="229" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                    นอกวง 0.20
                  </text>
                </g>
              )}

              {/* Right Formula Explanation Card */}
              <rect
                x="356"
                y="54"
                width="220"
                height="190"
                rx="16"
                fill="rgba(37,99,235,0.08)"
                stroke={vInfo.badgeColor}
                strokeWidth="1.6"
              />
              <rect x="372" y="68" width="96" height="26" rx="13" fill={vInfo.badgeColor} />
              <text x="420" y="85" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
                {vInfo.title}
              </text>
              <text x="372" y="114" fontSize="11.2" fontWeight="600" fill="var(--text-sub)">
                {vInfo.keyword}
              </text>
              <rect
                x="372"
                y="126"
                width="188"
                height="34"
                rx="10"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
              />
              <text x="466" y="147" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--text)">
                {vInfo.formula}
              </text>
              <text x="466" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill={vInfo.badgeColor}>
                {vInfo.calc}
              </text>
              <rect x="372" y="198" width="188" height="30" rx="10" fill="rgba(13,148,136,0.12)" />
              <text x="466" y="217" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
                {vInfo.note}
              </text>

              {/* Bottom De Morgan's Law Strip */}
              <rect
                x="24"
                y="258"
                width="552"
                height="46"
                rx="14"
                fill="rgba(225,29,72,0.09)"
                stroke="#E11D48"
                strokeWidth="1.4"
                strokeDasharray="5 3"
              />
              <rect x="38" y="270" width="108" height="22" rx="11" fill="url(#math-prob-roseGrad)" />
              <text x="92" y="285" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                กฎเดอมอร์แกน
              </text>
              <text x="358" y="279" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                P(A′ ∩ B′) = 1 − P(A ∪ B)  (ไม่เกิดทั้งคู่)
              </text>
              <text x="358" y="296" textAnchor="middle" fontSize="11.2" fontWeight="600" fill="var(--text-sub)">
                P(A′ ∪ B′) = 1 − P(A ∩ B)  (ไม่เกิดพร้อมกันทั้งคู่)
              </text>
            </g>
          )}

          {tab === 'scale' && (
            <g>
              {/* Scale Header */}
              <text x="300" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                สเกลความน่าจะเป็น:  0 ≤ P(E) ≤ 1  (ห้ามติดลบ และห้ามเกิน 100%)
              </text>

              {/* Top Labels */}
              <text x="64" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#EF4444">
                เป็นไปไม่ได้ P(∅)
              </text>
              <text x="300" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#D97706">
                ครึ่งต่อครึ่ง (50%)
              </text>
              <text x="536" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#10B981">
                เกิดแน่นอน P(S)
              </text>

              {/* Main Gradient Scale Bar */}
              <rect x="64" y="79" width="472" height="18" rx="9" fill="url(#math-prob-scaleGrad)" />

              {/* 5 Anchor Nodes */}
              {[
                { x: 64, val: '0', pct: '0%', sub: 'เต๋า 2 ลูก = 13', c: '#EF4444' },
                { x: 182, val: '0.25', pct: '1/4', sub: 'ไพ่โพแดง', c: '#EA580C' },
                { x: 300, val: '0.5', pct: '1/2', sub: 'เหรียญออกหัว', c: '#F59E0B' },
                { x: 418, val: '0.75', pct: '3/4', sub: 'หัว ≥ 1 (2 เหรียญ)', c: '#0D9488' },
                { x: 536, val: '1', pct: '100%', sub: 'เต๋า 1 ลูก ≤ 6', c: '#10B981' },
              ].map((pt) => (
                <g key={pt.val}>
                  <line x1={pt.x} y1="74" x2={pt.x} y2="104" stroke="var(--text)" strokeWidth="1.5" opacity="0.35" />
                  <circle cx={pt.x} cy="88" r="10" fill={pt.c} stroke="#ffffff" strokeWidth="2.5" />
                  <rect
                    x={pt.x - 32}
                    y="110"
                    width="64"
                    height="24"
                    rx="12"
                    fill="var(--glass-soft-bg)"
                    stroke={pt.c}
                    strokeWidth="1.3"
                  />
                  <text x={pt.x} y="126" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                    {pt.val}
                  </text>
                  <text x={pt.x} y="148" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
                    {pt.pct}
                  </text>
                  <text x={pt.x} y="164" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                    {pt.sub}
                  </text>
                </g>
              ))}

              {/* Bottom Left: 2-Dice Sum Pyramid (n(S) = 36) */}
              <rect
                x="22"
                y="182"
                width="302"
                height="122"
                rx="16"
                fill="rgba(37,99,235,0.09)"
                stroke={accent}
                strokeWidth="1.5"
              />
              <text x="173" y="201" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--text)">
                พีระมิดแต้มรวมลูกเต๋า 2 ลูก (n(S) = 36)
              </text>
              {DICE_SUMS.map((d, idx) => {
                const bx = 42 + idx * 24;
                const bh = d.count * 10;
                const by = 276 - bh;
                const isPeak = d.sum === 7;
                return (
                  <g key={d.sum}>
                    <rect
                      x={bx}
                      y={by}
                      width="18"
                      height={bh}
                      rx="5"
                      fill={isPeak ? 'url(#math-prob-blueGrad)' : 'rgba(37,99,235,0.34)'}
                      stroke={isPeak ? accent : 'none'}
                      strokeWidth="1"
                    />
                    <text
                      x={bx + 9}
                      y={by - 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={isPeak ? '700' : '600'}
                      fill={isPeak ? accent : 'var(--text-sub)'}
                    >
                      {d.count}
                    </text>
                    <text x={bx + 9} y="292" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                      {d.sum}
                    </text>
                  </g>
                );
              })}

              {/* Bottom Right: "At least 1" Complement Trick */}
              <rect
                x="338"
                y="182"
                width="240"
                height="122"
                rx="16"
                fill="rgba(225,29,72,0.09)"
                stroke="#E11D48"
                strokeWidth="1.5"
              />
              <rect x="352" y="193" width="132" height="22" rx="11" fill="url(#math-prob-roseGrad)" />
              <text x="418" y="208" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                ทริค &quot;อย่างน้อย 1&quot;
              </text>
              <text x="458" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                1 − P(ไม่ได้เลย 0 ชิ้น)
              </text>
              {/* Proportional Stacked Bar: 14/55 vs 41/55 */}
              <rect x="352" y="244" width="54" height="22" rx="6" fill="rgba(37,99,235,0.35)" stroke={accent} />
              <text x="379" y="259" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                14/55
              </text>
              <rect x="410" y="244" width="154" height="22" rx="6" fill="url(#math-prob-roseGrad)" />
              <text x="487" y="259" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                เสีย ≥ 1: 41/55
              </text>
              <text x="458" y="284" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
                หลอดดี 8 เสีย 4 หยิบ 3 หลอด
              </text>
              <text x="458" y="298" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                1 − C₈,₃/C₁₂,₃ = 1 − 56/220
              </text>
            </g>
          )}

          {tab === 'sample' && (
            <g>
              {/* Tile 1: Coins */}
              <rect
                x="18"
                y="14"
                width="172"
                height="204"
                rx="16"
                fill="rgba(245,158,11,0.10)"
                stroke="#F59E0B"
                strokeWidth="1.6"
              />
              <rect x="32" y="25" width="144" height="24" rx="12" fill="url(#math-prob-amberGrad)" />
              <text x="104" y="41" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                เหรียญ: n(S) = 2ᵏ
              </text>
              {/* Coin Icons */}
              <circle cx="70" cy="74" r="17" fill="rgba(245,158,11,0.28)" stroke="#D97706" strokeWidth="2" />
              <text x="70" y="79" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                H
              </text>
              <circle cx="138" cy="74" r="17" fill="rgba(37,99,235,0.22)" stroke={accent} strokeWidth="2" />
              <text x="138" y="79" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">
                T
              </text>
              <text x="104" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-sub)">
                /
              </text>
              <text x="104" y="109" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                โยน 3 เหรียญ = 2³ = 8
              </text>
              {[
                { label: '0 หัว: TTT', y: 130 },
                { label: '1 หัว: HTT THT TTH', y: 149 },
                { label: '2 หัว: HHT HTH THH', y: 168 },
                { label: '3 หัว: HHH', y: 187 },
              ].map((row) => (
                <text key={row.label} x="104" y={row.y} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
                  {row.label}
                </text>
              ))}
              <text x="104" y="207" textAnchor="middle" fontSize="11" fontWeight="700" fill="#D97706">
                หัว ≥ 1 = 7/8
              </text>

              {/* Tile 2: Dice */}
              <rect
                x="200"
                y="14"
                width="174"
                height="204"
                rx="16"
                fill="rgba(139,92,246,0.10)"
                stroke="#8B5CF6"
                strokeWidth="1.6"
              />
              <rect x="214" y="25" width="146" height="24" rx="12" fill="url(#math-prob-violetGrad)" />
              <text x="287" y="41" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                ลูกเต๋า: n(S) = 6ᵏ
              </text>
              {/* Die Icons */}
              <rect x="242" y="58" width="32" height="32" rx="8" fill="url(#math-prob-violetGrad)" />
              <circle cx="251" cy="67" r="2.8" fill="#ffffff" />
              <circle cx="258" cy="74" r="2.8" fill="#ffffff" />
              <circle cx="265" cy="81" r="2.8" fill="#ffffff" />
              <rect x="298" y="58" width="32" height="32" rx="8" fill="url(#math-prob-blueGrad)" />
              <circle cx="307" cy="67" r="2.8" fill="#ffffff" />
              <circle cx="321" cy="67" r="2.8" fill="#ffffff" />
              <circle cx="307" cy="81" r="2.8" fill="#ffffff" />
              <circle cx="321" cy="81" r="2.8" fill="#ffffff" />
              <text x="287" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-sub)">
                +
              </text>
              <text x="287" y="109" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                ทอด 2 ลูก = 6² = 36
              </text>
              {/* 6x6 dot matrix highlighting sum=7 anti-diagonal */}
              {[0, 1, 2, 3, 4, 5].map((r) =>
                [0, 1, 2, 3, 4, 5].map((c) => {
                  const isSum7 = r + c === 5;
                  return (
                    <circle
                      key={`d-${r}-${c}`}
                      cx={252 + c * 14}
                      cy={122 + r * 11}
                      r={isSum7 ? 4.2 : 2.7}
                      fill={isSum7 ? '#8B5CF6' : 'var(--border)'}
                    />
                  );
                })
              )}
              <text x="287" y="193" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
                (2,5) ≠ (5,2) นับแยกกัน!
              </text>
              <text x="287" y="208" textAnchor="middle" fontSize="11" fontWeight="700" fill="#8B5CF6">
                รวม 7 = 6/36 = 1/6
              </text>

              {/* Tile 3: Standard 52-Card Deck */}
              <rect
                x="384"
                y="14"
                width="198"
                height="204"
                rx="16"
                fill="rgba(37,99,235,0.10)"
                stroke={accent}
                strokeWidth="1.6"
              />
              <rect x="400" y="25" width="166" height="24" rx="12" fill="url(#math-prob-blueGrad)" />
              <text x="483" y="41" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                ไพ่มาตรฐาน: n(S) = 52
              </text>
              {/* 4 Suit Mini Cards */}
              {[
                { suit: '♠', label: '13', stroke: accent, color: 'var(--text)' },
                { suit: '♣', label: '13', stroke: accent, color: 'var(--text)' },
                { suit: '♥', label: '13', stroke: '#E11D48', color: '#E11D48' },
                { suit: '♦', label: '13', stroke: '#E11D48', color: '#E11D48' },
              ].map((card, idx) => (
                <g key={card.suit}>
                  <rect
                    x={399 + idx * 44}
                    y="59"
                    width="36"
                    height="46"
                    rx="7"
                    fill="var(--glass-soft-bg)"
                    stroke={card.stroke}
                    strokeWidth="1.5"
                  />
                  <text x={417 + idx * 44} y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill={card.color}>
                    {card.suit}
                  </text>
                  <text x={417 + idx * 44} y="97" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-sub)">
                    {card.label}
                  </text>
                </g>
              ))}
              <text x="483" y="122" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
                สีดำ 26 ใบ  •  สีแดง 26 ใบ
              </text>
              {/* Proportional Card Bar: JQK(12) + A(4) + 2-10(36) = 52 */}
              <rect x="398" y="132" width="39" height="22" rx="5" fill="url(#math-prob-violetGrad)" />
              <rect x="440" y="132" width="15" height="22" rx="4" fill="url(#math-prob-tealGrad)" />
              <rect x="458" y="132" width="110" height="22" rx="5" fill="url(#math-prob-blueGrad)" />
              <text x="417" y="147" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                12
              </text>
              <text x="447" y="147" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                4
              </text>
              <text x="513" y="147" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                36 (2–10)
              </text>
              <text x="483" y="170" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
                หน้าคน J/Q/K = 12  •  เอซ A = 4
              </text>
              <rect x="398" y="179" width="170" height="28" rx="10" fill="rgba(139,92,246,0.16)" stroke="#8B5CF6" />
              <text x="483" y="197" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
                รวมตัวอักษร = 16 ใบ (12 + 4)
              </text>

              {/* Bottom Strip: 3 Draw Modes (4 red, 6 white -> both red) */}
              <rect
                x="18"
                y="230"
                width="564"
                height="76"
                rx="16"
                fill="rgba(13,148,136,0.10)"
                stroke="#0D9488"
                strokeWidth="1.5"
              />
              <text x="300" y="250" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--text)">
                เปรียบเทียบหยิบบอล 2 ลูก (แดง 4 ขาว 6 → ได้แดงทั้งคู่)
              </text>

              <rect x="32" y="258" width="172" height="38" rx="10" fill="var(--glass-soft-bg)" stroke={accent} strokeWidth="1.2" />
              <text x="118" y="274" textAnchor="middle" fontSize="11" fontWeight="700" fill={accent}>
                พร้อมกัน (ใช้ C)
              </text>
              <text x="118" y="290" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
                C₄,₂/C₁₀,₂ = 6/45 = 2/15
              </text>

              <text x="213" y="281" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0D9488">
                =
              </text>

              <rect x="222" y="258" width="170" height="38" rx="10" fill="var(--glass-soft-bg)" stroke="#0D9488" strokeWidth="1.2" />
              <text x="307" y="274" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">
                ทีละลูก ไม่ใส่คืน
              </text>
              <text x="307" y="290" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
                (4/10)(3/9) = 12/90 = 2/15
              </text>

              <text x="401" y="281" textAnchor="middle" fontSize="13" fontWeight="700" fill="#E11D48">
                ≠
              </text>

              <rect x="410" y="258" width="158" height="38" rx="10" fill="var(--glass-soft-bg)" stroke="#E11D48" strokeWidth="1.2" />
              <text x="489" y="274" textAnchor="middle" fontSize="11" fontWeight="700" fill="#E11D48">
                ทีละลูก ใส่คืน
              </text>
              <text x="489" y="290" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
                (4/10)² = 16/100 = 4/25
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="infographic-callout">
        {PROB_CALLOUTS[tab].map((text) => (
          <span key={text} className="infographic-callout-chip">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

export const MATH_BASIC_INFOGRAPHICS = {
  'math-count': MathCountInfographic,
  'math-prob': MathProbInfographic,
};
