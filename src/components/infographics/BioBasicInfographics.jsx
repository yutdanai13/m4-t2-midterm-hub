import React, { useState } from 'react';

const SVG_FONT = "'IBM Plex Sans Thai', 'Plus Jakarta Sans', sans-serif";
const DISPLAY_FONT = "var(--font-display, 'Kanit', 'IBM Plex Sans Thai', sans-serif)";

/* Shared compact layout helper for consistent visual polish across all 5 topics */
function InfographicFrame({ accent = '#10B981', title, subtitle, tabs, activeTab, onTabChange, callouts, children }) {
  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">{title}</h3>
          <p className="infographic-sub">{subtitle}</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label={title}>
        {tabs.map((label, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`infographic-tab${isActive ? ' active' : ''}`}
              onClick={() => onTabChange(idx)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="infographic-canvas">{children}</div>

      <div className="infographic-callout">
        {callouts.map((chip) => (
          <span key={chip.text} className="infographic-callout-chip">
            <span
              aria-hidden="true"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: chip.color || accent,
                flexShrink: 0,
              }}
            />
            {chip.text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* =====================================================================
   1. biob-cell — การลำเลียงสารเข้าและออกจากเซลล์
   ===================================================================== */
const CELL_TABS = ['เยื่อหุ้มเซลล์ & การลำเลียง', 'Hypo/Iso/Hypertonic'];

const CELL_CALLOUTS = [
  [
    { color: '#10b981', text: 'O₂ / CO₂ ผ่านชั้นฟอสโฟลิพิดได้ตรงๆ' },
    { color: '#f59e0b', text: 'Na⁺-K⁺ Pump: 3 Na⁺ ออก / 2 K⁺ เข้า (1 ATP)' },
    { color: '#0ea5e9', text: 'ผนังเซลล์พืชไม่ใช่เยื่อเลือกผ่าน' },
  ],
  [
    { color: '#0284c7', text: 'น้ำวิ่งเข้าหาฝั่งเข้มข้นกว่าเสมอ' },
    { color: '#10b981', text: 'HypO = พองเป็นตัว O (สัตว์แตก · พืชเต่ง)' },
    { color: '#e11d48', text: 'Isotonic = ΔL = 0 (เลือด 0.9% NaCl)' },
  ],
];

function PhospholipidPair({ x, yTop = 128, yBot = 178 }) {
  return (
    <g>
      <path
        d={`M ${x - 2.5} ${yTop + 7} Q ${x - 5} ${yTop + 15} ${x - 2} ${yTop + 23}`}
        fill="none"
        stroke="rgba(20,184,166,0.65)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d={`M ${x + 2.5} ${yTop + 7} Q ${x + 5} ${yTop + 15} ${x + 2} ${yTop + 23}`}
        fill="none"
        stroke="rgba(20,184,166,0.65)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx={x} cy={yTop} r="6.2" fill="rgba(16,185,129,0.28)" stroke="#0d9488" strokeWidth="1.4" />

      <path
        d={`M ${x - 2.5} ${yBot - 7} Q ${x - 5} ${yBot - 15} ${x - 2} ${yBot - 23}`}
        fill="none"
        stroke="rgba(20,184,166,0.65)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d={`M ${x + 2.5} ${yBot - 7} Q ${x + 5} ${yBot - 15} ${x + 2} ${yBot - 23}`}
        fill="none"
        stroke="rgba(20,184,166,0.65)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx={x} cy={yBot} r="6.2" fill="rgba(16,185,129,0.28)" stroke="#0d9488" strokeWidth="1.4" />
    </g>
  );
}

function BioCellInfographic({ accent = '#10B981' }) {
  const [tab, setTab] = useState(0);
  const lipidPositions = [26, 42, 58, 74, 90, 106, 122, 138, 154, 232, 248, 264, 360, 376, 392];

  return (
    <InfographicFrame
      accent={accent}
      title="บทที่ 1 • เยื่อหุ้มเซลล์ & กลไกการลำเลียงสาร"
      subtitle="Fluid Mosaic Model, Passive/Active Transport, เวสิเคิล และผลของสารละลาย 3 ชนิด"
      tabs={CELL_TABS}
      activeTab={tab}
      onTabChange={setTab}
      callouts={CELL_CALLOUTS[tab]}
    >
      {tab === 0 ? (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพเยื่อหุ้มเซลล์ฟอสโฟลิพิด 2 ชั้น การแพร่ ฟาซิลิเทต Na-K Pump และเวสิเคิล"
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker id="biob-cell-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
            </marker>
            <marker id="biob-cell-arr-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9" />
            </marker>
            <marker id="biob-cell-arr-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
            <marker id="biob-cell-arr-vio" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#8b5cf6" />
            </marker>
            <marker id="biob-cell-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
            </marker>
            <linearGradient id="biob-cell-bilayer-band" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(16,185,129,0.12)" />
              <stop offset="50%" stopColor="rgba(20,184,166,0.04)" />
              <stop offset="100%" stopColor="rgba(16,185,129,0.12)" />
            </linearGradient>
          </defs>

          {/* Top & Bottom Fluid Zone Labels */}
          <rect x="14" y="10" width="394" height="26" rx="13" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x="211" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
            ด้านนอกเซลล์ (Extracellular) • ส่วนหัวฟอสโฟลิพิดชอบน้ำ
          </text>

          <rect x="14" y="220" width="394" height="26" rx="13" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x="211" y="237" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
            ด้านในเซลล์ (Cytoplasm) • หางกรดไขมันไม่ชอบน้ำชนกันตรงกลาง
          </text>

          {/* Subtle Bilayer Track */}
          <rect x="14" y="122" width="392" height="62" rx="16" fill="url(#biob-cell-bilayer-band)" stroke="rgba(16,185,129,0.22)" strokeWidth="1" />

          {/* Phospholipid Bilayer Units */}
          {lipidPositions.map((px) => (
            <PhospholipidPair key={px} x={px} />
          ))}

          {/* Glycoprotein antenna chain on outer surface */}
          <g transform="translate(138, 121)">
            <circle cx="0" cy="-10" r="3.6" fill="#ec4899" />
            <circle cx="-6" cy="-18" r="3.2" fill="#f472b6" />
            <circle cx="6" cy="-19" r="3.2" fill="#a855f7" />
            <line x1="0" y1="0" x2="0" y2="-7" stroke="#ec4899" strokeWidth="1.5" />
            <line x1="0" y1="-10" x2="-5" y2="-16" stroke="#ec4899" strokeWidth="1.3" />
            <line x1="0" y1="-10" x2="5" y2="-17" stroke="#a855f7" strokeWidth="1.3" />
          </g>
          <text x="138" y="91" textAnchor="middle" fontSize="11" fontWeight="600" fill="#ec4899">
            ไกลโคโปรตีน
          </text>

          {/* Cholesterol between hydrophobic tails */}
          <polygon points="34,149 42,153 34,157 26,153" fill="#f59e0b" opacity="0.9" />
          <text x="48" y="206" textAnchor="middle" fontSize="11" fontWeight="600" fill="#d97706">
            คอเลสเตอรอล
          </text>

          {/* 1. Simple Diffusion */}
          <rect x="22" y="46" width="84" height="24" rx="12" fill="rgba(16,185,129,0.16)" stroke="#10b981" strokeWidth="1.2" />
          <text x="64" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">
            แพร่ธรรมดา
          </text>
          <circle cx="64" cy="84" r="5" fill="#10b981" />
          <circle cx="78" cy="94" r="4" fill="#34d399" />
          <circle cx="52" cy="96" r="4" fill="#0d9488" />
          <line x1="64" y1="103" x2="64" y2="188" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#biob-cell-arr-em)" />
          <text x="90" y="198" textAnchor="start" fontSize="11" fontWeight="600" fill="var(--text)">
            O₂, CO₂
          </text>

          {/* 2. Facilitated Diffusion (Channel Protein) */}
          <g>
            <rect x="169" y="114" width="21" height="78" rx="9" fill="rgba(14,165,233,0.28)" stroke="#0284c7" strokeWidth="1.6" />
            <rect x="196" y="114" width="21" height="78" rx="9" fill="rgba(14,165,233,0.28)" stroke="#0284c7" strokeWidth="1.6" />
            <rect x="150" y="46" width="86" height="24" rx="12" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9" strokeWidth="1.2" />
            <text x="193" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
              ฟาซิลิเทต
            </text>
            <polygon points="193,82 200,90 193,98 186,90" fill="#0ea5e9" />
            <line x1="193" y1="102" x2="193" y2="194" stroke="#0ea5e9" strokeWidth="2.5" markerEnd="url(#biob-cell-arr-sky)" />
            <text x="193" y="210" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
              กลูโคส (อิ่มตัวได้)
            </text>
          </g>

          {/* 3. Active Transport: Na⁺-K⁺ Pump */}
          <g>
            <rect x="279" y="112" width="66" height="82" rx="18" fill="rgba(245,158,11,0.24)" stroke="#d97706" strokeWidth="1.8" />
            <path d="M 300 112 L 312 136 L 324 112" fill="none" stroke="#d97706" strokeWidth="1.4" />
            <path d="M 300 194 L 312 170 L 324 194" fill="none" stroke="#d97706" strokeWidth="1.4" />
            <rect x="257" y="46" width="110" height="24" rx="12" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="312" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">
              Na⁺-K⁺ Pump
            </text>

            {/* 3 Na+ OUT */}
            <line x1="296" y1="184" x2="296" y2="99" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#biob-cell-arr-rose)" />
            <rect x="268" y="75" width="44" height="20" rx="10" fill="#e11d48" />
            <text x="290" y="89" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              3 Na⁺
            </text>

            {/* 2 K+ IN */}
            <line x1="330" y1="102" x2="330" y2="188" stroke="#0ea5e9" strokeWidth="2.2" markerEnd="url(#biob-cell-arr-sky)" />
            <rect x="316" y="193" width="40" height="20" rx="10" fill="#0284c7" />
            <text x="336" y="207" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              2 K⁺
            </text>

            {/* ATP badge */}
            <rect x="286" y="143" width="52" height="20" rx="10" fill="#d97706" />
            <text x="312" y="157" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              1 ATP
            </text>
          </g>

          {/* 4. Right Panel: Vesicle Transport (Bulk) */}
          <rect x="422" y="10" width="164" height="236" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="504" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
            เวสิเคิล (Bulk • ใช้ ATP)
          </text>

          {/* Endocytosis */}
          <rect x="434" y="42" width="140" height="90" rx="14" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" strokeWidth="1.3" />
          <text x="504" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#7c3aed">
            Endocytosis (นำเข้า)
          </text>
          <path d="M 448 80 Q 486 80 486 98 Q 486 112 504 112 Q 522 112 522 98 Q 522 80 560 80" fill="none" stroke="#8b5cf6" strokeWidth="2.2" />
          <circle cx="504" cy="95" r="9" fill="rgba(139,92,246,0.28)" stroke="#7c3aed" strokeWidth="1.5" />
          <line x1="504" y1="67" x2="504" y2="83" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#biob-cell-arr-vio)" />
          <text x="504" y="125" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            Phago · Pino · Receptor
          </text>

          {/* Exocytosis */}
          <rect x="434" y="144" width="140" height="90" rx="14" fill="rgba(244,63,94,0.11)" stroke="#f43f5e" strokeWidth="1.3" />
          <text x="504" y="162" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e11d48">
            Exocytosis (ส่งออก)
          </text>
          <circle cx="504" cy="200" r="10" fill="rgba(244,63,94,0.26)" stroke="#e11d48" strokeWidth="1.5" />
          <path d="M 448 188 L 490 188 Q 504 188 504 176" fill="none" stroke="#f43f5e" strokeWidth="2.1" />
          <path d="M 560 188 L 518 188 Q 504 188 504 176" fill="none" stroke="#f43f5e" strokeWidth="2.1" />
          <line x1="504" y1="192" x2="504" y2="170" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#biob-cell-arr-rose)" />
          <text x="504" y="226" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            หลั่งอินซูลิน · เอนไซม์
          </text>

          {/* Bottom Summary Bar */}
          <rect x="14" y="260" width="234" height="36" rx="12" fill="rgba(16,185,129,0.13)" stroke="#10b981" strokeWidth="1.2" />
          <text x="131" y="276" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
            Passive (ไม่ใช้ ATP)
          </text>
          <text x="131" y="290" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            สูง → ต่ำ (แพร่ · ออสโมซิส · ฟาซิลิเทต)
          </text>

          <rect x="260" y="260" width="326" height="36" rx="12" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="423" y="276" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#d97706">
            Active & Bulk Transport (ต้องใช้พลังงาน ATP)
          </text>
          <text x="423" y="290" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ต่ำ → สูง (ปั๊มไอออน) หรือสร้างถุงเวสิเคิล (โมเลกุลใหญ่)
          </text>
        </svg>
      ) : (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 320"
          role="img"
          aria-label="เปรียบเทียบเซลล์พืชและเซลล์สัตว์ในสารละลาย Hypotonic Isotonic และ Hypertonic"
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker id="biob-cell-w-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
            </marker>
            <marker id="biob-cell-w-out" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
            </marker>
          </defs>

          {/* Column Cards */}
          {[
            { x: 14, color: '#0284c7', bg: 'rgba(14,165,233,0.10)', title: 'Hypotonic', sub: 'นอกจาง • น้ำเข้าเซลล์' },
            { x: 208, color: '#059669', bg: 'rgba(16,185,129,0.10)', title: 'Isotonic', sub: 'เข้มเท่ากัน • น้ำเข้า=ออก' },
            { x: 402, color: '#e11d48', bg: 'rgba(244,63,94,0.10)', title: 'Hypertonic', sub: 'นอกเค็ม • น้ำออกเซลล์' },
          ].map((col) => (
            <g key={col.title}>
              <rect x={col.x} y="10" width="184" height="300" rx="18" fill={col.bg} stroke={col.color} strokeWidth="1.3" />
              <rect x={col.x + 14} y="20" width="156" height="26" rx="13" fill={col.color} />
              <text x={col.x + 92} y="37" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
                {col.title}
              </text>
              <text x={col.x + 92} y="62" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
                {col.sub}
              </text>
            </g>
          ))}

          {/* Section Label Bar: Plant Cells */}
          <rect x="26" y="72" width="160" height="18" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="0.9" />
          <text x="106" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">
            เซลล์พืช (มีผนังเซลล์)
          </text>
          <rect x="220" y="72" width="160" height="18" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="0.9" />
          <text x="300" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">
            เซลล์พืช (มีผนังเซลล์)
          </text>
          <rect x="414" y="72" width="160" height="18" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="0.9" />
          <text x="494" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">
            เซลล์พืช (มีผนังเซลล์)
          </text>

          {/* Plant 1: Turgid */}
          <g transform="translate(106, 132)">
            <rect x="-42" y="-34" width="84" height="68" rx="14" fill="rgba(16,185,129,0.22)" stroke="#059669" strokeWidth="4" />
            <rect x="-36" y="-28" width="72" height="56" rx="10" fill="rgba(52,211,153,0.42)" stroke="#0d9488" strokeWidth="1.8" />
            <ellipse cx="0" cy="0" rx="26" ry="18" fill="rgba(14,165,233,0.34)" stroke="#0284c7" strokeWidth="1.4" />
            <circle cx="-24" cy="-16" r="4" fill="#059669" />
            <circle cx="24" cy="14" r="4" fill="#059669" />
            <line x1="-62" y1="0" x2="-39" y2="0" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#biob-cell-w-in)" />
            <line x1="62" y1="0" x2="39" y2="0" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#biob-cell-w-in)" />
            <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              H₂O↑
            </text>
          </g>
          <text x="106" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">
            เต่ง (Turgid) ไม่แตก!
          </text>

          {/* Plant 2: Flaccid / Normal */}
          <g transform="translate(300, 132)">
            <rect x="-42" y="-34" width="84" height="68" rx="14" fill="rgba(16,185,129,0.12)" stroke="#059669" strokeWidth="4" />
            <rect x="-33" y="-25" width="66" height="50" rx="12" fill="rgba(52,211,153,0.28)" stroke="#0d9488" strokeWidth="1.8" />
            <ellipse cx="0" cy="0" rx="19" ry="14" fill="rgba(14,165,233,0.22)" stroke="#0284c7" strokeWidth="1.3" />
            <circle cx="-20" cy="-13" r="3.6" fill="#059669" />
            <circle cx="20" cy="12" r="3.6" fill="#059669" />
            <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              ⇄ H₂O
            </text>
          </g>
          <text x="300" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
            ปกติ / อ่อน (Flaccid)
          </text>

          {/* Plant 3: Plasmolysis */}
          <g transform="translate(494, 132)">
            <rect x="-42" y="-34" width="84" height="68" rx="14" fill="rgba(244,63,94,0.06)" stroke="#059669" strokeWidth="4" />
            <path d="M -20 -18 Q 0 -10 20 -18 Q 14 0 22 16 Q 0 11 -22 16 Q -14 0 -20 -18 Z" fill="rgba(52,211,153,0.34)" stroke="#e11d48" strokeWidth="1.8" />
            <circle cx="-6" cy="-4" r="3.6" fill="#059669" />
            <circle cx="7" cy="4" r="3.6" fill="#059669" />
            <line x1="-24" y1="0" x2="-60" y2="0" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#biob-cell-w-out)" />
            <line x1="24" y1="0" x2="60" y2="0" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#biob-cell-w-out)" />
          </g>
          <text x="494" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e11d48">
            Plasmolysis (หดแยกผนัง)
          </text>

          {/* Divider + Section Label Bar: Animal Cells */}
          {[26, 220, 414].map((rx) => (
            <g key={rx}>
              <rect x={rx} y="198" width="160" height="18" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="0.9" />
              <text x={rx + 80} y="211" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">
                เซลล์สัตว์ (ไม่มีผนังเซลล์)
              </text>
            </g>
          ))}

          {/* Animal 1: Hemolysis */}
          <g transform="translate(106, 255)">
            <circle cx="0" cy="0" r="29" fill="rgba(244,63,94,0.22)" stroke="#e11d48" strokeWidth="2.2" strokeDasharray="7 4" />
            <path d="M -25 -17 L -34 -24 M 24 -18 L 34 -25 M 24 18 L 33 24" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
            <line x1="-58" y1="0" x2="-22" y2="0" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#biob-cell-w-in)" />
            <line x1="58" y1="0" x2="22" y2="0" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#biob-cell-w-in)" />
            <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              แตก!
            </text>
          </g>
          <text x="106" y="299" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">
            บวมแตก (Hemolysis)
          </text>

          {/* Animal 2: Normal RBC */}
          <g transform="translate(300, 255)">
            <ellipse cx="0" cy="0" rx="28" ry="22" fill="rgba(244,63,94,0.34)" stroke="#e11d48" strokeWidth="2" />
            <ellipse cx="0" cy="0" rx="13" ry="8" fill="rgba(244,63,94,0.14)" stroke="rgba(225,29,72,0.5)" strokeWidth="1.2" />
            <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              ⇄
            </text>
          </g>
          <text x="300" y="299" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
            ปกติ (0.9% NaCl)
          </text>

          {/* Animal 3: Crenation */}
          <g transform="translate(494, 255)">
            <polygon
              points="0,-24 6,-15 17,-18 14,-7 25,0 14,7 17,18 6,15 0,24 -6,15 -17,18 -14,7 -25,0 -14,-7 -17,-18 -6,-15"
              fill="rgba(244,63,94,0.32)"
              stroke="#e11d48"
              strokeWidth="1.8"
            />
            <line x1="-26" y1="0" x2="-58" y2="0" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#biob-cell-w-out)" />
            <line x1="26" y1="0" x2="58" y2="0" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#biob-cell-w-out)" />
          </g>
          <text x="494" y="299" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e11d48">
            เหี่ยว (Crenation)
          </text>
        </svg>
      )}
    </InfographicFrame>
  );
}

/* =====================================================================
   2. biob-homeo — ดุลยภาพของน้ำ กรด-เบส อุณหภูมิ และภูมิคุ้มกัน
   ===================================================================== */
const HOMEO_TABS = ['หน่วยไต & ADH', 'กรด-เบส & อุณหภูมิ', 'ภูมิคุ้มกัน'];

const HOMEO_CALLOUTS = [
  [
    { color: '#10b981', text: 'กลูโคสกรองได้ 100% & ดูดกลับ 100%' },
    { color: '#0284c7', text: 'ADH สร้างที่ไฮโพทาลามัส หลั่งที่ต่อมใต้สมองหลัง' },
    { color: '#e11d48', text: 'ปัสสาวะปกติไม่พบ: โปรตีน · RBC · กลูโคส' },
  ],
  [
    { color: '#e11d48', text: 'CO₂ สูง = เลือดเป็นกรด (pH ↓)' },
    { color: '#f97316', text: 'ร้อน: หลอดเลือดขยาย / เย็น: หลอดเลือดหด' },
    { color: '#0284c7', text: 'ศูนย์หายใจ = เมดัลลา • อุณหภูมิ = ไฮโพทาลามัส' },
  ],
  [
    { color: '#8b5cf6', text: 'แอนติเจน = เชื้อแปลกปลอม • แอนติบอดี = อาวุธ B-cell' },
    { color: '#e11d48', text: 'HIV ทำลาย Helper T-cell (CD4⁺)' },
    { color: '#10b981', text: 'นมแม่ & เซรุ่ม = Passive Immunity' },
  ],
];

function BioHomeoInfographic({ accent = '#10B981' }) {
  const [tab, setTab] = useState(0);

  return (
    <InfographicFrame
      accent={accent}
      title="บทที่ 2 • ดุลยภาพร่างกาย & ระบบภูมิคุ้มกัน"
      subtitle="การทำงานของหน่วยไต 3 ขั้นตอน, กรด-เบสเลือด, อุณหภูมิร่างกาย และภูมิคุ้มกัน 2 แบบ"
      tabs={HOMEO_TABS}
      activeTab={tab}
      onTabChange={setTab}
      callouts={HOMEO_CALLOUTS[tab]}
    >
      {tab === 0 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพหน่วยไต 3 ขั้นตอน กรอง ดูดกลับ หลั่ง และการควบคุมน้ำด้วยฮอร์โมน ADH"
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker id="biob-homeo-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
            </marker>
            <marker id="biob-homeo-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
            </marker>
            <marker id="biob-homeo-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
            </marker>
          </defs>

          {/* Left Zone: Nephron Loop Diagram */}
          <rect x="12" y="10" width="376" height="290" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="200" y="33" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            โครงสร้างหน่วยไต (Nephron) & 3 ขั้นสร้างปัสสาวะ
          </text>

          {/* Tubular Path (PCT -> Loop of Henle -> DCT -> Collecting Duct) */}
          <path
            d="M 110 106 L 146 106 C 166 106 164 82 184 82 C 204 82 204 128 190 144 L 180 232 C 178 260 218 260 220 232 L 228 122 C 230 88 262 84 274 106 C 284 122 308 118 322 106 L 344 106"
            fill="none"
            stroke="rgba(16,185,129,0.28)"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 110 106 L 146 106 C 166 106 164 82 184 82 C 204 82 204 128 190 144 L 180 232 C 178 260 218 260 220 232 L 228 122 C 230 88 262 84 274 106 C 284 122 308 118 322 106 L 344 106"
            fill="none"
            stroke="#0d9488"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Collecting duct */}
          <rect x="334" y="64" width="22" height="196" rx="11" fill="rgba(14,165,233,0.22)" stroke="#0284c7" strokeWidth="2.2" />
          <line x1="345" y1="242" x2="345" y2="274" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#biob-homeo-arr-b)" />
          <text x="345" y="290" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
            ปัสสาวะ
          </text>
          <text x="345" y="56" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
            ท่อรวม
          </text>

          {/* Bowman's Capsule & Glomerulus */}
          <path
            d="M 116 80 A 32 32 0 1 0 116 132"
            fill="rgba(244,63,94,0.12)"
            stroke="#0d9488"
            strokeWidth="3.2"
          />
          <circle cx="88" cy="106" r="19" fill="rgba(244,63,94,0.26)" stroke="#e11d48" strokeWidth="2" />
          <path d="M 75 100 Q 86 90 95 104 Q 100 114 82 114 Q 76 112 88 97" fill="none" stroke="#e11d48" strokeWidth="1.8" />
          <text x="86" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">
            โกลเมอรูลัส
          </text>
          <text x="84" y="154" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            โบว์แมนส์แคปซูล
          </text>

          {/* Step 1 Badge: Filtration */}
          <circle cx="114" cy="106" r="11" fill="#0284c7" />
          <text x="114" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            1
          </text>
          <rect x="24" y="168" width="128" height="44" rx="10" fill="rgba(14,165,233,0.12)" stroke="#0284c7" strokeWidth="1.2" />
          <text x="88" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
            ① การกรอง (Filtration)
          </text>
          <text x="88" y="201" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            น้ำ · กลูโคส · ยูเรีย ผ่านได้
          </text>

          <rect x="24" y="218" width="128" height="24" rx="10" fill="rgba(244,63,94,0.12)" stroke="#e11d48" strokeWidth="1" />
          <text x="88" y="234" textAnchor="middle" fontSize="11" fontWeight="600" fill="#e11d48">
            ✗ โปรตีน / RBC ผ่านไม่ได้
          </text>

          {/* Step 2 Badge: Reabsorption */}
          <line x1="172" y1="88" x2="152" y2="69" stroke="#059669" strokeWidth="2.2" markerEnd="url(#biob-homeo-arr-g)" />
          <circle cx="182" cy="82" r="11" fill="#059669" />
          <text x="182" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            2
          </text>
          <rect x="116" y="42" width="132" height="24" rx="10" fill="rgba(16,185,129,0.14)" stroke="#059669" strokeWidth="1.2" />
          <text x="182" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">
            ② ดูดกลับกลูโคส 100%
          </text>

          {/* Loop of Henle Label */}
          <text x="200" y="276" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
            ห่วงเฮนเล (ดูดน้ำ/เกลือ)
          </text>

          {/* Step 3 Badge: Secretion */}
          <line x1="274" y1="158" x2="274" y2="122" stroke="#7c3aed" strokeWidth="2.2" markerEnd="url(#biob-homeo-arr-p)" />
          <circle cx="274" cy="108" r="11" fill="#7c3aed" />
          <text x="274" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            3
          </text>
          <rect x="228" y="160" width="96" height="44" rx="10" fill="rgba(139,92,246,0.12)" stroke="#7c3aed" strokeWidth="1.2" />
          <text x="276" y="177" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7c3aed">
            ③ การหลั่ง
          </text>
          <text x="276" y="193" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            H⁺ · K⁺ · ยา
          </text>

          {/* ADH water reabsorption glow on collecting duct */}
          <line x1="334" y1="224" x2="296" y2="224" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="4 3" markerEnd="url(#biob-homeo-arr-b)" />
          <rect x="234" y="213" width="60" height="22" rx="11" fill="#0284c7" />
          <text x="264" y="228" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ADH ↑
          </text>

          {/* Right Panel: ADH Negative Feedback */}
          <rect x="400" y="10" width="188" height="290" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <rect x="414" y="22" width="160" height="46" rx="14" fill="rgba(14,165,233,0.16)" stroke="#0284c7" strokeWidth="1.4" />
          <text x="494" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">
            ไฮโพทาลามัส (สร้าง ADH)
          </text>
          <text x="494" y="59" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ต่อมใต้สมองหลัง (หลั่ง ADH)
          </text>

          {/* Dehydrated */}
          <rect x="414" y="82" width="160" height="82" rx="14" fill="rgba(249,115,22,0.12)" stroke="#f97316" strokeWidth="1.3" />
          <rect x="424" y="91" width="140" height="22" rx="11" fill="#ea580c" />
          <text x="494" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ขาดน้ำ / เหงื่อออกมาก
          </text>
          <text x="494" y="130" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
            เลือดเข้มข้น → ADH ↑
          </text>
          <text x="494" y="148" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ดูดน้ำกลับ ↑ • ฉี่น้อย-สีเข้ม
          </text>

          {/* Overhydrated */}
          <rect x="414" y="176" width="160" height="82" rx="14" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.3" />
          <rect x="424" y="185" width="140" height="22" rx="11" fill="#059669" />
          <text x="494" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ดื่มน้ำมากเกินพอดี
          </text>
          <text x="494" y="224" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
            เลือดเจือจาง → ADH ↓
          </text>
          <text x="494" y="242" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ดูดน้ำกลับ ↓ • ฉี่มาก-สีจาง
          </text>

          <rect x="414" y="268" width="160" height="22" rx="11" fill="rgba(244,63,94,0.14)" stroke="#e11d48" strokeWidth="1" />
          <text x="494" y="283" textAnchor="middle" fontSize="11" fontWeight="600" fill="#e11d48">
            แอลกอฮอล์ยับยั้ง ADH
          </text>
        </svg>
      )}

      {tab === 1 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพดุลยภาพกรด-เบสในเลือดและกลไกรักษาอุณหภูมิร่างกาย"
          style={{ fontFamily: SVG_FONT }}
        >
          {/* Top Half: Acid-Base Balance */}
          <rect x="12" y="10" width="576" height="134" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="300" y="31" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            ดุลยภาพกรด-เบสในเลือด (ปอด + ไต)
          </text>

          {/* Equilibrium equation pill */}
          <rect x="166" y="39" width="268" height="26" rx="13" fill="#0d9488" />
          <text x="300" y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
            CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻
          </text>

          {/* Acidic Card */}
          <rect x="24" y="72" width="266" height="62" rx="13" fill="rgba(244,63,94,0.11)" stroke="#e11d48" strokeWidth="1.3" />
          <text x="157" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e11d48">
            เลือดเป็นกรด (CO₂ สูง • pH ↓)
          </text>
          <text x="157" y="108" textAnchor="middle" fontSize="11" fill="var(--text)">
            ปอด: หายใจเร็วและลึก เพื่อขับ CO₂
          </text>
          <text x="157" y="124" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ไต: ขับ H⁺ ทิ้ง • ดูดกลับ HCO₃⁻
          </text>

          {/* Basic Card */}
          <rect x="310" y="72" width="266" height="62" rx="13" fill="rgba(14,165,233,0.11)" stroke="#0284c7" strokeWidth="1.3" />
          <text x="443" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">
            เลือดเป็นเบส (CO₂ ต่ำ • pH ↑)
          </text>
          <text x="443" y="108" textAnchor="middle" fontSize="11" fill="var(--text)">
            ปอด: หายใจช้าลง เพื่อเก็บ CO₂ ไว้
          </text>
          <text x="443" y="124" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ไต: ขับ HCO₃⁻ ทิ้ง • สงวน H⁺
          </text>

          {/* Bottom Half: Thermoregulation */}
          <rect x="12" y="156" width="576" height="144" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="300" y="177" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            ดุลยภาพอุณหภูมิร่างกาย (ศูนย์ควบคุม: ไฮโพทาลามัส)
          </text>

          {/* Hot Environment */}
          <rect x="24" y="188" width="266" height="100" rx="14" fill="rgba(249,115,22,0.12)" stroke="#f97316" strokeWidth="1.4" />
          <rect x="36" y="196" width="150" height="22" rx="11" fill="#ea580c" />
          <text x="111" y="211" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            อากาศร้อน (T สูง)
          </text>
          {/* Expanded vessel icon */}
          <rect x="200" y="200" width="76" height="15" rx="7.5" fill="rgba(234,88,12,0.34)" stroke="#ea580c" strokeWidth="1.8" />
          <text x="238" y="211" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ea580c">
            ขยาย
          </text>
          <text x="38" y="236" fontSize="11" fill="var(--text)">
            • หลอดเลือดฝอยผิวหนังขยายตัว (ระบายร้อน)
          </text>
          <text x="38" y="255" fontSize="11" fill="var(--text)">
            • หลั่งเหงื่อมาก (ระเหยดึงความร้อน)
          </text>
          <text x="38" y="274" fontSize="11" fill="var(--text-sub)">
            • กล้ามเนื้อขนคลาย (ขนราบ) • เมแทบอลิซึม ↓
          </text>

          {/* Cold Environment */}
          <rect x="310" y="188" width="266" height="100" rx="14" fill="rgba(14,165,233,0.12)" stroke="#0284c7" strokeWidth="1.4" />
          <rect x="322" y="196" width="150" height="22" rx="11" fill="#0284c7" />
          <text x="397" y="211" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            อากาศเย็น (T ต่ำ)
          </text>
          {/* Constricted vessel icon */}
          <rect x="486" y="203" width="76" height="8" rx="4" fill="rgba(2,132,199,0.34)" stroke="#0284c7" strokeWidth="1.6" />
          <text x="524" y="226" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
            หดตัว
          </text>
          <text x="324" y="236" fontSize="11" fill="var(--text)">
            • หลอดเลือดฝอยผิวหนังหดตัว (สงวนร้อน)
          </text>
          <text x="324" y="255" fontSize="11" fill="var(--text)">
            • ลดหรือหยุดการหลั่งเหงื่อ
          </text>
          <text x="324" y="274" fontSize="11" fill="var(--text-sub)">
            • ขนลุกกักอากาศ • ตัวสั่น (Shivering) ↑
          </text>
        </svg>
      )}

      {tab === 2 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="เปรียบเทียบภูมิคุ้มกันแบบไม่จำเพาะ แบบจำเพาะ B/T-cell และวัคซีนเทียบกับเซรุ่ม"
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker id="biob-homeo-imm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
            </marker>
          </defs>

          {/* Left: Innate Immunity */}
          <rect x="12" y="10" width="276" height="196" rx="18" fill="rgba(16,185,129,0.09)" stroke="#10b981" strokeWidth="1.4" />
          <rect x="24" y="20" width="252" height="26" rx="13" fill="#059669" />
          <text x="150" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
            ภูมิคุ้มกันไม่จำเพาะ (Innate)
          </text>
          <text x="150" y="62" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
            ทำงานทันที • ไม่มี Memory cell
          </text>

          <rect x="24" y="72" width="252" height="54" rx="12" fill="var(--glass-soft-bg)" stroke="rgba(16,185,129,0.45)" strokeWidth="1.2" />
          <text x="36" y="92" fontSize="11.5" fontWeight="700" fill="#059669">
            ด่านที่ 1 • กั้นภายนอกร่างกาย
          </text>
          <text x="36" y="112" fontSize="11" fill="var(--text)">
            ผิวหนัง · เยื่อเมือก+Cilia · Lysozyme · HCl
          </text>

          <rect x="24" y="136" width="252" height="58" rx="12" fill="var(--glass-soft-bg)" stroke="rgba(16,185,129,0.45)" strokeWidth="1.2" />
          <text x="36" y="156" fontSize="11.5" fontWeight="700" fill="#059669">
            ด่านที่ 2 • สู้ในเนื้อเยื่อ
          </text>
          <text x="36" y="176" fontSize="11" fill="var(--text)">
            ฟาโกไซต์ · เซลล์ NK · อักเสบ (Histamine) · ไข้
          </text>

          {/* Right: Adaptive Immunity */}
          <rect x="302" y="10" width="286" height="196" rx="18" fill="rgba(139,92,246,0.09)" stroke="#8b5cf6" strokeWidth="1.4" />
          <rect x="314" y="20" width="262" height="26" rx="13" fill="#7c3aed" />
          <text x="445" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
            ภูมิคุ้มกันจำเพาะ (Adaptive)
          </text>

          {/* Helper T-cell Hub */}
          <rect x="360" y="56" width="170" height="40" rx="14" fill="rgba(244,63,94,0.14)" stroke="#e11d48" strokeWidth="1.5" />
          <text x="445" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e11d48">
            Helper T-cell (CD4⁺)
          </text>
          <text x="445" y="89" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            แม่ทัพสั่งการ (HIV ทำลาย!)
          </text>

          {/* Arrows to B & Cytotoxic T */}
          <line x1="408" y1="96" x2="378" y2="122" stroke="#7c3aed" strokeWidth="2.1" markerEnd="url(#biob-homeo-imm-arr)" />
          <line x1="482" y1="96" x2="512" y2="122" stroke="#7c3aed" strokeWidth="2.1" markerEnd="url(#biob-homeo-imm-arr)" />

          {/* B-cell box + Y antibody icon */}
          <rect x="314" y="126" width="126" height="68" rx="12" fill="var(--glass-soft-bg)" stroke="#0284c7" strokeWidth="1.3" />
          <path d="M 326 142 L 333 151 L 340 142 M 333 151 L 333 160" fill="none" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
          <text x="385" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">
            B-cell
          </text>
          <text x="377" y="168" textAnchor="middle" fontSize="11" fill="var(--text)">
            สร้างแอนติบอดี
          </text>
          <text x="377" y="184" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            + Memory cell
          </text>

          {/* Cytotoxic T-cell box */}
          <rect x="450" y="126" width="126" height="68" rx="12" fill="var(--glass-soft-bg)" stroke="#d97706" strokeWidth="1.3" />
          <text x="513" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#d97706">
            Cytotoxic T-cell
          </text>
          <text x="513" y="168" textAnchor="middle" fontSize="11" fill="var(--text)">
            ฆ่าเซลล์ติดเชื้อ
          </text>
          <text x="513" y="184" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ไวรัส / เซลล์มะเร็ง
          </text>

          {/* Bottom Bar: Vaccine (Active) vs Serum (Passive) */}
          <rect x="12" y="218" width="282" height="82" rx="16" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.4" />
          <rect x="24" y="227" width="172" height="22" rx="11" fill="#059669" />
          <text x="110" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            Active • วัคซีน / เคยป่วย
          </text>
          <text x="26" y="268" fontSize="11" fill="var(--text)">
            รับ: แอนติเจน → ร่างกายสร้างแอนติบอดีเอง
          </text>
          <text x="26" y="287" fontSize="11" fontWeight="600" fill="#059669">
            ขึ้นช้า • อยู่นาน • สร้าง Memory cell
          </text>

          <rect x="306" y="218" width="282" height="82" rx="16" fill="rgba(14,165,233,0.12)" stroke="#0284c7" strokeWidth="1.4" />
          <rect x="318" y="227" width="186" height="22" rx="11" fill="#0284c7" />
          <text x="411" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            Passive • เซรุ่ม / น้ำนมแม่
          </text>
          <text x="320" y="268" fontSize="11" fill="var(--text)">
            รับ: แอนติบอดีสำเร็จรูป (เช่น เซรุ่มพิษงู)
          </text>
          <text x="320" y="287" fontSize="11" fontWeight="600" fill="#0284c7">
            ออกฤทธิ์ทันที • อยู่สั้น • ไม่มี Memory cell
          </text>
        </svg>
      )}
    </InfographicFrame>
  );
}

/* =====================================================================
   3. biob-plant — การดำรงชีวิตของพืช
   ===================================================================== */
const PLANT_TABS = ['สังเคราะห์ด้วยแสง', 'Xylem vs Phloem', 'ฮอร์โมนพืช 5 กลุ่ม'];

const PLANT_CALLOUTS = [
  [
    { color: '#0284c7', text: 'แก๊ส O₂ มาจากน้ำ (H₂O) ไม่ใช่ CO₂' },
    { color: '#e11d48', text: 'ดูดแสงแดง & น้ำเงิน-ม่วงได้ดีสุด (สะท้อนเขียว)' },
    { color: '#f59e0b', text: 'Calvin Cycle ใช้ ATP + NADPH จากไทลาคอยด์' },
  ],
  [
    { color: '#0284c7', text: 'Xylem ด้านใน (เนื้อไม้) • Phloem ด้านนอก (เปลือก)' },
    { color: '#d97706', text: 'Phloem ลำเลียง "ซูโครส" เก็บสะสมเป็น "แป้ง"' },
    { color: '#e11d48', text: 'ขาดน้ำ → ABA↑ → ปิดปากใบ' },
  ],
  [
    { color: '#10b981', text: 'Cyto สูง = ชักนำยอด • Auxin สูง = ชักนำราก' },
    { color: '#3b82f6', text: 'Auxin หนีแสง (ยอดยืด) แต่ยับยั้งราก' },
    { color: '#f97316', text: 'กล้วยสุกปล่อยแก๊สเอทิลีนบ่มมะม่วง' },
  ],
];

const HORMONE_SECTORS = [
  { key: 'Auxin', th: 'ออกซิน', color: '#10b981', short: 'ยืดเซลล์ · ราก', detail: 'IBA/NAA เร่งราก, ข่มตาข้าง' },
  { key: 'Cyto', th: 'ไซโทไคนิน', color: '#06b6d4', short: 'แบ่งเซลล์ · ยอด', detail: 'ชักนำยอด, ยืดอายุผักสด' },
  { key: 'GA', th: 'จิบเบอเรลลิน', color: '#3b82f6', short: 'ยืดปล้อง · งอก', detail: 'องุ่นไร้เมล็ด, เพิ่มน้ำตาลอ้อย' },
  { key: 'Eth', th: 'เอทิลีน (แก๊ส)', color: '#f97316', short: 'เร่งสุก · ร่วง', detail: 'บ่มผลไม้, เร่งยางพารา' },
  { key: 'ABA', th: 'แอบไซซิก', color: '#e11d48', short: 'พักตัว · ปิดปากใบ', detail: 'ชะลอคายน้ำขณะขนส่ง' },
];

function polarXY(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function sectorPath(cx, cy, rIn, rOut, startDeg, endDeg) {
  const [x1, y1] = polarXY(cx, cy, rOut, startDeg);
  const [x2, y2] = polarXY(cx, cy, rOut, endDeg);
  const [x3, y3] = polarXY(cx, cy, rIn, endDeg);
  const [x4, y4] = polarXY(cx, cy, rIn, startDeg);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rIn} ${rIn} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

function BioPlantInfographic({ accent = '#10B981' }) {
  const [tab, setTab] = useState(0);

  return (
    <InfographicFrame
      accent={accent}
      title="บทที่ 3 • การสังเคราะห์ด้วยแสง, ท่อลำเลียง & ฮอร์โมนพืช"
      subtitle="แผนภาพคลอโรพลาสต์ (Light Rxn → Calvin), Xylem vs Phloem และวงล้อฮอร์โมน 5 กลุ่ม"
      tabs={PLANT_TABS}
      activeTab={tab}
      onTabChange={setTab}
      callouts={PLANT_CALLOUTS[tab]}
    >
      {tab === 0 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพคลอโรพลาสต์ ปฏิกิริยาแสงที่ไทลาคอยด์ และวัฏจักรคัลวินที่สโตรมา"
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker id="biob-plant-arr-sun" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
            <marker id="biob-plant-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
            </marker>
            <marker id="biob-plant-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
            </marker>
            <marker id="biob-plant-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
          </defs>

          {/* Top Equation Bar */}
          <rect x="128" y="10" width="344" height="30" rx="15" fill="#059669" />
          <text x="300" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
            6CO₂ + 6H₂O + แสง → C₆H₁₂O₆ + 6O₂
          </text>

          {/* Outer & Inner Chloroplast Membrane */}
          <ellipse cx="300" cy="172" rx="260" ry="102" fill="rgba(16,185,129,0.12)" stroke="#059669" strokeWidth="3.5" />
          <ellipse cx="300" cy="172" rx="251" ry="93" fill="rgba(16,185,129,0.06)" stroke="#34d399" strokeWidth="1.4" strokeDasharray="6 4" />
          <text x="300" y="99" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
            คลอโรพลาสต์ (Chloroplast) • ของเหลวภายใน = สโตรมา (Stroma)
          </text>

          {/* Left: Light Reaction (Thylakoid Grana Stack) */}
          <rect x="74" y="114" width="166" height="128" rx="18" fill="rgba(5,150,105,0.12)" stroke="#0d9488" strokeWidth="1.4" />
          <text x="157" y="134" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669" style={{ fontFamily: DISPLAY_FONT }}>
            Light Reaction
          </text>
          <text x="157" y="149" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            เยื่อไทลาคอยด์ (กรานุม)
          </text>

          {/* Grana disc stacks */}
          {[116, 157, 198].map((gx, i) => (
            <g key={gx}>
              {[0, 1, 2, 3].map((row) => (
                <rect
                  key={row}
                  x={gx - 15}
                  y={205 - row * 10 - (i === 1 ? 6 : 0)}
                  width="30"
                  height="8"
                  rx="4"
                  fill="#10b981"
                  stroke="#047857"
                  strokeWidth="1"
                />
              ))}
            </g>
          ))}
          <text x="157" y="232" textAnchor="middle" fontSize="11" fontWeight="600" fill="#059669">
            คลอโรฟิลล์จับแสง
          </text>

          {/* Sun light ray into thylakoid */}
          <line x1="78" y1="67" x2="118" y2="112" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#biob-plant-arr-sun)" />
          <rect x="14" y="42" width="104" height="24" rx="12" fill="#f59e0b" />
          <text x="66" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            แสง (แดง/น้ำเงิน)
          </text>

          {/* H2O In -> O2 Out */}
          <line x1="20" y1="176" x2="71" y2="176" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#biob-plant-arr-b)" />
          <rect x="14" y="144" width="48" height="22" rx="11" fill="#0284c7" />
          <text x="38" y="159" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            H₂O
          </text>

          <line x1="78" y1="220" x2="36" y2="256" stroke="#059669" strokeWidth="2.5" markerEnd="url(#biob-plant-arr-g)" />
          <rect x="14" y="260" width="84" height="24" rx="12" fill="#0d9488" />
          <text x="56" y="276" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            O₂ (จากน้ำ!)
          </text>

          {/* Energy bridge: ATP + NADPH -> Calvin | ADP + NADP+ <- */}
          <line x1="244" y1="150" x2="352" y2="150" stroke="#f59e0b" strokeWidth="2.6" markerEnd="url(#biob-plant-arr-sun)" />
          <rect x="252" y="123" width="96" height="22" rx="11" fill="#d97706" />
          <text x="300" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ATP + NADPH
          </text>

          <line x1="352" y1="202" x2="244" y2="202" stroke="#64748b" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#biob-plant-arr-m)" />
          <rect x="249" y="209" width="102" height="22" rx="11" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x="300" y="224" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
            ADP + NADP⁺
          </text>

          {/* Right: Calvin Cycle */}
          <rect x="360" y="114" width="166" height="128" rx="18" fill="rgba(14,165,233,0.09)" stroke="#0284c7" strokeWidth="1.4" />
          <circle cx="443" cy="176" r="46" fill="none" stroke="#0284c7" strokeWidth="3.2" strokeDasharray="46 10" />
          <polygon points="443,126 452,132 443,138" fill="#0284c7" />
          <polygon points="443,226 434,220 443,214" fill="#0284c7" />
          <text x="443" y="168" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0284c7" style={{ fontFamily: DISPLAY_FONT }}>
            Calvin Cycle
          </text>
          <text x="443" y="185" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            (สโตรมา)
          </text>
          <text x="443" y="200" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
            ไม่ใช้แสงตรง
          </text>

          {/* CO2 In -> Sugar Out */}
          <line x1="560" y1="68" x2="495" y2="122" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#biob-plant-arr-b)" />
          <rect x="524" y="42" width="58" height="24" rx="12" fill="#0284c7" />
          <text x="553" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            CO₂
          </text>

          <line x1="496" y1="224" x2="536" y2="256" stroke="#059669" strokeWidth="2.5" markerEnd="url(#biob-plant-arr-g)" />
          <rect x="466" y="260" width="120" height="24" rx="12" fill="#059669" />
          <text x="526" y="276" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            น้ำตาล (C₆H₁₂O₆)
          </text>

          {/* Bottom Spectrum Note */}
          <rect x="116" y="280" width="332" height="22" rx="11" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <circle cx="138" cy="291" r="5" fill="#7c3aed" />
          <circle cx="151" cy="291" r="5" fill="#2563eb" />
          <circle cx="164" cy="291" r="5" fill="#ef4444" />
          <text x="297" y="295" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
            ดูดดีสุด: น้ำเงิน-ม่วง & แดง • สะท้อนทิ้ง: สีเขียว
          </text>
        </svg>
      )}

      {tab === 1 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="เปรียบเทียบหน้าตัดลำต้นพืชใบเลี้ยงคู่ ท่อไซเลมกับโฟลเอ็ม และกลไกเปิด-ปิดปากใบ"
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker id="biob-plant-x-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
            </marker>
            <marker id="biob-plant-p-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
            </marker>
          </defs>

          {/* Left: Dicot Stem Cross-Section */}
          <rect x="12" y="10" width="184" height="290" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="104" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            หน้าตัดลำต้นใบเลี้ยงคู่
          </text>

          <g transform="translate(104, 146)">
            <circle cx="0" cy="0" r="72" fill="rgba(16,185,129,0.12)" stroke="#059669" strokeWidth="3" />
            <circle cx="0" cy="0" r="30" fill="rgba(16,185,129,0.06)" stroke="rgba(16,185,129,0.3)" strokeWidth="1.2" strokeDasharray="4 3" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                {/* Xylem inside */}
                <circle cx="0" cy="-40" r="9.5" fill="rgba(14,165,233,0.42)" stroke="#0284c7" strokeWidth="1.6" />
                {/* Phloem outside */}
                <ellipse cx="0" cy="-55" rx="11" ry="6.5" fill="rgba(245,158,11,0.48)" stroke="#d97706" strokeWidth="1.5" />
              </g>
            ))}
            <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-muted)">
              ไส้ไม้
            </text>
          </g>

          <rect x="24" y="232" width="160" height="24" rx="12" fill="rgba(14,165,233,0.14)" stroke="#0284c7" strokeWidth="1.1" />
          <text x="104" y="248" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
            ● ด้านใน = Xylem (เนื้อไม้)
          </text>
          <rect x="24" y="264" width="160" height="24" rx="12" fill="rgba(245,158,11,0.16)" stroke="#d97706" strokeWidth="1.1" />
          <text x="104" y="280" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">
            ● ด้านนอก = Phloem (เปลือก)
          </text>

          {/* Center: Xylem vs Phloem Flow Tubes */}
          <rect x="208" y="10" width="206" height="290" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="311" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            ทิศทาง & สารที่ลำเลียง
          </text>

          {/* Xylem Tube */}
          <rect x="226" y="48" width="74" height="174" rx="14" fill="rgba(14,165,233,0.14)" stroke="#0284c7" strokeWidth="3" />
          <line x1="263" y1="204" x2="263" y2="70" stroke="#0284c7" strokeWidth="3" markerEnd="url(#biob-plant-x-arr)" />
          <rect x="222" y="232" width="82" height="22" rx="11" fill="#0284c7" />
          <text x="263" y="247" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            Xylem
          </text>
          <text x="263" y="268" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
            น้ำ + แร่ธาตุ
          </text>
          <text x="263" y="284" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            เซลล์ตาย · ขึ้นเดียว
          </text>
          <text x="263" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
            ยอด
          </text>
          <text x="263" y="216" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0284c7">
            ราก
          </text>

          {/* Phloem Tube */}
          <rect x="322" y="48" width="74" height="174" rx="14" fill="rgba(245,158,11,0.14)" stroke="#d97706" strokeWidth="2.4" />
          {/* Sieve plates */}
          <line x1="322" y1="106" x2="396" y2="106" stroke="#d97706" strokeWidth="2" strokeDasharray="6 4" />
          <line x1="322" y1="164" x2="396" y2="164" stroke="#d97706" strokeWidth="2" strokeDasharray="6 4" />
          <line x1="347" y1="202" x2="347" y2="70" stroke="#d97706" strokeWidth="2.6" markerEnd="url(#biob-plant-p-arr)" />
          <line x1="371" y1="70" x2="371" y2="202" stroke="#d97706" strokeWidth="2.6" markerEnd="url(#biob-plant-p-arr)" />
          <rect x="318" y="232" width="82" height="22" rx="11" fill="#d97706" />
          <text x="359" y="247" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            Phloem
          </text>
          <text x="359" y="268" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
            ซูโครส (อาหาร)
          </text>
          <text x="359" y="284" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            มีชีวิต · ขึ้น & ลง
          </text>

          {/* Right: Guard Cells / Stomata */}
          <rect x="426" y="10" width="162" height="290" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="507" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            การเปิด-ปิดปากใบ
          </text>

          {/* Open stomata */}
          <rect x="438" y="48" width="138" height="114" rx="14" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.3" />
          <text x="507" y="67" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
            ปากใบเปิด (มีแสง)
          </text>
          <g transform="translate(507, 102)">
            <ellipse cx="-19" cy="0" rx="14" ry="24" fill="rgba(16,185,129,0.44)" stroke="#047857" strokeWidth="2" />
            <ellipse cx="19" cy="0" rx="14" ry="24" fill="rgba(16,185,129,0.44)" stroke="#047857" strokeWidth="2" />
            <ellipse cx="0" cy="0" rx="8" ry="18" fill="rgba(14,165,233,0.18)" stroke="#059669" strokeWidth="1.2" />
          </g>
          <text x="507" y="142" textAnchor="middle" fontSize="11" fill="var(--text)">
            K⁺ เข้า → น้ำเข้า
          </text>
          <text x="507" y="156" textAnchor="middle" fontSize="11" fontWeight="600" fill="#059669">
            เซลล์คุมเต่ง → เปิด
          </text>

          {/* Closed stomata */}
          <rect x="438" y="174" width="138" height="114" rx="14" fill="rgba(244,63,94,0.10)" stroke="#e11d48" strokeWidth="1.3" />
          <text x="507" y="193" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e11d48">
            ปากใบปิด (มืด/ABA↑)
          </text>
          <g transform="translate(507, 228)">
            <rect x="-15" y="-22" width="14" height="44" rx="7" fill="rgba(244,63,94,0.28)" stroke="#be123c" strokeWidth="1.8" />
            <rect x="1" y="-22" width="14" height="44" rx="7" fill="rgba(244,63,94,0.28)" stroke="#be123c" strokeWidth="1.8" />
          </g>
          <text x="507" y="268" textAnchor="middle" fontSize="11" fill="var(--text)">
            K⁺ ออก → น้ำออก
          </text>
          <text x="507" y="282" textAnchor="middle" fontSize="11" fontWeight="600" fill="#e11d48">
            เซลล์คุมแฟบ → ปิด
          </text>
        </svg>
      )}

      {tab === 2 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 320"
          role="img"
          aria-label="วงล้อฮอร์โมนพืช 5 กลุ่มหลักสไตล์ PlantFuel 9 พร้อมคู่ทำงานตรงข้าม"
          style={{ fontFamily: SVG_FONT }}
        >
          {/* Left Radial 5-Hormone Color Wheel (PlantFuel 9 style) */}
          <circle cx="170" cy="160" r="134" fill="none" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="5 5" />
          {HORMONE_SECTORS.map((h, i) => {
            const start = i * 72 + 2;
            const end = (i + 1) * 72 - 2;
            const mid = (start + end) / 2;
            const [lx, ly] = polarXY(170, 160, 88, mid);
            return (
              <g key={h.key}>
                <path
                  d={sectorPath(170, 160, 48, 126, start, end)}
                  fill={h.color}
                  fillOpacity="0.22"
                  stroke={h.color}
                  strokeWidth="2.2"
                />
                <rect x={lx - 26} y={ly - 12} width="52" height="24" rx="12" fill={h.color} />
                <text x={lx} y={ly + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
                  {h.key}
                </text>
              </g>
            );
          })}

          {/* Center Core Hub */}
          <circle cx="170" cy="160" r="44" fill="var(--glass-soft-bg)" stroke={accent} strokeWidth="2.5" />
          <text x="170" y="156" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            ฮอร์โมนพืช
          </text>
          <text x="170" y="173" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
            5 กลุ่มหลัก
          </text>

          {/* Right Legend Cards + Antagonism */}
          {HORMONE_SECTORS.map((h, i) => {
            const y = 14 + i * 48;
            return (
              <g key={`${h.key}-card`}>
                <rect x="326" y={y} width="260" height="42" rx="13" fill="var(--glass-soft-bg)" stroke={h.color} strokeWidth="1.3" />
                <rect x="334" y={y + 10} width="48" height="22" rx="11" fill={h.color} />
                <text x="358" y={y + 25} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                  {h.key}
                </text>
                <text x="392" y={y + 18} fontSize="11.5" fontWeight="700" fill="var(--text)">
                  {h.th} • {h.short}
                </text>
                <text x="392" y={y + 34} fontSize="11" fill="var(--text-sub)">
                  {h.detail}
                </text>
              </g>
            );
          })}

          {/* Antagonism Strip */}
          <rect x="326" y="256" width="260" height="52" rx="14" fill="rgba(16,185,129,0.11)" stroke="#10b981" strokeWidth="1.3" />
          <text x="456" y="276" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
            คู่ทำงานตรงข้าม (Antagonism)
          </text>
          <text x="456" y="295" textAnchor="middle" fontSize="11" fill="var(--text)">
            Auxin ⟷ Cyto (ราก/ยอด) • GA ⟷ ABA (งอก/พักตัว)
          </text>
        </svg>
      )}
    </InfographicFrame>
  );
}

