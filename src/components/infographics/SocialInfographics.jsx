import React, { useState } from 'react';

const DEFAULT_ACCENT = '#F97316';

const FONT_STACK = "var(--font-display, 'Kanit', 'IBM Plex Sans Thai', sans-serif)";

/* =========================================================
   1. soc-econ — เศรษฐศาสตร์: อุปสงค์ อุปทาน และกลไกราคา
   ========================================================= */
function SocEconInfographic({ accent = DEFAULT_ACCENT }) {
  const [tab, setTab] = useState('price');
  const [priceMode, setPriceMode] = useState('floor'); // 'eq' | 'floor' | 'ceiling'

  const tabs = [
    { id: 'price', label: 'ดุลยภาพ & แทรกแซงราคา' },
    { id: 'shift', label: 'เลื่อนตามเส้น vs Shift' },
    { id: 'suff', label: 'เศรษฐกิจพอเพียง 3-2' },
  ];

  // Demand / Supply linear curve coordinates (origin at 68,248)
  // Equilibrium E = (214, 146)
  // Demand D: (106, 68) -> (322, 224)  [slope = 156/216 = 13/18]
  // Supply S: (106, 224) -> (322, 68)
  // At y = 98 (Floor, 48px above Pe): dx = 48 * 18 / 13 ≈ 66.5 -> Qd=148, Qs=280
  // At y = 194 (Ceiling, 48px below Pe): dx ≈ 66.5 -> Qs=148, Qd=280
  const modeMeta = {
    eq: {
      badge: 'ดุลยภาพตลาด (E)',
      color: '#0EA5E9',
      solid: '#0284C7',
      priceText: 'P = Pe (สมดุลพอดี)',
      qtyText: 'Qd = Qs',
      effectTitle: 'ตลาดเคลียร์พอดี',
      effectLine1: 'ไม่มีของล้น / ไม่ขาดตลาด',
      effectLine2: 'กลไกราคาปรับสมดุลเอง',
      helpText: 'สมดุลผู้ซื้อและผู้ขาย',
      trick: 'จุดตัด D = S คือ Pe และ Qe',
      barY: 146,
      xLeft: 214,
      xRight: 214,
      leftLabel: 'Qe',
      rightLabel: 'Qe',
    },
    floor: {
      badge: 'ราคาขั้นต่ำ (Price Floor)',
      color: '#10B981',
      solid: '#059669',
      priceText: 'P > Pe (ตั้งสูงกว่าดุลยภาพ)',
      qtyText: 'Qs > Qd',
      effectTitle: 'อุปทานส่วนเกิน (Surplus)',
      effectLine1: 'ของล้นตลาด ขายออกไม่หมด',
      effectLine2: 'รัฐอาจต้องรับซื้อส่วนเกิน',
      helpText: 'ช่วยผู้ผลิต / เกษตรกร / แรงงาน',
      trick: 'จำ: ขั้นต่ำอยู่สูง = ของล้น',
      barY: 98,
      xLeft: 148,
      xRight: 280,
      leftLabel: 'Qd',
      rightLabel: 'Qs',
    },
    ceiling: {
      badge: 'ราคาเพดาน (Price Ceiling)',
      color: '#F43F5E',
      solid: '#E11D48',
      priceText: 'P < Pe (ตั้งต่ำกว่าดุลยภาพ)',
      qtyText: 'Qd > Qs',
      effectTitle: 'อุปสงค์ส่วนเกิน (Shortage)',
      effectLine1: 'ของขาดตลาด คนแย่งซื้อ',
      effectLine2: 'เสี่ยงกักตุน / เกิดตลาดมืด',
      helpText: 'ช่วยผู้บริโภค / ประชาชนทั่วไป',
      trick: 'จำ: เพดานอยู่ต่ำ = ของขาด',
      barY: 194,
      xLeft: 148,
      xRight: 280,
      leftLabel: 'Qs',
      rightLabel: 'Qd',
    },
  };

  const activeMode = modeMeta[priceMode];

  const callouts = {
    price: [
      { label: 'Floor > Pe → ของล้น (Surplus)' },
      { label: 'Ceiling < Pe → ของขาด (Shortage)' },
      { label: 'ตั้งสลับด้าน = ไม่มีผลต่อตลาด' },
    ],
    shift: [
      { label: 'ราคาสินค้าเองเปลี่ยน = Movement' },
      { label: 'ปัจจัยอื่นเปลี่ยน = Shift ทั้งเส้น' },
      { label: 'ทดแทน (ทางเดียว) • ประกอบกัน (สวนทาง)' },
    ],
    suff: [
      { label: '3 ห่วง: พอประมาณ • มีเหตุผล • ภูมิคุ้มกัน' },
      { label: '2 เงื่อนไข: ความรู้ + คุณธรรม' },
      { label: 'สหกรณ์ 7 แบบ: หลัก 1 คน 1 เสียง' },
    ],
  };

  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">เศรษฐศาสตร์: กลไกราคา Shift &amp; พอเพียง</h3>
          <p className="infographic-sub">
            {tab === 'price' && 'แตะสลับระดับราคาเพื่อดูผลต่อ Qd และ Qs บนกราฟดุลยภาพทันที'}
            {tab === 'shift' && 'แยกให้ออกระหว่างการเลื่อนตามเส้นเดิมกับการย้ายทั้งเส้น D / S'}
            {tab === 'suff' && 'โครงสร้างปรัชญาเศรษฐกิจพอเพียง 3 ห่วง 2 เงื่อนไข'}
          </p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองเศรษฐศาสตร์">
        {tabs.map((t) => (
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
        {tab === 'price' && (
          <>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                marginBottom: 8,
                justifyContent: 'center',
              }}
              role="group"
              aria-label="เลือกโหมดการแทรกแซงราคา"
            >
              {[
                { id: 'eq', text: 'สมดุลตลาด (E)', color: '#0284C7' },
                { id: 'floor', text: 'ราคาขั้นต่ำ (Floor > Pe)', color: '#059669' },
                { id: 'ceiling', text: 'ราคาเพดาน (Ceiling < Pe)', color: '#E11D48' },
              ].map((m) => {
                const isOn = priceMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPriceMode(m.id)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      fontFamily: FONT_STACK,
                      cursor: 'pointer',
                      border: `1.5px solid ${isOn ? m.color : 'var(--border)'}`,
                      background: isOn ? m.color : 'var(--glass-soft-bg)',
                      color: isOn ? '#ffffff' : 'var(--text-sub)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {m.text}
                  </button>
                );
              })}
            </div>

            <svg
              className="infographic-svg"
              viewBox="0 0 600 302"
              role="img"
              aria-label="กราฟอุปสงค์ อุปทาน ดุลยภาพ และการแทรกแซงราคาขั้นต่ำกับราคาเพดาน"
              style={{ fontFamily: FONT_STACK }}
            >
              <defs>
                <linearGradient id="soc-econ-d-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0EA5E9" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
                <linearGradient id="soc-econ-s-grad" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
                <linearGradient id="soc-econ-surplus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="soc-econ-shortage" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.06" />
                </linearGradient>
                <marker id="soc-econ-axis-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--text-muted)" />
                </marker>
                <marker id="soc-econ-bi-start" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 8 1.5 L 1.5 5 L 8 8.5 z" fill={activeMode.color} />
                </marker>
                <marker id="soc-econ-bi-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 2 1.5 L 8.5 5 L 2 8.5 z" fill={activeMode.color} />
                </marker>
              </defs>

              {/* Left Graph Card */}
              <rect
                x="14"
                y="14"
                width="358"
                height="274"
                rx="16"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
                strokeWidth="1"
              />

              {/* Subtle gridlines */}
              {[68, 98, 146, 194, 224].map((gy) => (
                <line
                  key={`gy-${gy}`}
                  x1="68"
                  y1={gy}
                  x2="342"
                  y2={gy}
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              ))}
              {[148, 214, 280].map((gx) => (
                <line
                  key={`gx-${gx}`}
                  x1={gx}
                  y1="44"
                  x2={gx}
                  y2="248"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              ))}

              {/* Shaded intervention wedge */}
              {priceMode === 'floor' && (
                <polygon
                  points="148,98 280,98 214,146"
                  fill="url(#soc-econ-surplus)"
                  stroke="#10B981"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                />
              )}
              {priceMode === 'ceiling' && (
                <polygon
                  points="148,194 280,194 214,146"
                  fill="url(#soc-econ-shortage)"
                  stroke="#F43F5E"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                />
              )}

              {/* Axes */}
              <line
                x1="68"
                y1="248"
                x2="352"
                y2="248"
                stroke="var(--text-muted)"
                strokeWidth="1.8"
                markerEnd="url(#soc-econ-axis-arrow)"
              />
              <line
                x1="68"
                y1="248"
                x2="68"
                y2="34"
                stroke="var(--text-muted)"
                strokeWidth="1.8"
                markerEnd="url(#soc-econ-axis-arrow)"
              />
              <text x="58" y="34" textAnchor="end" fontSize="11.5" fontWeight="700" fill="var(--text)">
                ราคา (P)
              </text>
              <text x="348" y="272" textAnchor="end" fontSize="11.5" fontWeight="700" fill="var(--text)">
                ปริมาณ (Q)
              </text>

              {/* Baseline Equilibrium dashed guides */}
              <line x1="68" y1="146" x2="214" y2="146" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="4 4" />
              <line x1="214" y1="146" x2="214" y2="248" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="4 4" />
              <text x="61" y="150" textAnchor="end" fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
                Pe
              </text>
              <text x="214" y="266" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
                Qe
              </text>

              {/* Supply Curve S */}
              <line
                x1="106"
                y1="224"
                x2="322"
                y2="68"
                stroke="url(#soc-econ-s-grad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <rect x="312" y="45" width="44" height="22" rx="11" fill="#EA580C" />
              <text x="334" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                S
              </text>

              {/* Demand Curve D */}
              <line
                x1="106"
                y1="68"
                x2="322"
                y2="224"
                stroke="url(#soc-econ-d-grad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <rect x="312" y="216" width="44" height="22" rx="11" fill="#0284C7" />
              <text x="334" y="231" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                D
              </text>

              {/* Dynamic Intervention Line */}
              {priceMode !== 'eq' && (
                <g style={{ transition: 'all 0.25s ease' }}>
                  <line
                    x1="68"
                    y1={activeMode.barY}
                    x2="342"
                    y2={activeMode.barY}
                    stroke={activeMode.color}
                    strokeWidth="2.6"
                  />
                  {/* Y-axis tag */}
                  <rect
                    x="20"
                    y={activeMode.barY - 11}
                    width="44"
                    height="22"
                    rx="7"
                    fill={activeMode.solid}
                  />
                  <text
                    x="42"
                    y={activeMode.barY + 4}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {priceMode === 'floor' ? 'Floor' : 'Ceiling'}
                  </text>

                  {/* Vertical drops Qd / Qs */}
                  <line
                    x1={activeMode.xLeft}
                    y1={activeMode.barY}
                    x2={activeMode.xLeft}
                    y2="248"
                    stroke={activeMode.color}
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={activeMode.xRight}
                    y1={activeMode.barY}
                    x2={activeMode.xRight}
                    y2="248"
                    stroke={activeMode.color}
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />

                  {/* Quantity axis labels */}
                  <text
                    x={activeMode.xLeft}
                    y="266"
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="800"
                    fill={activeMode.solid}
                  >
                    {activeMode.leftLabel}
                  </text>
                  <text
                    x={activeMode.xRight}
                    y="266"
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="800"
                    fill={activeMode.solid}
                  >
                    {activeMode.rightLabel}
                  </text>

                  {/* Intersection dots */}
                  <circle cx={activeMode.xLeft} cy={activeMode.barY} r="5.5" fill={activeMode.solid} stroke="#ffffff" strokeWidth="2" />
                  <circle cx={activeMode.xRight} cy={activeMode.barY} r="5.5" fill={activeMode.solid} stroke="#ffffff" strokeWidth="2" />

                  {/* Gap bracket arrow + badge */}
                  <line
                    x1={activeMode.xLeft + 8}
                    y1={priceMode === 'floor' ? 79 : 213}
                    x2={activeMode.xRight - 8}
                    y2={priceMode === 'floor' ? 79 : 213}
                    stroke={activeMode.color}
                    strokeWidth="1.8"
                    markerStart="url(#soc-econ-bi-start)"
                    markerEnd="url(#soc-econ-bi-end)"
                  />
                  <rect
                    x="152"
                    y={priceMode === 'floor' ? 49 : 220}
                    width="124"
                    height="23"
                    rx="11"
                    fill={activeMode.solid}
                  />
                  <text
                    x="214"
                    y={priceMode === 'floor' ? 64 : 235}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {priceMode === 'floor' ? 'ล้นตลาด (Surplus)' : 'ขาดตลาด (Shortage)'}
                  </text>
                </g>
              )}

              {/* Equilibrium Node E */}
              {priceMode === 'eq' && (
                <circle cx="214" cy="146" r="15" fill="#0EA5E9" fillOpacity="0.22" stroke="#0EA5E9" strokeWidth="1.5" />
              )}
              <circle cx="214" cy="146" r="7" fill="#0284C7" stroke="#ffffff" strokeWidth="2.2" />
              <rect x="226" y="135" width="38" height="22" rx="11" fill={priceMode === 'eq' ? '#0284C7' : 'var(--glass-soft-bg)'} stroke={priceMode === 'eq' ? 'none' : 'var(--border)'} />
              <text
                x="245"
                y="150"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill={priceMode === 'eq' ? '#ffffff' : 'var(--text)'}
              >
                E
              </text>

              {/* Right Telemetry Panel */}
              <rect
                x="384"
                y="14"
                width="202"
                height="274"
                rx="16"
                fill={activeMode.color}
                fillOpacity="0.10"
                stroke={activeMode.color}
                strokeOpacity="0.45"
                strokeWidth="1.4"
              />

              {/* Status pill */}
              <rect x="398" y="28" width="174" height="28" rx="14" fill={activeMode.solid} />
              <text x="485" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                {activeMode.badge}
              </text>

              {/* Price & Qty KPI blocks */}
              <rect x="398" y="68" width="174" height="44" rx="11" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="410" y="85" fontSize="10.5" fontWeight="600" fill="var(--text-muted)">
                ระดับราคาเทียบดุลยภาพ
              </text>
              <text x="410" y="103" fontSize="12.5" fontWeight="800" fill="var(--text)">
                {activeMode.priceText}
              </text>

              <rect x="398" y="120" width="174" height="44" rx="11" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="410" y="137" fontSize="10.5" fontWeight="600" fill="var(--text-muted)">
                เปรียบเทียบปริมาณซื้อ-ขาย
              </text>
              <text x="410" y="155" fontSize="13.5" fontWeight="800" fill={activeMode.solid}>
                {activeMode.qtyText}
              </text>

              {/* Effect Card */}
              <rect x="398" y="172" width="174" height="62" rx="11" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="410" y="191" fontSize="12" fontWeight="800" fill="var(--text)">
                {activeMode.effectTitle}
              </text>
              <text x="410" y="209" fontSize="11" fill="var(--text-sub)">
                • {activeMode.effectLine1}
              </text>
              <text x="410" y="225" fontSize="11" fill="var(--text-sub)">
                • {activeMode.effectLine2}
              </text>

              {/* Target & Trick */}
              <text x="485" y="253" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                {activeMode.helpText}
              </text>
              <rect x="398" y="260" width="174" height="22" rx="11" fill={activeMode.color} fillOpacity="0.18" stroke={activeMode.color} strokeOpacity="0.35" />
              <text x="485" y="275" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                {activeMode.trick}
              </text>
            </svg>
          </>
        )}

        {tab === 'shift' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 308"
            role="img"
            aria-label="เปรียบเทียบการเลื่อนตามเส้นเดิมกับการเลื่อนทั้งเส้นอุปสงค์และอุปทาน"
            style={{ fontFamily: FONT_STACK }}
          >
            <defs>
              <marker id="soc-econ-arr-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0EA5E9" />
              </marker>
              <marker id="soc-econ-arr-org" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#F97316" />
              </marker>
              <marker id="soc-econ-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#10B981" />
              </marker>
              <marker id="soc-econ-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#F43F5E" />
              </marker>
            </defs>

            {/* Left Card: Movement along curve */}
            <rect x="14" y="14" width="276" height="222" rx="16" fill="#0EA5E9" fillOpacity="0.08" stroke="#0EA5E9" strokeOpacity="0.45" strokeWidth="1.4" />
            <rect x="28" y="26" width="248" height="28" rx="14" fill="#0284C7" />
            <text x="152" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
              1. Movement (เลื่อนตามเส้นเดิม)
            </text>

            {/* Mini Axes */}
            <rect x="34" y="64" width="236" height="106" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            <line x1="68" y1="152" x2="246" y2="152" stroke="var(--text-muted)" strokeWidth="1.5" />
            <line x1="68" y1="152" x2="68" y2="74" stroke="var(--text-muted)" strokeWidth="1.5" />
            <text x="58" y="84" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">P</text>
            <text x="248" y="165" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">Q</text>

            {/* Single D curve */}
            <line x1="94" y1="84" x2="222" y2="144" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
            <text x="228" y="146" fontSize="11" fontWeight="800" fill="#0EA5E9">D</text>

            {/* Points A and B */}
            <line x1="68" y1="96" x2="120" y2="96" stroke="var(--text-muted)" strokeDasharray="3 3" />
            <line x1="120" y1="96" x2="120" y2="152" stroke="var(--text-muted)" strokeDasharray="3 3" />
            <line x1="68" y1="126" x2="184" y2="126" stroke="var(--text-muted)" strokeDasharray="3 3" />
            <line x1="184" y1="126" x2="184" y2="152" stroke="var(--text-muted)" strokeDasharray="3 3" />

            <circle cx="120" cy="96" r="5.5" fill="#0284C7" stroke="#ffffff" strokeWidth="1.8" />
            <circle cx="184" cy="126" r="5.5" fill="#10B981" stroke="#ffffff" strokeWidth="1.8" />
            <text x="128" y="90" fontSize="10.5" fontWeight="800" fill="var(--text)">A</text>
            <text x="192" y="121" fontSize="10.5" fontWeight="800" fill="var(--text)">B</text>

            {/* Arrow curving along */}
            <path d="M 134 96 Q 162 96 177 114" fill="none" stroke="#0EA5E9" strokeWidth="2" markerEnd="url(#soc-econ-arr-sky)" />
            <text x="180" y="92" fontSize="10" fontWeight="700" fill="var(--text-sub)">P↓ → Qd↑</text>

            {/* Cause & Summary */}
            <text x="32" y="191" fontSize="11.5" fontWeight="800" fill="var(--text)">
              สาเหตุ: "ราคาสินค้านั้นเอง" เปลี่ยนแปลง
            </text>
            <text x="32" y="210" fontSize="11" fill="var(--text-sub)">
              • ไม่ย้ายทั้งเส้น • เปลี่ยนแค่ปริมาณ (Qd, Qs)
            </text>
            <text x="32" y="226" fontSize="11" fill="var(--text-sub)">
              • P↑ → Qd↓ | P↓ → Qd↑ (จุดขยับบนเส้นเดิม)
            </text>

            {/* VS pill */}
            <circle cx="300" cy="125" r="15" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.5" />
            <text x="300" y="129" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--text)">
              VS
            </text>

            {/* Right Card: Shift entire curve */}
            <rect x="310" y="14" width="276" height="222" rx="16" fill="#F97316" fillOpacity="0.08" stroke="#F97316" strokeOpacity="0.45" strokeWidth="1.4" />
            <rect x="324" y="26" width="248" height="28" rx="14" fill="#EA580C" />
            <text x="448" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
              2. Shift (ย้ายทั้งเส้น D หรือ S)
            </text>

            {/* Mini Axes */}
            <rect x="330" y="64" width="236" height="106" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            <line x1="364" y1="152" x2="542" y2="152" stroke="var(--text-muted)" strokeWidth="1.5" />
            <line x1="364" y1="152" x2="364" y2="74" stroke="var(--text-muted)" strokeWidth="1.5" />
            <text x="354" y="84" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">P</text>
            <text x="544" y="165" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">Q</text>

            {/* Left shifted ghost D2 */}
            <line x1="382" y1="84" x2="444" y2="144" stroke="#F43F5E" strokeWidth="2.2" strokeDasharray="4 3" />
            <text x="382" y="80" fontSize="10" fontWeight="700" fill="#F43F5E">D⁻</text>

            {/* Center original D0 */}
            <line x1="422" y1="84" x2="484" y2="144" stroke="var(--text-muted)" strokeWidth="2.6" />
            <text x="424" y="80" fontSize="10" fontWeight="700" fill="var(--text-sub)">D₀</text>

            {/* Right shifted D1 */}
            <line x1="464" y1="84" x2="526" y2="144" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
            <text x="470" y="80" fontSize="10" fontWeight="800" fill="#10B981">D⁺</text>

            {/* Shift Arrows */}
            <line x1="436" y1="112" x2="413" y2="112" stroke="#F43F5E" strokeWidth="2" markerEnd="url(#soc-econ-arr-rose)" />
            <line x1="462" y1="112" x2="487" y2="112" stroke="#10B981" strokeWidth="2" markerEnd="url(#soc-econ-arr-em)" />
            <text x="408" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F43F5E">ลด</text>
            <text x="504" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#10B981">เพิ่ม</text>

            {/* Shift Factors */}
            <text x="328" y="191" fontSize="11.5" fontWeight="800" fill="var(--text)">
              สาเหตุ: "ปัจจัยอื่นที่ไม่ใช่ราคาสินค้านั้น"
            </text>
            <text x="328" y="210" fontSize="10.8" fill="var(--text-sub)">
              • ฝั่ง D: รายได้, รสนิยม, ราคาสินค้าอื่น, จำนวนผู้ซื้อ
            </text>
            <text x="328" y="226" fontSize="10.8" fill="var(--text-sub)">
              • ฝั่ง S: ต้นทุนผลิต, เทคโนโลยี, ภาษี, ภัยธรรมชาติ
            </text>

            {/* Bottom Strip: Substitute vs Complementary */}
            <rect x="14" y="248" width="278" height="48" rx="14" fill="#10B981" fillOpacity="0.11" stroke="#10B981" strokeOpacity="0.4" strokeWidth="1.2" />
            <text x="28" y="268" fontSize="11.5" fontWeight="800" fill="var(--text)">
              สินค้าทดแทน (ชา–กาแฟ, หมู–ไก่)
            </text>
            <text x="28" y="286" fontSize="11" fill="var(--text-sub)">
              ราคากาแฟ↑ → อุปสงค์ชาเลื่อนขวา (D⁺ ไปทางเดียวกัน)
            </text>

            <rect x="308" y="248" width="278" height="48" rx="14" fill="#F43F5E" fillOpacity="0.11" stroke="#F43F5E" strokeOpacity="0.4" strokeWidth="1.2" />
            <text x="322" y="268" fontSize="11.5" fontWeight="800" fill="var(--text)">
              สินค้าประกอบกัน (รถยนต์–น้ำมัน)
            </text>
            <text x="322" y="286" fontSize="11" fill="var(--text-sub)">
              ราคาน้ำมัน↑ → อุปสงค์รถเลื่อนซ้าย (D⁻ สวนทางกัน)
            </text>
          </svg>
        )}

        {tab === 'suff' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 310"
            role="img"
            aria-label="แผนภาพปรัชญาของเศรษฐกิจพอเพียง 3 ห่วง 2 เงื่อนไข"
            style={{ fontFamily: FONT_STACK }}
          >
            <defs>
              <linearGradient id="soc-econ-goal-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0.22" />
              </linearGradient>
              <marker id="soc-econ-up-arr" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1.5 8 L 5 1.5 L 8.5 8 z" fill="var(--text-muted)" />
              </marker>
            </defs>

            {/* Header pill */}
            <rect x="148" y="12" width="304" height="26" rx="13" fill="#EA580C" />
            <text x="300" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
              ทางสายกลาง • เศรษฐกิจพอเพียง (3 ห่วง 2 เงื่อนไข)
            </text>

            {/* Decorative bracket label */}
            <text x="300" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
              3 ห่วงคล้องเชื่อมโยงกัน (หลักการตัดสินใจ)
            </text>

            {/* 3 Interlocking Rings */}
            {/* Ring 1: พอประมาณ */}
            <circle cx="164" cy="126" r="68" fill="#F97316" fillOpacity="0.14" stroke="#F97316" strokeWidth="3.5" />
            {/* Ring 2: มีเหตุผล */}
            <circle cx="300" cy="126" r="68" fill="#10B981" fillOpacity="0.14" stroke="#10B981" strokeWidth="3.5" />
            {/* Ring 3: มีภูมิคุ้มกัน */}
            <circle cx="436" cy="126" r="68" fill="#0EA5E9" fillOpacity="0.14" stroke="#0EA5E9" strokeWidth="3.5" />

            {/* Interlocking highlight arcs to create woven illusion */}
            <path d="M 225 97 A 68 68 0 0 1 225 155" fill="none" stroke="#F97316" strokeWidth="3.5" />
            <path d="M 361 97 A 68 68 0 0 1 361 155" fill="none" stroke="#10B981" strokeWidth="3.5" />

            {/* Ring 1 Text */}
            <text x="155" y="109" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--text)">
              พอประมาณ
            </text>
            <text x="155" y="128" textAnchor="middle" fontSize="10.8" fill="var(--text-sub)">
              ไม่มาก / น้อยเกินไป
            </text>
            <text x="155" y="144" textAnchor="middle" fontSize="10.8" fill="var(--text-sub)">
              ไม่เบียดเบียนตน &amp; ผู้อื่น
            </text>

            {/* Ring 2 Text */}
            <text x="300" y="109" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--text)">
              มีเหตุผล
            </text>
            <text x="300" y="128" textAnchor="middle" fontSize="10.8" fill="var(--text-sub)">
              ตัดสินใจรอบคอบ
            </text>
            <text x="300" y="144" textAnchor="middle" fontSize="10.8" fill="var(--text-sub)">
              คิดถึงผลที่ตามมา
            </text>

            {/* Ring 3 Text */}
            <text x="445" y="109" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--text)">
              มีภูมิคุ้มกัน
            </text>
            <text x="445" y="128" textAnchor="middle" fontSize="10.8" fill="var(--text-sub)">
              เตรียมพร้อมรับความเสี่ยง
            </text>
            <text x="445" y="144" textAnchor="middle" fontSize="10.8" fill="var(--text-sub)">
              เช่น ออมเงิน / พืชผสม
            </text>

            {/* Foundation rising connectors */}
            <line x1="176" y1="210" x2="176" y2="196" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#soc-econ-up-arr)" />
            <line x1="424" y1="210" x2="424" y2="196" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#soc-econ-up-arr)" />

            {/* 2 Base Conditions */}
            <rect x="44" y="212" width="246" height="48" rx="14" fill="#F59E0B" fillOpacity="0.14" stroke="#F59E0B" strokeWidth="1.8" />
            <rect x="56" y="222" width="90" height="28" rx="14" fill="#D97706" />
            <text x="101" y="240" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              1. ความรู้
            </text>
            <text x="158" y="233" fontSize="11" fontWeight="700" fill="var(--text)">
              รอบรู้ • รอบคอบ
            </text>
            <text x="158" y="249" fontSize="10.8" fill="var(--text-sub)">
              ระมัดระวังในการนำมาใช้
            </text>

            <rect x="310" y="212" width="246" height="48" rx="14" fill="#8B5CF6" fillOpacity="0.14" stroke="#8B5CF6" strokeWidth="1.8" />
            <rect x="322" y="222" width="92" height="28" rx="14" fill="#7C3AED" />
            <text x="368" y="240" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              2. คุณธรรม
            </text>
            <text x="424" y="233" fontSize="11" fontWeight="700" fill="var(--text)">
              ซื่อสัตย์ • สุจริต
            </text>
            <text x="424" y="249" fontSize="10.8" fill="var(--text-sub)">
              ขยัน อดทน แบ่งปัน
            </text>

            {/* Bottom Outcome Banner */}
            <rect x="44" y="270" width="512" height="28" rx="14" fill="url(#soc-econ-goal-grad)" stroke="var(--border)" strokeWidth="1.2" />
            <text x="300" y="288" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              เป้าหมาย: สมดุล &amp; ยั่งยืนทั้ง 4 มิติ (เศรษฐกิจ • สังคม • สิ่งแวดล้อม • วัฒนธรรม)
            </text>
          </svg>
        )}
      </div>

      <div className="infographic-callout">
        {callouts[tab].map((c, idx) => (
          <span key={idx} className="infographic-callout-chip">
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   2. soc-lawgis — กฎหมายเบื้องต้น & ภูมิสารสนเทศ (GIS/GPS/RS)
   ========================================================= */
function SocLawGisInfographic({ accent = DEFAULT_ACCENT }) {
  const [tab, setTab] = useState('law');
  const [tzRef, setTzRef] = useState('ny'); // 'ny' | 'london'

  const tabs = [
    { id: 'law', label: 'แพ่ง vs อาญา' },
    { id: 'gis', label: 'ชั้นข้อมูล GIS/GPS/RS' },
    { id: 'tz', label: 'เขตเวลาโลก 15°' },
  ];

  const tzSamples = {
    ny: {
      ny: '20:00 (ส.)',
      lon: '01:00 (อา.)',
      th: '08:00 (อา.)',
      jp: '10:00 (อา.)',
      arcLabel: 'คนละซีก: (75° + 105°) ÷ 15 = +12 ชม.',
    },
    london: {
      ny: '05:00 น.',
      lon: '10:00 น.',
      th: '17:00 น.',
      jp: '19:00 น.',
      arcLabel: '0° → 105°E = +7 ชม. | → 135°E = +9 ชม.',
    },
  };

  const tzData = tzSamples[tzRef];

  const callouts = {
    law: [
      { label: 'พินัยกรรมทำเองได้: 15 ปีบริบูรณ์' },
      { label: 'กู้ > 2,000 บ. ต้องมีหนังสือลงชื่อผู้กู้' },
      { label: 'โทษอาญา 5 สถาน ไม่มี “คุมประพฤติ”!' },
    ],
    gis: [
      { label: 'GPS = พิกัด • RS = ภาพดาวเทียม • GIS = ซ้อนชั้นข้อมูล' },
      { label: 'มาตราส่วนใหญ่ 1:10,000 = แคบ/ชัด' },
      { label: 'เส้นชั้นความสูงชิด = ลาดชันมาก' },
    ],
    tz: [
      { label: '15° = 1 ชม. • 1° = 4 นาที' },
      { label: 'ไทย 105°E = UTC+7 • ญี่ปุ่น 135°E = UTC+9' },
      { label: 'คนละซีก (E–W) จับบวกองศาแล้วหาร 15' },
    ],
  };

  // Isometric diamond helper
  const isoDiamond = (cx, cy, rx = 96, ry = 21) =>
    `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
  const isoSideL = (cx, cy, rx = 96, ry = 21, d = 6) =>
    `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + d} ${cx - rx},${cy + d}`;
  const isoSideR = (cx, cy, rx = 96, ry = 21, d = 6) =>
    `${cx},${cy + ry} ${cx + rx},${cy} ${cx + rx},${cy + d} ${cx},${cy + ry + d}`;

  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">กฎหมายแพ่ง–อาญา &amp; ภูมิสารสนเทศ (3S)</h3>
          <p className="infographic-sub">
            {tab === 'law' && 'แยกคดีแพ่ง–อาญาชัดเจน พร้อมโทษอาญา 5 สถานเรียงหนักไปเบา'}
            {tab === 'gis' && 'ภาพจำ 3 มิติการซ้อนทับชั้นข้อมูล GIS ร่วมกับ GPS และดาวเทียม RS'}
            {tab === 'tz' && 'เส้นเมริเดียนกับเวลามาตรฐาน UTC (โลกหมุน 360° ใน 24 ชม.)'}
          </p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองกฎหมายและภูมิสารสนเทศ">
        {tabs.map((t) => (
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
        {tab === 'law' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 306"
            role="img"
            aria-label="เปรียบเทียบกฎหมายแพ่งกับกฎหมายอาญา และโทษทางอาญา 5 สถาน"
            style={{ fontFamily: FONT_STACK }}
          >
            <defs>
              <linearGradient id="soc-lawgis-civil-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="soc-lawgis-crim-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#FB7185" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Left Card: Civil Law */}
            <rect x="14" y="14" width="276" height="168" rx="16" fill="url(#soc-lawgis-civil-bg)" stroke="#0EA5E9" strokeOpacity="0.5" strokeWidth="1.4" />
            <rect x="28" y="26" width="248" height="30" rx="15" fill="#0284C7" />
            <text x="152" y="45" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
              กฎหมายแพ่ง (Civil Law)
            </text>

            {[
              ['เป้าหมาย:', 'ชดใช้ค่าเสียหาย / สิทธิเอกชน'],
              ['ยอมความ:', 'ยอมความได้ทุกคดี (ไม่ติดคุก)'],
              ['ผู้ผิดตาย:', 'หนี้สินตกถึงกองมรดก'],
              ['จำนำ/จำนอง:', 'จำนำส่งของ | จำนองจดทะเบียน'],
            ].map(([k, v], i) => (
              <g key={k} transform={`translate(28, ${76 + i * 26})`}>
                <circle cx="4" cy="-4" r="3" fill="#0EA5E9" />
                <text x="14" y="0" fontSize="11" fontWeight="700" fill="var(--text)">
                  {k}{' '}
                  <tspan fontWeight="500" fill="var(--text-sub)">
                    {v}
                  </tspan>
                </text>
              </g>
            ))}

            {/* Right Card: Criminal Law */}
            <rect x="310" y="14" width="276" height="168" rx="16" fill="url(#soc-lawgis-crim-bg)" stroke="#F43F5E" strokeOpacity="0.5" strokeWidth="1.4" />
            <rect x="324" y="26" width="248" height="30" rx="15" fill="#E11D48" />
            <text x="448" y="45" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
              กฎหมายอาญา (Criminal Law)
            </text>

            {[
              ['เป้าหมาย:', 'ลงโทษผู้ผิด / คุ้มครองสังคม'],
              ['ยอมความ:', 'แผ่นดินไม่ได้ | ต่อส่วนตัวได้'],
              ['ผู้ผิดตาย:', 'สิทธิฟ้องอาญาระงับทันที'],
              ['ลหุโทษ:', 'คุก ≤1 ด. หรือปรับ ≤10,000 บ.'],
            ].map(([k, v], i) => (
              <g key={k} transform={`translate(324, ${76 + i * 26})`}>
                <circle cx="4" cy="-4" r="3" fill="#F43F5E" />
                <text x="14" y="0" fontSize="11" fontWeight="700" fill="var(--text)">
                  {k}{' '}
                  <tspan fontWeight="500" fill="var(--text-sub)">
                    {v}
                  </tspan>
                </text>
              </g>
            ))}

            {/* VS Divider */}
            <circle cx="300" cy="98" r="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.5" />
            <text x="300" y="102" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--text)">
              VS
            </text>

            {/* Bottom Section: 5 Criminal Penalties */}
            <rect x="14" y="192" width="572" height="106" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
            <text x="28" y="214" fontSize="12" fontWeight="800" fill="var(--text)">
              โทษทางอาญา 5 สถาน (เรียงจากหนัก → เบา)
            </text>
            <rect x="404" y="200" width="168" height="21" rx="10.5" fill="#F43F5E" fillOpacity="0.16" stroke="#F43F5E" strokeOpacity="0.45" />
            <text x="488" y="214" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
              คุมประพฤติ ≠ โทษ 5 สถาน!
            </text>

            {[
              { n: '1', label: 'ประหารชีวิต', color: '#BE123C', pct: 100 },
              { n: '2', label: 'จำคุก', color: '#E11D48', pct: 80 },
              { n: '3', label: 'กักขัง', color: '#EA580C', pct: 60 },
              { n: '4', label: 'ปรับ', color: '#D97706', pct: 40 },
              { n: '5', label: 'ริบทรัพย์สิน', color: '#7C3AED', pct: 22 },
            ].map((item, idx) => {
              const x = 28 + idx * 111;
              const meterW = Math.round((88 * item.pct) / 100);
              return (
                <g key={item.n}>
                  <rect
                    x={x}
                    y="229"
                    width="96"
                    height="42"
                    rx="10"
                    fill={item.color}
                    fillOpacity="0.10"
                    stroke={item.color}
                    strokeOpacity="0.42"
                  />
                  {/* Solid pill label */}
                  <rect x={x + 4} y="233" width="88" height="22" rx="8" fill={item.color} />
                  <text x={x + 48} y="248" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
                    {item.n}. {item.label}
                  </text>
                  {/* Descending severity bar */}
                  <rect x={x + 4} y="260" width="88" height="6" rx="3" fill="var(--border)" />
                  <rect x={x + 4} y="260" width={meterW} height="6" rx="3" fill={item.color} />
                  {idx < 4 && (
                    <text x={x + 103.5} y="253" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--text-muted)">
                      ›
                    </text>
                  )}
                </g>
              );
            })}

            <text x="300" y="289" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text-muted)">
              สูตรจำ: ประ • จำ • กัก • ปรับ • ริบ  (ระวังข้อสอบหลอกคำว่า “จำขัง” หรือ “เนรเทศ”)
            </text>
          </svg>
        )}

        {tab === 'gis' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 310"
            role="img"
            aria-label="แผนภาพชั้นข้อมูล GIS แบบ 3 มิติ ร่วมกับดาวเทียม RS และ GPS"
            style={{ fontFamily: FONT_STACK }}
          >
            <defs>
              <linearGradient id="soc-lawgis-beam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Satellite (RS) & scan beam above stack */}
            <polygon points="172,40 132,94 236,94" fill="url(#soc-lawgis-beam)" />
            {/* RS Satellite icon */}
            <g transform="translate(146, 18)">
              <rect x="0" y="10" width="18" height="10" rx="2" fill="#0284C7" />
              <rect x="34" y="10" width="18" height="10" rx="2" fill="#0284C7" />
              <rect x="19" y="8" width="14" height="14" rx="3" fill="#EA580C" />
              <line x1="26" y1="22" x2="26" y2="28" stroke="#F59E0B" strokeWidth="2" />
              <text x="60" y="18" fontSize="11" fontWeight="800" fill="var(--text)">
                RS (ดาวเทียมไทยโชต)
              </text>
              <text x="60" y="32" fontSize="10" fill="var(--text-sub)">
                รับคลื่นระยะไกลไม่สัมผัส
              </text>
            </g>

            {/* Vertical corner alignment dashed pins */}
            {[
              [120, 92, 266],
              [312, 92, 266],
              [216, 113, 287],
            ].map(([lx, y1, y2], idx) => (
              <line
                key={idx}
                x1={lx}
                y1={y1}
                x2={lx}
                y2={y2}
                stroke="var(--text-muted)"
                strokeWidth="1"
                strokeDasharray="3 4"
                strokeOpacity="0.55"
              />
            ))}

            {/* Layer 5 (Base): GIS Composite (cy=266) */}
            <polygon points={isoSideL(216, 266)} fill="#6D28D9" fillOpacity="0.55" />
            <polygon points={isoSideR(216, 266)} fill="#5B21B6" fillOpacity="0.55" />
            <polygon points={isoDiamond(216, 266)} fill="#8B5CF6" fillOpacity="0.28" stroke="#8B5CF6" strokeWidth="1.8" />
            <path d="M 148 266 Q 204 256 284 268" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeOpacity="0.9" />
            <line x1="176" y1="252" x2="254" y2="280" stroke="#F97316" strokeWidth="2" />
            <circle cx="216" cy="264" r="3.5" fill="#F43F5E" />
            <circle cx="246" cy="260" r="3.5" fill="#10B981" />
            <text x="216" y="299" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text-sub)">
              ผลลัพธ์ GIS: วิเคราะห์พื้นที่เสี่ยง &amp; ผังเมือง
            </text>

            {/* Layer 4: Land Use / Forest / Slope (cy=222) */}
            <polygon points={isoSideL(216, 222)} fill="#047857" fillOpacity="0.45" />
            <polygon points={isoSideR(216, 222)} fill="#065F46" fillOpacity="0.45" />
            <polygon points={isoDiamond(216, 222)} fill="#10B981" fillOpacity="0.22" stroke="#10B981" strokeWidth="1.8" />
            <ellipse cx="186" cy="222" rx="20" ry="6.5" fill="#10B981" fillOpacity="0.35" stroke="#10B981" strokeWidth="1" />
            <ellipse cx="244" cy="222" rx="24" ry="8" fill="#F59E0B" fillOpacity="0.32" stroke="#F59E0B" strokeWidth="1" />
            <ellipse cx="244" cy="222" rx="13" ry="4" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 2" />
            <text x="110" y="226" textAnchor="end" fontSize="10.8" fontWeight="700" fill="var(--text)">
              ป่าไม้ / ความลาด
            </text>

            {/* Layer 3: Rivers / Water (cy=178) */}
            <polygon points={isoSideL(216, 178)} fill="#0369A1" fillOpacity="0.42" />
            <polygon points={isoSideR(216, 178)} fill="#075985" fillOpacity="0.42" />
            <polygon points={isoDiamond(216, 178)} fill="#0EA5E9" fillOpacity="0.20" stroke="#0EA5E9" strokeWidth="1.8" />
            <path d="M 142 176 Q 182 167 216 179 T 288 176" fill="none" stroke="#38BDF8" strokeWidth="4.2" strokeLinecap="round" />
            <text x="110" y="182" textAnchor="end" fontSize="10.8" fontWeight="700" fill="var(--text)">
              แม่น้ำ / แหล่งน้ำ
            </text>

            {/* Layer 2: Roads / Buildings (cy=134) */}
            <polygon points={isoSideL(216, 134)} fill="#C2410C" fillOpacity="0.42" />
            <polygon points={isoSideR(216, 134)} fill="#9A3412" fillOpacity="0.42" />
            <polygon points={isoDiamond(216, 134)} fill="#F97316" fillOpacity="0.20" stroke="#F97316" strokeWidth="1.8" />
            <line x1="158" y1="126" x2="274" y2="142" stroke="#F97316" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="194" y1="148" x2="244" y2="122" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="224" y="128" width="10" height="6" fill="#EA580C" />
            <rect x="178" y="132" width="8" height="5" fill="#EA580C" />
            <text x="110" y="138" textAnchor="end" fontSize="10.8" fontWeight="700" fill="var(--text)">
              ถนน &amp; อาคาร
            </text>

            {/* Layer 1 (Top): GPS Pins (cy=92) */}
            <polygon points={isoSideL(216, 92)} fill="#BE123C" fillOpacity="0.42" />
            <polygon points={isoSideR(216, 92)} fill="#9F1239" fillOpacity="0.42" />
            <polygon points={isoDiamond(216, 92)} fill="#F43F5E" fillOpacity="0.18" stroke="#F43F5E" strokeWidth="1.8" />
            {/* Pin markers */}
            {[
              [190, 88],
              [240, 92],
              [214, 98],
            ].map(([px, py], i) => (
              <g key={i} transform={`translate(${px}, ${py})`}>
                <circle cx="0" cy="-10" r="5" fill="#E11D48" stroke="#ffffff" strokeWidth="1.5" />
                <line x1="0" y1="-5" x2="0" y2="1" stroke="#E11D48" strokeWidth="2" />
              </g>
            ))}
            <text x="110" y="96" textAnchor="end" fontSize="10.8" fontWeight="700" fill="var(--text)">
              พิกัดจุด (GPS)
            </text>

            {/* Connector lines to Right 3S cards */}
            <line x1="316" y1="92" x2="348" y2="62" stroke="#F43F5E" strokeWidth="1.4" strokeDasharray="3 3" />
            <line x1="316" y1="178" x2="348" y2="154" stroke="#0EA5E9" strokeWidth="1.4" strokeDasharray="3 3" />
            <line x1="316" y1="266" x2="348" y2="246" stroke="#8B5CF6" strokeWidth="1.4" strokeDasharray="3 3" />

            {/* Right 3S Cards */}
            {[
              {
                y: 22,
                color: '#E11D48',
                tint: '#F43F5E',
                badge: 'GPS • Positioning',
                line1: 'บอกพิกัด Lat / Long / สูง',
                line2: 'ดาวเทียม ≥ 4 ดวง • นำทางกู้ภัย',
              },
              {
                y: 114,
                color: '#0284C7',
                tint: '#0EA5E9',
                badge: 'RS • Remote Sensing',
                line1: 'ภาพดาวเทียม / ทางอากาศ',
                line2: 'จับจุดความร้อนไฟป่า • เมฆพายุ',
              },
              {
                y: 206,
                color: '#7C3AED',
                tint: '#8B5CF6',
                badge: 'GIS • Info Layers',
                line1: 'ซ้อนทับชั้นข้อมูลหลายชั้น',
                line2: 'หาจุดเสี่ยงน้ำท่วม / ทำเลสร้าง รพ.',
              },
            ].map((card) => (
              <g key={card.badge}>
                <rect
                  x="348"
                  y={card.y}
                  width="238"
                  height="80"
                  rx="14"
                  fill={card.tint}
                  fillOpacity="0.11"
                  stroke={card.tint}
                  strokeOpacity="0.48"
                  strokeWidth="1.4"
                />
                <rect x="362" y={card.y + 12} width="144" height="22" rx="11" fill={card.color} />
                <text x="434" y={card.y + 27} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                  {card.badge}
                </text>
                <text x="362" y={card.y + 52} fontSize="11.2" fontWeight="700" fill="var(--text)">
                  {card.line1}
                </text>
                <text x="362" y={card.y + 69} fontSize="10.8" fill="var(--text-sub)">
                  {card.line2}
                </text>
              </g>
            ))}
          </svg>
        )}

        {tab === 'tz' && (
          <>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                marginBottom: 8,
                justifyContent: 'center',
              }}
              role="group"
              aria-label="เลือกเมืองอ้างอิงคำนวณเวลาโลก"
            >
              {[
                { id: 'ny', label: 'ตัวอย่างนิวยอร์ก 20:00 น. (ส.)' },
                { id: 'london', label: 'ตัวอย่างลอนดอน 10:00 น.' },
              ].map((refBtn) => {
                const isOn = tzRef === refBtn.id;
                return (
                  <button
                    key={refBtn.id}
                    type="button"
                    onClick={() => setTzRef(refBtn.id)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      fontFamily: FONT_STACK,
                      cursor: 'pointer',
                      border: `1.5px solid ${isOn ? '#EA580C' : 'var(--border)'}`,
                      background: isOn ? '#EA580C' : 'var(--glass-soft-bg)',
                      color: isOn ? '#ffffff' : 'var(--text-sub)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {refBtn.label}
                  </button>
                );
              })}
            </div>

            <svg
              className="infographic-svg"
              viewBox="0 0 600 298"
              role="img"
              aria-label="แถบเขตเวลาโลกจากลองจิจูด 75 องศาตะวันตก ผ่านกรีนิช 0 องศา สู่ประเทศไทย 105 องศาตะวันออก UTC+7 และญี่ปุ่น 135 องศาตะวันออก"
              style={{ fontFamily: FONT_STACK }}
            >
              <defs>
                <linearGradient id="soc-lawgis-tz-band" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0.45" />
                  <stop offset="35%" stopColor="#0EA5E9" stopOpacity="0.38" />
                  <stop offset="68%" stopColor="#F97316" stopOpacity="0.50" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.42" />
                </linearGradient>
                <marker id="soc-lawgis-tz-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#F97316" />
                </marker>
              </defs>

              {/* Top formula banner */}
              <rect x="16" y="10" width="568" height="36" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="300" y="32" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--text)">
                โลกหมุน 360° ÷ 24 ชม. ={' '}
                <tspan fill="#EA580C" fontWeight="800">
                  15° ต่อ 1 ชั่วโมง
                </tspan>
                {'  •  '}ตะวันออก (+) เร็วกว่า  |  ตะวันตก (−) ช้ากว่า
              </text>

              {/* Calculation jump arc */}
              <path
                d={tzRef === 'ny' ? 'M 78 96 Q 221 48 364 96' : 'M 208 96 Q 286 52 364 96'}
                fill="none"
                stroke="#F97316"
                strokeWidth="2.2"
                strokeDasharray="5 3"
                markerEnd="url(#soc-lawgis-tz-arr)"
              />
              <rect
                x={tzRef === 'ny' ? 104 : 168}
                y="55"
                width="244"
                height="22"
                rx="11"
                fill="#EA580C"
              />
              <text
                x={tzRef === 'ny' ? 226 : 290}
                y="70"
                textAnchor="middle"
                fontSize="10.4"
                fontWeight="700"
                fill="#ffffff"
              >
                {tzData.arcLabel}
              </text>

              {/* Horizontal Longitude-UTC Band */}
              <rect x="20" y="120" width="560" height="44" rx="14" fill="url(#soc-lawgis-tz-band)" stroke="var(--border)" strokeWidth="1.2" />

              {/* Subtle 15° tick marks */}
              {Array.from({ length: 19 }).map((_, i) => {
                const tx = 44 + i * 28.4;
                return (
                  <line
                    key={i}
                    x1={tx}
                    y1="152"
                    x2={tx}
                    y2="164"
                    stroke="var(--text-muted)"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                );
              })}

              {/* City Meridian Nodes */}
              {[
                { x: 78, deg: '75°W', city: 'นิวยอร์ก (NY)', utc: 'UTC−5', time: tzData.ny, color: '#4F46E5', hi: false },
                { x: 208, deg: '0° GMT', city: 'กรีนิช (ลอนดอน)', utc: 'UTC 0', time: tzData.lon, color: '#0284C7', hi: false },
                { x: 364, deg: '105°E', city: 'ไทย (กรุงเทพฯ)', utc: 'UTC+7', time: tzData.th, color: '#EA580C', hi: true },
                { x: 456, deg: '135°E', city: 'โตเกียว', utc: 'UTC+9', time: tzData.jp, color: '#059669', hi: false },
                { x: 542, deg: '180°', city: 'IDL', utc: '±1 วัน', time: 'เปลี่ยนวัน', color: '#7C3AED', hi: false },
              ].map((m) => (
                <g key={m.deg}>
                  <line
                    x1={m.x}
                    y1={m.hi ? 98 : 106}
                    x2={m.x}
                    y2="178"
                    stroke={m.color}
                    strokeWidth={m.hi ? 2.6 : 1.6}
                  />
                  {/* Degree badge on top of band */}
                  <rect x={m.x - 28} y={m.hi ? 94 : 100} width="56" height="21" rx="10.5" fill={m.color} />
                  <text x={m.x} y={m.hi ? 108 : 114} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                    {m.deg}
                  </text>

                  {/* Center pin dot */}
                  <circle cx={m.x} cy="142" r={m.hi ? 8 : 5.5} fill={m.color} stroke="#ffffff" strokeWidth="2" />

                  {/* Labels below band */}
                  <text x={m.x} y="182" textAnchor="middle" fontSize={m.hi ? 11.4 : 10.6} fontWeight="800" fill="var(--text)">
                    {m.city}
                  </text>
                  <text x={m.x} y="197" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={m.color}>
                    {m.utc}
                  </text>
                  <rect
                    x={m.x - 36}
                    y="203"
                    width="72"
                    height="20"
                    rx="10"
                    fill={m.hi ? '#EA580C' : 'var(--glass-soft-bg)'}
                    stroke={m.hi ? 'none' : 'var(--border)'}
                  />
                  <text
                    x={m.x}
                    y="217"
                    textAnchor="middle"
                    fontSize="10.2"
                    fontWeight="700"
                    fill={m.hi ? '#ffffff' : 'var(--text)'}
                  >
                    {m.time}
                  </text>
                </g>
              ))}

              {/* Bottom 2 formula cards */}
              <rect x="16" y="236" width="276" height="52" rx="14" fill="#0EA5E9" fillOpacity="0.11" stroke="#0EA5E9" strokeOpacity="0.4" strokeWidth="1.2" />
              <text x="30" y="256" fontSize="11.2" fontWeight="800" fill="var(--text)">
                สูตรหาผลต่างลองจิจูด (Δλ)
              </text>
              <text x="30" y="275" fontSize="10.8" fill="var(--text-sub)">
                ซีกเดียว (E-E / W-W) จับ “ลบ” • คนละซีก (E-W) จับ “บวก”
              </text>

              <rect x="308" y="236" width="276" height="52" rx="14" fill="#8B5CF6" fillOpacity="0.11" stroke="#8B5CF6" strokeOpacity="0.4" strokeWidth="1.2" />
              <text x="322" y="256" fontSize="11.2" fontWeight="800" fill="var(--text)">
                เส้นแบ่งเขตวันสากล (IDL 180°)
              </text>
              <text x="322" y="275" fontSize="10.8" fill="var(--text-sub)">
                เอเชีย→อเมริกา ลด 1 วัน • อเมริกา→เอเชีย เพิ่ม 1 วัน
              </text>
            </svg>
          </>
        )}
      </div>

      <div className="infographic-callout">
        {callouts[tab].map((c, idx) => (
          <span key={idx} className="infographic-callout-chip">
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   3. soc-pol — การเมืองการปกครอง รัฐธรรมนูญ & สิทธิมนุษยชน
   ========================================================= */
function SocPolInfographic({ accent = DEFAULT_ACCENT }) {
  const [tab, setTab] = useState('powers');

  const tabs = [
    { id: 'powers', label: 'ดุลอำนาจ 3 ฝ่าย' },
    { id: 'agencies', label: 'องค์กรอิสระ 5 แห่ง' },
    { id: 'pyramid', label: 'ลำดับศักดิ์กฎหมาย 6 ชั้น' },
  ];

  const callouts = {
    powers: [
      { label: 'รัฐสภาไทย: ยุบสภา ↔ ไม่ไว้วางใจ' },
      { label: 'สหรัฐฯ (ปธน.): ยุบสภาไม่ได้ ใช้ Impeachment' },
      { label: 'ศาล 4 ประเภท: ยุติธรรม • ปกครอง • รธน. • ทหาร' },
    ],
    agencies: [
      { label: 'องค์กรอิสระ 5 แห่ง ไม่ขึ้นตรงต่อ ครม.!' },
      { label: 'โกง → ป.ป.ช. • งบ → คตง./สตง. • สิทธิ → กสม.' },
      { label: 'เลือกตั้ง → กกต. • ร้องเดือดร้อน → ผู้ตรวจฯ' },
    ],
    pyramid: [
      { label: 'พ.ร.ก. (ฉุกเฉิน) ศักดิ์เท่า พ.ร.บ.!' },
      { label: 'พ.ร.ฎ. ศักดิ์ต่ำกว่า พ.ร.บ.' },
      { label: 'ข้อบัญญัติท้องถิ่นอยู่ล่างสุด (เฉพาะเขต)' },
    ],
  };

  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">อำนาจ 3 ฝ่าย องค์กรอิสระ &amp; ศักดิ์กฎหมาย</h3>
          <p className="infographic-sub">
            {tab === 'powers' && 'การแบ่งแยกและถ่วงดุลอำนาจอธิปไตยตามระบอบรัฐสภาไทย'}
            {tab === 'agencies' && '5 องค์กรอิสระตามรัฐธรรมนูญ พ.ศ. 2560 (ไม่สังกัดฝ่ายบริหาร)'}
            {tab === 'pyramid' && 'พีระมิดลำดับศักดิ์กฎหมายไทย 6 ชั้น เรียงจากสูงสุดสู่ท้องถิ่น'}
          </p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองการเมืองและรัฐธรรมนูญ">
        {tabs.map((t) => (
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
        {tab === 'powers' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 314"
            role="img"
            aria-label="แผนภาพสามเหลี่ยมการถ่วงดุลอำนาจ 3 ฝ่าย นิติบัญญัติ บริหาร ตุลาการ"
            style={{ fontFamily: FONT_STACK }}
          >
            <defs>
              <marker id="soc-pol-arr-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0EA5E9" />
              </marker>
              <marker id="soc-pol-arr-org" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#F97316" />
              </marker>
              <marker id="soc-pol-arr-vio" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#8B5CF6" />
              </marker>
            </defs>

            {/* Subtle circular backdrop ring */}
            <circle cx="300" cy="170" r="88" fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="5 5" />

            {/* Triangle check-and-balance arrows */}
            {/* Legislative -> Executive */}
            <path d="M 218 82 L 136 184" fill="none" stroke="#0EA5E9" strokeWidth="2.2" markerEnd="url(#soc-pol-arr-sky)" />
            {/* Executive -> Legislative */}
            <path d="M 164 192 L 244 92" fill="none" stroke="#F97316" strokeWidth="2.2" markerEnd="url(#soc-pol-arr-org)" />

            {/* Judiciary -> Legislative */}
            <path d="M 458 186 L 376 82" fill="none" stroke="#8B5CF6" strokeWidth="2.2" markerEnd="url(#soc-pol-arr-vio)" />
            {/* Legislative -> Judiciary */}
            <path d="M 352 92 L 434 192" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#soc-pol-arr-sky)" />

            {/* Judiciary -> Executive */}
            <path d="M 380 232 L 222 232" fill="none" stroke="#8B5CF6" strokeWidth="2.2" markerEnd="url(#soc-pol-arr-vio)" />

            {/* Edge action label pills */}
            <rect x="62" y="122" width="116" height="22" rx="11" fill="#0284C7" />
            <text x="120" y="137" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
              ไม่ไว้วางใจ ครม.
            </text>

            <rect x="160" y="148" width="84" height="21" rx="10.5" fill="#EA580C" />
            <text x="202" y="162" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
              ยุบสภาฯ
            </text>

            <rect x="402" y="122" width="140" height="22" rx="11" fill="#7C3AED" />
            <text x="472" y="137" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
              ตรวจ กม. ขัด รธน.
            </text>

            <rect x="351" y="148" width="84" height="21" rx="10.5" fill="#0284C7" />
            <text x="393" y="162" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
              ตรากฎหมาย
            </text>

            <rect x="230" y="219" width="140" height="22" rx="11" fill="#7C3AED" />
            <text x="300" y="234" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#ffffff">
              ตรวจคำสั่งทางปกครอง
            </text>

            {/* Center Sovereignty Emblem */}
            <circle cx="300" cy="176" r="36" fill="var(--glass-soft-bg)" stroke="#F97316" strokeWidth="1.8" />
            <text x="300" y="172" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--text)">
              อธิปไตย
            </text>
            <text x="300" y="187" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-sub)">
              ของปวงชน
            </text>

            {/* Node 1: Top Legislative */}
            <rect x="196" y="16" width="208" height="72" rx="16" fill="#0EA5E9" fillOpacity="0.14" stroke="#0EA5E9" strokeWidth="2" />
            <rect x="220" y="26" width="160" height="23" rx="11.5" fill="#0284C7" />
            <text x="300" y="41" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              นิติบัญญัติ (รัฐสภา)
            </text>
            <text x="300" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              ส.ส. + ส.ว. • ออก พ.ร.บ.
            </text>
            <text x="300" y="80" textAnchor="middle" fontSize="10.4" fill="var(--text-sub)">
              อนุมัติงบประมาณ • ควบคุมรัฐบาล
            </text>

            {/* Node 2: Bottom-Left Executive */}
            <rect x="16" y="196" width="202" height="72" rx="16" fill="#F97316" fillOpacity="0.14" stroke="#F97316" strokeWidth="2" />
            <rect x="34" y="206" width="166" height="23" rx="11.5" fill="#EA580C" />
            <text x="117" y="221" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              บริหาร (คณะรัฐมนตรี)
            </text>
            <text x="117" y="244" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              นายกฯ + รมต. • บริหารประเทศ
            </text>
            <text x="117" y="260" textAnchor="middle" fontSize="10.4" fill="var(--text-sub)">
              ออก พ.ร.ก. (ฉุกเฉิน) &amp; พ.ร.ฎ.
            </text>

            {/* Node 3: Bottom-Right Judiciary */}
            <rect x="382" y="196" width="202" height="72" rx="16" fill="#8B5CF6" fillOpacity="0.14" stroke="#8B5CF6" strokeWidth="2" />
            <rect x="400" y="206" width="166" height="23" rx="11.5" fill="#7C3AED" />
            <text x="483" y="221" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              ตุลาการ (ศาล 4 ประเภท)
            </text>
            <text x="483" y="244" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
              ยุติธรรม • ปกครอง • รธน. • ทหาร
            </text>
            <text x="483" y="260" textAnchor="middle" fontSize="10.4" fill="var(--text-sub)">
              พิจารณาคดีอย่างเป็นอิสระ
            </text>

            {/* Bottom Comparison Strip */}
            <rect x="16" y="278" width="568" height="26" rx="13" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
            <text x="300" y="295" textAnchor="middle" fontSize="10.6" fontWeight="600" fill="var(--text-sub)">
              รัฐสภา (ไทย/อังกฤษ): เชื่อมอำนาจ (ยุบ↔ไม่ไว้วางใจ)  •  ประธานาธิบดี (สหรัฐฯ): แยกเด็ดขาด ยุบสภาไม่ได้
            </text>
          </svg>
        )}

        {tab === 'agencies' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 314"
            role="img"
            aria-label="องค์กรอิสระตามรัฐธรรมนูญ 2560 ทั้ง 5 แห่ง ได้แก่ กกต. ป.ป.ช. คตง./สตง. ผู้ตรวจการแผ่นดิน และ กสม."
            style={{ fontFamily: FONT_STACK }}
          >
            <defs>
              <linearGradient id="soc-pol-hub-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>

            {/* Orbit decoration */}
            <circle cx="300" cy="162" r="108" fill="none" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 6" />

            {/* Connector spokes */}
            {[
              [300, 110, 300, 76, '#0EA5E9'],
              [254, 146, 200, 136, '#F43F5E'],
              [346, 146, 400, 136, '#10B981'],
              [266, 202, 214, 224, '#F59E0B'],
              [334, 202, 386, 224, '#8B5CF6'],
            ].map(([x1, y1, x2, y2, col], idx) => (
              <g key={idx}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth="2.4" strokeOpacity="0.7" />
                <circle cx={x2} cy={y2} r="4" fill={col} />
              </g>
            ))}

            {/* Center Hub */}
            <circle cx="300" cy="162" r="52" fill="url(#soc-pol-hub-grad)" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.5" />
            <text x="300" y="150" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">
              องค์กรอิสระ
            </text>
            <text x="300" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
              5 แห่ง
            </text>
            <text x="300" y="185" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#ffffff" fillOpacity="0.92">
              ตาม รธน. 2560
            </text>

            {/* Top: กกต. */}
            <rect x="200" y="14" width="200" height="62" rx="14" fill="#0EA5E9" fillOpacity="0.13" stroke="#0EA5E9" strokeWidth="1.6" />
            <rect x="260" y="21" width="80" height="20" rx="10" fill="#0284C7" />
            <text x="300" y="35" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
              1. กกต.
            </text>
            <text x="300" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              เลือกตั้ง ส.ส. • การเลือก ส.ว.
            </text>
            <text x="300" y="69" textAnchor="middle" fontSize="10.2" fill="var(--text-sub)">
              เลือกตั้งท้องถิ่น &amp; ประชามติ
            </text>

            {/* Top-Left: ป.ป.ช. */}
            <rect x="14" y="102" width="186" height="68" rx="14" fill="#F43F5E" fillOpacity="0.13" stroke="#F43F5E" strokeWidth="1.6" />
            <rect x="26" y="111" width="82" height="20" rx="10" fill="#E11D48" />
            <text x="67" y="125" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
              2. ป.ป.ช.
            </text>
            <text x="26" y="146" fontSize="11" fontWeight="700" fill="var(--text)">
              ปราบทุจริตนักการเมือง/จนท.
            </text>
            <text x="26" y="161" fontSize="10.2" fill="var(--text-sub)">
              ตรวจบัญชีทรัพย์สิน &amp; ไต่สวน
            </text>

            {/* Top-Right: คตง. / สตง. */}
            <rect x="400" y="102" width="186" height="68" rx="14" fill="#10B981" fillOpacity="0.13" stroke="#10B981" strokeWidth="1.6" />
            <rect x="412" y="111" width="108" height="20" rx="10" fill="#059669" />
            <text x="466" y="125" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
              3. คตง. / สตง.
            </text>
            <text x="412" y="146" fontSize="11" fontWeight="700" fill="var(--text)">
              ตรวจเงินแผ่นดิน &amp; งบประมาณ
            </text>
            <text x="412" y="161" fontSize="10.2" fill="var(--text-sub)">
              กำกับให้โปร่งใสและคุ้มค่า
            </text>

            {/* Bottom-Left: ผู้ตรวจการแผ่นดิน */}
            <rect x="26" y="216" width="234" height="68" rx="14" fill="#F59E0B" fillOpacity="0.13" stroke="#F59E0B" strokeWidth="1.6" />
            <rect x="38" y="225" width="136" height="20" rx="10" fill="#D97706" />
            <text x="106" y="239" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              4. ผู้ตรวจการแผ่นดิน
            </text>
            <text x="38" y="260" fontSize="11" fontWeight="700" fill="var(--text)">
              ตรวจความเดือดร้อนจากรัฐ
            </text>
            <text x="38" y="275" fontSize="10.2" fill="var(--text-sub)">
              รับเรื่องร้องเรียนหน่วยงานรัฐ/จนท.
            </text>

            {/* Bottom-Right: กสม. */}
            <rect x="340" y="216" width="234" height="68" rx="14" fill="#8B5CF6" fillOpacity="0.13" stroke="#8B5CF6" strokeWidth="1.6" />
            <rect x="352" y="225" width="84" height="20" rx="10" fill="#7C3AED" />
            <text x="394" y="239" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#ffffff">
              5. กสม.
            </text>
            <text x="352" y="260" fontSize="11" fontWeight="700" fill="var(--text)">
              คุ้มครองสิทธิมนุษยชน
            </text>
            <text x="352" y="275" fontSize="10.2" fill="var(--text-sub)">
              ตรวจสอบข้อเท็จจริง &amp; เสนอแนะ
            </text>

            {/* Footer badge */}
            <rect x="102" y="291" width="396" height="19" rx="9.5" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            <text x="300" y="304" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-sub)">
              จุดหลอกข้อสอบ: ทั้ง 5 แห่งเป็นอิสระตาม รธน. ไม่ใช่หน่วยงานใต้บังคับบัญชาของนายกฯ/ครม.
            </text>
          </svg>
        )}

        {tab === 'pyramid' && (
          <svg
            className="infographic-svg"
            viewBox="0 0 600 312"
            role="img"
            aria-label="พีระมิดลำดับศักดิ์กฎหมายไทย 6 ชั้น จากรัฐธรรมนูญลงมาถึงข้อบัญญัติท้องถิ่น"
            style={{ fontFamily: FONT_STACK }}
          >
            <defs>
              <marker id="soc-pol-down-arr" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1.5 2 L 5 8.5 L 8.5 2 z" fill="var(--text-muted)" />
              </marker>
            </defs>

            {/* Left Rank Indicator */}
            <text x="20" y="36" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#EA580C">
              สูง
            </text>
            <line x1="20" y1="44" x2="20" y2="274" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#soc-pol-down-arr)" />
            <text x="20" y="291" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#7C3AED">
              ต่ำ
            </text>

            {/* 6-tier Pyramid centered at cx=198 + aligned Right Detail Cards */}
            {[
              {
                rank: 1,
                topW: 120,
                botW: 152,
                label: '1. รัฐธรรมนูญ',
                color: '#EA580C',
                tint: '#F97316',
                detail: 'กฎหมายสูงสุด ห้ามกฎหมายใดขัด/แย้ง',
              },
              {
                rank: 2,
                topW: 156,
                botW: 186,
                label: '2. พ.ร.ป.',
                color: '#D97706',
                tint: '#F59E0B',
                detail: 'พ.ร.บ. ประกอบรัฐธรรมนูญ (เช่น กกต.)',
              },
              {
                rank: 3,
                topW: 190,
                botW: 222,
                label: '3. พ.ร.บ. = พ.ร.ก.',
                color: '#E11D48',
                tint: '#F43F5E',
                detail: 'พ.ร.บ.(สภา) = พ.ร.ก.(ครม. ฉุกเฉิน) ★',
              },
              {
                rank: 4,
                topW: 226,
                botW: 256,
                label: '4. พ.ร.ฎ.',
                color: '#0284C7',
                tint: '#0EA5E9',
                detail: 'พระราชกฤษฎีกา (ศักดิ์ต่ำกว่า พ.ร.บ.)',
              },
              {
                rank: 5,
                topW: 260,
                botW: 292,
                label: '5. กฎกระทรวง',
                color: '#059669',
                tint: '#10B981',
                detail: 'ออกโดยรัฐมนตรีเจ้ากระทรวง',
              },
              {
                rank: 6,
                topW: 296,
                botW: 326,
                label: '6. ข้อบัญญัติท้องถิ่น',
                color: '#7C3AED',
                tint: '#8B5CF6',
                detail: 'เทศบัญญัติ, ข้อบัญญัติ กทม./อบจ./อบต.',
              },
            ].map((tier, idx) => {
              const cx = 194;
              const yTop = 18 + idx * 46;
              const yBot = yTop + 40;
              const yMid = (yTop + yBot) / 2;
              const pts = `${cx - tier.topW / 2},${yTop} ${cx + tier.topW / 2},${yTop} ${cx + tier.botW / 2},${yBot} ${cx - tier.botW / 2},${yBot}`;
              const edgeRight = cx + (tier.topW + tier.botW) / 4;

              return (
                <g key={tier.rank}>
                  <polygon points={pts} fill={tier.color} stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
                  <text
                    x={cx}
                    y={yMid + 4.5}
                    textAnchor="middle"
                    fontSize={tier.rank === 3 ? 11.8 : 11.4}
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {tier.label}
                  </text>

                  {/* Connector line to detail card */}
                  <line
                    x1={edgeRight + 3}
                    y1={yMid}
                    x2="366"
                    y2={yMid}
                    stroke={tier.tint}
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle cx="366" cy={yMid} r="3" fill={tier.tint} />

                  {/* Right detail pill */}
                  <rect
                    x="371"
                    y={yTop + 4}
                    width="218"
                    height="32"
                    rx="10"
                    fill={tier.tint}
                    fillOpacity={tier.rank === 3 ? 0.16 : 0.10}
                    stroke={tier.tint}
                    strokeOpacity={tier.rank === 3 ? 0.65 : 0.38}
                    strokeWidth={tier.rank === 3 ? 1.5 : 1}
                  />
                  <text
                    x="382"
                    y={yMid + 4}
                    fontSize="10.4"
                    fontWeight={tier.rank === 3 ? 800 : 600}
                    fill="var(--text)"
                  >
                    {tier.detail}
                  </text>
                </g>
              );
            })}

            {/* Bottom memory trick */}
            <text x="300" y="303" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
              ท่องไว: รัฐธรรมนูญ → ป. → บ./ก. (เท่ากัน!) → ฎ. → กระทรวง → ท้องถิ่น
            </text>
          </svg>
        )}
      </div>

      <div className="infographic-callout">
        {callouts[tab].map((c, idx) => (
          <span key={idx} className="infographic-callout-chip">
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export const SOCIAL_INFOGRAPHICS = {
  'soc-econ': SocEconInfographic,
  'soc-lawgis': SocLawGisInfographic,
  'soc-pol': SocPolInfographic,
};
