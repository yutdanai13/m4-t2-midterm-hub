import React, { useState } from 'react';

const PAL = {
  violet: '#8B5CF6',
  violetSoft: 'rgba(139, 92, 246, 0.14)',
  violetLine: 'rgba(139, 92, 246, 0.44)',
  blue: '#3B82F6',
  blueSoft: 'rgba(59, 130, 246, 0.14)',
  blueLine: 'rgba(59, 130, 246, 0.44)',
  emerald: '#10B981',
  emeraldSoft: 'rgba(16, 185, 129, 0.14)',
  emeraldLine: 'rgba(16, 185, 129, 0.44)',
  amber: '#F59E0B',
  amberSoft: 'rgba(245, 158, 11, 0.16)',
  amberLine: 'rgba(245, 158, 11, 0.46)',
  coral: '#F43F5E',
  coralSoft: 'rgba(244, 63, 94, 0.14)',
  coralLine: 'rgba(244, 63, 94, 0.44)',
  pink: '#EC4899',
  pinkSoft: 'rgba(236, 72, 153, 0.14)',
  pinkLine: 'rgba(236, 72, 153, 0.44)',
};

function ArrowMarkers({ prefix, colors }) {
  return colors.map(([key, color]) => (
    <marker
      key={key}
      id={`${prefix}-arr-${key}`}
      viewBox="0 0 10 10"
      refX="8.2"
      refY="5"
      markerWidth="6.2"
      markerHeight="6.2"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 Z" fill={color} />
    </marker>
  ));
}

function Panel({ x, y, w, h, rx = 16, fill = 'var(--glass-soft-bg)', stroke = 'var(--border)', strokeWidth = 1.2 }) {
  return (
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
  );
}

function PillBadge({ x, y, w, h = 24, fill, stroke = 'none', text, textColor = '#ffffff', fontSize = 11.5, fontWeight = 700, rx }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={rx ?? h / 2}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke === 'none' ? 0 : 1.1}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + fontSize * 0.34}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight={fontWeight}
      >
        {text}
      </text>
    </g>
  );
}

/* =========================================================
   1. สมดุลกล (phy-eq)
   ========================================================= */
const PHY_EQ_TABS = [
  {
    id: 'lami',
    label: 'ลามี & แตกแรง',
    aria: 'แผนภาพสมดุล 3 แรงร่วมจุด ทฤษฎีของลามี และรูปสามเหลี่ยมแทนแรงปิดสนิทอัตราส่วน 3 ต่อ 4 ต่อ 5',
    chips: [
      { icon: '⚖️', text: '3 แรงร่วมจุด: F₁/sin θ₁ = F₂/sin θ₂ = F₃/sin θ₃' },
      { icon: '📐', text: 'แตกแรง: ชิดมุม cos • ห่างมุม sin' },
      { icon: '⚡', text: 'เชือกตั้งฉาก 37°-53° → อัตราส่วน 3:4:5' },
    ],
  },
  {
    id: 'moment',
    label: 'โมเมนต์สมดุล',
    aria: 'แผนภาพกระดานหกสมดุลโมเมนต์ ΣMทวน เท่ากับ ΣMตาม แขนแรงตั้งฉาก และแรงคู่ควบ',
    chips: [
      { icon: '🔄', text: 'M = F·d⊥ = F·r·sin θ (ระยะตั้งฉาก)' },
      { icon: '📍', text: 'ตั้งจุดหมุนทับแรงไม่รู้ค่า เช่น บานพับ' },
      { icon: '🎯', text: 'แรงคู่ควบ: ΣF = 0 แต่ Mc = F·d (d = 2r)' },
    ],
  },
  {
    id: 'tip',
    label: 'ไถล vs ล้ม',
    aria: 'แผนภาพแรงกระทำต่อกล่องเมื่อผลักแนวราบที่ความสูง h เปรียบเทียบเงื่อนไขเริ่มไถล μs·mg กับเริ่มล้ม mg·b/(2h)',
    chips: [
      { icon: '🧊', text: 'ไถล: Fไถล = μs·mg (ปรับ fs ≤ μs·N)' },
      { icon: '📦', text: 'ล้ม: Fล้ม = mg·b/(2h)' },
      { icon: '✅', text: 'แรงไหนน้อยกว่าเกิดเหตุการณ์นั้นก่อน!' },
    ],
  },
];