/* =====================================================================
   4. biob-gene — พันธุกรรม มิวเทชัน และวิวัฒนาการ
   ===================================================================== */
const GENE_TABS = ['DNA → โปรตีน', 'พันธุศาสตร์ & ABO', 'ลามาร์ก vs ดาร์วิน'];

const GENE_CALLOUTS = [
  [
    { color: '#7c3aed', text: 'DNA จับคู่ A-T, G-C • mRNA ใช้ U แทน T' },
    { color: '#0d9488', text: 'ถอดรหัส = นิวเคลียส • แปลรหัส = ไรโบโซม' },
    { color: '#0284c7', text: 'เพศลูกกำหนดโดยอสุจิพ่อ (X หรือ Y)' },
  ],
  [
    { color: '#8b5cf6', text: 'AB×O (IᴬIᴮ × ii) ได้ลูก A หรือ B เท่านั้น' },
    { color: '#e11d48', text: 'ดาวน์ = คู่ 21 เกิน (47 แท่ง)' },
    { color: '#f59e0b', text: 'Sickle cell / ธาลัสซีเมีย = มิวเทชันระดับยีน' },
  ],
  [
    { color: '#e11d48', text: 'ระวังคำหลอกลามาร์ก: "พยายามปรับตัว"' },
    { color: '#10b981', text: 'ดาร์วิน: ความแปรผันมีอยู่ก่อนแล้ว' },
    { color: '#0284c7', text: 'แบคทีเรียไม่ได้จงใจกลายพันธุ์สู้ยา' },
  ],
];

