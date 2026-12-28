import React, { useState } from 'react';

const SVG_FONT = "'IBM Plex Sans Thai', 'Kanit', 'Plus Jakarta Sans', sans-serif";

const CALLOUT_DEFAULT = [
  { key: 'a', color: '#10b981' },
  { key: 'b', color: '#0ea5e9' },
  { key: 'c', color: '#f59e0b' },
];

function CalloutBar({ items }) {
  return (
    <div className="infographic-callout">
      {items.map((item, idx) => (
        <span key={item.text} className="infographic-callout-chip">
          <span
            aria-hidden="true"
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: item.color || CALLOUT_DEFAULT[idx % CALLOUT_DEFAULT.length].color,
              flexShrink: 0,
            }}
          />
          {item.text}
        </span>
      ))}
    </div>
  );
}

/* =========================================================
   1. chem-mole: สะพานโมล 4 แขน & สูตรเอมพิริคัล → โมเลกุล
   ========================================================= */
function ChemMoleInfographic({ accent = '#10B981' }) {
  const [tab, setTab] = useState('bridge');

  const tabs = [
    { id: 'bridge', label: 'สะพานโมล (Mole Bridge)' },
    { id: 'empirical', label: 'เอมพิริคัล → โมเลกุล' },
  ];

  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">โมลและสูตรเคมี (Mole & Chemical Formulas)</h3>
          <p className="infographic-sub">
            {tab === 'bridge'
              ? 'สะพานโมล 4 แขน: เข้าหาโมลให้หาร • ออกจากโมลให้คูณ'
              : 'ลำดับแปลง % หรือ g สู่สูตรอย่างง่ายและสูตรโมเลกุล'}
          </p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองแผนภาพโมลและสูตรเคมี">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 314"
          role="img"
          aria-label={
            tab === 'bridge'
              ? 'แผนภาพสะพานโมล 4 แขน เชื่อมมวล จำนวนอนุภาค ปริมาตรแก๊สที่ STP และสารละลาย'
              : 'แผนภาพลำดับขั้นตอนหาสูตรเอมพิริคัลและสูตรโมเลกุล พร้อมกฎคูณปรับจำนวนเต็ม'
          }
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <linearGradient id="chem-mole-hub-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="55%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
            <radialGradient id="chem-mole-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
              <stop offset="70%" stopColor="#14b8a6" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="chem-mole-mf-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <marker
              id="chem-mole-arrow-in"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#10b981" />
            </marker>
            <marker
              id="chem-mole-arrow-out"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#f59e0b" />
            </marker>
          </defs>

          {tab === 'bridge' ? (
            <g>
              {/* Top rule strip */}
              <rect
                x="130"
                y="10"
                width="340"
                height="24"
                rx="12"
                fill="rgba(16, 185, 129, 0.12)"
                stroke="rgba(16, 185, 129, 0.42)"
                strokeWidth="1"
              />
              <circle cx="152" cy="22" r="4" fill="#10b981" />
              <text x="162" y="26" fontSize="11" fontWeight="600" fill="var(--text)">
                เข้าหาโมล = หาร (÷)
              </text>
              <line x1="292" y1="16" x2="292" y2="28" stroke="var(--border)" strokeWidth="1.2" />
              <circle cx="312" cy="22" r="4" fill="#f59e0b" />
              <text x="322" y="26" fontSize="11" fontWeight="600" fill="var(--text)">
                ออกจากโมล = คูณ (×)
              </text>

              {/* Soft radial aura behind Mole Hub */}
              <circle cx="300" cy="160" r="88" fill="url(#chem-mole-glow)" />
              <circle
                cx="300"
                cy="160"
                r="62"
                fill="none"
                stroke="rgba(16, 185, 129, 0.35)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {/* Connectors: Inbound (solid emerald) & Outbound (dashed amber) */}
              {/* TL: Mass <-> Mole */}
              <path
                d="M 180 88 Q 228 96 258 128"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
                markerEnd="url(#chem-mole-arrow-in)"
              />
              <path
                d="M 252 142 Q 218 126 182 110"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                markerEnd="url(#chem-mole-arrow-out)"
              />
              <rect x="190" y="76" width="66" height="22" rx="11" fill="#059669" />
              <text x="223" y="91" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                g ÷ MW
              </text>
              <rect x="192" y="122" width="52" height="19" rx="9.5" fill="rgba(245, 158, 11, 0.16)" stroke="#f59e0b" strokeWidth="1" />
              <text x="218" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                × MW
              </text>

              {/* TR: Particles <-> Mole */}
              <path
                d="M 420 88 Q 372 96 342 128"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
                markerEnd="url(#chem-mole-arrow-in)"
              />
              <path
                d="M 348 142 Q 382 126 418 110"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                markerEnd="url(#chem-mole-arrow-out)"
              />
              <rect x="334" y="76" width="82" height="22" rx="11" fill="#7c3aed" />
              <text x="375" y="91" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                ÷ 6.02×10²³
              </text>
              <rect x="356" y="122" width="54" height="19" rx="9.5" fill="rgba(245, 158, 11, 0.16)" stroke="#f59e0b" strokeWidth="1" />
              <text x="383" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                × Nₐ
              </text>

              {/* BL: STP Gas <-> Mole */}
              <path
                d="M 180 226 Q 228 218 258 190"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
                markerEnd="url(#chem-mole-arrow-in)"
              />
              <path
                d="M 252 176 Q 218 192 182 206"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                markerEnd="url(#chem-mole-arrow-out)"
              />
              <rect x="184" y="218" width="76" height="22" rx="11" fill="#0284c7" />
              <text x="222" y="233" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                ÷ 22.4 dm³
              </text>
              <rect x="190" y="177" width="58" height="19" rx="9.5" fill="rgba(245, 158, 11, 0.16)" stroke="#f59e0b" strokeWidth="1" />
              <text x="219" y="190" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                × 22.4
              </text>

              {/* BR: Solution <-> Mole */}
              <path
                d="M 420 226 Q 372 218 342 190"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
                markerEnd="url(#chem-mole-arrow-in)"
              />
              <path
                d="M 348 176 Q 382 192 418 206"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                markerEnd="url(#chem-mole-arrow-out)"
              />
              <rect x="342" y="218" width="72" height="22" rx="11" fill="#d97706" />
              <text x="378" y="233" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                CV / 1000
              </text>
              <rect x="348" y="177" width="66" height="19" rx="9.5" fill="rgba(245, 158, 11, 0.16)" stroke="#f59e0b" strokeWidth="1" />
              <text x="381" y="190" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                M × V(dm³)
              </text>

              {/* Central Mole Hub Hexagon */}
              <polygon
                points="300,108 346,134 346,186 300,212 254,186 254,134"
                fill="url(#chem-mole-hub-grad)"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="2"
              />
              <polygon
                points="300,115 339,138 339,182 300,205 261,182 261,138"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1"
              />
              <text x="300" y="150" textAnchor="middle" fontSize="12" fontWeight="600" fill="#ffffff">
                ศูนย์กลาง
              </text>
              <text x="300" y="171" textAnchor="middle" fontSize="18" fontWeight="800" fill="#ffffff">
                โมล (n)
              </text>
              <text x="300" y="189" textAnchor="middle" fontSize="11" fontWeight="600" fill="#ffffff">
                1 mol
              </text>

              {/* Node 1: Top-Left Mass */}
              <rect
                x="14"
                y="46"
                width="164"
                height="86"
                rx="16"
                fill="rgba(16, 185, 129, 0.12)"
                stroke="#10b981"
                strokeWidth="1.6"
              />
              <rect x="26" y="57" width="76" height="22" rx="11" fill="#059669" />
              <text x="64" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                มวล (Mass)
              </text>
              {/* Balance icon */}
              <g transform="translate(142,57)" stroke="#10b981" strokeWidth="1.6" fill="none" strokeLinecap="round">
                <line x1="12" y1="3" x2="12" y2="18" />
                <line x1="3" y1="7" x2="21" y2="7" />
                <path d="M 3 7 L 0 14 L 6 14 Z" fill="rgba(16,185,129,0.28)" />
                <path d="M 21 7 L 18 14 L 24 14 Z" fill="rgba(16,185,129,0.28)" />
              </g>
              <text x="26" y="100" fontSize="13.5" fontWeight="700" fill="var(--text)">
                n = g / MW
              </text>
              <text x="26" y="119" fontSize="10.2" fill="var(--text-sub)">
                H₂O=18 • CO₂=44 • O₂=32
              </text>

              {/* Node 2: Top-Right Particles */}
              <rect
                x="422"
                y="46"
                width="164"
                height="86"
                rx="16"
                fill="rgba(139, 92, 246, 0.12)"
                stroke="#8b5cf6"
                strokeWidth="1.6"
              />
              <rect x="434" y="57" width="90" height="22" rx="11" fill="#7c3aed" />
              <text x="479" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                อนุภาค (N)
              </text>
              {/* Particle cluster icon */}
              <g transform="translate(550,57)">
                <circle cx="8" cy="12" r="5" fill="#8b5cf6" fillOpacity="0.8" />
                <circle cx="18" cy="7" r="4" fill="#a78bfa" fillOpacity="0.85" />
                <circle cx="19" cy="16" r="3.4" fill="#7c3aed" fillOpacity="0.85" />
              </g>
              <text x="434" y="100" fontSize="12" fontWeight="700" fill="var(--text)">
                6.02×10²³ ตัว/mol
              </text>
              <text x="434" y="119" fontSize="10.2" fill="var(--text-sub)">
                อะตอม = n × เลขห้อย × Nₐ
              </text>

              {/* Node 3: Bottom-Left Gas STP */}
              <rect
                x="14"
                y="180"
                width="164"
                height="98"
                rx="16"
                fill="rgba(14, 165, 233, 0.12)"
                stroke="#0ea5e9"
                strokeWidth="1.6"
              />
              <rect x="26" y="191" width="96" height="22" rx="11" fill="#0284c7" />
              <text x="74" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                แก๊สที่ STP
              </text>
              {/* Gas bubbles icon */}
              <g transform="translate(143,190)">
                <circle cx="9" cy="14" r="5.5" fill="rgba(14,165,233,0.28)" stroke="#0ea5e9" strokeWidth="1.5" />
                <circle cx="19" cy="6" r="3.5" fill="rgba(14,165,233,0.28)" stroke="#0ea5e9" strokeWidth="1.3" />
              </g>
              <text x="26" y="232" fontSize="13" fontWeight="700" fill="var(--text)">
                22.4 dm³ / mol
              </text>
              <text x="26" y="249" fontSize="10.2" fill="var(--text-sub)">
                0 °C, 1 atm (เฉพาะแก๊ส!)
              </text>
              <rect
                x="24"
                y="255"
                width="144"
                height="18"
                rx="9"
                fill="rgba(244, 63, 94, 0.15)"
                stroke="rgba(244, 63, 94, 0.55)"
                strokeWidth="0.9"
              />
              <text x="96" y="268" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                ⚠ H₂O (เหลว) ใช้ไม่ได้!
              </text>

              {/* Node 4: Bottom-Right Solution */}
              <rect
                x="422"
                y="180"
                width="164"
                height="98"
                rx="16"
                fill="rgba(245, 158, 11, 0.12)"
                stroke="#f59e0b"
                strokeWidth="1.6"
              />
              <rect x="434" y="191" width="96" height="22" rx="11" fill="#d97706" />
              <text x="482" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                สารละลาย (M)
              </text>
              {/* Flask icon */}
              <g transform="translate(550,190)" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M 8 2 L 8 8 L 2 20 L 20 20 L 14 8 L 14 2 Z" />
                <path d="M 5 14 L 17 14 L 19 19 L 3 19 Z" fill="rgba(245,158,11,0.35)" stroke="none" />
              </g>
              <text x="434" y="232" fontSize="13.5" fontWeight="700" fill="var(--text)">
                n = CV / 1000
              </text>
              <text x="434" y="250" fontSize="10.2" fill="var(--text-sub)">
                C = โมลาร์ (mol/dm³)
              </text>
              <text x="434" y="266" fontSize="10.2" fill="var(--text-sub)">
                V = cm³ (1 dm³ = 1,000 cm³)
              </text>

              {/* Footer note */}
              <text x="300" y="302" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-muted)">
                สูตรรวม: n = g / MW = N / (6.02×10²³) = V(แก๊ส STP) / 22.4 = CV(cm³) / 1000
              </text>
            </g>
          ) : (
            <g>
              {/* Example context pill */}
              <rect
                x="110"
                y="10"
                width="380"
                height="24"
                rx="12"
                fill="rgba(16, 185, 129, 0.12)"
                stroke="rgba(16, 185, 129, 0.4)"
                strokeWidth="1"
              />
              <text x="300" y="26" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
                ตัวอย่างกลูโคส: C 40%, H 6.67%, O 53.33% • MW = 180 g/mol
              </text>

              {/* Row 1: 4 nodes (% -> g -> mol -> หารตัวน้อยสุด) */}
              {/* Node 1: % */}
              <rect x="20" y="48" width="122" height="72" rx="14" fill="rgba(14, 165, 233, 0.12)" stroke="#0ea5e9" strokeWidth="1.5" />
              <rect x="32" y="57" width="60" height="20" rx="10" fill="#0284c7" />
              <text x="62" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">ขั้นที่ 1</text>
              <text x="81" y="93" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">% โดยมวล</text>
              <text x="81" y="110" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">สมมติสาร 100 g</text>

              {/* Arrow 1->2 */}
              <path d="M 145 84 L 163 84" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#chem-mole-arrow-in)" />

              {/* Node 2: g */}
              <rect x="166" y="48" width="122" height="72" rx="14" fill="rgba(20, 184, 166, 0.12)" stroke="#14b8a6" strokeWidth="1.5" />
              <rect x="178" y="57" width="60" height="20" rx="10" fill="#0d9488" />
              <text x="208" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">ขั้นที่ 2</text>
              <text x="227" y="93" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">มวล (g)</text>
              <text x="227" y="110" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">40 : 6.67 : 53.33</text>

              {/* Arrow 2->3 */}
              <path d="M 291 84 L 309 84" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#chem-mole-arrow-in)" />

              {/* Node 3: mol */}
              <rect x="312" y="48" width="122" height="72" rx="14" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.5" />
              <rect x="324" y="57" width="60" height="20" rx="10" fill="#059669" />
              <text x="354" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">ขั้นที่ 3</text>
              <text x="373" y="93" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">โมล (mol)</text>
              <text x="373" y="110" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">÷ 12, 1, 16</text>

              {/* Arrow 3->4 */}
              <path d="M 437 84 L 455 84" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#chem-mole-arrow-in)" />

              {/* Node 4: Divide smallest */}
              <rect x="458" y="48" width="122" height="72" rx="14" fill="rgba(245, 158, 11, 0.13)" stroke="#f59e0b" strokeWidth="1.5" />
              <rect x="470" y="57" width="60" height="20" rx="10" fill="#d97706" />
              <text x="500" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">ขั้นที่ 4</text>
              <text x="519" y="93" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">หารตัวน้อยสุด</text>
              <text x="519" y="110" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">÷ 3.33 → 1 : 2 : 1</text>

              {/* S-curve connector Row 1 -> Row 2 */}
              <path
                d="M 519 120 C 519 144, 100 132, 100 156"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5 4"
                markerEnd="url(#chem-mole-arrow-in)"
              />
              <rect x="206" y="128" width="188" height="20" rx="10" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="1" />
              <text x="300" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                ปรับให้เป็นจำนวนเต็มอย่างต่ำ!
              </text>

              {/* Row 2: 3 payoff nodes */}
              {/* Node 5: Empirical */}
              <rect x="20" y="160" width="160" height="74" rx="16" fill="rgba(16, 185, 129, 0.14)" stroke="#10b981" strokeWidth="1.8" />
              <rect x="34" y="169" width="84" height="20" rx="10" fill="#059669" />
              <text x="76" y="183" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">สูตรอย่างง่าย</text>
              <text x="100" y="207" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--text)">CH₂O</text>
              <text x="100" y="224" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">EF = 12+2+16 = 30</text>

              {/* Arrow 5->6 */}
              <path d="M 183 197 L 214 197" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#chem-mole-arrow-in)" />

              {/* Node 6: Multiply n */}
              <rect x="218" y="160" width="164" height="74" rx="16" fill="rgba(139, 92, 246, 0.14)" stroke="#8b5cf6" strokeWidth="1.8" />
              <rect x="250" y="169" width="100" height="20" rx="10" fill="#7c3aed" />
              <text x="300" y="183" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">คูณตัวคูณ (× n)</text>
              <text x="300" y="207" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text)">n = MW / EF</text>
              <text x="300" y="224" textAnchor="middle" fontSize="11" fill="var(--text-sub)">180 / 30 = 6</text>

              {/* Arrow 6->7 */}
              <path d="M 385 197 L 416 197" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#chem-mole-arrow-in)" />

              {/* Node 7: Molecular Formula Hero */}
              <rect x="420" y="160" width="160" height="74" rx="16" fill="url(#chem-mole-mf-grad)" />
              <rect x="444" y="169" width="112" height="20" rx="10" fill="rgba(255,255,255,0.22)" />
              <text x="500" y="183" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">สูตรโมเลกุล (MF)</text>
              <text x="500" y="208" textAnchor="middle" fontSize="18" fontWeight="800" fill="#ffffff">C₆H₁₂O₆</text>
              <text x="500" y="224" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#ffffff">(CH₂O)₆ • MW = 180</text>

              {/* Bottom rounding warning strip */}
              <rect
                x="20"
                y="248"
                width="560"
                height="54"
                rx="14"
                fill="rgba(245, 158, 11, 0.1)"
                stroke="rgba(245, 158, 11, 0.45)"
                strokeWidth="1.2"
              />
              <text x="300" y="266" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                ⚠ กฎเหล็กห้ามปัดทศนิยมทิ้ง! ต้องคูณทุกธาตุด้วยเลขจำนวนเต็มพร้อมกัน
              </text>
              <rect x="38" y="273" width="164" height="23" rx="11.5" fill="rgba(245, 158, 11, 0.18)" stroke="#f59e0b" strokeWidth="1" />
              <text x="120" y="288" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                .50 → ×2 (1:1.5 → Fe₂O₃)
              </text>
              <rect x="218" y="273" width="174" height="23" rx="11.5" fill="rgba(244, 63, 94, 0.15)" stroke="#f43f5e" strokeWidth="1" />
              <text x="305" y="288" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                .33/.67 → ×3 (1:1.33 → Fe₃O₄)
              </text>
              <rect x="408" y="273" width="154" height="23" rx="11.5" fill="rgba(139, 92, 246, 0.15)" stroke="#8b5cf6" strokeWidth="1" />
              <text x="485" y="288" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                .25/.75 → ×4 (1:1.25 → 4:5)
              </text>
            </g>
          )}
        </svg>
      </div>

      <CalloutBar
        items={
          tab === 'bridge'
            ? [
                { text: '1 mol = 6.02 × 10²³ อนุภาค', color: '#8b5cf6' },
                { text: 'แก๊สที่ STP (0°C, 1 atm) = 22.4 dm³', color: '#0ea5e9' },
                { text: 'ระวัง: H₂O (เหลว) ห้ามหาร 22.4', color: '#f43f5e' },
              ]
            : [
                { text: 'เผาไหม้: g(C) = (12/44)·g(CO₂)', color: '#10b981' },
                { text: 'g(H) = (2/18)·g(H₂O)', color: '#0ea5e9' },
                { text: 'g(O) = gสาร − g(C) − g(H)', color: '#f59e0b' },
              ]
        }
      />
    </div>
  );
}