function PhyEqInfographic({ accent }) {
  const [tab, setTab] = useState(0);
  const main = accent || PAL.violet;
  const active = PHY_EQ_TABS[tab];

  return (
    <div>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">สมดุลกล (Mechanical Equilibrium)</h3>
          <p className="infographic-sub">ΣFₓ = 0 • ΣFᵧ = 0 • ΣMทวน = ΣMตาม • ล้ม vs ไถล</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="หัวข้อแผนภาพสมดุลกล">
        {PHY_EQ_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className={`infographic-tab${tab === i ? ' active' : ''}`}
            onClick={() => setTab(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          viewBox="0 0 600 306"
          className="infographic-svg"
          role="img"
          aria-label={active.aria}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <defs>
            <ArrowMarkers
              prefix="phy-eq"
              colors={[
                ['main', main],
                ['blue', PAL.blue],
                ['emerald', PAL.emerald],
                ['amber', PAL.amber],
                ['coral', PAL.coral],
                ['pink', PAL.pink],
                ['muted', 'var(--text-muted)'],
              ]}
            />
            <pattern id="phy-eq-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="var(--text-muted)" strokeWidth="1.6" opacity="0.4" />
            </pattern>
          </defs>

          {tab === 0 && (
            <g>
              {/* Left panel: 3-force concurrent node */}
              <Panel x={12} y={12} w={292} h={282} />
              <text x={28} y={34} fill="var(--text)" fontSize="13" fontWeight="700">
                1. ปมเชือก 3 แรง (ลามี)
              </text>
              <PillBadge x={218} y={19} w={74} h={22} fill={PAL.violetSoft} stroke={PAL.violetLine} text="ΣF = 0" textColor="var(--text)" fontSize={11} />

              {/* Ceiling */}
              <rect x={30} y={48} width={256} height={10} rx={3} fill="url(#phy-eq-hatch)" stroke="var(--text-muted)" strokeWidth="1" opacity="0.85" />
              <line x1={30} y1={58} x2={286} y2={58} stroke="var(--text-muted)" strokeWidth="1.6" />

              {/* Ropes (37° and 53° with ceiling -> 90° between them) */}
              <line x1={43} y1={58} x2={158} y2={144} stroke={main} strokeWidth="2" strokeDasharray="4 3" opacity="0.55" />
              <line x1={222.5} y1={58} x2={158} y2={144} stroke={PAL.blue} strokeWidth="2" strokeDasharray="4 3" opacity="0.55" />

              {/* Ceiling angle arcs */}
              <path d="M 73 58 A 30 30 0 0 1 67 76" fill="none" stroke={main} strokeWidth="1.4" />
              <text x={78} y={73} fill="var(--text-sub)" fontSize="11" fontWeight="700">37°</text>
              <path d="M 197 58 A 26 26 0 0 0 207 79" fill="none" stroke={PAL.blue} strokeWidth="1.4" />
              <text x={175} y={73} fill="var(--text-sub)" fontSize="11" fontWeight="700">53°</text>

              {/* Opposite angle arcs around node P(158, 144) */}
              {/* 90° right angle square between T1(-0.8,-0.6) and T2(0.6,-0.8) */}
              <path d="M 148.4 136.8 L 155.6 127.2 L 165.2 134.4" fill={PAL.amberSoft} stroke={PAL.amber} strokeWidth="1.4" />
              <text x={158} y={118} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">θ₃=90°</text>

              {/* θ1 = 143° (between T2 and W) */}
              <path d="M 173.6 123.2 A 26 26 0 0 1 158 170" fill="none" stroke={PAL.violetLine} strokeWidth="2" />
              <text x={208} y={156} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">θ₁=143°</text>

              {/* θ2 = 127° (between W and T1) */}
              <path d="M 158 170 A 26 26 0 0 1 137.2 128.4" fill="none" stroke={PAL.blueLine} strokeWidth="2" />
              <text x={108} y={156} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">θ₂=127°</text>

              {/* Force arrows from P(158, 144) */}
              <line x1={158} y1={144} x2={90} y2={93} stroke={main} strokeWidth="3.2" markerEnd="url(#phy-eq-arr-main)" />
              <line x1={158} y1={144} x2={206} y2={80} stroke={PAL.blue} strokeWidth="3.2" markerEnd="url(#phy-eq-arr-blue)" />
              <line x1={158} y1={144} x2={158} y2={204} stroke={PAL.coral} strokeWidth="3.2" markerEnd="url(#phy-eq-arr-coral)" />

              {/* Force pill labels */}
              <PillBadge x={26} y={96} w={76} h={22} fill={main} text="T₁ = 60 N" fontSize={11} />
              <PillBadge x={208} y={84} w={76} h={22} fill={PAL.blue} text="T₂ = 80 N" fontSize={11} />

              {/* Node dot & Hanging mass */}
              <circle cx={158} cy={144} r={5.5} fill="var(--text)" stroke={main} strokeWidth="2" />
              <rect x={122} y={206} width={72} height={28} rx={9} fill={PAL.coralSoft} stroke={PAL.coral} strokeWidth="1.8" />
              <text x={158} y={224} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">
                W = 100 N
              </text>

              {/* Lami formula pill */}
              <rect x={24} y={248} width={268} height={32} rx={11} fill={PAL.violetSoft} stroke={PAL.violetLine} strokeWidth="1.2" />
              <text x={158} y={268} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
                F₁/sin θ₁ = F₂/sin θ₂ = F₃/sin θ₃
              </text>

              {/* Right panel: closed vector triangle + decomposition */}
              <Panel x={316} y={12} w={272} h={282} />
              <text x={332} y={34} fill="var(--text)" fontSize="13" fontWeight="700">
                2. สามเหลี่ยมแทนแรงปิดสนิท
              </text>
              <text x={332} y={52} fill="var(--text-sub)" fontSize="11">
                ต่อหัว→หาง กลับมาจุดเดิม (อัตราส่วน 3 : 4 : 5)
              </text>

              {/* Closed exact 3-4-5 vector triangle: A(476,66) -> B(476,176) -> C(423,136) -> A */}
              <polygon points="476,66 476,176 423,136" fill={PAL.emeraldSoft} stroke="none" />
              {/* Right angle box at C(423,136) */}
              <path d="M 431 142 L 437 134 L 429 128" fill="none" stroke={PAL.amber} strokeWidth="1.6" />
              <text x={443} y={136} fill="var(--text-sub)" fontSize="11" fontWeight="700">90°</text>

              <line x1={476} y1={66} x2={476} y2={172} stroke={PAL.coral} strokeWidth="3" markerEnd="url(#phy-eq-arr-coral)" />
              <line x1={476} y1={176} x2={426} y2={138.5} stroke={main} strokeWidth="3" markerEnd="url(#phy-eq-arr-main)" />
              <line x1={423} y1={136} x2={473.5} y2={69.5} stroke={PAL.blue} strokeWidth="3" markerEnd="url(#phy-eq-arr-blue)" />

              {/* Vertex & edge labels */}
              <text x={486} y={120} fill="var(--text)" fontSize="11.5" fontWeight="700">W = 100 N</text>
              <text x={486} y={135} fill="var(--text-sub)" fontSize="11">(5 ส่วน)</text>
              <text x={402} y={168} textAnchor="end" fill="var(--text)" fontSize="11.5" fontWeight="700">T₁ = 60 N</text>
              <text x={402} y={182} textAnchor="end" fill="var(--text-sub)" fontSize="11">(3 ส่วน)</text>
              <text x={428} y={96} textAnchor="end" fill="var(--text)" fontSize="11.5" fontWeight="700">T₂ = 80 N</text>
              <text x={428} y={110} textAnchor="end" fill="var(--text-sub)" fontSize="11">(4 ส่วน)</text>

              {/* Decomposition box */}
              <Panel x={328} y={198} w={248} h={84} rx={12} fill={PAL.blueSoft} stroke={PAL.blueLine} />
              <text x={342} y={219} fill="var(--text)" fontSize="12" fontWeight="700">
                หลักแตกแรง (≥ 4 แรง ใช้ได้ทุกข้อ)
              </text>
              <text x={342} y={239} fill="var(--text-sub)" fontSize="11.5" fontWeight="600">
                ΣFₓ = 0 (ซ้าย = ขวา)  •  ΣFᵧ = 0 (ขึ้น = ลง)
              </text>
              <PillBadge x={342} y={250} w={220} h={22} fill={PAL.blue} text="ด้านชิดมุม cos  •  ด้านห่างมุม sin" fontSize={11} />
            </g>
          )}

          {tab === 1 && (
            <g>
              {/* Top hero seesaw panel */}
              <Panel x={12} y={12} w={576} h={200} />
              <text x={28} y={34} fill="var(--text)" fontSize="13" fontWeight="700">
                สมดุลต่อการหมุน (กระดานหกเบา)
              </text>
              <PillBadge x={330} y={18} w={244} h={24} fill={PAL.emerald} text="ΣMทวน = ΣMตาม  ⇒  60 = 60 N·m ✓" fontSize={11.5} />

              {/* Curved torque arrows around pivot (272, 124) */}
              <path d="M 224 114 A 50 50 0 0 0 242 152" fill="none" stroke={PAL.pink} strokeWidth="2.6" markerEnd="url(#phy-eq-arr-pink)" />
              <text x={182} y={148} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">Mทวน = 60 N·m</text>

              <path d="M 320 114 A 50 50 0 0 1 302 152" fill="none" stroke={PAL.emerald} strokeWidth="2.6" markerEnd="url(#phy-eq-arr-emerald)" />
              <text x={364} y={148} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">Mตาม = 60 N·m</text>

              {/* Ground line */}
              <line x1={48} y1={190} x2={552} y2={190} stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" />

              {/* Fulcrum triangle */}
              <polygon points="272,128 248,190 296,190" fill={PAL.amberSoft} stroke={PAL.amber} strokeWidth="2" />
              <text x={272} y={205} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">
                จุดหมุน (d⊥ = 0)
              </text>

              {/* Balanced beam */}
              <rect x={118} y={118} width={366} height={11} rx={5.5} fill={main} opacity="0.9" />
              <circle cx={272} cy={123.5} r={4.5} fill="#ffffff" stroke={main} strokeWidth="2" />

              {/* Left weight block (30 N at d1 = 2 m -> x = 160) */}
              <rect x={134} y={76} width={52} height={42} rx={10} fill={PAL.pink} />
              <text x={160} y={102} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">30 N</text>
              <line x1={160} y1={50} x2={160} y2={73} stroke={PAL.pink} strokeWidth="2.5" markerEnd="url(#phy-eq-arr-pink)" />
              <text x={160} y={46} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">F₁ = 30 N</text>

              {/* Right weight block (20 N at d2 = 3 m -> x = 440) */}
              <rect x={416} y={82} width={48} height={36} rx={10} fill={PAL.emerald} />
              <text x={440} y={105} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">20 N</text>
              <line x1={440} y1={56} x2={440} y2={79} stroke={PAL.emerald} strokeWidth="2.5" markerEnd="url(#phy-eq-arr-emerald)" />
              <text x={440} y={52} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">F₂ = 20 N</text>

              {/* Lever arm dimension arrows */}
              <line x1={160} y1={166} x2={264} y2={166} stroke={PAL.pink} strokeWidth="1.8" markerStart="url(#phy-eq-arr-pink)" markerEnd="url(#phy-eq-arr-pink)" />
              <line x1={160} y1={132} x2={160} y2={172} stroke={PAL.pink} strokeWidth="1" strokeDasharray="3 3" />
              <text x={210} y={181} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">d₁⊥ = 2 m</text>

              <line x1={280} y1={166} x2={440} y2={166} stroke={PAL.emerald} strokeWidth="1.8" markerStart="url(#phy-eq-arr-emerald)" markerEnd="url(#phy-eq-arr-emerald)" />
              <line x1={440} y1={132} x2={440} y2={172} stroke={PAL.emerald} strokeWidth="1" strokeDasharray="3 3" />
              <text x={360} y={181} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">d₂⊥ = 3 m</text>

              {/* Bottom left card: angled force lever arm */}
              <Panel x={12} y={222} w={282} h={72} rx={14} fill={PAL.blueSoft} stroke={PAL.blueLine} />
              {/* Mini angled force diagram */}
              <circle cx={34} cy={272} r={4} fill={PAL.amber} />
              <line x1={34} y1={272} x2={116} y2={272} stroke="var(--text-muted)" strokeWidth="4" strokeLinecap="round" />
              <line x1={116} y1={272} x2={98} y2={236} stroke={PAL.blue} strokeWidth="2.4" markerEnd="url(#phy-eq-arr-blue)" />
              <line x1={34} y1={272} x2={106} y2={252} stroke={PAL.amber} strokeWidth="1.6" strokeDasharray="3 2" />
              <text x={78} y={248} fill="var(--text)" fontSize="11" fontWeight="700">d⊥</text>
              <text x={112} y={244} fill="var(--text-sub)" fontSize="11" fontWeight="700">F</text>
              <text x={136} y={245} fill="var(--text)" fontSize="12" fontWeight="700">แรงทำมุม θ กับคาน</text>
              <text x={136} y={264} fill="var(--text)" fontSize="12.5" fontWeight="700">M = F·d⊥ = F·r·sin θ</text>
              <text x={136} y={281} fill="var(--text-sub)" fontSize="11">หน่วย N·m (คานมีน้ำหนักลงกลาง)</text>

              {/* Bottom right card: Couple */}
              <Panel x={306} y={222} w={282} h={72} rx={14} fill={PAL.violetSoft} stroke={PAL.violetLine} />
              {/* Mini steering wheel */}
              <circle cx={348} cy={258} r={21} fill="none" stroke={main} strokeWidth="3.2" opacity="0.85" />
              <line x1={327} y1={258} x2={369} y2={258} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
              <line x1={327} y1={276} x2={327} y2={240} stroke={PAL.coral} strokeWidth="2.2" markerEnd="url(#phy-eq-arr-coral)" />
              <line x1={369} y1={240} x2={369} y2={276} stroke={PAL.coral} strokeWidth="2.2" markerEnd="url(#phy-eq-arr-coral)" />
              <text x={348} y={254} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">2r</text>
              <text x={392} y={245} fill="var(--text)" fontSize="12" fontWeight="700">แรงคู่ควบ (Couple)</text>
              <text x={392} y={264} fill="var(--text)" fontSize="12.5" fontWeight="700">ΣF = 0  |  Mc = F · d</text>
              <text x={392} y={281} fill="var(--text-sub)" fontSize="11">พวงมาลัยใช้ d = 2r (เส้นผ่านศูนย์กลาง)</text>
            </g>
          )}

          {tab === 2 && (
            <g>
              {/* Left panel: Sliding vs Tipping FBD */}
              <Panel x={12} y={12} w={274} h={282} />
              <text x={28} y={34} fill="var(--text)" fontSize="13" fontWeight="700">
                FBD กล่องถูกผลักแนวราบ
              </text>

              {/* Rough ground */}
              <rect x={28} y={244} width={242} height={10} rx={3} fill="url(#phy-eq-hatch)" stroke="var(--text-muted)" strokeWidth="1" opacity="0.85" />
              <line x1={28} y1={244} x2={270} y2={244} stroke="var(--text-muted)" strokeWidth="2" />
              <text x={238} y={272} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">พื้นฝืด μs</text>

              {/* Box: base width b = 78px (x=114..192), height = 148px (y=96..244) */}
              <rect x={114} y={96} width={78} height={148} rx={10} fill={PAL.violetSoft} stroke={main} strokeWidth="2.4" />
              <circle cx={153} cy={170} r={4.5} fill={main} />
              <text x={135} y={165} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">CG</text>

              {/* Push height h bracket on left */}
              <line x1={48} y1={104} x2={48} y2={244} stroke={PAL.amber} strokeWidth="1.6" markerStart="url(#phy-eq-arr-amber)" markerEnd="url(#phy-eq-arr-amber)" />
              <line x1={48} y1={104} x2={108} y2={104} stroke={PAL.amber} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
              <text x={36} y={180} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">h</text>

              {/* Horizontal Push F at top */}
              <line x1={58} y1={104} x2={110} y2={104} stroke={main} strokeWidth="3.2" markerEnd="url(#phy-eq-arr-main)" />
              <PillBadge x={64} y={72} w={42} h={22} fill={main} text="F" fontSize={12} />

              {/* Weight mg down from CG */}
              <line x1={153} y1={170} x2={153} y2={228} stroke={PAL.coral} strokeWidth="2.8" markerEnd="url(#phy-eq-arr-coral)" />
              <text x={144} y={208} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">mg</text>

              {/* Normal force N up (offset slightly right to stay clear) */}
              <line x1={172} y1={244} x2={172} y2={196} stroke={PAL.blue} strokeWidth="2.8" markerEnd="url(#phy-eq-arr-blue)" />
              <text x={200} y={208} fill="var(--text)" fontSize="11" fontWeight="700">N = mg</text>

              {/* Static friction fs left along floor */}
              <line x1={154} y1={244} x2={88} y2={244} stroke={PAL.emerald} strokeWidth="3" markerEnd="url(#phy-eq-arr-emerald)" />
              <text x={82} y={232} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">fs ≤ μs·N</text>

              {/* Tipping corner pivot O */}
              <circle cx={192} cy={244} r={5.5} fill={PAL.amber} stroke="#ffffff" strokeWidth="1.5" />
              <text x={228} y={236} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">จุดหมุน O</text>

              {/* Base width b and b/2 dimension */}
              <line x1={153} y1={256} x2={192} y2={256} stroke={PAL.coral} strokeWidth="1.6" />
              <text x={172.5} y={268} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">b/2</text>
              <line x1={114} y1={276} x2={192} y2={276} stroke="var(--text-muted)" strokeWidth="1.6" />
              <text x={153} y={289} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">ฐาน b = 1 m</text>

              {/* Right panel: comparison & worked example */}
              <Panel x={298} y={12} w={290} h={282} />
              <text x={314} y={34} fill="var(--text)" fontSize="13" fontWeight="700">
                เทียบ μs กับ b / (2h) — น้อยกว่าเกิดก่อน!
              </text>

              {/* Two formula tiles */}
              <Panel x={314} y={48} w={124} h={62} rx={12} fill={PAL.blueSoft} stroke={PAL.blueLine} />
              <text x={376} y={70} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">เริ่มไถล</text>
              <text x={376} y={94} textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">Fไถล = μs·mg</text>

              <Panel x={448} y={48} w={124} h={62} rx={12} fill={PAL.coralSoft} stroke={PAL.coralLine} />
              <text x={510} y={70} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">เริ่มล้ม (รอบ O)</text>
              <text x={510} y={94} textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">Fล้ม = mg·b/(2h)</text>

              {/* Decision meter */}
              <rect x={314} y={124} width={126} height={36} rx={10} fill={PAL.blueSoft} stroke={PAL.blueLine} strokeWidth="1.2" />
              <text x={377} y={140} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">μs &lt; b/(2h)</text>
              <text x={377} y={154} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">ไถลก่อน</text>

              <rect x={446} y={124} width={126} height={36} rx={10} fill={PAL.coralSoft} stroke={PAL.coralLine} strokeWidth="1.2" />
              <text x={509} y={140} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">μs &gt; b/(2h)</text>
              <text x={509} y={154} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">ล้มก่อน</text>

              <line x1={443} y1={120} x2={443} y2={164} stroke={PAL.amber} strokeWidth="2.2" />
              <text x={443} y={176} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">
                เท่ากันเมื่อ μs = b/(2h) → พร้อมกันพอดี
              </text>

              {/* Worked example bar comparison */}
              <Panel x={314} y={188} w={258} h={94} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x={326} y={208} fill="var(--text)" fontSize="11.5" fontWeight="700">
                ตัวอย่าง: b=1 m, h=2 m, mg=40 N, μs=0.4
              </text>

              <text x={326} y={232} fill="var(--text)" fontSize="11.5" fontWeight="700">Fล้ม</text>
              <rect x={364} y={219} width={104} height={18} rx={9} fill={PAL.coral} />
              <text x={416} y={232} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">10 N</text>
              <PillBadge x={476} y={218} w={84} h={20} fill={PAL.coralSoft} stroke={PAL.coralLine} text="เกิดก่อน! ✓" textColor="var(--text)" fontSize={11} />

              <text x={326} y={258} fill="var(--text)" fontSize="11.5" fontWeight="700">Fไถล</text>
              <rect x={364} y={245} width={166} height={18} rx={9} fill={PAL.blue} opacity="0.88" />
              <text x={447} y={258} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">16 N</text>

              <text x={326} y={276} fill="var(--text-sub)" fontSize="11">
                ผลักสูง (h มาก) / ฐานแคบ (b น้อย) → ล้มง่าย!
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="infographic-callout">
        {active.chips.map((c) => (
          <span key={c.text} className="infographic-callout-chip">
            <span aria-hidden="true">{c.icon}</span>
            <span>{c.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   2. งานและพลังงาน (phy-work)
   ========================================================= */
const PHY_WORK_TABS = [
  {
    id: 'sign',
    label: 'เครื่องหมายงาน W',
    aria: 'เข็มทิศแสดงเครื่องหมายของงาน W เทียบมุม θ ระหว่างแรง F กับการกระจัด s: น้อยกว่า 90 องศาเป็นบวก เท่ากับ 90 องศาเป็นศูนย์ มากกว่า 90 องศาเป็นลบ',
    chips: [
      { icon: '➕', text: '0° ≤ θ < 90° → W บวก (แรงช่วย)' },
      { icon: '0️⃣', text: 'θ = 90° → W = 0 J (N, F_c, แบกเดินราบ)' },
      { icon: '➖', text: 'θ = 180° → Wf = −f·s (แรงต้าน)' },
    ],
  },
  {
    id: 'graph',
    label: 'กราฟ F-s & กำลัง',
    aria: 'กราฟระหว่างแรง F กับการกระจัด s แสดงพื้นที่ใต้กราฟเหนือแกนเป็นงานบวก 60 จูล ใต้แกนเป็นงานลบ 10 จูล รวม 50 จูล พร้อมสูตรกำลังและประสิทธิภาพ',
    chips: [
      { icon: '📈', text: 'W = พื้นที่ใต้กราฟ F–s (เหนือ +, ใต้ −)' },
      { icon: '⚡', text: 'P = W/t = F·v (1 hp = 746 W)' },
      { icon: '🛠️', text: 'Eff = (Pout / Pin) × 100% (≤ 100%)' },
    ],
  },
  {
    id: 'energy',
    label: 'อนุรักษ์พลังงาน',
    aria: 'แผนภาพรางลื่นและสปริงแสดงการเปลี่ยนรูปพลังงานศักย์โน้มถ่วง Ep เป็นพลังงานจลน์ Ek และพลังงานศักย์สปริง Es โดยพลังงานกลรวมคงที่',
    chips: [
      { icon: '🔁', text: 'ไร้แรงเสียดทาน: E₁ = E₂ (Ep ↔ Ek ↔ Es)' },
      { icon: '🔥', text: 'มีแรงเสียดทาน: E₁ + Wเพิ่ม − f·s = E₂' },
      { icon: '🧲', text: 'สปริง: x หน่วย m • ΔEs = ½k(x₂² − x₁²)' },
    ],
  },
];

function PhyWorkInfographic({ accent }) {
  const [tab, setTab] = useState(0);
  const main = accent || PAL.violet;
  const active = PHY_WORK_TABS[tab];

  return (
    <div>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">งาน กำลัง และพลังงานกล (Work &amp; Energy)</h3>
          <p className="infographic-sub">W = F·s·cos θ • พื้นที่ใต้กราฟ F–s • E₁ + Wเพิ่ม − f·s = E₂</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="หัวข้อแผนภาพงานและพลังงาน">
        {PHY_WORK_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className={`infographic-tab${tab === i ? ' active' : ''}`}
            onClick={() => setTab(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          viewBox="0 0 600 306"
          className="infographic-svg"
          role="img"
          aria-label={active.aria}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <defs>
            <ArrowMarkers
              prefix="phy-work"
              colors={[
                ['main', main],
                ['blue', PAL.blue],
                ['emerald', PAL.emerald],
                ['amber', PAL.amber],
                ['coral', PAL.coral],
              ]}
            />
            <linearGradient id="phy-work-grad-pos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PAL.emerald} stopOpacity="0.42" />
              <stop offset="100%" stopColor={PAL.emerald} stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="phy-work-grad-neg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PAL.coral} stopOpacity="0.1" />
              <stop offset="100%" stopColor={PAL.coral} stopOpacity="0.44" />
            </linearGradient>
          </defs>

          {tab === 0 && (
            <g>
              {/* Left Radial Compass Card */}
              <Panel x={12} y={12} w={352} h={282} />
              <text x={28} y={35} fill="var(--text)" fontSize="13" fontWeight="700">
                เข็มทิศเครื่องหมายงานตามมุม θ
              </text>
              <PillBadge x={238} y={20} w={110} h={22} fill={main} text="W = F·s·cos θ" fontSize={11} />

              {/* Semicircle sectors centered at (188, 224), R = 132 */}
              <path d="M 188 224 L 320 224 A 132 132 0 0 0 188 92 Z" fill={PAL.emeraldSoft} stroke={PAL.emeraldLine} strokeWidth="1.2" />
              <path d="M 188 224 L 188 92 A 132 132 0 0 0 56 224 Z" fill={PAL.coralSoft} stroke={PAL.coralLine} strokeWidth="1.2" />

              {/* Sector big labels */}
              <text x={256} y={136} textAnchor="middle" fill="var(--text)" fontSize="15" fontWeight="800">W +</text>
              <text x={256} y={153} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">แรงช่วย</text>
              <text x={120} y={136} textAnchor="middle" fill="var(--text)" fontSize="15" fontWeight="800">W −</text>
              <text x={120} y={153} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">แรงต้าน</text>

              {/* Angle 90° right-angle marker */}
              <rect x={188} y={208} width={14} height={14} fill={PAL.amberSoft} stroke={PAL.amber} strokeWidth="1.3" />

              {/* Angle 37° arc */}
              <path d="M 232 224 A 44 44 0 0 0 223 197.5" fill="none" stroke={PAL.emerald} strokeWidth="2" />
              <text x={242} y={211} fill="var(--text)" fontSize="11" fontWeight="700">θ</text>

              {/* Ground track */}
              <line x1={38} y1={240} x2={338} y2={240} stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" />

              {/* Force vectors */}
              <line x1={188} y1={222} x2={188} y2={92} stroke={PAL.amber} strokeWidth="3.2" markerEnd="url(#phy-work-arr-amber)" />
              <line x1={188} y1={222} x2={278} y2={154} stroke={PAL.emerald} strokeWidth="3.2" markerEnd="url(#phy-work-arr-emerald)" />
              <line x1={188} y1={222} x2={68} y2={222} stroke={PAL.coral} strokeWidth="3.2" markerEnd="url(#phy-work-arr-coral)" />

              {/* Displacement arrow s */}
              <line x1={188} y1={264} x2={316} y2={264} stroke={PAL.blue} strokeWidth="3" markerEnd="url(#phy-work-arr-blue)" />
              <text x={252} y={281} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
                การกระจัด s →
              </text>

              {/* Moving object */}
              <rect x={165} y={208} width={46} height={30} rx={8} fill={PAL.blue} />
              <text x={188} y={228} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">m</text>

              {/* Vector badges */}
              <PillBadge x={131} y={62} w={114} h={24} fill={PAL.amber} text="θ = 90° → W = 0" fontSize={11} />
              <PillBadge x={258} y={134} w={94} h={22} fill={PAL.emerald} text="F (0°<θ<90°)" fontSize={11} />
              <PillBadge x={22} y={190} w={88} h={22} fill={PAL.coral} text="f (θ = 180°)" fontSize={11} />
              <text x={100} y={272} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">
                1 J = 1 N·m (สเกลาร์)
              </text>

              {/* Right 3-state cards */}
              <Panel x={376} y={12} w={212} h={74} rx={14} fill={PAL.emeraldSoft} stroke={PAL.emeraldLine} />
              <text x={392} y={35} fill="var(--text)" fontSize="12.5" fontWeight="700">งานบวก (W &gt; 0)</text>
              <text x={392} y={55} fill="var(--text-sub)" fontSize="11.5">cos θ &gt; 0 • แรงไปทางเดียวกับ s</text>
              <text x={392} y={73} fill="var(--text)" fontSize="11" fontWeight="700">θ = 0° สูงสุด: W = +F·s</text>

              <Panel x={376} y={96} w={212} h={74} rx={14} fill={PAL.amberSoft} stroke={PAL.amberLine} />
              <text x={392} y={119} fill="var(--text)" fontSize="12.5" fontWeight="700">งานเป็นศูนย์ (W = 0 J)</text>
              <text x={392} y={139} fill="var(--text-sub)" fontSize="11.5">s = 0, F = 0 หรือ θ = 90°</text>
              <text x={392} y={157} fill="var(--text)" fontSize="11" fontWeight="700">เช่น แบกของเดินราบ, N, F_c</text>

              <Panel x={376} y={180} w={212} h={74} rx={14} fill={PAL.coralSoft} stroke={PAL.coralLine} />
              <text x={392} y={203} fill="var(--text)" fontSize="12.5" fontWeight="700">งานลบ (W &lt; 0)</text>
              <text x={392} y={223} fill="var(--text-sub)" fontSize="11.5">cos θ &lt; 0 • แรงต้านการเคลื่อนที่</text>
              <text x={392} y={241} fill="var(--text)" fontSize="11" fontWeight="700">แรงเสียดทาน: Wf = −f·s</text>

              <Panel x={376} y={262} w={212} h={32} rx={11} fill={PAL.violetSoft} stroke={PAL.violetLine} />
              <text x={482} y={282} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">
                ขึ้นบันไดสูง h → W = mgh ≠ 0!
              </text>
            </g>
          )}

          {tab === 1 && (
            <g>
              {/* Left F-s Graph Card (matches pw-1 worked example: +60 - 10 = +50 J) */}
              <Panel x={12} y={12} w={366} h={282} />
              <text x={28} y={35} fill="var(--text)" fontSize="13" fontWeight="700">
                กราฟ F–s (งาน = พื้นที่ใต้กราฟ)
              </text>
              <PillBadge x={252} y={20} w={112} h={22} fill={PAL.emerald} text="Wรวม = +50 J" fontSize={11.5} />

              {/* Subtle grid */}
              {[78, 128, 228].map((gy) => (
                <line key={gy} x1={60} y1={gy} x2={352} y2={gy} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
              ))}
              {[108, 156, 204, 252, 300, 348].map((gx) => (
                <line key={gx} x1={gx} y1={66} x2={gx} y2={234} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
              ))}

              {/* Shaded areas */}
              <polygon points="60,178 108,78 204,78 252,178" fill="url(#phy-work-grad-pos)" stroke={PAL.emerald} strokeWidth="2.6" strokeLinejoin="round" />
              <polygon points="252,178 300,228 348,178" fill="url(#phy-work-grad-neg)" stroke={PAL.coral} strokeWidth="2.6" strokeLinejoin="round" />

              {/* Axes */}
              <line x1={60} y1={242} x2={60} y2={54} stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#phy-work-arr-blue)" />
              <line x1={54} y1={178} x2={364} y2={178} stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#phy-work-arr-blue)" />

              {/* Axis labels */}
              <text x={48} y={62} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">F (N)</text>
              <text x={52} y={82} textAnchor="end" fill="var(--text-sub)" fontSize="11">+10</text>
              <text x={52} y={132} textAnchor="end" fill="var(--text-sub)" fontSize="11">+5</text>
              <text x={52} y={182} textAnchor="end" fill="var(--text-sub)" fontSize="11">0</text>
              <text x={52} y={232} textAnchor="end" fill="var(--text-sub)" fontSize="11">−5</text>

              <text x={60} y={196} textAnchor="middle" fill="var(--text-sub)" fontSize="11">0</text>
              <text x={108} y={196} textAnchor="middle" fill="var(--text-sub)" fontSize="11">2</text>
              <text x={204} y={196} textAnchor="middle" fill="var(--text-sub)" fontSize="11">6</text>
              <text x={252} y={168} textAnchor="middle" fill="var(--text-sub)" fontSize="11">8</text>
              <text x={348} y={168} textAnchor="middle" fill="var(--text-sub)" fontSize="11">12</text>
              <text x={356} y={196} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">s (m)</text>

              {/* Area labels */}
              <text x={156} y={126} textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="800">W₁ = +60 J</text>
              <text x={156} y={145} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">½ × (8 + 4) × 10</text>

              <text x={300} y={199} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="800">−10 J</text>
              <text x={300} y={244} textAnchor="middle" fill="var(--text-sub)" fontSize="11">½ × 4 × (−5)</text>

              <Panel x={28} y={254} w={334} h={28} rx={10} fill={PAL.blueSoft} stroke={PAL.blueLine} />
              <text x={195} y={272} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">
                เหนือแกน (+)  +  ใต้แกน (−)  =  60 + (−10) = +50 J
              </text>

              {/* Right Power & Efficiency Card */}
              <Panel x={390} y={12} w={198} h={282} />
              <text x={406} y={35} fill="var(--text)" fontSize="13" fontWeight="700">
                กำลัง &amp; ประสิทธิภาพ
              </text>

              <Panel x={404} y={48} w={170} h={68} rx={12} fill={PAL.violetSoft} stroke={PAL.violetLine} />
              <text x={489} y={72} textAnchor="middle" fill="var(--text)" fontSize="13.5" fontWeight="800">
                P = W / t = F·v
              </text>
              <text x={489} y={92} textAnchor="middle" fill="var(--text-sub)" fontSize="11">หน่วยวัตต์ (1 W = 1 J/s)</text>
              <text x={489} y={108} textAnchor="middle" fill="var(--text-sub)" fontSize="11">1 kW=1,000 W • 1 hp=746 W</text>

              {/* Efficiency flow bars */}
              <text x={404} y={140} fill="var(--text)" fontSize="12" fontWeight="700">ประสิทธิภาพ (Eff)</text>
              <text x={404} y={158} fill="var(--text-sub)" fontSize="11">Pin (ให้เข้า 100%)</text>
              <rect x={404} y={164} width={170} height={18} rx={9} fill={PAL.blue} />
              <text x={489} y={177} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">Pin = 100%</text>

              <text x={404} y={200} fill="var(--text-sub)" fontSize="11">ได้จริง + สูญเสีย (ความร้อน)</text>
              <rect x={404} y={206} width={128} height={18} rx={9} fill={PAL.emerald} />
              <text x={468} y={219} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">Pout 75%</text>
              <rect x={536} y={206} width={38} height={18} rx={9} fill={PAL.coral} />
              <text x={555} y={219} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">25%</text>

              <PillBadge x={404} y={234} w={170} h={24} fill={PAL.emeraldSoft} stroke={PAL.emeraldLine} text="Eff = (Pout/Pin) × 100%" textColor="var(--text)" fontSize={11} />
              <text x={489} y={276} textAnchor="middle" fill="var(--text-sub)" fontSize="11">
                ⚠ แปลงนาที × 60 → วินาที!
              </text>
            </g>
          )}

          {tab === 2 && (
            <g>
              {/* Top Track Card: roller coaster curve into spring */}
              <Panel x={12} y={12} w={576} h={146} />
              <text x={28} y={33} fill="var(--text)" fontSize="13" fontWeight="700">
                เปลี่ยนรูปพลังงานบนรางลื่น &amp; สปริง (Ep ↔ Ek ↔ Es)
              </text>
              <PillBadge x={414} y={17} w={160} h={22} fill={PAL.emerald} text="v ที่พื้น = √(2gh)" fontSize={11.5} />

              {/* Reference level h = 0 */}
              <line x1={38} y1={132} x2={556} y2={132} stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="5 4" />
              <text x={42} y={148} fill="var(--text-sub)" fontSize="11" fontWeight="600">ระดับอ้างอิง h = 0</text>

              {/* Smooth curved ramp + flat run */}
              <path
                d="M 52 58 L 88 58 C 148 58, 178 132, 260 132 L 538 132"
                fill="none"
                stroke={main}
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Height h dashed bracket */}
              <line x1={68} y1={58} x2={68} y2={132} stroke={PAL.amber} strokeWidth="1.6" strokeDasharray="3 3" />
              <text x={56} y={99} textAnchor="end" fill="var(--text)" fontSize="12" fontWeight="700">h</text>

              {/* Ball A (top, v=0) */}
              <circle cx={88} cy={46} r={11} fill={PAL.amber} stroke="#ffffff" strokeWidth="2" />
              <text x={88} y={50} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">A</text>
              <text x={128} y={50} fill="var(--text-sub)" fontSize="11" fontWeight="700">v = 0</text>

              {/* Mid-height M (h/2, Ep=Ek) */}
              <circle cx={158} cy={90} r={9.5} fill={PAL.emerald} stroke="#ffffff" strokeWidth="1.8" />
              <text x={158} y={94} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">M</text>
              <text x={182} y={84} fill="var(--text-sub)" fontSize="11" fontWeight="600">h/2</text>

              {/* Ball B (bottom, v max) */}
              <circle cx={298} cy={120} r={11} fill={PAL.blue} stroke="#ffffff" strokeWidth="2" />
              <text x={298} y={124} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">B</text>
              <line x1={314} y1={120} x2={354} y2={120} stroke={PAL.blue} strokeWidth="2.6" markerEnd="url(#phy-work-arr-blue)" />
              <text x={334} y={108} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">v max</text>

              {/* Wall + coiled spring + Ball C (compressed x) */}
              <rect x={534} y={84} width={14} height={54} rx={3} fill="var(--text-muted)" opacity="0.6" />
              <path
                d="M 464 120 L 474 108 L 484 132 L 494 108 L 504 132 L 514 108 L 524 132 L 534 120"
                fill="none"
                stroke={main}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <circle cx={452} cy={120} r={11} fill={main} stroke="#ffffff" strokeWidth="2" />
              <text x={452} y={124} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">C</text>
              <line x1={452} y1={84} x2={528} y2={84} stroke={main} strokeWidth="1.6" strokeDasharray="3 2" markerStart="url(#phy-work-arr-main)" />
              <text x={490} y={76} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">หด x (v = 0)</text>

              {/* Bottom left: Energy Bar Charts */}
              <Panel x={12} y={168} w={374} h={126} />
              <line x1={32} y1={194} x2={366} y2={194} stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 3" />
              <text x={364} y={187} textAnchor="end" fill="var(--text-sub)" fontSize="11" fontWeight="700">Eรวม คงที่</text>

              {/* 4 bars (total height 54px: y=194..248) */}
              {/* A */}
              <rect x={48} y={194} width={44} height={54} rx={8} fill={PAL.amber} />
              <text x={70} y={225} textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">Ep</text>
              <text x={70} y={266} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">A (h)</text>
              <text x={70} y={282} textAnchor="middle" fill="var(--text-sub)" fontSize="11">mgh</text>

              {/* M (50/50) */}
              <rect x={134} y={194} width={44} height={27} rx={6} fill={PAL.amber} />
              <text x={156} y={211} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">Ep</text>
              <rect x={134} y={221} width={44} height={27} rx={6} fill={PAL.blue} />
              <text x={156} y={238} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">Ek</text>
              <text x={156} y={266} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">M (h/2)</text>
              <text x={156} y={282} textAnchor="middle" fill="var(--text-sub)" fontSize="11">Ep = Ek</text>

              {/* B */}
              <rect x={220} y={194} width={44} height={54} rx={8} fill={PAL.blue} />
              <text x={242} y={225} textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">Ek</text>
              <text x={242} y={266} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">B (พื้น)</text>
              <text x={242} y={282} textAnchor="middle" fill="var(--text-sub)" fontSize="11">½mv²</text>

              {/* C */}
              <rect x={306} y={194} width={44} height={54} rx={8} fill={main} />
              <text x={328} y={225} textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">Es</text>
              <text x={328} y={266} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">C (สปริง)</text>
              <text x={328} y={282} textAnchor="middle" fill="var(--text-sub)" fontSize="11">½kx²</text>

              {/* Bottom right: General conservation formula with friction */}
              <Panel x={396} y={168} w={192} h={126} fill={PAL.violetSoft} stroke={PAL.violetLine} />
              <text x={410} y={191} fill="var(--text)" fontSize="12" fontWeight="700">กรณีมีแรงเสียดทาน/แรงดึง</text>
              <PillBadge x={410} y={201} w={164} h={24} fill={main} text="E₁ + Wเพิ่ม − f·s = E₂" fontSize={11.5} />
              <text x={410} y={244} fill="var(--text-sub)" fontSize="11">• f·s ใช้ระยะตามแนวเอียง (L)</text>
              <text x={410} y={261} fill="var(--text-sub)" fontSize="11">• mgh ใช้ความสูงแนวดิ่ง (h)</text>
              <text x={410} y={279} fill="var(--text)" fontSize="11" fontWeight="700">• สปริง: ½k(x₂² − x₁²)</text>
            </g>
          )}
        </svg>
      </div>

      <div className="infographic-callout">
        {active.chips.map((c) => (
          <span key={c.text} className="infographic-callout-chip">
            <span aria-hidden="true">{c.icon}</span>
            <span>{c.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   3. โมเมนตัมและการชน (phy-mom)
   ========================================================= */
const PHY_MOM_TABS = [
  {
    id: 'impulse',
    label: 'การดล & กราฟ F-t',
    aria: 'กราฟแรง F กับเวลา t เปรียบเทียบแรงกระแทกสั้นสูงกับถุงลมนิรภัยที่ยืดเวลาเพื่อลดแรงดล พร้อมภาพลูกบอลเด้งสะท้อนกลับ',
    chips: [
      { icon: '📊', text: 'I = Δp = Fเฉลี่ย·Δt = พื้นที่ใต้กราฟ F–t' },
      { icon: '↩️', text: 'เด้งกลับแนวเดิม: |Δp| = m(|v| + |u|)' },
      { icon: '🛡️', text: 'ยืด Δt นานขึ้น → แรงดล F ลดลง!' },
    ],
  },
  {
    id: 'collision',
    label: 'ชนยืดหยุ่น vs ไม่ยืดหยุ่น',
    aria: 'ตารางเปรียบเทียบเวกเตอร์ก่อนและหลังการชนทั้ง 3 แบบ: ยืดหยุ่น e=1 ไม่ยืดหยุ่นทั่วไป และชนติดกัน e=0 พร้อมลูกตุ้มขีปนาวุธ',
    chips: [
      { icon: '🟢', text: 'ยืดหยุ่น (e=1): อนุรักษ์ p, Ek • u₁+v₁ = u₂+v₂' },
      { icon: '🔴', text: 'ติดกัน (e=0): m₁u₁+m₂u₂ = (m₁+m₂)v' },
      { icon: '🎯', text: 'มวลเท่ากันชนยืดหยุ่น → แลกความเร็วกัน!' },
    ],
  },
  {
    id: 'recoil',
    label: 'ดีดตัวแยก',
    aria: 'แผนภาพการระเบิดหรือดีดตัวแยกจากหยุดนิ่ง แสดง m1|v1| เท่ากับ m2|v2| มวลน้อยได้ความเร็วและพลังงานจลน์มากกว่า',
    chips: [
      { icon: '💥', text: 'จากหยุดนิ่ง: m₁|v₁| = m₂|v₂| (สวนทาง)' },
      { icon: '⚖️', text: 'ส่วนแบ่งพลังงาน: Ek₁ / Ek₂ = m₂ / m₁' },
      { icon: '⚠️', text: 'กำลังวิ่งแล้วระเบิด → ใช้ (m₁+m₂)u ฝั่งซ้าย!' },
    ],
  },
];

function PhyMomInfographic({ accent }) {
  const [tab, setTab] = useState(0);
  const main = accent || PAL.violet;
  const active = PHY_MOM_TABS[tab];

  return (
    <div>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">โมเมนตัม การดล และการชน (Momentum)</h3>
          <p className="infographic-sub">p = mv • I = Δp = F·Δt • Σpก่อน = Σpหลัง • Ek = p²/(2m)</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="หัวข้อแผนภาพโมเมนตัมและการชน">
        {PHY_MOM_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className={`infographic-tab${tab === i ? ' active' : ''}`}
            onClick={() => setTab(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          viewBox="0 0 600 306"
          className="infographic-svg"
          role="img"
          aria-label={active.aria}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <defs>
            <ArrowMarkers
              prefix="phy-mom"
              colors={[
                ['main', main],
                ['blue', PAL.blue],
                ['emerald', PAL.emerald],
                ['amber', PAL.amber],
                ['coral', PAL.coral],
              ]}
            />
            <linearGradient id="phy-mom-grad-hard" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PAL.coral} stopOpacity="0.45" />
              <stop offset="100%" stopColor={PAL.coral} stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="phy-mom-grad-soft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PAL.emerald} stopOpacity="0.42" />
              <stop offset="100%" stopColor={PAL.emerald} stopOpacity="0.08" />
            </linearGradient>
            <pattern id="phy-mom-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="var(--text-muted)" strokeWidth="1.6" opacity="0.45" />
            </pattern>
          </defs>

          {tab === 0 && (
            <g>
              {/* Left: F-t curve comparing hard vs airbag */}
              <Panel x={12} y={12} w={346} h={282} />
              <text x={28} y={35} fill="var(--text)" fontSize="13" fontWeight="700">
                กราฟ F–t: พื้นที่เท่ากัน = การดล I เท่ากัน
              </text>
              <text x={28} y={53} fill="var(--text-sub)" fontSize="11">
                ยืดเวลาสัมผัส Δt → ลดแรงกระแทกเฉลี่ย F
              </text>

              {/* Axes */}
              <line x1={50} y1={226} x2={342} y2={226} stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#phy-mom-arr-blue)" />
              <line x1={50} y1={226} x2={50} y2={66} stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#phy-mom-arr-blue)" />
              <text x={42} y={76} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">F</text>
              <text x={338} y={244} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">t (s)</text>

              {/* Hard impact tall narrow curve (area ~ base 84 * h 140) */}
              <path
                d="M 74 226 C 94 226 100 84 116 84 C 132 84 138 226 158 226 Z"
                fill="url(#phy-mom-grad-hard)"
                stroke={PAL.coral}
                strokeWidth="2.8"
              />
              {/* Soft cushioned curve (wider 3x, lower ~3x) */}
              <path
                d="M 74 226 C 118 226 142 174 202 174 C 262 174 286 226 326 226 Z"
                fill="url(#phy-mom-grad-soft)"
                stroke={PAL.emerald}
                strokeWidth="2.8"
              />

              {/* Annotations */}
              <PillBadge x={144} y={78} w={132} h={24} fill={PAL.coral} text="กระแทกตรง: F สูงมาก!" fontSize={11} />
              <line x1={124} y1={90} x2={144} y2={90} stroke={PAL.coral} strokeWidth="1.5" strokeDasharray="3 2" />

              <PillBadge x={182} y={136} w={154} h={24} fill={PAL.emerald} text="ถุงลม/เบาะ: F ต่ำลงมาก" fontSize={11} />
              <line x1={212} y1={160} x2={208} y2={174} stroke={PAL.emerald} strokeWidth="1.5" strokeDasharray="3 2" />

              {/* Δt brackets */}
              <line x1={74} y1={240} x2={158} y2={240} stroke={PAL.coral} strokeWidth="2" markerStart="url(#phy-mom-arr-coral)" markerEnd="url(#phy-mom-arr-coral)" />
              <text x={116} y={256} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">Δt₁ (สั้น)</text>

              <line x1={74} y1={266} x2={326} y2={266} stroke={PAL.emerald} strokeWidth="2" markerStart="url(#phy-mom-arr-emerald)" markerEnd="url(#phy-mom-arr-emerald)" />
              <text x={200} y={283} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">Δt₂ (ยาวกว่า → พื้นที่เท่าเดิม)</text>

              {/* Right: Wall bounce example (pm-2 worked example) */}
              <Panel x={370} y={12} w={218} h={282} />
              <text x={386} y={35} fill="var(--text)" fontSize="13" fontWeight="700">
                ชนกำแพงแล้วเด้งกลับ
              </text>
              <text x={386} y={53} fill="var(--text-sub)" fontSize="11">
                กำหนดขวา (+) ซ้าย (−) ก่อนเสมอ!
              </text>

              {/* Left hatched wall */}
              <rect x={388} y={68} width={16} height={92} rx={3} fill="url(#phy-mom-hatch)" stroke="var(--text-muted)" strokeWidth="1.4" />
              <line x1={404} y1={68} x2={404} y2={160} stroke="var(--text-muted)" strokeWidth="2" />

              {/* Incoming ball moving left (u = -15) */}
              <circle cx={434} cy={92} r={12} fill={PAL.coral} stroke="#ffffff" strokeWidth="1.8" />
              <text x={434} y={96} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">m</text>
              <line x1={504} y1={92} x2={450} y2={92} stroke={PAL.coral} strokeWidth="3" markerEnd="url(#phy-mom-arr-coral)" />
              <text x={510} y={87} fill="var(--text)" fontSize="11" fontWeight="700">ก่อน</text>
              <text x={510} y={102} fill="var(--text-sub)" fontSize="11">u = −15 m/s</text>

              {/* Rebounding ball moving right (v = +25) */}
              <circle cx={434} cy={136} r={12} fill={PAL.emerald} stroke="#ffffff" strokeWidth="1.8" />
              <text x={434} y={140} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">m</text>
              <line x1={448} y1={136} x2={526} y2={136} stroke={PAL.emerald} strokeWidth="3" markerEnd="url(#phy-mom-arr-emerald)" />
              <text x={488} y={156} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">หลัง: v = +25 m/s</text>

              {/* Formula box */}
              <Panel x={384} y={172} w={190} h={76} rx={12} fill={PAL.violetSoft} stroke={PAL.violetLine} />
              <text x={479} y={194} textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="800">
                |Δp| = m(|v| + |u|)
              </text>
              <text x={479} y={214} textAnchor="middle" fill="var(--text-sub)" fontSize="11">
                เช่น 0.2 × [25 − (−15)] = 8 N·s
              </text>
              <text x={479} y={233} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">
                ⚠ ห้ามเอา |v| − |u| เด็ดขาด!
              </text>

              <PillBadge x={384} y={256} w={190} h={24} fill={PAL.blueSoft} stroke={PAL.blueLine} text="F–t → การดล I ≠ F–s → งาน W" textColor="var(--text)" fontSize={11} />
            </g>
          )}

          {tab === 1 && (
            <g>
              {/* Row 1: Elastic e = 1 */}
              <Panel x={12} y={12} w={576} h={74} rx={14} fill={PAL.emeraldSoft} stroke={PAL.emeraldLine} />
              <PillBadge x={24} y={24} w={122} h={24} fill={PAL.emerald} text="ยืดหยุ่น (e = 1)" fontSize={11.5} />
              <text x={24} y={66} fill="var(--text)" fontSize="11" fontWeight="700">Σp คงที่ • ΣEk คงที่</text>

              {/* Before -> After spheres */}
              <text x={182} y={28} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">ก่อนชน</text>
              <circle cx={166} cy={52} r={12} fill={PAL.blue} />
              <text x={166} y={56} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">1</text>
              <line x1={180} y1={52} x2={208} y2={52} stroke={PAL.blue} strokeWidth="2.6" markerEnd="url(#phy-mom-arr-blue)" />
              <circle cx={224} cy={52} r={12} fill={main} />
              <text x={224} y={56} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">2</text>

              <line x1={254} y1={24} x2={254} y2={74} stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x={326} y={28} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">หลังชน (m₁=m₂ → แลก v)</text>
              <circle cx={278} cy={52} r={12} fill={PAL.blue} />
              <text x={278} y={56} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">1</text>
              <text x={278} y={76} textAnchor="middle" fill="var(--text-sub)" fontSize="11">v₁=0</text>
              <circle cx={322} cy={52} r={12} fill={main} />
              <text x={322} y={56} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">2</text>
              <line x1={336} y1={52} x2={370} y2={52} stroke={main} strokeWidth="2.6" markerEnd="url(#phy-mom-arr-main)" />

              <Panel x={392} y={23} w={184} h={52} rx={11} fill="var(--glass-soft-bg)" stroke={PAL.emeraldLine} />
              <text x={484} y={45} textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="800">u₁ + v₁ = u₂ + v₂</text>
              <text x={484} y={64} textAnchor="middle" fill="var(--text-sub)" fontSize="11">สูตรลัด 1 มิติ ไม่ต้องยกกำลังสอง</text>

              {/* Row 2: Partially Inelastic 0 < e < 1 */}
              <Panel x={12} y={94} w={576} h={74} rx={14} fill={PAL.amberSoft} stroke={PAL.amberLine} />
              <PillBadge x={24} y={106} w={132} h={24} fill={PAL.amber} text="ไม่ยืดหยุ่น (0<e<1)" fontSize={11} />
              <text x={24} y={148} fill="var(--text)" fontSize="11" fontWeight="700">Σp คงที่ • Ek ลดลง</text>

              <circle cx={166} cy={134} r={12} fill={PAL.blue} />
              <text x={166} y={138} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">1</text>
              <line x1={180} y1={134} x2={208} y2={134} stroke={PAL.blue} strokeWidth="2.6" markerEnd="url(#phy-mom-arr-blue)" />
              <circle cx={224} cy={134} r={12} fill={main} />
              <text x={224} y={138} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">2</text>

              <line x1={254} y1={106} x2={254} y2={156} stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x={320} y={112} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">เสียเป็นเสียง/ความร้อน</text>
              <circle cx={278} cy={136} r={12} fill={PAL.blue} />
              <text x={278} y={140} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">1</text>
              <line x1={292} y1={136} x2={306} y2={136} stroke={PAL.blue} strokeWidth="2.2" markerEnd="url(#phy-mom-arr-blue)" />
              <circle cx={332} cy={136} r={12} fill={main} />
              <text x={332} y={140} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">2</text>
              <line x1={346} y1={136} x2={368} y2={136} stroke={main} strokeWidth="2.2" markerEnd="url(#phy-mom-arr-main)" />

              <Panel x={392} y={105} w={184} h={52} rx={11} fill="var(--glass-soft-bg)" stroke={PAL.amberLine} />
              <text x={484} y={127} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="800">e = (v₂ − v₁)/(u₁ − u₂)</text>
              <text x={484} y={146} textAnchor="middle" fill="var(--text-sub)" fontSize="11">เด้งแยก แต่ Ekหลัง &lt; Ekก่อน</text>

              {/* Row 3: Perfectly Inelastic e = 0 (stick together) */}
              <Panel x={12} y={176} w={576} h={74} rx={14} fill={PAL.coralSoft} stroke={PAL.coralLine} />
              <PillBadge x={24} y={188} w={132} h={24} fill={PAL.coral} text="ติดกันไป (e = 0)" fontSize={11.5} />
              <text x={24} y={230} fill="var(--text)" fontSize="11" fontWeight="700">Σp คงที่ • เสีย Ek มากสุด</text>

              <circle cx={166} cy={216} r={12} fill={PAL.blue} />
              <text x={166} y={220} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">1</text>
              <line x1={180} y1={216} x2={208} y2={216} stroke={PAL.blue} strokeWidth="2.6" markerEnd="url(#phy-mom-arr-blue)" />
              <circle cx={224} cy={216} r={12} fill={main} />
              <text x={224} y={220} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">2</text>

              <line x1={254} y1={188} x2={254} y2={238} stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x={320} y={194} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">ความเร็วร่วม v เดียวกัน</text>
              <rect x={282} y={202} width={52} height={28} rx={12} fill={PAL.coral} opacity="0.92" />
              <text x={308} y={220} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">1 + 2</text>
              <line x1={336} y1={216} x2={372} y2={216} stroke={PAL.coral} strokeWidth="2.8" markerEnd="url(#phy-mom-arr-coral)" />
              <text x={354} y={208} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">v</text>

              <Panel x={392} y={187} w={184} h={52} rx={11} fill="var(--glass-soft-bg)" stroke={PAL.coralLine} />
              <text x={484} y={209} textAnchor="middle" fill="var(--text)" fontSize="11.2" fontWeight="800">m₁u₁+m₂u₂ = (m₁+m₂)v</text>
              <text x={484} y={228} textAnchor="middle" fill="var(--text-sub)" fontSize="11">เสีย ΔEk = Ekก่อน − Ekหลัง</text>

              {/* Bottom Ballistic Pendulum strip */}
              <Panel x={12} y={258} w={576} h={36} rx={12} fill={PAL.violetSoft} stroke={PAL.violetLine} />
              <text x={24} y={281} fill="var(--text)" fontSize="11.5" fontWeight="700">
                ลูกตุ้มขีปนาวุธ:
              </text>
              <PillBadge x={112} y={265} w={204} h={22} fill={main} text="1) ฝังตัว → อนุรักษ์ p: mu=(m+M)v" fontSize={11} />
              <text x={326} y={280} textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="800">→</text>
              <PillBadge x={336} y={265} w={240} h={22} fill={PAL.blue} text="2) แกว่งขึ้น → อนุรักษ์ E: h = v²/(2g)" fontSize={11} />
            </g>
          )}

          {tab === 2 && (
            <g>
              {/* Top hero recoil/explosion panel */}
              <Panel x={12} y={12} w={576} h={164} />
              <text x={28} y={35} fill="var(--text)" fontSize="13" fontWeight="700">
                ดีดตัวแยก / ระเบิดจากหยุดนิ่ง (u = 0 → Σpก่อน = 0)
              </text>
              <PillBadge x={370} y={19} w={204} h={22} fill={PAL.amberSoft} stroke={PAL.amberLine} text="Ek หลัง > Ek ก่อน (ไม่อนุรักษ์ Ek)" textColor="var(--text)" fontSize={11} />

              {/* Central explosion starburst */}
              <path
                d="M 278 76 L 284 92 L 302 88 L 290 100 L 304 112 L 285 109 L 278 124 L 271 109 L 252 112 L 266 100 L 254 88 L 272 92 Z"
                fill={PAL.amberSoft}
                stroke={PAL.amber}
                strokeWidth="1.8"
              />
              <text x={278} y={104} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">💥</text>

              {/* Left small fast mass m1 */}
              <circle cx={216} cy={100} r={19} fill={PAL.coral} stroke="#ffffff" strokeWidth="2" />
              <text x={216} y={98} textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">m₁</text>
              <text x={216} y={112} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">2 kg</text>
              <line x1={194} y1={100} x2={72} y2={100} stroke={PAL.coral} strokeWidth="4" markerEnd="url(#phy-mom-arr-coral)" />
              <text x={130} y={86} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">v₁ เร็ว 3 เท่า</text>
              <text x={130} y={122} textAnchor="middle" fill="var(--text-sub)" fontSize="11">|p₁| = m₁|v₁|</text>

              {/* Right heavy slow mass m2 */}
              <circle cx={354} cy={100} r={30} fill={PAL.blue} stroke="#ffffff" strokeWidth="2" />
              <text x={354} y={97} textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800">m₂</text>
              <text x={354} y={114} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">6 kg</text>
              <line x1={386} y1={100} x2={434} y2={100} stroke={PAL.blue} strokeWidth="4" markerEnd="url(#phy-mom-arr-blue)" />
              <text x={496} y={96} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">v₂ ช้ากว่า</text>
              <text x={496} y={114} textAnchor="middle" fill="var(--text-sub)" fontSize="11">|p₂| = m₂|v₂|</text>

              {/* Equality pill */}
              <PillBadge x={154} y={140} w={292} h={24} fill={main} text="m₁|v₁| = m₂|v₂|   (ขนาดเท่ากัน • ทิศสวนทาง)" fontSize={11.5} />

              {/* Bottom left: KE split bar chart */}
              <Panel x={12} y={186} w={314} h={108} />
              <text x={28} y={208} fill="var(--text)" fontSize="12.5" fontWeight="700">
                ส่วนแบ่งพลังงานจลน์: Ek₁ / Ek₂ = m₂ / m₁
              </text>
              <text x={28} y={224} fill="var(--text-sub)" fontSize="11">
                เพราะ |p| เท่ากัน และ Ek = p²/(2m) → มวลน้อยได้ Ek มาก!
              </text>

              <text x={28} y={248} fill="var(--text)" fontSize="11" fontWeight="700">m₁ (2 kg)</text>
              <rect x={92} y={235} width={166} height={19} rx={9.5} fill={PAL.coral} />
              <text x={175} y={248} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">Ek₁ = 75%</text>

              <text x={28} y={276} fill="var(--text)" fontSize="11" fontWeight="700">m₂ (6 kg)</text>
              <rect x={92} y={263} width={66} height={19} rx={9.5} fill={PAL.blue} />
              <text x={125} y={276} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">25%</text>
              <text x={168} y={277} fill="var(--text-sub)" fontSize="11">(3 : 1)</text>

              {/* Bottom right: Moving explosion warning */}
              <Panel x={338} y={186} w={250} h={108} fill={PAL.violetSoft} stroke={PAL.violetLine} />
              <text x={354} y={208} fill="var(--text)" fontSize="12.5" fontWeight="700">
                กำลังเคลื่อนที่แล้วระเบิด?
              </text>
              <PillBadge x={354} y={219} w={218} h={24} fill={main} text="(m₁ + m₂)u = m₁v₁ + m₂v₂" fontSize={11.5} />
              <text x={354} y={262} fill="var(--text)" fontSize="11" fontWeight="700">
                ⚠ อย่าเผลอตั้ง Σpก่อน = 0!
              </text>
              <text x={354} y={279} fill="var(--text-sub)" fontSize="11">
                ชิ้นที่กระเด็นย้อนทิศต้องใส่เครื่องหมาย (−)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="infographic-callout">
        {active.chips.map((c) => (
          <span key={c.text} className="infographic-callout-chip">
            <span aria-hidden="true">{c.icon}</span>
            <span>{c.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   4. การเคลื่อนที่แนวโค้ง: โพรเจกไทล์ & วงกลม (phy-proj)
   ========================================================= */
const PHY_PROJ_TABS = [
  {
    id: 'projectile',
    label: 'โพรเจกไทล์',
    aria: 'วิถีพาราโบลาของโพรเจกไทล์ แสดง vx คงที่ตลอดทาง vy เป็น 0 ที่จุดสูงสุดแต่ยังมีความเร่ง g ทิศลง มุม 45 องศาตกไกลสุด และมุมคู่ 30 กับ 60 องศาตกที่เดียวกัน',
    chips: [
      { icon: '➡️', text: 'แกน X: aₓ = 0, vₓ = u cos θ คงที่' },
      { icon: '⬇️', text: 'จุดสูงสุด: vᵧ = 0, v = u cos θ, a = g ลง!' },
      { icon: '🎯', text: '45° ไกลสุด (R_max = u²/g) • tan θ = 4H/R' },
    ],
  },
  {
    id: 'circle',
    label: 'วงกลมสม่ำเสมอ',
    aria: 'แผนภาพการเคลื่อนที่แบบวงกลมสม่ำเสมอ แสดงความเร็ว v ตามเส้นสัมผัสตั้งฉาก 90 องศากับความเร่งและแรงสู่ศูนย์กลาง ac และ Fc',
    chips: [
      { icon: '🔄', text: 'ω = 2πf = 2π/T  •  v = ωr (rpm÷60 = Hz)' },
      { icon: '🎯', text: 'a_c = v²/r = ω²r  •  F_c = mv²/r = mω²r' },
      { icon: '0️⃣', text: 'F_c ⊥ v ตลอดเวลา ⇒ งานของ F_c = 0 J' },
    ],
  },
  {
    id: 'vertical-banked',
    label: 'แนวดิ่ง & โค้งยกเอียง',
    aria: 'แผนภาพเปรียบเทียบวงกลมแนวดิ่งจุดบนสุด T+mg=mv²/r กับจุดล่างสุด T-mg=mv²/r และถนนโค้งยกเอียง tanθ = v²/(rg)',
    chips: [
      { icon: '⬆️', text: 'บนสุด: Tบน + mg = mv²/r (v_min = √gr)' },
      { icon: '⬇️', text: 'ล่างสุด: Tล่าง − mg = mv²/r (ตึงมากสุด!)' },
      { icon: '🛣️', text: 'โค้งเอียง/ลูกตุ้มกรวย: tan θ = v²/(rg)' },
    ],
  },
];

function PhyProjInfographic({ accent }) {
  const [tab, setTab] = useState(0);
  const main = accent || PAL.violet;
  const active = PHY_PROJ_TABS[tab];

  return (
    <div>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">โพรเจกไทล์ &amp; วงกลม (Curved Motion)</h3>
          <p className="infographic-sub">แยกแกน X–Y • มุมยิง 45° ไกลสุด • F_c = mv²/r • tan θ = v²/(rg)</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="หัวข้อแผนภาพการเคลื่อนที่แนวโค้ง">
        {PHY_PROJ_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className={`infographic-tab${tab === i ? ' active' : ''}`}
            onClick={() => setTab(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          viewBox="0 0 600 306"
          className="infographic-svg"
          role="img"
          aria-label={active.aria}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <defs>
            <ArrowMarkers
              prefix="phy-proj"
              colors={[
                ['main', main],
                ['blue', PAL.blue],
                ['emerald', PAL.emerald],
                ['amber', PAL.amber],
                ['coral', PAL.coral],
              ]}
            />
            <linearGradient id="phy-proj-grad-arc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={PAL.blue} />
              <stop offset="50%" stopColor={main} />
              <stop offset="100%" stopColor={PAL.coral} />
            </linearGradient>
          </defs>

          {tab === 0 && (
            <g>
              {/* Top hero parabola canvas */}
              <Panel x={12} y={12} w={576} h={218} />
              <text x={28} y={33} fill="var(--text)" fontSize="13" fontWeight="700">
                วิถีพาราโบลา: vₓ คงที่ • จุดสูงสุด vᵧ = 0 แต่ a = g ↓
              </text>

              {/* Ground line */}
              <line x1={30} y1={198} x2={456} y2={198} stroke="var(--text-muted)" strokeWidth="2" />

              {/* Exact physics trajectories for u²/g = 380 px starting at x=54, y=198 */}
              {/* 60°: R = 329 (x=383), H = 142.5 (y=55.5), cpY = -87 */}
              <path
                d="M 54 198 Q 218.5 -87 383 198"
                fill="none"
                stroke={PAL.emerald}
                strokeWidth="1.8"
                strokeDasharray="5 4"
                opacity="0.72"
              />
              {/* 30°: R = 329 (x=383), H = 47.5 (y=150.5), cpY = 103 */}
              <path
                d="M 54 198 Q 218.5 103 383 198"
                fill="none"
                stroke={PAL.amber}
                strokeWidth="1.8"
                strokeDasharray="5 4"
                opacity="0.82"
              />
              {/* 45° hero: R_max = 380 (x=434), H = 95 (y=103), cpY = 8 */}
              <path
                d="M 54 198 Q 244 8 434 198"
                fill="none"
                stroke="url(#phy-proj-grad-arc)"
                strokeWidth="3.6"
                strokeLinecap="round"
              />

              {/* Peak height H line */}
              <line x1={244} y1={103} x2={244} y2={198} stroke={main} strokeWidth="1.4" strokeDasharray="3 3" opacity="0.75" />
              <text x={236} y={154} textAnchor="end" fill="var(--text)" fontSize="11.5" fontWeight="700">H</text>

              {/* Range R arrows */}
              <line x1={54} y1={214} x2={434} y2={214} stroke={main} strokeWidth="1.8" markerStart="url(#phy-proj-arr-main)" markerEnd="url(#phy-proj-arr-main)" />
              <text x={244} y={211} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">
                R_max (45°) = u²/g
              </text>

              {/* Points & constant vx + changing vy along 45° parabola */}
              {/* Start t=0: (54, 198) */}
              <line x1={54} y1={198} x2={96} y2={198} stroke={PAL.blue} strokeWidth="2.4" markerEnd="url(#phy-proj-arr-blue)" />
              <line x1={54} y1={198} x2={54} y2={156} stroke={PAL.amber} strokeWidth="2.4" markerEnd="url(#phy-proj-arr-amber)" />
              <circle cx={54} cy={198} r={5} fill={main} />
              <text x={36} y={175} fill="var(--text-sub)" fontSize="11" fontWeight="700">uᵧ</text>
              <text x={80} y={190} fill="var(--text-sub)" fontSize="11" fontWeight="700">uₓ</text>

              {/* t=0.25: (149, 126.75) */}
              <line x1={149} y1={126.8} x2={191} y2={126.8} stroke={PAL.blue} strokeWidth="2.4" markerEnd="url(#phy-proj-arr-blue)" />
              <line x1={149} y1={126.8} x2={149} y2={104} stroke={PAL.amber} strokeWidth="2.2" markerEnd="url(#phy-proj-arr-amber)" />
              <circle cx={149} cy={126.8} r={5} fill={PAL.blue} />

              {/* Peak t=0.5: (244, 103) */}
              <line x1={244} y1={103} x2={286} y2={103} stroke={PAL.blue} strokeWidth="2.6" markerEnd="url(#phy-proj-arr-blue)" />
              <line x1={244} y1={103} x2={244} y2={136} stroke={PAL.coral} strokeWidth="2.5" markerEnd="url(#phy-proj-arr-coral)" />
              <circle cx={244} cy={103} r={6} fill={main} stroke="#ffffff" strokeWidth="1.6" />
              <PillBadge x={189} y={69} w={110} h={22} fill={main} text="vᵧ = 0 • v = vₓ" fontSize={11} />
              <text x={253} y={132} fill="var(--text)" fontSize="11" fontWeight="700">g ↓</text>
              <text x={291} y={107} fill="var(--text)" fontSize="11" fontWeight="700">vₓ</text>

              {/* t=0.75: (339, 126.75) */}
              <line x1={339} y1={126.8} x2={381} y2={126.8} stroke={PAL.blue} strokeWidth="2.4" markerEnd="url(#phy-proj-arr-blue)" />
              <line x1={339} y1={126.8} x2={339} y2={149.5} stroke={PAL.amber} strokeWidth="2.2" markerEnd="url(#phy-proj-arr-amber)" />
              <circle cx={339} cy={126.8} r={5} fill={PAL.coral} />

              {/* Landing t=1: (434, 198) */}
              <circle cx={434} cy={198} r={5} fill={PAL.coral} />
              <text x={428} y={188} textAnchor="end" fill="var(--text-sub)" fontSize="11" fontWeight="600">45°</text>
              <text x={383} y={188} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">30°/60°</text>

              {/* Right-hand legend card */}
              <Panel x={458} y={24} w={118} h={194} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x={470} y={46} fill="var(--text)" fontSize="11.5" fontWeight="700">จำให้แม่น!</text>

              <line x1={470} y1={62} x2={492} y2={62} stroke={PAL.emerald} strokeWidth="2" strokeDasharray="4 3" />
              <text x={498} y={66} fill="var(--text)" fontSize="11" fontWeight="600">60° (สูงกว่า)</text>

              <line x1={470} y1={84} x2={492} y2={84} stroke={main} strokeWidth="3" />
              <text x={498} y={88} fill="var(--text)" fontSize="11" fontWeight="700">45° (ไกลสุด)</text>

              <line x1={470} y1={106} x2={492} y2={106} stroke={PAL.amber} strokeWidth="2" strokeDasharray="4 3" />
              <text x={498} y={110} fill="var(--text)" fontSize="11" fontWeight="600">30° (คู่ 60°)</text>

              <line x1={468} y1={124} x2={564} y2={124} stroke="var(--border)" strokeWidth="1" />
              <text x={470} y={142} fill="var(--text)" fontSize="11" fontWeight="700">มุมรวม = 90°</text>
              <text x={470} y={158} fill="var(--text-sub)" fontSize="11">ตกที่เดียวกันเป๊ะ</text>
              <text x={470} y={180} fill="var(--text)" fontSize="11.5" fontWeight="700">tan θ = 4H / R</text>
              <text x={470} y={198} fill="var(--text-sub)" fontSize="11">เชื่อม vₓ ด้วย t</text>

              {/* Bottom 4 formula tiles */}
              <Panel x={12} y={238} w={138} h={56} rx={12} fill={PAL.blueSoft} stroke={PAL.blueLine} />
              <text x={81} y={258} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">เวลาในอากาศ (sᵧ=0)</text>
              <text x={81} y={279} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">T = 2u sinθ / g</text>

              <Panel x={158} y={238} w={138} h={56} rx={12} fill={PAL.violetSoft} stroke={PAL.violetLine} />
              <text x={227} y={258} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">ความสูงสูงสุด</text>
              <text x={227} y={279} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">H = u²sin²θ/(2g)</text>

              <Panel x={304} y={238} w={138} h={56} rx={12} fill={PAL.emeraldSoft} stroke={PAL.emeraldLine} />
              <text x={373} y={258} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">ระยะตกไกลสุด</text>
              <text x={373} y={279} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">R = u²sin(2θ)/g</text>

              <Panel x={450} y={238} w={138} h={56} rx={12} fill={PAL.amberSoft} stroke={PAL.amberLine} />
              <text x={519} y={258} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="600">ยิงราบหน้าผา (uᵧ=0)</text>
              <text x={519} y={279} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">t = √(2h/g) • sₓ=uₓt</text>
            </g>
          )}

          {tab === 1 && (
            <g>
              {/* Left circle motion diagram */}
              <Panel x={12} y={12} w={282} h={282} />
              <text x={28} y={35} fill="var(--text)" fontSize="13" fontWeight="700">
                วงกลมสม่ำเสมอ (อัตราเร็วคงที่)
              </text>

              {/* Main circle center (150, 158), r = 78 */}
              <circle cx={150} cy={158} r={78} fill={PAL.violetSoft} stroke={main} strokeWidth="2.4" strokeDasharray="6 4" />
              <circle cx={150} cy={158} r={4.5} fill="var(--text)" />
              <text x={150} y={175} textAnchor="middle" fill="var(--text-sub)" fontSize="11" fontWeight="700">O</text>

              {/* Clockwise ω arc */}
              <path d="M 114 140 A 40 40 0 0 1 138 120" fill="none" stroke={PAL.amber} strokeWidth="2" markerEnd="url(#phy-proj-arr-amber)" />
              <text x={118} y={124} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">ω</text>

              {/* Right-angle marker at top point (150, 80) */}
              <rect x={150} y={80} width={12} height={12} fill={PAL.amberSoft} stroke={PAL.amber} strokeWidth="1.2" />
              <text x={174} y={96} fill="var(--text-sub)" fontSize="11" fontWeight="700">90°</text>

              {/* Top point (150, 80): v right, Fc down */}
              <line x1={150} y1={80} x2={204} y2={80} stroke={PAL.blue} strokeWidth="3" markerEnd="url(#phy-proj-arr-blue)" />
              <line x1={150} y1={80} x2={150} y2={126} stroke={PAL.coral} strokeWidth="3" markerEnd="url(#phy-proj-arr-coral)" />
              <circle cx={150} cy={80} r={8} fill={main} stroke="#ffffff" strokeWidth="1.8" />
              <text x={212} y={84} fill="var(--text)" fontSize="12" fontWeight="800">v</text>
              <text x={160} y={120} fill="var(--text)" fontSize="11" fontWeight="700">a_c, F_c</text>

              {/* Right point (228, 158): v down, Fc left */}
              <line x1={228} y1={158} x2={228} y2={212} stroke={PAL.blue} strokeWidth="3" markerEnd="url(#phy-proj-arr-blue)" />
              <line x1={228} y1={158} x2={182} y2={158} stroke={PAL.coral} strokeWidth="3" markerEnd="url(#phy-proj-arr-coral)" />
              <circle cx={228} cy={158} r={8} fill={main} stroke="#ffffff" strokeWidth="1.8" />
              <text x={242} y={208} fill="var(--text)" fontSize="12" fontWeight="800">v</text>
              <text x={198} y={150} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">F_c</text>

              {/* Left point (72, 158): v up, Fc right */}
              <line x1={72} y1={158} x2={72} y2={104} stroke={PAL.blue} strokeWidth="3" markerEnd="url(#phy-proj-arr-blue)" />
              <line x1={72} y1={158} x2={118} y2={158} stroke={PAL.coral} strokeWidth="3" markerEnd="url(#phy-proj-arr-coral)" />
              <circle cx={72} cy={158} r={8} fill={main} stroke="#ffffff" strokeWidth="1.8" />
              <text x={54} y={114} fill="var(--text)" fontSize="12" fontWeight="800">v</text>
              <text x={100} y={150} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">r</text>

              <PillBadge x={30} y={254} w={246} h={26} fill={PAL.emeraldSoft} stroke={PAL.emeraldLine} text="F_c ⊥ v ตลอดเวลา ⇒ งานของ F_c = 0 J" textColor="var(--text)" fontSize={11.5} />

              {/* Right formula cards stack */}
              <Panel x={306} y={12} w={282} h={86} rx={14} fill={PAL.blueSoft} stroke={PAL.blueLine} />
              <text x={322} y={34} fill="var(--text)" fontSize="12.5" fontWeight="700">ความสัมพันธ์เชิงมุม – เชิงเส้น</text>
              <text x={322} y={58} fill="var(--text)" fontSize="12.5" fontWeight="700">f = 1/T  |  ω = 2πf = 2π/T  |  v = ωr</text>
              <PillBadge x={322} y={66} w={218} h={22} fill={PAL.amberSoft} stroke={PAL.amberLine} text="⚠ เจอ rpm ให้หาร 60 เป็น Hz ก่อน!" textColor="var(--text)" fontSize={11} />

              <Panel x={306} y={108} w={282} h={86} rx={14} fill={PAL.coralSoft} stroke={PAL.coralLine} />
              <text x={322} y={130} fill="var(--text)" fontSize="12.5" fontWeight="700">ความเร่ง &amp; แรงสู่ศูนย์กลาง</text>
              <text x={322} y={155} fill="var(--text)" fontSize="13" fontWeight="700">a_c = v²/r = ω²r = ωv</text>
              <text x={322} y={178} fill="var(--text)" fontSize="12.5" fontWeight="700">F_c = mv²/r = mω²r = 4π²f²mr</text>

              <Panel x={306} y={204} w={282} h={90} rx={14} />
              <text x={322} y={226} fill="var(--text)" fontSize="12" fontWeight="700">F_c ไม่ใช่แรงใหม่ — คือบทบาทของแรงจริง:</text>
              <PillBadge x={322} y={236} w={118} h={22} fill={main} text="แกว่งเชือก → T" fontSize={11} />
              <PillBadge x={448} y={236} w={124} h={22} fill={PAL.blue} text="ดาวเทียม → F_G" fontSize={11} />
              <PillBadge x={322} y={264} w={250} h={22} fill={PAL.emeraldSoft} stroke={PAL.emeraldLine} text="โค้งถนนราบ: f_s → v_max = √(μ_s·g·r)" textColor="var(--text)" fontSize={11} />
            </g>
          )}

          {tab === 2 && (
            <g>
              {/* Left panel: Vertical Circle */}
              <Panel x={12} y={12} w={282} h={282} />
              <text x={28} y={33} fill="var(--text)" fontSize="13" fontWeight="700">
                วงกลมแนวดิ่ง (Vertical Loop)
              </text>

              {/* Top formula pill */}
              <PillBadge x={29} y={42} w={248} h={24} fill={PAL.coral} text="บนสุด: T + mg = mv²/r (v_min = √gr)" fontSize={11} />

              {/* Vertical circle centered (153, 152), r = 68 */}
              <circle cx={153} cy={152} r={68} fill={PAL.violetSoft} stroke={main} strokeWidth="2.8" />
              <line x1={153} y1={84} x2={153} y2={220} stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx={153} cy={152} r={3.5} fill="var(--text)" />

              {/* Center golden rule */}
              <PillBadge x={78} y={140} w={150} h={24} fill="var(--glass-soft-bg)" stroke={PAL.amberLine} text="ΣFเข้า − ΣFออก = mv²/r" textColor="var(--text)" fontSize={11} />

              {/* Top ball (153, 84) -> both T and mg down! */}
              <line x1={143} y1={84} x2={143} y2={126} stroke={main} strokeWidth="2.8" markerEnd="url(#phy-proj-arr-main)" />
              <line x1={163} y1={84} x2={163} y2={120} stroke={PAL.coral} strokeWidth="2.8" markerEnd="url(#phy-proj-arr-coral)" />
              <circle cx={153} cy={84} r={9} fill={main} stroke="#ffffff" strokeWidth="1.8" />
              <text x={135} y={118} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">Tบน</text>
              <text x={172} y={118} fill="var(--text)" fontSize="11" fontWeight="700">mg</text>

              {/* Bottom ball (153, 220) -> T up (longer), mg down */}
              <line x1={153} y1={220} x2={153} y2={170} stroke={main} strokeWidth="3.2" markerEnd="url(#phy-proj-arr-main)" />
              <line x1={153} y1={220} x2={153} y2={252} stroke={PAL.coral} strokeWidth="2.8" markerEnd="url(#phy-proj-arr-coral)" />
              <circle cx={153} cy={220} r={9} fill={PAL.emerald} stroke="#ffffff" strokeWidth="1.8" />
              <text x={142} y={185} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">Tล่าง</text>
              <text x={166} y={248} fill="var(--text)" fontSize="11" fontWeight="700">mg</text>
              <PillBadge x={200} y={196} w={82} h={20} fill={PAL.emeraldSoft} stroke={PAL.emeraldLine} text="ตึงมากสุด!" textColor="var(--text)" fontSize={11} />

              {/* Bottom formula pill */}
              <PillBadge x={24} y={258} w={258} h={26} fill={PAL.emerald} text="ล่างสุด: T − mg = mv²/r ⇒ T = mg + mv²/r" fontSize={11} />

              {/* Right panel: Banked curve & Conical pendulum */}
              <Panel x={306} y={12} w={282} h={282} />
              <text x={322} y={33} fill="var(--text)" fontSize="13" fontWeight="700">
                โค้งยกเอียงลื่น &amp; ลูกตุ้มกรวย
              </text>

              {/* Banked road slope wedge */}
              <polygon points="334,174 560,174 560,96" fill={PAL.blueSoft} stroke={PAL.blue} strokeWidth="2" strokeLinejoin="round" />
              <path d="M 380 174 A 46 46 0 0 0 377 159" fill="none" stroke={PAL.amber} strokeWidth="2" />
              <text x={392} y={168} fill="var(--text)" fontSize="12" fontWeight="700">θ</text>

              {/* Car block resting flush atop slope (slope at x=462 is y=129.8) */}
              <g transform="translate(462, 118) rotate(-19)">
                <rect x={-22} y={-11} width={44} height={22} rx={6} fill={PAL.blue} stroke="#ffffff" strokeWidth="1.6" />
              </g>

              {/* Forces from car center (462, 118) */}
              <line x1={462} y1={118} x2={462} y2={176} stroke={PAL.coral} strokeWidth="2.8" markerEnd="url(#phy-proj-arr-coral)" />
              <text x={472} y={162} fill="var(--text)" fontSize="11" fontWeight="700">mg</text>

              {/* N perpendicular to slope (angle -19° from vertical -> dx=-0.326, dy=-0.945) */}
              <line x1={462} y1={118} x2={439} y2={52} stroke={main} strokeWidth="3" markerEnd="url(#phy-proj-arr-main)" />
              <text x={426} y={56} textAnchor="end" fill="var(--text)" fontSize="12" fontWeight="800">N</text>

              {/* N cos θ (up) & N sin θ (left inward) */}
              <line x1={462} y1={118} x2={462} y2={54} stroke={PAL.blue} strokeWidth="2.2" strokeDasharray="4 2" markerEnd="url(#phy-proj-arr-blue)" />
              <text x={470} y={64} fill="var(--text)" fontSize="11" fontWeight="700">N cosθ = mg</text>
              <line x1={462} y1={118} x2={410} y2={118} stroke={PAL.emerald} strokeWidth="2.6" markerEnd="url(#phy-proj-arr-emerald)" />
              <text x={404} y={110} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">N sinθ = mv²/r</text>

              {/* Angle θ between N and N cos θ */}
              <path d="M 462 86 A 32 32 0 0 0 451 88" fill="none" stroke={PAL.amber} strokeWidth="1.6" />
              <text x={448} y={80} textAnchor="end" fill="var(--text-sub)" fontSize="11" fontWeight="700">θ</text>

              {/* Hero tanθ formula pill */}
              <PillBadge x={324} y={188} w={246} h={28} fill={main} text="tan θ = v² / (rg) = ω²r / g" fontSize={12.5} />

              {/* Mini Conical Pendulum inset */}
              <Panel x={324} y={224} w={246} h={58} rx={12} fill={PAL.amberSoft} stroke={PAL.amberLine} />
              <line x1={346} y1={234} x2={382} y2={234} stroke="var(--text-muted)" strokeWidth="2" />
              <line x1={364} y1={234} x2={364} y2={270} stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1={364} y1={234} x2={386} y2={266} stroke={main} strokeWidth="2" />
              <ellipse cx={364} cy={266} rx={22} ry={5} fill="none" stroke={PAL.blue} strokeWidth="1.4" strokeDasharray="3 2" />
              <circle cx={386} cy={266} r={5} fill={main} />
              <text x={380} y={248} fill="var(--text-sub)" fontSize="11" fontWeight="700">L</text>

              <text x={402} y={247} fill="var(--text)" fontSize="11.5" fontWeight="700">ลูกตุ้มกรวยใช้สูตรเดียวกัน!</text>
              <text x={402} y={266} fill="var(--text)" fontSize="11" fontWeight="700">⚠ รัศมีวงกลม r = L sin θ</text>
            </g>
          )}
        </svg>
      </div>

      <div className="infographic-callout">
        {active.chips.map((c) => (
          <span key={c.text} className="infographic-callout-chip">
            <span aria-hidden="true">{c.icon}</span>
            <span>{c.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export const PHYSICS_INFOGRAPHICS = {
  'phy-eq': PhyEqInfographic,
  'phy-work': PhyWorkInfographic,
  'phy-mom': PhyMomInfographic,
  'phy-proj': PhyProjInfographic,
};