function GiraffeIcon({ x, y, neckH, scale = 1, opacity = 1, color = '#d97706' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Body */}
      <ellipse cx="0" cy="0" rx="14" ry="9" fill={color} />
      {/* Legs */}
      <line x1="-9" y1="6" x2="-10" y2="26" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="-2" y1="7" x2="-2" y2="26" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1="6" y1="7" x2="7" y2="26" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1="11" y1="5" x2="12" y2="26" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
      {/* Neck */}
      <line x1="10" y1="-4" x2="15" y2={-4 - neckH} stroke={color} strokeWidth="5.2" strokeLinecap="round" />
      {/* Head */}
      <ellipse cx="19" cy={-5 - neckH} rx="6.5" ry="4" fill={color} />
      <circle cx="15" cy={-10 - neckH} r="1.7" fill={color} />
    </g>
  );
}

function BioGeneInfographic({ accent = '#10B981' }) {
  const [tab, setTab] = useState(0);

  return (
    <InfographicFrame
      accent={accent}
      title="บทที่ 4 • DNA, พันธุศาสตร์ ABO & วิวัฒนาการ"
      subtitle="เส้นทาง Central Dogma, กฎพันธุกรรม-โรคทางพันธุกรรม และลามาร์ก vs ดาร์วิน"
      tabs={GENE_TABS}
      activeTab={tab}
      onTabChange={setTab}
      callouts={GENE_CALLOUTS[tab]}
    >
      {tab === 0 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพการแสดงออกของยีนจาก DNA ถอดรหัสเป็น mRNA และแปลรหัสเป็นโปรตีนที่ไรโบโซม"
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker id="biob-gene-arr-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
            </marker>
            <marker id="biob-gene-arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
            </marker>
          </defs>

          {/* Top Size Hierarchy Bar */}
          <rect x="20" y="10" width="560" height="36" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          {[
            { x: 90, label: 'นิวคลีโอไทด์', color: '#0284c7' },
            { x: 222, label: 'DNA (A-T, G-C)', color: '#7c3aed' },
            { x: 356, label: 'ยีน (Gene)', color: '#059669' },
            { x: 492, label: 'โครโมโซม (46)', color: '#e11d48' },
          ].map((item, idx) => (
            <g key={item.label}>
              <rect x={item.x - 52} y="17" width="104" height="22" rx="11" fill={item.color} />
              <text x={item.x} y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                {item.label}
              </text>
              {idx < 3 && (
                <text x={item.x + 66} y="33" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-muted)">
                  →
                </text>
              )}
            </g>
          ))}

          {/* Left Compartment: Nucleus */}
          <rect x="16" y="60" width="286" height="172" rx="20" fill="rgba(139,92,246,0.09)" stroke="#8b5cf6" strokeWidth="1.8" strokeDasharray="7 4" />
          <rect x="28" y="69" width="150" height="22" rx="11" fill="#7c3aed" />
          <text x="103" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            นิวเคลียส (Nucleus)
          </text>

          {/* Stylized DNA Double Helix */}
          <g transform="translate(46, 108)">
            <path d="M 0 18 Q 22 -8 44 18 T 88 18" fill="none" stroke="#7c3aed" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 46 Q 22 72 44 46 T 88 46" fill="none" stroke="#0284c7" strokeWidth="3.2" strokeLinecap="round" />
            {[10, 22, 34, 54, 66, 78].map((rx, idx) => (
              <line
                key={rx}
                x1={rx}
                y1={idx % 3 === 1 ? 8 : 16}
                x2={rx}
                y2={idx % 3 === 1 ? 56 : 48}
                stroke={idx % 2 === 0 ? '#10b981' : '#f59e0b'}
                strokeWidth="2.4"
              />
            ))}
            <text x="44" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7c3aed">
              DNA (เกลียวคู่)
            </text>
            <text x="44" y="101" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
              A–T , G–C
            </text>
          </g>

          {/* Transcription Arrow */}
          <line x1="142" y1="140" x2="188" y2="140" stroke="#7c3aed" strokeWidth="2.6" markerEnd="url(#biob-gene-arr-v)" />
          <text x="165" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7c3aed">
            ถอดรหัส
          </text>

          {/* mRNA Single Strand */}
          <g transform="translate(194, 122)">
            <path d="M 0 18 Q 18 6 36 18 T 72 18 T 94 18" fill="none" stroke="#e11d48" strokeWidth="3.2" strokeLinecap="round" />
            {[12, 32, 52, 72].map((bx, i) => (
              <g key={bx}>
                <line x1={bx} y1="14" x2={bx} y2="28" stroke="#e11d48" strokeWidth="2.2" />
                <text x={bx} y="41" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">
                  {['A', 'U', 'G', 'C'][i]}
                </text>
              </g>
            ))}
            <text x="44" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e11d48">
              mRNA
            </text>
            <rect x="6" y="72" width="76" height="20" rx="10" fill="#e11d48" />
            <text x="44" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              ใช้ U แทน T
            </text>
          </g>

          {/* Right Compartment: Cytoplasm / Ribosome */}
          <rect x="314" y="60" width="270" height="172" rx="20" fill="rgba(16,185,129,0.09)" stroke="#10b981" strokeWidth="1.6" />
          <rect x="326" y="69" width="184" height="22" rx="11" fill="#059669" />
          <text x="418" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ไซโทพลาซึม • ไรโบโซม
          </text>

          {/* Crossing arrow from mRNA out of nucleus */}
          <line x1="292" y1="140" x2="342" y2="140" stroke="#0d9488" strokeWidth="2.6" markerEnd="url(#biob-gene-arr-t)" />
          <text x="342" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0d9488">
            แปลรหัส
          </text>

          {/* Ribosome shape */}
          <ellipse cx="404" cy="144" rx="44" ry="26" fill="rgba(14,165,233,0.22)" stroke="#0284c7" strokeWidth="2.2" />
          <ellipse cx="404" cy="176" rx="36" ry="15" fill="rgba(14,165,233,0.34)" stroke="#0284c7" strokeWidth="1.8" />
          <text x="404" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">
            ไรโบโซม
          </text>
          <text x="404" y="210" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            (Translation)
          </text>

          {/* Arrow to Protein beads */}
          <line x1="450" y1="154" x2="478" y2="154" stroke="#0d9488" strokeWidth="2.4" markerEnd="url(#biob-gene-arr-t)" />

          {/* Amino Acid Chain (Protein) */}
          <path d="M 488 154 C 498 128 524 128 532 152 C 540 176 562 174 568 148" fill="none" stroke="rgba(16,185,129,0.55)" strokeWidth="2.6" />
          {[
            [490, 150, '#10b981'],
            [504, 134, '#f59e0b'],
            [522, 136, '#0284c7'],
            [534, 154, '#ec4899'],
            [548, 170, '#8b5cf6'],
            [565, 156, '#10b981'],
          ].map(([cx, cy, c], i) => (
            <circle key={i} cx={cx} cy={cy} r="7.5" fill={c} stroke="#ffffff" strokeWidth="1.4" />
          ))}
          <text x="530" y="198" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">
            โปรตีน
          </text>
          <text x="530" y="214" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            (กรดอะมิโนต่อสาย)
          </text>

          {/* Bottom Chromosome Strip */}
          <rect x="16" y="246" width="278" height="52" rx="14" fill="rgba(14,165,233,0.12)" stroke="#0284c7" strokeWidth="1.3" />
          <text x="155" y="267" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">
            เซลล์ร่างกาย (2n = 46 แท่ง / 23 คู่)
          </text>
          <text x="155" y="286" textAnchor="middle" fontSize="11" fill="var(--text)">
            หญิง: 44 + XX  •  ชาย: 44 + XY
          </text>

          <rect x="306" y="246" width="278" height="52" rx="14" fill="rgba(244,63,94,0.11)" stroke="#e11d48" strokeWidth="1.3" />
          <text x="445" y="267" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e11d48">
            เซลล์สืบพันธุ์ (n = 23 แท่ง • ไมโอซิส)
          </text>
          <text x="445" y="286" textAnchor="middle" fontSize="11" fill="var(--text)">
            ไข่: 22 + X  •  อสุจิ: 22 + X หรือ 22 + Y
          </text>
        </svg>
      )}

      {tab === 1 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 315"
          role="img"
          aria-label="การ์ดหมู่เลือด ABO กฎเมนเดล ธาลัสซีเมีย ตาบอดสี และมิวเทชัน 2 ระดับ"
          style={{ fontFamily: SVG_FONT }}
        >
          {/* Top Section Title */}
          <text x="300" y="25" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            จีโนไทป์หมู่เลือด ABO (เด่นร่วม: Codominance)
          </text>

          {/* 4 ABO Badge Cards */}
          {[
            { x: 14, label: 'หมู่ A', geno: 'IᴬIᴬ , Iᴬi', note: 'เด่นข่ม i', color: '#0284c7', bg: 'rgba(14,165,233,0.12)' },
            { x: 158, label: 'หมู่ B', geno: 'IᴮIᴮ , Iᴮi', note: 'เด่นข่ม i', color: '#059669', bg: 'rgba(16,185,129,0.12)' },
            { x: 302, label: 'หมู่ AB', geno: 'IᴬIᴮ', note: 'เด่นร่วมทั้งคู่', color: '#7c3aed', bg: 'rgba(139,92,246,0.13)' },
            { x: 446, label: 'หมู่ O', geno: 'ii', note: 'ด้อยแท้', color: '#ea580c', bg: 'rgba(249,115,22,0.12)' },
          ].map((b) => (
            <g key={b.label}>
              <rect x={b.x} y="36" width="136" height="72" rx="14" fill={b.bg} stroke={b.color} strokeWidth="1.5" />
              <rect x={b.x + 18} y="44" width="100" height="24" rx="12" fill={b.color} />
              <text x={b.x + 68} y="60" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
                {b.label}
              </text>
              <text x={b.x + 68} y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                {b.geno}
              </text>
              <text x={b.x + 68} y="100" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
                {b.note}
              </text>
            </g>
          ))}

          {/* Classic ABO cross exam tip */}
          <rect x="28" y="116" width="544" height="26" rx="13" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          <text x="300" y="133" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
            ข้อสอบชอบหลอก: AB×O (IᴬIᴮ×ii) → ลูกได้แค่ A, B • A×B พันทาง (Iᴬi×Iᴮi) → ได้ครบ 4 หมู่!
          </text>

          {/* Bottom 3 Inheritance & Mutation Cards */}
          {/* Card 1: Autosomal Punnett Aa x Aa */}
          <rect x="14" y="156" width="182" height="148" rx="16" fill="var(--glass-soft-bg)" stroke="#10b981" strokeWidth="1.4" />
          <rect x="26" y="165" width="158" height="22" rx="11" fill="#059669" />
          <text x="105" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ธาลัสซีเมีย (Aa × Aa)
          </text>
          {/* Mini 2x2 Punnett */}
          <g transform="translate(55, 198)">
            <rect x="0" y="0" width="48" height="28" rx="6" fill="rgba(16,185,129,0.2)" stroke="#059669" strokeWidth="1" />
            <text x="24" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              AA
            </text>
            <rect x="52" y="0" width="48" height="28" rx="6" fill="rgba(245,158,11,0.22)" stroke="#d97706" strokeWidth="1" />
            <text x="76" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Aa
            </text>
            <rect x="0" y="32" width="48" height="28" rx="6" fill="rgba(245,158,11,0.22)" stroke="#d97706" strokeWidth="1" />
            <text x="24" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Aa
            </text>
            <rect x="52" y="32" width="48" height="28" rx="6" fill="rgba(244,63,94,0.22)" stroke="#e11d48" strokeWidth="1" />
            <text x="76" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              aa
            </text>
          </g>
          <text x="105" y="276" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
            ปกติ 25% · พาหะ 50%
          </text>
          <text x="105" y="293" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">
            เป็นโรค (aa) 25%
          </text>

          {/* Card 2: X-linked Color Blindness */}
          <rect x="208" y="156" width="184" height="148" rx="16" fill="var(--glass-soft-bg)" stroke="#0284c7" strokeWidth="1.4" />
          <rect x="220" y="165" width="160" height="22" rx="11" fill="#0284c7" />
          <text x="300" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ตาบอดสี (บนโครโมโซม X)
          </text>
          <text x="300" y="208" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            ชาย: XᴮY (ปกติ) • XᵇY (เป็นโรค)
          </text>
          <text x="300" y="229" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            หญิง: XᴮXᴮ • XᴮXᵇ (พาหะ)
          </text>
          <rect x="222" y="242" width="156" height="48" rx="10" fill="rgba(14,165,233,0.12)" stroke="#0284c7" strokeWidth="1" />
          <text x="300" y="261" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0284c7">
            พ่อ XᵇY × แม่ XᴮXᴮ
          </text>
          <text x="300" y="279" textAnchor="middle" fontSize="11" fill="var(--text)">
            ลูกชายปกติ · ลูกสาวพาหะ 100%
          </text>

          {/* Card 3: Mutation 2 Levels */}
          <rect x="404" y="156" width="182" height="148" rx="16" fill="var(--glass-soft-bg)" stroke="#7c3aed" strokeWidth="1.4" />
          <rect x="416" y="165" width="158" height="22" rx="11" fill="#7c3aed" />
          <text x="495" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            มิวเทชัน 2 ระดับ
          </text>
          <rect x="412" y="194" width="166" height="53" rx="10" fill="rgba(245,158,11,0.14)" stroke="#d97706" strokeWidth="1" />
          <text x="495" y="210" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">
            ระดับยีน (46 แท่งปกติ)
          </text>
          <text x="495" y="226" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            Sickle cell · ธาลัสซีเมีย
          </text>
          <text x="495" y="241" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ผิวเผือก
          </text>

          <rect x="412" y="253" width="166" height="44" rx="10" fill="rgba(244,63,94,0.13)" stroke="#e11d48" strokeWidth="1" />
          <text x="495" y="270" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">
            ระดับโครโมโซม
          </text>
          <text x="495" y="287" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ดาวน์ (47,+21) · 45,XO · XXY
          </text>
        </svg>
      )}

      {tab === 2 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="เปรียบเทียบทฤษฎีวิวัฒนาการของลามาร์กกับชาร์ลส์ ดาร์วิน"
          style={{ fontFamily: SVG_FONT }}
        >
          {/* Lamarck Card */}
          <rect x="14" y="12" width="270" height="228" rx="18" fill="rgba(244,63,94,0.09)" stroke="#e11d48" strokeWidth="1.5" />
          <rect x="28" y="22" width="242" height="28" rx="14" fill="#e11d48" />
          <text x="149" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
            ✗ ลามาร์ก (ตกยุค)
          </text>

          {/* Giraffe Evolution Sequence: Stretch */}
          <rect x="26" y="60" width="246" height="92" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          {/* Tree */}
          <rect x="234" y="88" width="8" height="54" fill="#92400e" />
          <circle cx="238" cy="82" r="16" fill="rgba(16,185,129,0.55)" stroke="#059669" strokeWidth="1.4" />
          <GiraffeIcon x={58} y={118} neckH={12} scale={0.9} color="#ea580c" />
          <text x="98" y="122" fontSize="14" fontWeight="700" fill="#e11d48">
            →
          </text>
          <GiraffeIcon x={132} y={118} neckH={24} scale={0.9} color="#ea580c" />
          <text x="172" y="122" fontSize="14" fontWeight="700" fill="#e11d48">
            →
          </text>
          <GiraffeIcon x={200} y={118} neckH={34} scale={0.9} color="#e11d48" />

          <text x="30" y="174" fontSize="11" fontWeight="600" fill="var(--text)">
            1. เดิมคอสั้นเท่ากัน → พยายามยืดคอ
          </text>
          <text x="30" y="194" fontSize="11" fontWeight="600" fill="var(--text)">
            2. อวัยวะใช้มากจึงเจริญยาวขึ้นเอง
          </text>
          <rect x="28" y="206" width="242" height="24" rx="12" fill="rgba(244,63,94,0.16)" stroke="#e11d48" strokeWidth="1" />
          <text x="149" y="222" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">
            เปลี่ยนร่างกาย → ไม่ส่งถึงลูก!
          </text>

          {/* Darwin Card */}
          <rect x="316" y="12" width="270" height="228" rx="18" fill="rgba(16,185,129,0.09)" stroke="#10b981" strokeWidth="1.5" />
          <rect x="330" y="22" width="242" height="28" rx="14" fill="#059669" />
          <text x="451" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
            ✓ ชาร์ลส์ ดาร์วิน (ถูกต้อง)
          </text>

          {/* Giraffe Selection Sequence */}
          <rect x="328" y="60" width="246" height="92" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
          {/* Tall canopy tree */}
          <rect x="556" y="88" width="7" height="54" fill="#92400e" />
          <circle cx="559" cy="82" r="14" fill="rgba(16,185,129,0.55)" stroke="#059669" strokeWidth="1.4" />
          {/* Stage 1: Variation exists */}
          <GiraffeIcon x={352} y={118} neckH={12} scale={0.84} opacity={0.9} color="#d97706" />
          <GiraffeIcon x={386} y={118} neckH={32} scale={0.84} color="#059669" />
          <text x="416" y="122" fontSize="14" fontWeight="700" fill="#059669">
            →
          </text>
          {/* Stage 2: Short fades out */}
          <GiraffeIcon x={444} y={118} neckH={12} scale={0.84} opacity={0.25} color="#94a3b8" />
          <GiraffeIcon x={478} y={118} neckH={32} scale={0.84} color="#059669" />
          <text x="506" y="122" fontSize="14" fontWeight="700" fill="#059669">
            →
          </text>
          <GiraffeIcon x={526} y={118} neckH={32} scale={0.84} color="#059669" />
          <text x="372" y="75" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
            แปรผันอยู่เดิม
          </text>
          <text x="480" y="75" textAnchor="middle" fontSize="11" fontWeight="600" fill="#059669">
            ยาวรอด + มีลูก
          </text>

          <text x="332" y="174" fontSize="11" fontWeight="600" fill="var(--text)">
            1. มีความหลากหลายอยู่ก่อนแล้ว (ยีน)
          </text>
          <text x="332" y="194" fontSize="11" fontWeight="600" fill="var(--text)">
            2. สิ่งแวดล้อมคัดเลือกตัวที่เหมาะสม
          </text>
          <rect x="330" y="206" width="242" height="24" rx="12" fill="rgba(16,185,129,0.16)" stroke="#059669" strokeWidth="1" />
          <text x="451" y="222" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">
            ส่งต่อยีนในเซลล์สืบพันธุ์สู่รุ่นลูก!
          </text>

          {/* Center VS badge */}
          <circle cx="300" cy="126" r="19" fill="#0f766e" stroke="#ffffff" strokeWidth="2.4" />
          <text x="300" y="131" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
            VS
          </text>

          {/* Bottom Real-world Exam Case: Antibiotic Resistance */}
          <rect x="14" y="252" width="572" height="46" rx="14" fill="rgba(14,165,233,0.12)" stroke="#0284c7" strokeWidth="1.3" />
          <rect x="26" y="264" width="144" height="22" rx="11" fill="#0284c7" />
          <text x="98" y="279" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ตัวอย่าง: แบคทีเรียดื้อยา
          </text>
          <text x="380" y="279" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
            เดิมมียีนดื้อยาแบบสุ่ม → ยาปฏิชีวนะคัดเลือก → ตัวดื้อยารอด & ขยายพันธุ์!
          </text>
        </svg>
      )}
    </InfographicFrame>
  );
}