/* =========================================================
   2. chem-sol: แผนที่หน่วยความเข้มข้น • เจือจาง • คอลลิเกทีฟ
   ========================================================= */
// 12 solute particles densely packed inside 50 mL liquid (y=202..238, exact 1:4 of 200 mL)
const SOLUTE_BEFORE = [
  [73, 213], [93, 212], [113, 214], [133, 212], [153, 214], [172, 213],
  [79, 228], [98, 229], [118, 227], [138, 229], [158, 227], [173, 229],
];

// Same 12 solute particles evenly dispersed inside 200 mL liquid (y=94..238)
const SOLUTE_AFTER = [
  [432, 110], [478, 106], [524, 114],
  [452, 142], [498, 138], [532, 152],
  [430, 174], [476, 178], [522, 184],
  [448, 214], [496, 220], [530, 226],
];

function ChemSolInfographic({ accent = '#10B981' }) {
  const [tab, setTab] = useState('units');

  const tabs = [
    { id: 'units', label: 'แผนที่หน่วยความเข้มข้น' },
    { id: 'dilution', label: 'เจือจาง C₁V₁=C₂V₂' },
    { id: 'colligative', label: 'คอลลิเกทีฟ ΔTb/ΔTf' },
  ];

  const leftUnits = [
    { badge: '% w/w', color: '#0d9488', tint: 'rgba(20, 184, 166, 0.12)', stroke: '#14b8a6', formula: 'g ตัวละลาย ÷ g สารละลาย × 100', note: 'บวกมวลตัวละลาย + ตัวทำละลาย!' },
    { badge: 'ppm', color: '#059669', tint: 'rgba(16, 185, 129, 0.12)', stroke: '#10b981', formula: 'g ตัวละลาย ÷ g สารละลาย × 10⁶', note: '≈ mg/kg • 1 ppm = 1,000 ppb' },
    { badge: 'm', color: '#7c3aed', tint: 'rgba(139, 92, 246, 0.12)', stroke: '#8b5cf6', formula: 'n ตัวละลาย ÷ kg ตัวทำละลาย', note: 'โมแลลิตี — ใช้คิด ΔTb, ΔTf' },
    { badge: 'X', color: '#0f766e', tint: 'rgba(15, 118, 110, 0.12)', stroke: '#14b8a6', formula: 'XA = nA ÷ (nA + nB)', note: 'เศษส่วนโมล • ผลรวม X = 1 เสมอ' },
  ];

  const rightUnits = [
    { badge: '% w/v', color: '#0284c7', tint: 'rgba(14, 165, 233, 0.12)', stroke: '#0ea5e9', formula: 'g ตัวละลาย ÷ cm³ สารละลาย × 100', note: 'เช่น น้ำเกลือและยาน้ำ' },
    { badge: '% v/v', color: '#2563eb', tint: 'rgba(59, 130, 246, 0.12)', stroke: '#3b82f6', formula: 'cm³ ตัวละลาย ÷ cm³ สารละลาย × 100', note: 'เช่น แอลกอฮอล์ในน้ำ' },
    { badge: 'M', color: '#d97706', tint: 'rgba(245, 158, 11, 0.13)', stroke: '#f59e0b', formula: 'n ÷ V(dm³) • โมลาริตี', note: '(g × 1000) ÷ (MW × V_cm³)' },
  ];

  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">สารละลายและความเข้มข้น (Solutions)</h3>
          <p className="infographic-sub">
            {tab === 'units'
              ? 'จัดกลุ่ม 7 หน่วยความเข้มข้นตามการขึ้นกับอุณหภูมิ'
              : tab === 'dilution'
                ? 'ตัวอย่าง HCl 6 M, 50 mL + น้ำ 150 mL → 1.5 M, 200 mL'
                : 'เติมตัวละลาย → จุดเดือดขึ้น (Tb↑) จุดเยือกแข็งลง (Tf↓)'}
          </p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองแผนภาพสารละลาย">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 314"
          role="img"
          aria-label={
            tab === 'units'
              ? 'แผนที่หน่วยความเข้มข้นทั้ง 7 หน่วย แยกตามการขึ้นกับอุณหภูมิ'
              : tab === 'dilution'
                ? 'แผนภาพบีกเกอร์เปรียบเทียบก่อนและหลังเจือจาง แสดงอนุภาคตัวละลายคงที่เท่าเดิม'
                : 'เทอร์โมมิเตอร์คู่แสดงจุดเดือดสูงขึ้นและจุดเยือกแข็งต่ำลงของสารละลายกลูโคสเทียบกับน้ำบริสุทธิ์'
          }
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <linearGradient id="chem-sol-liq-hi" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.68" />
            </linearGradient>
            <linearGradient id="chem-sol-liq-lo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient id="chem-sol-hot" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="chem-sol-cold" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id="chem-sol-bridge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <marker
              id="chem-sol-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0ea5e9" />
            </marker>
          </defs>

          {tab === 'units' && (
            <g>
              {/* Column headers */}
              <rect x="16" y="14" width="276" height="28" rx="14" fill="#0d9488" />
              <text x="154" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                ไม่ขึ้นกับอุณหภูมิ (ฐานมวล / โมล)
              </text>

              <rect x="308" y="14" width="276" height="28" rx="14" fill="#0284c7" />
              <text x="446" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                ขึ้นกับอุณหภูมิ (ฐานปริมาตร V)
              </text>

              {/* Left 4 units */}
              {leftUnits.map((u, i) => {
                const y = 52 + i * 62;
                return (
                  <g key={u.badge}>
                    <rect x="16" y={y} width="276" height="54" rx="14" fill={u.tint} stroke={u.stroke} strokeWidth="1.4" />
                    <rect x="26" y={y + 13} width="58" height="28" rx="10" fill={u.color} />
                    <text x="55" y={y + 31} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                      {u.badge}
                    </text>
                    <text x="94" y={y + 23} fontSize="10.4" fontWeight="700" fill="var(--text)">
                      {u.formula}
                    </text>
                    <text x="94" y={y + 41} fontSize="10.2" fill="var(--text-sub)">
                      {u.note}
                    </text>
                  </g>
                );
              })}

              {/* Right 3 units */}
              {rightUnits.map((u, i) => {
                const y = 52 + i * 62;
                return (
                  <g key={u.badge}>
                    <rect x="308" y={y} width="276" height="54" rx="14" fill={u.tint} stroke={u.stroke} strokeWidth="1.4" />
                    <rect x="318" y={y + 13} width="58" height="28" rx="10" fill={u.color} />
                    <text x="347" y={y + 31} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                      {u.badge}
                    </text>
                    <text x="386" y={y + 23} fontSize="10.4" fontWeight="700" fill="var(--text)">
                      {u.formula}
                    </text>
                    <text x="386" y={y + 41} fontSize="10.2" fill="var(--text-sub)">
                      {u.note}
                    </text>
                  </g>
                );
              })}

              {/* Shortcut conversion hero card */}
              <rect x="308" y="238" width="276" height="54" rx="14" fill="url(#chem-sol-bridge)" />
              <text x="446" y="259" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                ⚡ สูตรลัดแปลง % w/w → M
              </text>
              <text x="446" y="279" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">
                M = (10 × %w/w × d) / MW
              </text>

              <text x="300" y="307" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-muted)">
                d = ความหนาแน่นสารละลาย (g/cm³) • m ใช้กับโจทย์คอลลิเกทีฟเพราะไม่เปลี่ยนตามอุณหภูมิ
              </text>
            </g>
          )}

          {tab === 'dilution' && (
            <g>
              {/* Top callout banner */}
              <rect
                x="78"
                y="12"
                width="444"
                height="24"
                rx="12"
                fill="rgba(16, 185, 129, 0.12)"
                stroke="rgba(16, 185, 129, 0.4)"
                strokeWidth="1"
              />
              <text x="300" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
                เติมน้ำเพิ่ม → สีจางลง (C ลดลง) แต่จำนวนอนุภาคตัวละลายเท่าเดิม!
              </text>

              {/* Before Header */}
              <rect x="58" y="48" width="128" height="22" rx="11" fill="#059669" />
              <text x="122" y="63" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                ก่อนเจือจาง (1)
              </text>

              {/* Beaker 1 Liquid (50 mL = 36px height, exact 1:4 of 200 mL) */}
              <rect x="60" y="202" width="124" height="36" rx="7" fill="url(#chem-sol-liq-hi)" />
              <ellipse cx="122" cy="202" rx="62" ry="5" fill="rgba(16, 185, 129, 0.48)" />
              {/* Beaker 1 Solute Particles (12) */}
              {SOLUTE_BEFORE.map(([cx, cy], i) => (
                <circle
                  key={`b-${i}`}
                  cx={cx}
                  cy={cy}
                  r="4.6"
                  fill="#ffffff"
                  fillOpacity="0.92"
                  stroke="#059669"
                  strokeWidth="1.6"
                />
              ))}
              {/* Beaker 1 Glass Outline */}
              <path
                d="M 52 80 L 58 84 L 58 232 Q 58 241 68 241 L 176 241 Q 186 241 186 232 L 186 84 L 192 80"
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Exact linear ticks: 200=94, 150=130, 100=166, 50=202 */}
              {[94, 130, 166, 202].map((ty, idx) => (
                <g key={`t1-${ty}`}>
                  <line x1="60" y1={ty} x2="68" y2={ty} stroke="var(--text-muted)" strokeWidth="1.3" />
                  <text x="48" y={ty + 3} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
                    {(4 - idx) * 50}
                  </text>
                </g>
              ))}
              <text x="122" y="262" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
                C₁ = 6 M • V₁ = 50 mL
              </text>
              <text x="122" y="280" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                n₁ = 0.30 mol (12 อนุภาค)
              </text>

              {/* Center Water Addition & Formula */}
              <g transform="translate(274,56)">
                <path
                  d="M 26 2 C 26 2, 12 20, 12 29 A 14 14 0 0 0 40 29 C 40 20, 26 2, 26 2 Z"
                  fill="rgba(14, 165, 233, 0.25)"
                  stroke="#0ea5e9"
                  strokeWidth="2"
                />
                <circle cx="21" cy="27" r="3" fill="rgba(255,255,255,0.65)" />
              </g>
              <text x="300" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                + เติมน้ำกลั่น 150 mL
              </text>
              <path
                d="M 206 126 Q 300 116 392 126"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="2.4"
                markerEnd="url(#chem-sol-arrow)"
              />

              {/* Central formula badge */}
              <rect x="220" y="142" width="160" height="62" rx="16" fill="url(#chem-sol-bridge)" />
              <text x="300" y="167" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">
                C₁V₁ = C₂V₂
              </text>
              <text x="300" y="185" textAnchor="middle" fontSize="11" fontWeight="600" fill="#ffffff">
                6 × 50 = 1.5 × 200
              </text>
              <text x="300" y="199" textAnchor="middle" fontSize="10" fontWeight="600" fill="#ffffff">
                = 300 mmol (คงที่!)
              </text>

              <rect
                x="216"
                y="214"
                width="168"
                height="22"
                rx="11"
                fill="rgba(14, 165, 233, 0.14)"
                stroke="#0ea5e9"
                strokeWidth="1.1"
              />
              <text x="300" y="229" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                Vน้ำเติม = V₂ − V₁ = 150 mL
              </text>

              {/* After Header */}
              <rect x="414" y="48" width="128" height="22" rx="11" fill="#0284c7" />
              <text x="478" y="63" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                หลังเจือจาง (2)
              </text>

              {/* Beaker 2 Liquid (200 mL = 144px height, exact 4× of 50 mL) */}
              <rect x="416" y="94" width="124" height="144" rx="7" fill="url(#chem-sol-liq-lo)" />
              <ellipse cx="478" cy="94" rx="62" ry="5" fill="rgba(14, 165, 233, 0.28)" />
              <ellipse cx="478" cy="94" rx="34" ry="2.8" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
              {/* Beaker 2 Solute Particles (EXACT SAME 12!) */}
              {SOLUTE_AFTER.map(([cx, cy], i) => (
                <circle
                  key={`a-${i}`}
                  cx={cx}
                  cy={cy}
                  r="4.6"
                  fill="#ffffff"
                  fillOpacity="0.92"
                  stroke="#059669"
                  strokeWidth="1.6"
                />
              ))}
              {/* Beaker 2 Glass Outline */}
              <path
                d="M 408 80 L 414 84 L 414 232 Q 414 241 424 241 L 532 241 Q 542 241 542 232 L 542 84 L 548 80"
                fill="none"
                stroke="var(--text-sub)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Exact linear ticks: 200=94, 150=130, 100=166, 50=202 */}
              {[94, 130, 166, 202].map((ty, idx) => (
                <g key={`t2-${ty}`}>
                  <line x1="532" y1={ty} x2="540" y2={ty} stroke="var(--text-muted)" strokeWidth="1.3" />
                  <text x="550" y={ty + 3} fontSize="9.5" fill="var(--text-muted)">
                    {(4 - idx) * 50}
                  </text>
                </g>
              ))}
              <text x="478" y="262" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
                C₂ = 1.5 M • V₂ = 200 mL
              </text>
              <text x="478" y="280" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                n₂ = 0.30 mol (12 อนุภาคเดิม!)
              </text>

              <text x="300" y="305" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-muted)">
                ระวังโจทย์ถาม “เติมน้ำเพิ่มกี่ mL” ต้องเอา V₂ − V₁ เสมอ (ห้ามตอบ V₂ ทันที!)
              </text>
            </g>
          )}

          {tab === 'colligative' && (
            <g>
              <rect
                x="88"
                y="10"
                width="424"
                height="24"
                rx="12"
                fill="rgba(139, 92, 246, 0.12)"
                stroke="rgba(139, 92, 246, 0.4)"
                strokeWidth="1"
              />
              <text x="300" y="26" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
                ตัวอย่าง: กลูโคส 36 g ในน้ำ 400 g (0.5 m) • Kb = 0.51 • Kf = 1.86 °C/m
              </text>

              {/* Left Panel: Boiling Point Elevation */}
              <rect x="18" y="46" width="272" height="178" rx="18" fill="rgba(244, 63, 94, 0.08)" stroke="rgba(244, 63, 94, 0.45)" strokeWidth="1.5" />
              <rect x="34" y="56" width="186" height="22" rx="11" fill="#e11d48" />
              <text x="127" y="71" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                จุดเดือดสูงขึ้น (ΔTb = Kb·m)
              </text>

              {/* Thermometer Tb 1: Pure Water */}
              <rect x="52" y="92" width="18" height="82" rx="9" fill="var(--glass-soft-bg)" stroke="var(--text-sub)" strokeWidth="1.6" />
              <rect x="56" y="128" width="10" height="48" rx="5" fill="#f59e0b" />
              <circle cx="61" cy="182" r="13" fill="#f59e0b" stroke="var(--text-sub)" strokeWidth="1.4" />
              <text x="61" y="210" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-sub)">น้ำบริสุทธิ์</text>
              <text x="61" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">100°C</text>

              {/* Dashed ref line at 100°C */}
              <line x1="68" y1="128" x2="146" y2="128" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />

              {/* Thermometer Tb 2: Solution (higher!) */}
              <rect x="116" y="92" width="18" height="82" rx="9" fill="var(--glass-soft-bg)" stroke="var(--text-sub)" strokeWidth="1.6" />
              <rect x="120" y="102" width="10" height="74" rx="5" fill="url(#chem-sol-hot)" />
              <circle cx="125" cy="182" r="13" fill="#e11d48" stroke="var(--text-sub)" strokeWidth="1.4" />
              <text x="125" y="210" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">สารละลาย</text>
              <text x="125" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">100.255°C</text>

              {/* Delta arrow */}
              <line x1="145" y1="128" x2="145" y2="104" stroke="#e11d48" strokeWidth="2.2" />
              <polygon points="145,98 140,107 150,107" fill="#e11d48" />
              <text x="155" y="118" fontSize="10.5" fontWeight="700" fill="var(--text)">Tb↑</text>

              {/* Calc box */}
              <text x="170" y="142" fontSize="11.5" fontWeight="700" fill="var(--text)">Tb = Tb° + ΔTb</text>
              <text x="170" y="160" fontSize="10.5" fill="var(--text-sub)">ΔTb = 0.51 × 0.5</text>
              <text x="170" y="176" fontSize="10.5" fill="var(--text-sub)">= +0.255 °C</text>
              <rect x="166" y="185" width="112" height="22" rx="11" fill="#e11d48" />
              <text x="222" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                100.255 °C
              </text>

              {/* Right Panel: Freezing Point Depression */}
              <rect x="310" y="46" width="272" height="178" rx="18" fill="rgba(14, 165, 233, 0.08)" stroke="rgba(14, 165, 233, 0.45)" strokeWidth="1.5" />
              <rect x="326" y="56" width="204" height="22" rx="11" fill="#0284c7" />
              <text x="428" y="71" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                จุดเยือกแข็งต่ำลง (ΔTf = Kf·m)
              </text>

              {/* Thermometer Tf 1: Pure Water */}
              <rect x="344" y="92" width="18" height="82" rx="9" fill="var(--glass-soft-bg)" stroke="var(--text-sub)" strokeWidth="1.6" />
              <rect x="348" y="114" width="10" height="62" rx="5" fill="#38bdf8" />
              <circle cx="353" cy="182" r="13" fill="#38bdf8" stroke="var(--text-sub)" strokeWidth="1.4" />
              <text x="353" y="210" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-sub)">น้ำบริสุทธิ์</text>
              <text x="353" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">0 °C</text>

              {/* Dashed ref line at 0°C */}
              <line x1="360" y1="114" x2="438" y2="114" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />

              {/* Thermometer Tf 2: Solution (lower!) */}
              <rect x="408" y="92" width="18" height="82" rx="9" fill="var(--glass-soft-bg)" stroke="var(--text-sub)" strokeWidth="1.6" />
              <rect x="412" y="148" width="10" height="28" rx="5" fill="url(#chem-sol-cold)" />
              <circle cx="417" cy="182" r="13" fill="#0284c7" stroke="var(--text-sub)" strokeWidth="1.4" />
              <text x="417" y="210" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">สารละลาย</text>
              <text x="417" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">−0.93 °C</text>

              {/* Delta arrow down */}
              <line x1="437" y1="114" x2="437" y2="142" stroke="#0284c7" strokeWidth="2.2" />
              <polygon points="437,148 432,139 442,139" fill="#0284c7" />
              <text x="447" y="133" fontSize="10.5" fontWeight="700" fill="var(--text)">Tf↓</text>

              {/* Calc box */}
              <text x="462" y="142" fontSize="11.5" fontWeight="700" fill="var(--text)">Tf = Tf° − ΔTf</text>
              <text x="462" y="160" fontSize="10.5" fill="var(--text-sub)">ΔTf = 1.86 × 0.5</text>
              <text x="462" y="176" fontSize="10.5" fill="var(--text-sub)">= 0.93 °C (นำไปลบ!)</text>
              <rect x="458" y="185" width="112" height="22" rx="11" fill="#0284c7" />
              <text x="514" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                −0.93 °C
              </text>

              {/* Bottom Electrolyte comparison bar */}
              <rect x="18" y="236" width="564" height="66" rx="14" fill="rgba(16, 185, 129, 0.09)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1.2" />
              <text x="300" y="254" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                ที่โมแลลิตี (m) เท่ากัน: แตกตัวเป็นไอออนยิ่งมาก → ΔTb ยิ่งสูง, ΔTf ยิ่งต่ำ
              </text>

              {/* Bar 1: Glucose (1x = 28px) */}
              <text x="34" y="278" fontSize="10.5" fontWeight="600" fill="var(--text)">กลูโคส</text>
              <rect x="78" y="267" width="28" height="15" rx="7.5" fill="#10b981" />
              <text x="92" y="278" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">1×</text>

              {/* Bar 2: NaCl (2x = 56px) */}
              <text x="128" y="278" fontSize="10.5" fontWeight="600" fill="var(--text)">NaCl</text>
              <rect x="160" y="267" width="56" height="15" rx="7.5" fill="#0284c7" />
              <text x="188" y="278" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">2×</text>

              {/* Bar 3: CaCl2 (3x = 84px) */}
              <text x="238" y="278" fontSize="10.5" fontWeight="600" fill="var(--text)">CaCl₂</text>
              <rect x="276" y="267" width="84" height="15" rx="7.5" fill="#7c3aed" />
              <text x="318" y="278" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">3× มากสุด</text>

              {/* Ranking pill */}
              <rect x="380" y="265" width="186" height="19" rx="9.5" fill="rgba(139, 92, 246, 0.14)" stroke="#8b5cf6" strokeWidth="1" />
              <text x="473" y="278" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                CaCl₂ &gt; NaCl &gt; กลูโคส (ยูเรีย)
              </text>

              <text x="300" y="295" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                น้ำเดือดยากขึ้น (+) และแข็งยากขึ้น (−) — ช่วงของเหลวจึงกว้างขึ้น
              </text>
            </g>
          )}
        </svg>
      </div>

      <CalloutBar
        items={
          tab === 'units'
            ? [
                { text: 'M หารปริมาตรสารละลาย (dm³)', color: '#f59e0b' },
                { text: 'm หารมวลตัวทำละลาย (kg)', color: '#8b5cf6' },
                { text: 'แปลงหน่วย: M = (10 × %w/w × d) / MW', color: '#0ea5e9' },
              ]
            : tab === 'dilution'
              ? [
                  { text: 'โมลตัวละลายคงที่: n₁ = n₂', color: '#10b981' },
                  { text: 'น้ำที่เติมเพิ่ม = V₂ − V₁', color: '#0ea5e9' },
                  { text: 'ผสมสาร: CรวมVรวม = C₁V₁ + C₂V₂', color: '#8b5cf6' },
                ]
              : [
                  { text: 'น้ำ: Tb° = 100 °C • Tf° = 0 °C', color: '#0ea5e9' },
                  { text: 'จุดเยือกแข็งต้องลบ: Tf = Tf° − ΔTf', color: '#e11d48' },
                  { text: 'ผลกระทบ: CaCl₂ > NaCl > กลูโคส', color: '#8b5cf6' },
                ]
        }
      />
    </div>
  );
}