/* =====================================================================
   5. biob-eco — ระบบนิเวศและความหลากหลายทางชีวภาพ
   ===================================================================== */
const ECO_TABS = ['พีระมิดพลังงาน 10%', 'การเปลี่ยนแปลงแทนที่', 'ความสัมพันธ์สิ่งมีชีวิต'];

const ECO_CALLOUTS = [
  [
    { color: '#ea580c', text: 'กฎ 10%: สูญเสีย ~90% ไปกับความร้อน/หายใจ' },
    { color: '#e11d48', text: 'สารพิษ (ปรอท/DDT) สูงสุดบนยอดพีระมิด' },
    { color: '#0284c7', text: 'น้ำดี: DO สูง, BOD ต่ำ' },
  ],
  [
    { color: '#0284c7', text: 'แยกใน 2 วิ: มีดินเดิมเหลืออยู่ไหม?' },
    { color: '#ea580c', text: 'ไฟป่า = ทุติยภูมิ (Secondary) เพราะยังมีดิน' },
    { color: '#059669', text: 'ปลายทาง = สังคมสมบูรณ์ (Climax)' },
  ],
  [
    { color: '#059669', text: 'พึ่งพากันแยกไม่ได้ ≠ ได้ประโยชน์ร่วมแยกได้' },
    { color: '#0284c7', text: 'เหาฉลาม & กล้วยไม้ = อิงอาศัย (+/0)' },
    { color: '#d97706', text: 'กาฝาก & ฝอยทอง = ปรสิต (+/-)' },
  ],
];

const SYMBIOSIS_CARDS = [
  {
    sign: '+ / +',
    title: 'ภาวะพึ่งพากัน (Mutualism)',
    rule: 'แยกจากกันไม่ได้',
    ex: 'ไลเคน · ไรโซเบียม-รากถั่ว · โปรโตซัว-ปลวก',
    color: '#059669',
    bg: 'rgba(16,185,129,0.12)',
  },
  {
    sign: '+ / +',
    title: 'ได้ประโยชน์ร่วมกัน',
    rule: 'แยกกันอยู่ได้',
    ex: 'ผึ้ง-ดอกไม้ · นกเอี้ยง-ควาย · ปูเสฉวน',
    color: '#0d9488',
    bg: 'rgba(20,184,166,0.12)',
  },
  {
    sign: '+ / 0',
    title: 'ภาวะอิงอาศัย (Commensalism)',
    rule: 'อีกฝ่ายไม่ได้ไม่เสีย',
    ex: 'กล้วยไม้-ต้นไม้ใหญ่ · เหาฉลาม-ฉลาม',
    color: '#0284c7',
    bg: 'rgba(14,165,233,0.12)',
  },
  {
    sign: '+ / -',
    title: 'ภาวะปรสิต (Parasitism)',
    rule: 'ดูดอาหารจากเจ้าบ้าน',
    ex: 'กาฝาก · ฝอยทอง · เห็บหมัด · พยาธิ',
    color: '#d97706',
    bg: 'rgba(245,158,11,0.13)',
  },
  {
    sign: '+ / -',
    title: 'ภาวะล่าเหยื่อ (Predation)',
    rule: 'ผู้ล่าฆ่าเหยื่อกิน',
    ex: 'เสือ-กวาง · กบ-แมลง · งู-หนู',
    color: '#e11d48',
    bg: 'rgba(244,63,94,0.12)',
  },
  {
    sign: '- / -',
    title: 'ภาวะแก่งแย่ง (Competition)',
    rule: 'แย่งทรัพยากรจำกัด',
    ex: 'ต้นไม้แย่งแสง · เสือกับสิงโตแย่งเหยื่อ',
    color: '#7c3aed',
    bg: 'rgba(139,92,246,0.12)',
  },
];