/* =========================================================
   3. chem-stoich: อัตราส่วนโมล • สารกำหนดปริมาณ • %Yield/%Purity
   ========================================================= */
function H2Mol({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <line x1="-8" y1="0" x2="8" y2="0" stroke="var(--text-sub)" strokeWidth="2.4" />
      <circle cx="-9" cy="0" r="8" fill="url(#chem-stoich-h)" stroke="#0284c7" strokeWidth="1.2" />
      <circle cx="9" cy="0" r="8" fill="url(#chem-stoich-h)" stroke="#0284c7" strokeWidth="1.2" />
      <text x="-9" y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">H</text>
      <text x="9" y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">H</text>
    </g>
  );
}

function O2Mol({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <line x1="-10" y1="-3" x2="10" y2="-3" stroke="var(--text-sub)" strokeWidth="2" />
      <line x1="-10" y1="3" x2="10" y2="3" stroke="var(--text-sub)" strokeWidth="2" />
      <circle cx="-12" cy="0" r="11" fill="url(#chem-stoich-o)" stroke="#e11d48" strokeWidth="1.2" />
      <circle cx="12" cy="0" r="11" fill="url(#chem-stoich-o)" stroke="#e11d48" strokeWidth="1.2" />
      <text x="-12" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">O</text>
      <text x="12" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">O</text>
    </g>
  );
}