function MiniTree({ cx, baseY, h = 24, color = '#059669' }) {
  return (
    <g>
      <rect x={cx - 2} y={baseY - h * 0.45} width="4" height={h * 0.45} fill="#92400e" />
      <circle cx={cx} cy={baseY - h * 0.65} r={h * 0.36} fill={color} opacity="0.88" />
    </g>
  );
}

function BioEcoInfographic({ accent = '#10B981' }) {
  const [tab, setTab] = useState(0);

  return (
    <InfographicFrame
      accent={accent}
      title="บทที่ 5 • ระบบนิเวศ, กฎ 10% & การเปลี่ยนแปลงแทนที่"
      subtitle="พีระมิดพลังงานเทียบสารพิษสะสม, Primary vs Secondary Succession และความสัมพันธ์ 6 แบบ"
      tabs={ECO_TABS}
      activeTab={tab}
      onTabChange={setTab}
      callouts={ECO_CALLOUTS[tab]}
    >
      {tab === 0 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 315"
          role="img"
          aria-label="พีระมิดพลังงานกฎ 10 เปอร์เซ็นต์ ตั้งแต่ 10000 ถึง 10 kcal เทียบกับสารพิษสะสม"
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker id="biob-eco-heat" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f97316" />
            </marker>
          </defs>

          {/* Left: Energy Pyramid Card */}
          <rect x="12" y="10" width="408" height="295" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="216" y="33" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            พีระมิดพลังงาน (กฎ 10% ต่อ 1 ลำดับขั้น)
          </text>

          {/* Peak tiny crest: Hawk 1 kcal */}
          <polygon points="222,48 188,80 256,80" fill="#e11d48" />
          <text x="222" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            1 kcal
          </text>
          <text x="266" y="71" fontSize="11" fontWeight="600" fill="#e11d48">
            เหยี่ยว (ขั้น 4 · 0.01%)
          </text>

          {/* Tier 3: 10 kcal (Snake) */}
          <polygon points="184,86 260,86 292,130 152,130" fill="#ea580c" stroke="#ffffff" strokeWidth="2" />
          <text x="222" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
            10 kcal (0.1%)
          </text>
          <text x="222" y="122" textAnchor="middle" fontSize="11" fill="#ffffff">
            งู (ขั้นที่ 3)
          </text>

          {/* Tier 2: 100 kcal (Frog) */}
          <polygon points="148,136 296,136 330,180 114,180" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          <text x="222" y="156" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
            100 kcal (1%)
          </text>
          <text x="222" y="172" textAnchor="middle" fontSize="11" fill="#ffffff">
            กบ (ผู้บริโภคขั้นที่ 2)
          </text>

          {/* Tier 1: 1,000 kcal (Grasshopper) */}
          <polygon points="110,186 334,186 368,230 76,230" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />
          <text x="222" y="206" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
            1,000 kcal (10%)
          </text>
          <text x="222" y="222" textAnchor="middle" fontSize="11" fill="#ffffff">
            ตั๊กแตน (ผู้บริโภคขั้นที่ 1)
          </text>

          {/* Base Tier 0: 10,000 kcal (Grass / Producer) */}
          <polygon points="72,236 372,236 404,280 40,280" fill="#059669" stroke="#ffffff" strokeWidth="2" />
          <text x="222" y="256" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#ffffff">
            10,000 kcal (100%)
          </text>
          <text x="222" y="272" textAnchor="middle" fontSize="11" fill="#ffffff">
            ผู้ผลิต (หญ้า / พืช)
          </text>

          {/* Heat loss arrows peeling left */}
          <line x1="150" y1="108" x2="108" y2="100" stroke="#f97316" strokeWidth="2" markerEnd="url(#biob-eco-heat)" />
          <line x1="112" y1="158" x2="72" y2="150" stroke="#f97316" strokeWidth="2" markerEnd="url(#biob-eco-heat)" />
          <line x1="74" y1="208" x2="38" y2="200" stroke="#f97316" strokeWidth="2" markerEnd="url(#biob-eco-heat)" />
          <text x="66" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ea580c">
            สูญเสีย 90%
          </text>
          <text x="66" y="142" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            (ความร้อน)
          </text>

          {/* 10% step indicators on right */}
          <text x="366" y="124" fontSize="11" fontWeight="700" fill="#0d9488">
            ×10% ↑
          </text>
          <text x="378" y="176" fontSize="11" fontWeight="700" fill="#0d9488">
            ×10% ↑
          </text>

          <text x="222" y="297" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-sub)">
            ทิศลูกศร A → B แปลว่า "A ถูก B กิน / พลังงานไหลจาก A ไป B"
          </text>

          {/* Right Panel: Energy vs Biomagnification */}
          <rect x="430" y="10" width="158" height="295" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="509" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            พลังงาน vs สารพิษ
          </text>

          {/* Inverted toxin triangle */}
          <polygon points="452,58 566,58 509,190" fill="rgba(244,63,94,0.22)" stroke="#e11d48" strokeWidth="2" />
          <text x="509" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">
            ปรอท · DDT
          </text>
          <text x="509" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">
            เข้มข้นสูงสุด!
          </text>
          <text x="509" y="114" textAnchor="middle" fontSize="11" fill="var(--text)">
            ที่ยอดห่วงโซ่
          </text>
          <text x="509" y="178" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            น้อย
          </text>

          {/* Water Quality DO/BOD micro card */}
          <rect x="442" y="206" width="134" height="84" rx="12" fill="rgba(14,165,233,0.12)" stroke="#0284c7" strokeWidth="1.2" />
          <text x="509" y="225" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284c7">
            ดัชนีคุณภาพน้ำ
          </text>
          <text x="509" y="246" textAnchor="middle" fontSize="11" fontWeight="600" fill="#059669">
            น้ำดี: DO ↑ · BOD ↓
          </text>
          <text x="509" y="264" textAnchor="middle" fontSize="11" fontWeight="600" fill="#e11d48">
            น้ำเน่า: DO ↓ · BOD ↑
          </text>
          <text x="509" y="281" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
            (DO &lt; 3 mg/L)
          </text>
        </svg>
      )}

      {tab === 1 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 315"
          role="img"
          aria-label="เปรียบเทียบการเปลี่ยนแปลงแทนที่แบบปฐมภูมิและทุติยภูมิตามช่วงเวลา"
          style={{ fontFamily: SVG_FONT }}
        >
          {/* Primary Succession Lane */}
          <rect x="12" y="10" width="576" height="142" rx="18" fill="rgba(14,165,233,0.08)" stroke="#0284c7" strokeWidth="1.4" />
          <rect x="24" y="20" width="232" height="24" rx="12" fill="#0284c7" />
          <text x="140" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
            ปฐมภูมิ (Primary) • ไม่มีดินเดิม
          </text>
          <rect x="444" y="20" width="132" height="24" rx="12" fill="var(--glass-soft-bg)" stroke="#0284c7" strokeWidth="1" />
          <text x="510" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
            ช้ามาก: ร้อย–พันปี
          </text>

          {/* 5 Primary Stages */}
          {[
            { x: 24, label: 'หินเปลือย', sub: 'ลาวา/หิน', soil: 0 },
            { x: 136, label: 'ไลเคน/มอสส์', sub: 'บุกเบิก', soil: 4 },
            { x: 248, label: 'หญ้า', sub: 'ดินเริ่มมี', soil: 9 },
            { x: 360, label: 'ไม้พุ่ม', sub: 'ดินหนาขึ้น', soil: 14 },
            { x: 472, label: 'ป่าสมบูรณ์', sub: 'Climax', soil: 20 },
          ].map((st, idx) => (
            <g key={st.label}>
              <rect x={st.x} y="52" width="98" height="72" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
              {/* Soil layer thickness indicator */}
              {st.soil > 0 && (
                <rect x={st.x + 2} y={102 - st.soil} width="94" height={st.soil} rx="3" fill="rgba(146,64,14,0.52)" />
              )}
              {idx === 0 && (
                <polygon points={`${st.x + 14},102 ${st.x + 36},74 ${st.x + 60},86 ${st.x + 84},102`} fill="#64748b" />
              )}
              {idx === 1 && (
                <g>
                  <polygon points={`${st.x + 14},98 ${st.x + 38},76 ${st.x + 64},88 ${st.x + 84},98`} fill="#64748b" />
                  <circle cx={st.x + 36} cy={83} r="5" fill="#84cc16" />
                  <circle cx={st.x + 56} cy={90} r="4.5" fill="#22c55e" />
                </g>
              )}
              {idx === 2 && (
                <g stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round">
                  <line x1={st.x + 24} y1={93} x2={st.x + 20} y2={78} />
                  <line x1={st.x + 34} y1={93} x2={st.x + 38} y2={76} />
                  <line x1={st.x + 52} y1={93} x2={st.x + 50} y2={75} />
                  <line x1={st.x + 68} y1={93} x2={st.x + 74} y2={79} />
                </g>
              )}
              {idx === 3 && (
                <g>
                  <circle cx={st.x + 30} cy={81} r="10" fill="#16a34a" />
                  <circle cx={st.x + 52} cy={76} r="12" fill="#0d9488" />
                  <circle cx={st.x + 72} cy={82} r="9" fill="#10b981" />
                </g>
              )}
              {idx === 4 && (
                <g>
                  <MiniTree cx={st.x + 24} baseY={82} h={24} color="#059669" />
                  <MiniTree cx={st.x + 50} baseY={82} h={30} color="#047857" />
                  <MiniTree cx={st.x + 76} baseY={82} h={25} color="#0d9488" />
                </g>
              )}
              <text x={st.x + 49} y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                {st.label}
              </text>
              {idx < 4 && (
                <text x={st.x + 105} y="92" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0284c7">
                  →
                </text>
              )}
            </g>
          ))}
          <text x="300" y="142" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ตัวอย่าง: เกาะภูเขาไฟเกิดใหม่ · ลานหินเปลือย · พื้นที่ใต้ธารน้ำแข็งละลาย
          </text>

          {/* Secondary Succession Lane */}
          <rect x="12" y="164" width="576" height="142" rx="18" fill="rgba(249,115,22,0.08)" stroke="#ea580c" strokeWidth="1.4" />
          <rect x="24" y="174" width="238" height="24" rx="12" fill="#ea580c" />
          <text x="143" y="190" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
            ทุติยภูมิ (Secondary) • มีดินเดิม!
          </text>
          <rect x="440" y="174" width="136" height="24" rx="12" fill="var(--glass-soft-bg)" stroke="#ea580c" strokeWidth="1" />
          <text x="508" y="190" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ea580c">
            เร็วกว่า: สิบ–ร้อยปี
          </text>

          {/* 4 Secondary Stages (Thick soil ALREADY present!) */}
          {[
            { x: 24, label: 'หลังไฟป่า / ไร่ร้าง' },
            { x: 168, label: 'หญ้า / วัชพืช (บุกเบิก)' },
            { x: 312, label: 'ไม้พุ่ม / ไม้เล็ก' },
            { x: 456, label: 'ป่าสมบูรณ์ (Climax)' },
          ].map((st, idx) => (
            <g key={st.label}>
              <rect x={st.x} y="206" width="120" height="72" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
              {/* Thick existing brown soil right from stage 1 */}
              <rect x={st.x + 2} y="242" width="116" height="15" rx="3" fill="rgba(146,64,14,0.58)" />
              {idx === 0 && (
                <g>
                  <path d={`M ${st.x + 48} 242 Q ${st.x + 44} 224 ${st.x + 56} 214 Q ${st.x + 68} 224 ${st.x + 64} 242 Z`} fill="#f97316" />
                  <path d={`M ${st.x + 53} 242 Q ${st.x + 51} 230 ${st.x + 57} 224 Q ${st.x + 62} 230 ${st.x + 60} 242 Z`} fill="#fbbf24" />
                  <rect x={st.x + 22} y="226" width="5" height="16" fill="#78716c" opacity="0.7" />
                  <rect x={st.x + 88} y="229" width="5" height="13" fill="#78716c" opacity="0.7" />
                </g>
              )}
              {idx === 1 && (
                <g stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round">
                  <line x1={st.x + 24} y1="242" x2={st.x + 20} y2="223" />
                  <line x1={st.x + 42} y1="242" x2={st.x + 48} y2="220" />
                  <line x1={st.x + 64} y1="242" x2={st.x + 60} y2="219" />
                  <line x1={st.x + 84} y1="242" x2={st.x + 90} y2="222" />
                  <line x1={st.x + 100} y1="242" x2={st.x + 96} y2="225" />
                </g>
              )}
              {idx === 2 && (
                <g>
                  <circle cx={st.x + 32} cy="230" r="11" fill="#16a34a" />
                  <circle cx={st.x + 60} cy="225" r="14" fill="#0d9488" />
                  <circle cx={st.x + 88} cy="230" r="11" fill="#10b981" />
                </g>
              )}
              {idx === 3 && (
                <g>
                  <MiniTree cx={st.x + 28} baseY="242" h={28} color="#059669" />
                  <MiniTree cx={st.x + 60} baseY="242" h={33} color="#047857" />
                  <MiniTree cx={st.x + 92} baseY="242" h={29} color="#0d9488" />
                </g>
              )}
              <text x={st.x + 60} y="270" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                {st.label}
              </text>
              {idx < 3 && (
                <text x={st.x + 132} y="246" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ea580c">
                  →
                </text>
              )}
            </g>
          ))}
          <text x="300" y="296" textAnchor="middle" fontSize="11" fill="var(--text-sub)">
            ตัวอย่าง: หลังไฟป่า · ไร่ร้าง · ป่าที่ถูกถางหรือน้ำท่วม (มีดินและเมล็ดพันธุ์เดิมอยู่)
          </text>
        </svg>
      )}

      {tab === 2 && (
        <svg
          className="infographic-svg"
          viewBox="0 0 600 315"
          role="img"
          aria-label="การ์ดความสัมพันธ์สิ่งมีชีวิต 6 รูปแบบ บวกบวก บวกศูนย์ บวกลบ และลบลบ"
          style={{ fontFamily: SVG_FONT }}
        >
          <text x="300" y="25" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)" style={{ fontFamily: DISPLAY_FONT }}>
            6 รูปแบบความสัมพันธ์ระหว่างสิ่งมีชีวิตในระบบนิเวศ
          </text>

          {SYMBIOSIS_CARDS.map((card, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const x = col === 0 ? 14 : 306;
            const y = 38 + row * 78;
            return (
              <g key={card.title}>
                <rect x={x} y={y} width="280" height="68" rx="15" fill={card.bg} stroke={card.color} strokeWidth="1.4" />
                <rect x={x + 12} y={y + 11} width="58" height="24" rx="12" fill={card.color} />
                <text x={x + 41} y={y + 27} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff" style={{ fontFamily: DISPLAY_FONT }}>
                  {card.sign}
                </text>

                <text x={x + 80} y={y + 27} fontSize="12" fontWeight="700" fill="var(--text)">
                  {card.title}
                </text>
                <text x={x + 14} y={y + 46} fontSize="11" fontWeight="600" fill={card.color}>
                  • {card.rule}
                </text>
                <text x={x + 14} y={y + 61} fontSize="11" fill="var(--text-sub)">
                  {card.ex}
                </text>
              </g>
            );
          })}

          {/* Bottom note distinguishing Decomposer vs Scavenger */}
          <rect x="14" y="274" width="572" height="32" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="300" y="294" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
            ผู้ย่อยสลาย (เห็ด รา แบคทีเรีย: ปล่อยเอนไซม์ย่อยนอกเซลล์) ≠ ผู้กินซาก (แร้ง ไส้เดือนดิน: กินเข้าปากแล้วขับถ่าย)
          </text>
        </svg>
      )}
    </InfographicFrame>
  );
}

export const BIO_BASIC_INFOGRAPHICS = {
  'biob-cell': BioCellInfographic,
  'biob-homeo': BioHomeoInfographic,
  'biob-plant': BioPlantInfographic,
  'biob-gene': BioGeneInfographic,
  'biob-eco': BioEcoInfographic,
};