function H2OMol({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <line x1="0" y1="-2" x2="-12" y2="10" stroke="var(--text-sub)" strokeWidth="2.2" />
      <line x1="0" y1="-2" x2="12" y2="10" stroke="var(--text-sub)" strokeWidth="2.2" />
      <circle cx="-13" cy="10" r="7.5" fill="url(#chem-stoich-h)" stroke="#0284c7" strokeWidth="1.1" />
      <circle cx="13" cy="10" r="7.5" fill="url(#chem-stoich-h)" stroke="#0284c7" strokeWidth="1.1" />
      <circle cx="0" cy="-3" r="10.5" fill="url(#chem-stoich-o)" stroke="#e11d48" strokeWidth="1.2" />
      <text x="0" y="1" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">O</text>
      <text x="-13" y="13" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#ffffff">H</text>
      <text x="13" y="13" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#ffffff">H</text>
    </g>
  );
}

function ChemStoichInfographic({ accent = '#10B981' }) {
  const [tab, setTab] = useState('ratio');

  const tabs = [
    { id: 'ratio', label: 'อัตราส่วนโมล' },
    { id: 'limiting', label: 'สารกำหนดปริมาณ' },
    { id: 'yield', label: '%Yield & %Purity' },
  ];

  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">ปริมาณสัมพันธ์เบื้องต้น (Stoichiometry)</h3>
          <p className="infographic-sub">
            {tab === 'ratio'
              ? 'เทียบโมลจากเลขดุลในสมการ 2H₂(g) + O₂(g) → 2H₂O(g)'
              : tab === 'limiting'
                ? 'นับอนุภาคจริง: 3 mol H₂ + 1 mol O₂ → 2 mol H₂O (เหลือ 1 mol H₂)'
                : 'ตัดสิ่งเจือปนต้นทาง (%Purity) • คิดผลได้ปลายทาง (%Yield)'}
          </p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label="มุมมองแผนภาพปริมาณสัมพันธ์">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`infographic-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 314"
          role="img"
          aria-label={
            tab === 'ratio'
              ? 'ตารางและโมเลกุลแสดงอัตราส่วนโมล โมเลกุล ปริมาตรแก๊ส และมวลในสมการ 2H2 + O2 -> 2H2O'
              : tab === 'limiting'
                ? 'กล่องนับอนุภาค 2H2 + O2 -> 2H2O แสดง O2 เป็นสารกำหนดปริมาณและ H2 เป็นสารเหลือ'
                : 'กราฟแท่งเปรียบเทียบความบริสุทธิ์ %Purity 80% และผลได้ร้อยละ %Yield 75%'
          }
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <radialGradient id="chem-stoich-h" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </radialGradient>
            <radialGradient id="chem-stoich-o" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </radialGradient>
            <linearGradient id="chem-stoich-bar-pur" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="chem-stoich-bar-act" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <marker
              id="chem-stoich-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#10b981" />
            </marker>
          </defs>

          {tab === 'ratio' && (
            <g>
              {/* Equation Stage */}
              {/* 2 H2 */}
              <rect x="20" y="16" width="142" height="92" rx="16" fill="rgba(14, 165, 233, 0.11)" stroke="#0ea5e9" strokeWidth="1.5" />
              <rect x="46" y="25" width="90" height="20" rx="10" fill="#0284c7" />
              <text x="91" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                2H₂(g) • ดุล 2
              </text>
              <H2Mol x={64} y={76} scale={1.05} />
              <H2Mol x={118} y={76} scale={1.05} />

              <text x="178" y="68" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--text-sub)">+</text>

              {/* O2 */}
              <rect x="194" y="16" width="132" height="92" rx="16" fill="rgba(244, 63, 94, 0.11)" stroke="#f43f5e" strokeWidth="1.5" />
              <rect x="215" y="25" width="90" height="20" rx="10" fill="#e11d48" />
              <text x="260" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                O₂(g) • ดุล 1
              </text>
              <O2Mol x={260} y={76} scale={1.08} />

              {/* Reaction Arrow */}
              <line x1="336" y1="62" x2="378" y2="62" stroke="#10b981" strokeWidth="3" markerEnd="url(#chem-stoich-arrow)" />
              <text x="357" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">เกิดเป็น</text>

              {/* 2 H2O */}
              <rect x="388" y="16" width="192" height="92" rx="16" fill="rgba(16, 185, 129, 0.13)" stroke="#10b981" strokeWidth="1.7" />
              <rect x="434" y="25" width="100" height="20" rx="10" fill="#059669" />
              <text x="484" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                2H₂O(g) • ดุล 2
              </text>
              <H2OMol x={446} y={74} scale={1.02} />
              <H2OMol x={522} y={74} scale={1.02} />

              {/* Formula banner */}
              <rect x="20" y="120" width="560" height="32" rx="12" fill="rgba(16, 185, 129, 0.14)" stroke="#10b981" strokeWidth="1.3" />
              <text x="300" y="140" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
                aA + bB → cC   ⇒   nA / a  =  nB / b  =  nC / c   (อัตราส่วน 2 : 1 : 2)
              </text>

              {/* Correspondence table */}
              <rect x="20" y="164" width="560" height="134" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
              {/* Header row */}
              <rect x="20" y="164" width="560" height="28" rx="14" fill="rgba(16, 185, 129, 0.16)" />
              <rect x="20" y="180" width="560" height="12" fill="rgba(16, 185, 129, 0.16)" />
              <text x="34" y="182" fontSize="11" fontWeight="700" fill="var(--text)">ปริมาณที่เทียบ</text>
              <text x="234" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">2H₂</text>
              <text x="316" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">O₂</text>
              <text x="398" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">2H₂O</text>
              <text x="514" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">เทียบเลขดุลตรง?</text>

              {/* Row 1: mol */}
              <text x="34" y="210" fontSize="11" fontWeight="600" fill="var(--text)">จำนวนโมล (mol)</text>
              <text x="234" y="210" textAnchor="middle" fontSize="11" fill="var(--text-sub)">2 mol</text>
              <text x="316" y="210" textAnchor="middle" fontSize="11" fill="var(--text-sub)">1 mol</text>
              <text x="398" y="210" textAnchor="middle" fontSize="11" fill="var(--text-sub)">2 mol</text>
              <rect x="466" y="197" width="96" height="18" rx="9" fill="#059669" />
              <text x="514" y="210" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">✓ ได้ (2:1:2)</text>

              <line x1="30" y1="220" x2="570" y2="220" stroke="var(--border)" strokeWidth="1" />

              {/* Row 2: molecules */}
              <text x="34" y="236" fontSize="11" fontWeight="600" fill="var(--text)">จำนวนโมเลกุล</text>
              <text x="234" y="236" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">2×6.02×10²³</text>
              <text x="316" y="236" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">1×6.02×10²³</text>
              <text x="398" y="236" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">2×6.02×10²³</text>
              <rect x="466" y="223" width="96" height="18" rx="9" fill="#059669" />
              <text x="514" y="236" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">✓ ได้ (2:1:2)</text>

              <line x1="30" y1="246" x2="570" y2="246" stroke="var(--border)" strokeWidth="1" />

              {/* Row 3: gas vol */}
              <text x="34" y="262" fontSize="11" fontWeight="600" fill="var(--text)">ปริมาตรแก๊ส (T, P เดียวกัน)</text>
              <text x="234" y="262" textAnchor="middle" fontSize="11" fill="var(--text-sub)">20 dm³</text>
              <text x="316" y="262" textAnchor="middle" fontSize="11" fill="var(--text-sub)">10 dm³</text>
              <text x="398" y="262" textAnchor="middle" fontSize="11" fill="var(--text-sub)">20 dm³</text>
              <rect x="466" y="249" width="96" height="18" rx="9" fill="#0284c7" />
              <text x="514" y="262" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">✓ เฉพาะแก๊ส</text>

              <line x1="30" y1="272" x2="570" y2="272" stroke="var(--border)" strokeWidth="1" />

              {/* Row 4: mass (WARNING) */}
              <rect x="21" y="273" width="558" height="24" rx="10" fill="rgba(244, 63, 94, 0.11)" />
              <text x="34" y="289" fontSize="11" fontWeight="700" fill="var(--text)">มวล (กรัม)</text>
              <text x="234" y="289" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">4 g</text>
              <text x="316" y="289" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">32 g</text>
              <text x="398" y="289" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">36 g</text>
              <rect x="460" y="276" width="108" height="18" rx="9" fill="#e11d48" />
              <text x="514" y="289" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">✗ ห้าม! (4+32=36)</text>
            </g>
          )}

          {tab === 'limiting' && (
            <g>
              {/* Top context banner */}
              <rect
                x="56"
                y="10"
                width="488"
                height="24"
                rx="12"
                fill="rgba(16, 185, 129, 0.12)"
                stroke="rgba(16, 185, 129, 0.4)"
                strokeWidth="1"
              />
              <text x="300" y="26" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
                โจทย์: H₂ 6 g (3 mol) + O₂ 32 g (1 mol) ตามสมการ 2H₂ + O₂ → 2H₂O
              </text>

              {/* Left Box: Before Reaction */}
              <rect x="18" y="46" width="240" height="182" rx="18" fill="rgba(14, 165, 233, 0.08)" stroke="#0ea5e9" strokeWidth="1.6" />
              <rect x="64" y="56" width="148" height="22" rx="11" fill="#0284c7" />
              <text x="138" y="71" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                ก่อนทำปฏิกิริยา (นับโมล)
              </text>

              {/* Dashed reaction pair zone: 2 H2 + 1 O2 */}
              <rect
                x="30"
                y="88"
                width="148"
                height="104"
                rx="14"
                fill="rgba(16, 185, 129, 0.1)"
                stroke="#10b981"
                strokeWidth="1.4"
                strokeDasharray="5 3"
              />
              <text x="104" y="103" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">
                จับคู่เกิดได้ 1 รอบ
              </text>
              <H2Mol x={68} y={125} scale={1.08} />
              <H2Mol x={136} y={125} scale={1.08} />
              <O2Mol x={102} y={168} scale={1.1} />

              {/* Excess H2 sitting outside dashed pair */}
              <rect
                x="184"
                y="98"
                width="64"
                height="84"
                rx="12"
                fill="rgba(245, 158, 11, 0.13)"
                stroke="#f59e0b"
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />
              <text x="216" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">เกินพอ</text>
              <H2Mol x={216} y={140} scale={1.0} />
              <text x="216" y="170" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-sub)">1 mol</text>

              {/* Labels for R rounds inside bottom of left box */}
              <rect x="30" y="198" width="106" height="22" rx="11" fill="#e11d48" />
              <text x="83" y="213" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                O₂: R = 1/1 = 1
              </text>
              <rect x="142" y="198" width="106" height="22" rx="11" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="1" />
              <text x="195" y="213" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                H₂: R = 3/2 = 1.5
              </text>

              {/* Center arrow */}
              <rect x="268" y="106" width="64" height="22" rx="11" fill="#e11d48" />
              <text x="300" y="121" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                1 รอบ!
              </text>
              <line x1="266" y1="142" x2="328" y2="142" stroke="#10b981" strokeWidth="3.2" markerEnd="url(#chem-stoich-arrow)" />
              <text x="300" y="164" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-sub)">
                O₂ หมดก่อน
              </text>
              <text x="300" y="178" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                (Limiting)
              </text>

              {/* Right Box: After Reaction */}
              <rect x="342" y="46" width="240" height="182" rx="18" fill="rgba(16, 185, 129, 0.09)" stroke="#10b981" strokeWidth="1.6" />
              <rect x="390" y="56" width="144" height="22" rx="11" fill="#059669" />
              <text x="462" y="71" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                หลังจบปฏิกิริยา
              </text>

              {/* Products: 2 H2O */}
              <rect
                x="354"
                y="88"
                width="140"
                height="104"
                rx="14"
                fill="rgba(16, 185, 129, 0.14)"
                stroke="#10b981"
                strokeWidth="1.4"
              />
              <text x="424" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                ผลิตภัณฑ์ (2H₂O)
              </text>
              <H2OMol x={392} y={142} scale={1.1} />
              <H2OMol x={456} y={142} scale={1.1} />
              <text x="424" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
                2 mol = 36 กรัม
              </text>

              {/* Leftover H2 */}
              <rect
                x="502"
                y="88"
                width="68"
                height="60"
                rx="12"
                fill="rgba(245, 158, 11, 0.16)"
                stroke="#f59e0b"
                strokeWidth="1.3"
              />
              <text x="536" y="103" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">เหลือ</text>
              <H2Mol x={536} y={122} scale={0.96} />
              <text x="536" y="142" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-sub)">H₂: 2 g</text>

              {/* Depleted O2 */}
              <rect
                x="502"
                y="154"
                width="68"
                height="38"
                rx="10"
                fill="rgba(244, 63, 94, 0.12)"
                stroke="#f43f5e"
                strokeWidth="1.1"
                strokeDasharray="3 3"
              />
              <text x="536" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">O₂ หมด</text>
              <text x="536" y="184" textAnchor="middle" fontSize="9.5" fill="var(--text-sub)">0 mol</text>

              {/* Right bottom summary pills */}
              <rect x="354" y="198" width="110" height="22" rx="11" fill="#059669" />
              <text x="409" y="213" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                ได้น้ำ 2 mol (36 g)
              </text>
              <rect x="470" y="198" width="100" height="22" rx="11" fill="#d97706" />
              <text x="520" y="213" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                เหลือ H₂ 1 mol
              </text>

              {/* Bottom Rule & Conservation of Mass Check */}
              <rect x="18" y="242" width="564" height="58" rx="14" fill="rgba(16, 185, 129, 0.1)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1.2" />
              <text x="300" y="263" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                หลัก 5 วิ: หาจำนวนรอบ R = nมีอยู่ ÷ เลขดุล → ตัวที่ R น้อยสุดหมดก่อน (คุมผลิตภัณฑ์!)
              </text>
              <text x="300" y="285" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                ตรวจกฎทรงมวล: ก่อน 6 g (H₂) + 32 g (O₂) = 38 g  =  หลัง 36 g (H₂O) + 2 g (H₂ เหลือ) = 38 g ✓
              </text>
            </g>
          )}

          {tab === 'yield' && (
            <g>
              {/* Top 3-stage pipeline */}
              <rect x="20" y="14" width="166" height="36" rx="12" fill="rgba(245, 158, 11, 0.14)" stroke="#f59e0b" strokeWidth="1.4" />
              <text x="103" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">1. สารตั้งต้น (ต้นทาง)</text>
              <text x="103" y="44" textAnchor="middle" fontSize="10" fill="var(--text-sub)">คูณ %Purity ตัดของปลอม</text>

              <path d="M 190 32 L 210 32" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#chem-stoich-arrow)" />

              <rect x="214" y="14" width="172" height="36" rx="12" fill="rgba(14, 165, 233, 0.14)" stroke="#0ea5e9" strokeWidth="1.4" />
              <text x="300" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">2. สมการเคมี (ทฤษฎี)</text>
              <text x="300" y="44" textAnchor="middle" fontSize="10" fill="var(--text-sub)">CaCO₃ → CO₂ (1 : 1)</text>

              <path d="M 390 32 L 410 32" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#chem-stoich-arrow)" />

              <rect x="414" y="14" width="166" height="36" rx="12" fill="rgba(16, 185, 129, 0.14)" stroke="#10b981" strokeWidth="1.4" />
              <text x="497" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">3. ผลิตภัณฑ์ (ปลายทาง)</text>
              <text x="497" y="44" textAnchor="middle" fontSize="10" fill="var(--text-sub)">คูณ %Yield ได้ผลจริง</text>

              {/* Card 1: % Purity */}
              <rect x="20" y="64" width="560" height="98" rx="16" fill="rgba(245, 158, 11, 0.08)" stroke="rgba(245, 158, 11, 0.45)" strokeWidth="1.4" />
              <rect x="34" y="75" width="322" height="22" rx="11" fill="#d97706" />
              <text x="195" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                % Purity = (มวลบริสุทธิ์ ÷ มวลตัวอย่างทั้งหมด) × 100
              </text>
              <text x="562" y="90" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--text)">
                หินปูนทั้งหมด 125 g
              </text>

              {/* Segmented Bar: 80% pure (416px) + 20% impurity (104px) = 524px */}
              <rect x="38" y="108" width="416" height="30" rx="9" fill="url(#chem-stoich-bar-pur)" />
              <text x="246" y="127" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                CaCO₃ บริสุทธิ์ 80% = 100 g (1.0 mol)
              </text>
              <rect
                x="458"
                y="108"
                width="104"
                height="30"
                rx="9"
                fill="rgba(148, 163, 184, 0.24)"
                stroke="var(--text-muted)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="510" y="127" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-sub)">
                เจือปน 25 g
              </text>
              <text x="300" y="153" textAnchor="middle" fontSize="10.5" fill="var(--text-sub)">
                ตัดสิ่งเจือปน 20% ออกก่อน → นำเฉพาะเนื้อ CaCO₃ 100 g (MW = 100) ไปหารเป็น 1.0 mol
              </text>

              {/* Middle bridge pill */}
              <line x1="300" y1="163" x2="300" y2="188" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#chem-stoich-arrow)" />
              <rect x="160" y="168" width="280" height="20" rx="10" fill="#0284c7" />
              <text x="300" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                1 mol CaCO₃ → 1 mol CO₂ (ทฤษฎี = 22.4 dm³ STP)
              </text>

              {/* Card 2: % Yield */}
              <rect x="20" y="196" width="560" height="106" rx="16" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.48)" strokeWidth="1.4" />
              <rect x="34" y="207" width="302" height="22" rx="11" fill="#059669" />
              <text x="185" y="222" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                % Yield = (ผลได้จริง ÷ ผลได้ตามทฤษฎี) × 100
              </text>
              <text x="562" y="222" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--text)">
                Yield = 75%
              </text>

              {/* Theoretical bar (100% = 524px) */}
              <rect x="38" y="238" width="524" height="22" rx="8" fill="rgba(14, 165, 233, 0.18)" stroke="#0ea5e9" strokeWidth="1.2" />
              <text x="300" y="253" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                ผลได้ตามทฤษฎี (100%) = 22.4 dm³ แก๊ส CO₂ ที่ STP
              </text>

              {/* Actual bar (75% = 393px) + Lost segment (25% = 127px) */}
              <rect x="38" y="266" width="393" height="26" rx="8" fill="url(#chem-stoich-bar-act)" />
              <text x="234" y="283" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
                เก็บได้จริง 75% = 16.8 dm³ CO₂ (STP)
              </text>
              <rect
                x="435"
                y="266"
                width="127"
                height="26"
                rx="8"
                fill="rgba(244, 63, 94, 0.15)"
                stroke="#f43f5e"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="498" y="283" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
                สูญเสีย 25% (5.6 dm³)
              </text>
            </g>
          )}
        </svg>
      </div>

      <CalloutBar
        items={
          tab === 'ratio'
            ? [
                { text: 'ลำดับดุล: โลหะ → อโลหะ → H → O', color: '#10b981' },
                { text: 'กฎทรงมวล: Σmตั้งต้น = Σmผลิตภัณฑ์', color: '#0ea5e9' },
                { text: 'ห้ามนำกรัมเทียบเลขดุลตรงๆ', color: '#e11d48' },
              ]
            : tab === 'limiting'
              ? [
                  { text: 'Limiting Reagent = O₂ (R น้อยสุด)', color: '#e11d48' },
                  { text: 'Excess = H₂ เหลือ 1 mol (2 g)', color: '#f59e0b' },
                  { text: 'ตรวจมวลรวม: 38 g = 38 g ✓', color: '#10b981' },
                ]
              : [
                  { text: 'Purity: ต้นทาง (ตัดสิ่งเจือปน)', color: '#d97706' },
                  { text: 'Yield: ปลายทาง (จริง ÷ ทฤษฎี)', color: '#10b981' },
                  { text: 'เก็บ CO₂ ได้จริง 16.8 dm³ (STP)', color: '#0ea5e9' },
                ]
        }
      />
    </div>
  );
}

export const CHEMISTRY_INFOGRAPHICS = {
  'chem-mole': ChemMoleInfographic,
  'chem-sol': ChemSolInfographic,
  'chem-stoich': ChemStoichInfographic,
};
