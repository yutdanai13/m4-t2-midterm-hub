import React, { useState } from 'react';

const FONT_TH = "'IBM Plex Sans Thai', 'Kanit', system-ui, sans-serif";
const FONT_NUM = "'Plus Jakarta Sans', 'IBM Plex Sans Thai', system-ui, sans-serif";

const PALETTE = {
  pink: '#EC4899',
  pinkDark: '#DB2777',
  pinkSoft: 'rgba(236, 72, 153, 0.14)',
  pinkStroke: 'rgba(236, 72, 153, 0.62)',
  violet: '#8B5CF6',
  violetDark: '#7C3AED',
  violetSoft: 'rgba(139, 92, 246, 0.14)',
  violetStroke: 'rgba(139, 92, 246, 0.62)',
  teal: '#14B8A6',
  tealDark: '#0D9488',
  tealSoft: 'rgba(20, 184, 166, 0.14)',
  tealStroke: 'rgba(20, 184, 166, 0.64)',
  sky: '#0EA5E9',
  skyDark: '#0284C7',
  skySoft: 'rgba(14, 165, 233, 0.14)',
  skyStroke: 'rgba(14, 165, 233, 0.64)',
  amber: '#F59E0B',
  amberDark: '#D97706',
  amberSoft: 'rgba(245, 158, 11, 0.16)',
  amberStroke: 'rgba(245, 158, 11, 0.68)',
  rose: '#F43F5E',
  roseDark: '#E11D48',
  roseSoft: 'rgba(244, 63, 94, 0.14)',
  roseStroke: 'rgba(244, 63, 94, 0.64)',
};

function InfographicTabs({ tabs, activeId, onChange, accent, ariaLabel = 'มุมมองแผนภาพชีววิทยา' }) {
  return (
    <div className="infographic-tabs" role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`infographic-tab${isActive ? ' active' : ''}`}
            style={
              isActive && accent
                ? {
                    background: accent,
                    boxShadow: `0 4px 12px color-mix(in srgb, ${accent} 34%, transparent)`,
                  }
                : undefined
            }
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function InfographicCallouts({ chips }) {
  return (
    <div className="infographic-callout">
      {chips.map((chip) => (
        <span key={chip} className="infographic-callout-chip">
          {chip}
        </span>
      ))}
    </div>
  );
}

/* =========================================================================
   1. bio-dna: เกลียวคู่ & ชาร์กาฟฟ์ | Replication Fork | ถอด-แปลรหัส (Codon)
   ========================================================================= */

const DNA_TABS = [
  {
    id: 'helix',
    label: 'เกลียวคู่ & ชาร์กาฟฟ์',
    sub: 'สายคู่สวนทิศทาง 5′→3′ • พันธะไฮโดรเจน 2H/3H • ตัวอย่าง % เบสใน DNA สายคู่',
    chips: [
      'A = T (2H) • G ≡ C (3H)',
      'Purine (A+G) = Pyrimidine (T+C) = 50%',
      'G–C สูง → ทนความร้อน (Tm) สูง',
    ],
  },
  {
    id: 'fork',
    label: 'Replication Fork',
    sub: 'การจำลอง DNA แบบกึ่งอนุรักษ์ • DNA Pol สร้างทุกสายใหม่ทิศ 5′→3′ เท่านั้น',
    chips: [
      'Helicase คลายเกลียว • Primase ปู RNA Primer',
      'Leading ต่อเนื่อง • Lagging เป็นท่อน Okazaki',
      'DNA Ligase เชื่อมท่อน • ทุกสายใหม่ 5′→3′',
    ],
  },
  {
    id: 'codon',
    label: 'ถอด-แปลรหัส (Codon)',
    sub: 'Central Dogma: DNA Template (3′→5′) → mRNA (5′→3′) → พอลิเพปไทด์',
    chips: [
      'Start: AUG (Met) • Stop: UAA · UAG · UGA',
      'Coding (5′→3′) เปลี่ยน T → U ได้ mRNA ทันที',
      'เบสแปลรหัส (รวม Stop) = (กรดอะมิโน × 3) + 3',
    ],
  },
];

const DNA_PAIRS = [
  { top: 'A', bot: 'T', h: 2, topColor: PALETTE.pinkDark, botColor: PALETTE.skyDark, topWide: true },
  { top: 'G', bot: 'C', h: 3, topColor: PALETTE.violetDark, botColor: PALETTE.tealDark, topWide: true },
  { top: 'T', bot: 'A', h: 2, topColor: PALETTE.skyDark, botColor: PALETTE.pinkDark, topWide: false },
  { top: 'C', bot: 'G', h: 3, topColor: PALETTE.tealDark, botColor: PALETTE.violetDark, topWide: false },
  { top: 'A', bot: 'T', h: 2, topColor: PALETTE.pinkDark, botColor: PALETTE.skyDark, topWide: true },
  { top: 'G', bot: 'C', h: 3, topColor: PALETTE.violetDark, botColor: PALETTE.tealDark, topWide: true },
];

function DnaHelixSvg() {
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 300"
      role="img"
      aria-label="แผนภาพโครงสร้างเกลียวคู่ DNA แบบสวนทิศทาง พันธะไฮโดรเจน A=T 2 พันธะ G≡C 3 พันธะ และกฎของชาร์กาฟฟ์"
    >
      <defs>
        <linearGradient id="bio-dna-rail-top" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="bio-dna-rail-bot" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="bio-dna-helix-glow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(236, 72, 153, 0.22)" />
          <stop offset="100%" stopColor="rgba(14, 165, 233, 0.10)" />
        </linearGradient>
        <linearGradient id="bio-dna-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(236, 72, 153, 0.10)" />
          <stop offset="100%" stopColor="rgba(139, 92, 246, 0.08)" />
        </linearGradient>
      </defs>

      {/* Left card: Antiparallel DNA Ladder */}
      <rect
        x="14"
        y="14"
        width="352"
        height="272"
        rx="20"
        fill="var(--glass-soft-bg)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />
      <text x="32" y="40" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        โครงสร้าง DNA สายคู่ (Antiparallel)
      </text>
      <text x="32" y="59" fontFamily={FONT_TH} fontSize="11" fill="var(--text-sub)">
        Purine (A, G: 2 วง) จับกับ Pyrimidine (T, C: 1 วง)
      </text>

      {/* Decorative faint helix ribbon behind ladder */}
      <path
        d="M52 145 C105 88, 155 202, 205 145 C255 88, 305 202, 336 145"
        fill="none"
        stroke="url(#bio-dna-helix-glow)"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Top backbone rail (5' -> 3') */}
      <rect x="30" y="76" width="32" height="24" rx="12" fill={PALETTE.pinkDark} />
      <text x="46" y="92" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        5′
      </text>
      <line x1="62" y1="88" x2="318" y2="88" stroke="url(#bio-dna-rail-top)" strokeWidth="7" strokeLinecap="round" />
      <rect x="318" y="76" width="32" height="24" rx="12" fill={PALETTE.violetDark} />
      <text x="334" y="92" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        3′
      </text>

      {/* Bottom backbone rail (3' <- 5') */}
      <rect x="30" y="216" width="32" height="24" rx="12" fill={PALETTE.tealDark} />
      <text x="46" y="232" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        3′
      </text>
      <line x1="62" y1="228" x2="318" y2="228" stroke="url(#bio-dna-rail-bot)" strokeWidth="7" strokeLinecap="round" />
      <rect x="318" y="216" width="32" height="24" rx="12" fill={PALETTE.skyDark} />
      <text x="334" y="232" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        5′
      </text>

      {/* 6 Base-pair rungs */}
      {DNA_PAIRS.map((pair, idx) => {
        const cx = 86 + idx * 41;
        const topH = pair.topWide ? 46 : 30;
        const botH = pair.topWide ? 30 : 46;
        const topY = 92;
        const botY = 224 - botH;
        const gapStart = topY + topH + 3;
        const gapEnd = botY - 3;
        const midY = (gapStart + gapEnd) / 2;
        const xOffsets = pair.h === 2 ? [-4.5, 4.5] : [-8, 0, 8];
        return (
          <g key={`${pair.top}-${pair.bot}-${idx}`}>
            {/* Small phosphate beads on rails */}
            <circle cx={cx - 19} cy="88" r="5" fill="#ffffff" stroke={PALETTE.pink} strokeWidth="2" />
            <circle cx={cx + 19} cy="228" r="5" fill="#ffffff" stroke={PALETTE.teal} strokeWidth="2" />

            {/* Top base pill */}
            <rect x={cx - 14} y={topY} width="28" height={topH} rx="9" fill={pair.topColor} />
            <text
              x={cx}
              y={topY + topH / 2 + 5}
              textAnchor="middle"
              fontFamily={FONT_NUM}
              fontSize="13"
              fontWeight="800"
              fill="#ffffff"
            >
              {pair.top}
            </text>

            {/* Hydrogen bond dashes */}
            {xOffsets.map((dx) => (
              <line
                key={dx}
                x1={cx + dx}
                y1={gapStart + 2}
                x2={cx + dx}
                y2={gapEnd - 2}
                stroke={pair.h === 3 ? PALETTE.violet : PALETTE.pink}
                strokeWidth="2.4"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
            ))}

            {/* 2H / 3H micro tag */}
            <rect
              x={cx - 12}
              y={midY - 9}
              width="24"
              height="18"
              rx="9"
              fill={pair.h === 3 ? PALETTE.violetSoft : PALETTE.pinkSoft}
              stroke={pair.h === 3 ? PALETTE.violetStroke : PALETTE.pinkStroke}
              strokeWidth="1"
            />
            <text
              x={cx}
              y={midY + 4}
              textAnchor="middle"
              fontFamily={FONT_NUM}
              fontSize="10.5"
              fontWeight="800"
              fill="var(--text)"
            >
              {pair.h}H
            </text>

            {/* Bottom base pill */}
            <rect x={cx - 14} y={botY} width="28" height={botH} rx="9" fill={pair.botColor} />
            <text
              x={cx}
              y={botY + botH / 2 + 5}
              textAnchor="middle"
              fontFamily={FONT_NUM}
              fontSize="13"
              fontWeight="800"
              fill="#ffffff"
            >
              {pair.bot}
            </text>
          </g>
        );
      })}

      {/* Bottom annotations inside left card */}
      <circle cx="42" cy="264" r="5" fill="#ffffff" stroke={PALETTE.pink} strokeWidth="2" />
      <text x="53" y="268" fontFamily={FONT_TH} fontSize="11" fontWeight="600" fill="var(--text-sub)">
        แกนน้ำตาล-ฟอสเฟต (Phosphodiester)
      </text>
      <line x1="252" y1="264" x2="274" y2="264" stroke={PALETTE.violet} strokeWidth="2.4" strokeDasharray="4 3" />
      <text x="280" y="268" fontFamily={FONT_TH} fontSize="11" fontWeight="600" fill="var(--text-sub)">
        พันธะไฮโดรเจน
      </text>

      {/* Right card: Chargaff's rule visual bar */}
      <rect
        x="380"
        y="14"
        width="206"
        height="272"
        rx="20"
        fill="url(#bio-dna-card-bg)"
        stroke={PALETTE.pinkStroke}
        strokeWidth="1.2"
      />
      <text x="396" y="40" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        กฎของชาร์กาฟฟ์
      </text>
      <text x="396" y="59" fontFamily={FONT_TH} fontSize="11" fill="var(--text-sub)">
        ตัวอย่าง: DNA สายคู่ (A = 22%)
      </text>

      {/* 100% stacked bar (width 174) */}
      <rect x="396" y="76" width="38" height="34" rx="8" fill={PALETTE.pinkDark} />
      <text x="415" y="97" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        A 22
      </text>
      <rect x="436" y="76" width="49" height="34" rx="8" fill={PALETTE.violetDark} />
      <text x="460.5" y="97" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        G 28
      </text>
      <rect x="487" y="76" width="38" height="34" rx="8" fill={PALETTE.skyDark} />
      <text x="506" y="97" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        T 22
      </text>
      <rect x="527" y="76" width="47" height="34" rx="8" fill={PALETTE.tealDark} />
      <text x="550.5" y="97" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        C 28
      </text>

      {/* Purine vs Pyrimidine brackets */}
      <path d="M398 118 v6 h85 v-6" fill="none" stroke={PALETTE.pink} strokeWidth="2" />
      <text x="440.5" y="139" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        Purine = 50%
      </text>
      <path d="M489 118 v6 h83 v-6" fill="none" stroke={PALETTE.teal} strokeWidth="2" />
      <text x="530.5" y="139" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        Pyrimidine = 50%
      </text>

      {/* Formula chips */}
      <rect x="396" y="156" width="174" height="32" rx="11" fill="var(--glass-soft-bg)" stroke={PALETTE.pinkStroke} strokeWidth="1" />
      <text x="483" y="176" textAnchor="middle" fontFamily={FONT_TH} fontSize="12" fontWeight="700" fill="var(--text)">
        %A = %T  (คู่ละ 2 พันธะ H)
      </text>

      <rect x="396" y="196" width="174" height="32" rx="11" fill="var(--glass-soft-bg)" stroke={PALETTE.violetStroke} strokeWidth="1" />
      <text x="483" y="216" textAnchor="middle" fontFamily={FONT_TH} fontSize="12" fontWeight="700" fill="var(--text)">
        %G = %C  (คู่ละ 3 พันธะ H)
      </text>

      {/* Warning pill */}
      <rect x="396" y="240" width="174" height="32" rx="11" fill={PALETTE.amberSoft} stroke={PALETTE.amberStroke} strokeWidth="1.2" />
      <text x="483" y="260" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        ใช้เฉพาะ DNA สายคู่เท่านั้น!
      </text>
    </svg>
  );
}

function DnaReplicationForkSvg() {
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 304"
      role="img"
      aria-label="แผนภาพ Replication Fork แสดง Helicase คลายเกลียว Leading strand สร้างต่อเนื่อง Lagging strand สร้างท่อน Okazaki และ DNA Ligase เชื่อมท่อน"
    >
      <defs>
        <marker id="bio-dna-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 1.5 L8.5 5 L0 8.5 z" fill={PALETTE.tealDark} />
        </marker>
        <marker id="bio-dna-arr-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1.5 L8.5 5 L0 8.5 z" fill={PALETTE.violetDark} />
        </marker>
        <marker id="bio-dna-arr-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1.5 L8.5 5 L0 8.5 z" fill={PALETTE.pinkDark} />
        </marker>
        <linearGradient id="bio-dna-helicase-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      {/* Outer frame */}
      <rect
        x="14"
        y="12"
        width="572"
        height="280"
        rx="20"
        fill="var(--glass-soft-bg)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />

      {/* Direction header */}
      <text x="32" y="38" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        ง่ามจำลองดีเอ็นเอ (Replication Fork)
      </text>
      <rect x="394" y="21" width="174" height="24" rx="12" fill={PALETTE.pinkSoft} stroke={PALETTE.pinkStroke} strokeWidth="1" />
      <text x="469" y="37" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        ทิศทางการเปิด Fork
      </text>
      <line x1="533" y1="33" x2="558" y2="33" stroke={PALETTE.pinkDark} strokeWidth="2.5" markerEnd="url(#bio-dna-arr-pink)" />

      {/* Top parental template strand (3' left -> fork -> right helix -> 5' right) */}
      <path
        d="M58 84 L322 84 C368 84, 392 140, 426 150 C452 158, 474 128, 502 150 C524 166, 542 134, 560 144"
        fill="none"
        stroke={PALETTE.pink}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Bottom parental template strand (5' left -> fork -> right helix -> 3' right) */}
      <path
        d="M58 214 L322 214 C368 214, 392 158, 426 148 C452 140, 474 170, 502 148 C524 132, 542 164, 560 154"
        fill="none"
        stroke={PALETTE.sky}
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Base ticks inside parental duplex on right */}
      {[446, 464, 482, 514, 532, 548].map((x) => (
        <line key={x} x1={x} y1="143" x2={x} y2="155" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="2.5 2.5" />
      ))}

      {/* Parental end badges */}
      <rect x="26" y="72" width="30" height="24" rx="12" fill={PALETTE.pinkDark} />
      <text x="41" y="88" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        3′
      </text>
      <rect x="26" y="202" width="30" height="24" rx="12" fill={PALETTE.skyDark} />
      <text x="41" y="218" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        5′
      </text>
      <rect x="546" y="114" width="28" height="22" rx="11" fill={PALETTE.pinkDark} />
      <text x="560" y="129" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        5′
      </text>
      <rect x="546" y="164" width="28" height="22" rx="11" fill={PALETTE.skyDark} />
      <text x="560" y="179" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        3′
      </text>

      {/* Leading strand (new, top inner, 5' -> 3' into fork) */}
      <rect x="58" y="97" width="38" height="19" rx="9" fill={PALETTE.amberDark} />
      <text x="77" y="110.5" textAnchor="middle" fontFamily={FONT_TH} fontSize="10" fontWeight="700" fill="#ffffff">
        Primer
      </text>
      <line
        x1="98"
        y1="106.5"
        x2="332"
        y2="106.5"
        stroke={PALETTE.tealDark}
        strokeWidth="6"
        strokeLinecap="round"
        markerEnd="url(#bio-dna-arr-teal)"
      />
      <text x="60" y="133" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        Leading (ต่อเนื่อง 5′→3′ เข้า Fork)
      </text>

      {/* DNA Pol badge on Leading */}
      <rect x="294" y="118" width="66" height="24" rx="12" fill={PALETTE.tealDark} />
      <text x="327" y="134" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        DNA Pol
      </text>

      {/* Lagging strand (new, bottom inner, Okazaki fragments synthesized 5' -> 3' away from fork!) */}
      {/* Fragment 1 (leftmost, completed) */}
      <line
        x1="150"
        y1="191.5"
        x2="66"
        y2="191.5"
        stroke={PALETTE.violetDark}
        strokeWidth="6"
        strokeLinecap="round"
        markerEnd="url(#bio-dna-arr-violet)"
      />
      {/* Fragment 2 (middle) */}
      <rect x="236" y="182" width="32" height="19" rx="9" fill={PALETTE.amberDark} />
      <text x="252" y="195.5" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill="#ffffff">
        RNA
      </text>
      <line
        x1="234"
        y1="191.5"
        x2="170"
        y2="191.5"
        stroke={PALETTE.violetDark}
        strokeWidth="6"
        strokeLinecap="round"
        markerEnd="url(#bio-dna-arr-violet)"
      />
      {/* Fragment 3 (rightmost, newest near fork) */}
      <rect x="334" y="182" width="32" height="19" rx="9" fill={PALETTE.amberDark} />
      <text x="350" y="195.5" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill="#ffffff">
        RNA
      </text>
      <line
        x1="332"
        y1="191.5"
        x2="286"
        y2="191.5"
        stroke={PALETTE.violetDark}
        strokeWidth="6"
        strokeLinecap="round"
        markerEnd="url(#bio-dna-arr-violet)"
      />

      {/* Labels for Lagging & Okazaki */}
      <text x="64" y="172" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        Lagging Strand (ท่อน Okazaki • 5′ → 3′ สวน Fork)
      </text>

      {/* DNA Ligase badge sealing nick between Fragment 1 & 2 */}
      <line x1="158" y1="201" x2="158" y2="232" stroke={PALETTE.amberDark} strokeWidth="2" strokeDasharray="3 2" />
      <rect x="108" y="232" width="102" height="26" rx="13" fill={PALETTE.amberDark} />
      <text x="159" y="249" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
        DNA Ligase เชื่อม
      </text>

      {/* Primase badge pointing at RNA primer */}
      <line x1="350" y1="202" x2="350" y2="232" stroke={PALETTE.skyDark} strokeWidth="2" strokeDasharray="3 2" />
      <rect x="292" y="232" width="116" height="26" rx="13" fill={PALETTE.skyDark} />
      <text x="350" y="249" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
        Primase (ปู Primer)
      </text>

      {/* Helicase enzyme wedge at fork */}
      <path
        d="M376 149 L418 122 L426 149 L418 176 Z"
        fill="url(#bio-dna-helicase-grad)"
        stroke="#ffffff"
        strokeWidth="1.8"
      />
      <rect x="424" y="72" width="110" height="28" rx="14" fill={PALETTE.pinkDark} />
      <text x="479" y="90" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="800" fill="#ffffff">
        Helicase คลายเกลียว
      </text>
      <line x1="448" y1="100" x2="412" y2="128" stroke={PALETTE.pinkDark} strokeWidth="1.8" strokeDasharray="3 3" />

      {/* Topoisomerase badge ahead of fork */}
      <rect x="448" y="206" width="124" height="28" rx="14" fill={PALETTE.violetSoft} stroke={PALETTE.violetStroke} strokeWidth="1.2" />
      <text x="510" y="224" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        Topoisomerase คลายปม
      </text>
      <line x1="504" y1="206" x2="496" y2="163" stroke={PALETTE.violet} strokeWidth="1.6" strokeDasharray="3 3" />

      {/* Bottom mini reminder bar */}
      <text x="300" y="278" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="600" fill="var(--text-sub)">
        จำแม่น: Meselson–Stahl (รุ่น n ≥ 1) → DNA สายผสม (¹⁵N/¹⁴N) คงที่ 2 โมเลกุลเสมอ
      </text>
    </svg>
  );
}

const CODON_BLOCKS = [
  { m: 'AUG', anti: '3′-UAC-5′', aa: 'Met', tag: 'Start', bg: PALETTE.tealDark, w: 74 },
  { m: 'CCU', anti: '3′-GGA-5′', aa: 'Pro', tag: 'กรดอะมิโน 2', bg: PALETTE.violetDark, w: 74 },
  { m: 'GAA', anti: '3′-CUU-5′', aa: 'Glu', tag: 'กรดอะมิโน 3', bg: PALETTE.skyDark, w: 74 },
  { m: 'UAG', anti: '—', aa: 'STOP', tag: 'หยุดแปลรหัส', bg: PALETTE.roseDark, w: 74 },
];

function DnaCodonSvg() {
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 306"
      role="img"
      aria-label="แผนภาพการถอดรหัสและแปลรหัส แสดง DNA Template mRNA Start codon AUG และ Stop codon UAA UAG UGA"
    >
      <defs>
        <marker id="bio-dna-arr-down" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1.5 0 L5 8.5 L8.5 0 z" fill={PALETTE.pinkDark} />
        </marker>
        <linearGradient id="bio-dna-ribo-bg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(139, 92, 246, 0.16)" />
          <stop offset="100%" stopColor="rgba(20, 184, 166, 0.16)" />
        </linearGradient>
      </defs>

      <rect
        x="14"
        y="12"
        width="572"
        height="282"
        rx="20"
        fill="var(--glass-soft-bg)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />

      {/* Tier 1: DNA Template & Coding */}
      <rect x="28" y="24" width="544" height="58" rx="14" fill="var(--glass-soft-bg)" stroke={PALETTE.pinkStroke} strokeWidth="1.1" />
      <text x="42" y="47" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
        DNA Template (3′→5′)
      </text>
      <text x="42" y="69" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
        DNA Coding   (5′→3′)
      </text>
      {['TAC', 'GGA', 'CTT', 'ATC'].map((trip, i) => {
        const cx = 215 + i * 84;
        return (
          <text key={trip} x={cx} y="47" textAnchor="middle" fontFamily={FONT_NUM} fontSize="13" fontWeight="800" fill="var(--text)">
            {trip}
          </text>
        );
      })}
      {['ATG', 'CCT', 'GAA', 'TAG'].map((trip, i) => {
        const cx = 215 + i * 84;
        return (
          <text key={trip} x={cx} y="69" textAnchor="middle" fontFamily={FONT_NUM} fontSize="13" fontWeight="700" fill={PALETTE.pinkDark}>
            {trip}
          </text>
        );
      })}

      {/* Transcription Arrow */}
      <line x1="215" y1="84" x2="215" y2="108" stroke={PALETTE.pinkDark} strokeWidth="2.4" markerEnd="url(#bio-dna-arr-down)" />
      <rect x="230" y="86" width="248" height="22" rx="11" fill={PALETTE.pinkSoft} stroke={PALETTE.pinkStroke} strokeWidth="1" />
      <text x="354" y="101" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        Transcription (RNA Pol) • ตัด Intron เชื่อม Exon
      </text>

      {/* Tier 2: mRNA Codon Ribbon */}
      <rect x="28" y="128" width="50" height="28" rx="10" fill={PALETTE.amberDark} />
      <text x="53" y="146" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        5′ Cap
      </text>
      <text x="124" y="146" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        mRNA (5′→3′)
      </text>

      {/* Poly-A tail cleanly after UAG (504) */}
      <rect x="514" y="128" width="56" height="28" rx="10" fill={PALETTE.amberSoft} stroke={PALETTE.amberStroke} strokeWidth="1.2" />
      <text x="542" y="146" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="var(--text)">
        Poly-A
      </text>

      {/* Ribosome soft dome enclosing translating codons AUG-CCU-GAA */}
      <rect
        x="170"
        y="116"
        width="258"
        height="112"
        rx="22"
        fill="url(#bio-dna-ribo-bg)"
        stroke={PALETTE.violetStroke}
        strokeWidth="1.2"
        strokeDasharray="5 4"
      />
      <text x="342" y="244" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="600" fill="var(--text-sub)">
        ไรโบโซม (ไซโทพลาซึม) อ่านทีละ 3 เบส • tRNA นำกรดอะมิโนมาส่ง
      </text>

      {/* 4 Codon + Anticodon + Amino Acid columns */}
      {CODON_BLOCKS.map((blk, i) => {
        const x = 178 + i * 84;
        const boxCenter = x + blk.w / 2;
        return (
          <g key={blk.m}>
            {/* Codon pill on mRNA */}
            <rect x={x} y="126" width={blk.w} height="32" rx="10" fill={blk.bg} />
            <text x={boxCenter} y="147" textAnchor="middle" fontFamily={FONT_NUM} fontSize="14" fontWeight="800" fill="#ffffff">
              {blk.m}
            </text>
            {/* Anticodon label */}
            <text x={boxCenter} y="176" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10.2" fontWeight="700" fill="var(--text-sub)">
              {blk.anti === '—' ? 'Release factor' : blk.anti}
            </text>
            {/* Amino acid badge */}
            <rect
              x={x + 6}
              y="186"
              width={blk.w - 12}
              height="32"
              rx="16"
              fill={blk.aa === 'STOP' ? PALETTE.roseSoft : 'var(--glass-soft-bg)'}
              stroke={blk.aa === 'STOP' ? PALETTE.roseStroke : blk.bg}
              strokeWidth="1.8"
            />
            <text
              x={boxCenter}
              y="207"
              textAnchor="middle"
              fontFamily={FONT_NUM}
              fontSize="12.5"
              fontWeight="800"
              fill={blk.aa === 'STOP' ? PALETTE.roseDark : 'var(--text)'}
            >
              {blk.aa}
            </text>
            {/* Peptide bond connector */}
            {i < 2 && (
              <line x1={x + blk.w - 5} y1="202" x2={x + 84 + 5} y2="202" stroke={PALETTE.teal} strokeWidth="2.8" />
            )}
            {i === 0 && (
              <text x="124" y="206" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text-sub)">
                พอลิเพปไทด์
              </text>
            )}
          </g>
        );
      })}

      {/* Bottom Start/Stop Cheat Strip */}
      <rect x="28" y="254" width="166" height="28" rx="14" fill={PALETTE.tealDark} />
      <text x="111" y="272" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="800" fill="#ffffff">
        Start: AUG (Met)
      </text>
      <rect x="204" y="254" width="214" height="28" rx="14" fill={PALETTE.roseDark} />
      <text x="311" y="272" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="800" fill="#ffffff">
        Stop (3 ตัว): UAA · UAG · UGA
      </text>
      <rect x="428" y="254" width="144" height="28" rx="14" fill={PALETTE.amberSoft} stroke={PALETTE.amberStroke} strokeWidth="1" />
      <text x="500" y="272" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        ไม่นับ Stop เป็น AA
      </text>
    </svg>
  );
}

function BioDnaInfographic({ accent = '#EC4899' }) {
  const [tabId, setTabId] = useState('helix');
  const active = DNA_TABS.find((t) => t.id === tabId) || DNA_TABS[0];

  return (
    <>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">DNA, การจำลองสายคู่ และรหัสพันธุกรรม</h3>
          <p className="infographic-sub">{active.sub}</p>
        </div>
      </div>
      <InfographicTabs tabs={DNA_TABS} activeId={tabId} onChange={setTabId} accent={accent} ariaLabel="มุมมองแผนภาพโครงสร้าง DNA และการแสดงออกของยีน" />
      <div className="infographic-canvas">
        {tabId === 'helix' && <DnaHelixSvg />}
        {tabId === 'fork' && <DnaReplicationForkSvg />}
        {tabId === 'codon' && <DnaCodonSvg />}
      </div>
      <InfographicCallouts chips={active.chips} />
    </>
  );
}

/* =========================================================================
   2. bio-genetics: อัตราส่วนเมนเดล & ABO | ตัดสินใจพันธุประวัติ | Linked Gene
   ========================================================================= */

const GENETICS_TABS = [
  {
    id: 'ratios',
    label: 'อัตราส่วนเมนเดล & ABO',
    sub: 'เทียบแท่งอัตราส่วน F₂ ที่ออกสอบบ่อย + ระบบหมู่เลือด ABO (ข่มร่วม & มัลติเปิลแอลลีล)',
    chips: [
      'Test Cross: Aa×aa → 1:1 • AaBb×aabb → 1:1:1:1',
      'ABO: 6 จีโนไทป์ 4 ฟีโนไทป์ (AB×O → A หรือ B เท่านั้น)',
      'Epistasis ผลรวม = 16 เช่น 9:3:4, 9:7, 12:3:1',
    ],
  },
  {
    id: 'pedigree',
    label: 'ตัดสินใจพันธุประวัติ',
    sub: 'แผนผังตัดช้อยส์ AD / AR / XD / XR แม่นยำใน 10 วินาที (ตรวจทานกฎพ่อ→ลูกชายแล้ว)',
    chips: [
      'พ่อเป็นโรค(แม่ปกติ)→ลูกชายเป็นโรค: ตัด XD เท่านั้น (ไม่ตัด XR!)',
      'ลูกสาวเป็นโรค+พ่อปกติ หรือ แม่เป็นโรค+ลูกชายปกติ: ตัด XR',
      'ศีรษะล้าน (Bb) = Sex-influenced บนออโตโซม',
    ],
  },
  {
    id: 'linked',
    label: 'Linked Gene',
    sub: 'Crossing over ใน Prophase I และวิธีคำนวณแผนที่ยีนจาก Test Cross (ตัวอย่าง n = 1,000)',
    chips: [
      'Parental = 2 กลุ่มเลขมาก • Recombinant = 2 กลุ่มเลขน้อย',
      'RF (%) = (Recombinant ÷ ลูกทั้งหมด) × 100% (1% = 1 cM)',
      'RF = 50% แปลว่าอิสระ (คนละโครโมโซมหรือห่างมาก)',
    ],
  },
];

function GeneticsRatiosSvg() {
  const barX = 28;
  const barW = 264;
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 302"
      role="img"
      aria-label="แผนภาพแท่งอัตราส่วนพันธุศาสตร์เมนเดล 3 ต่อ 1, 1 ต่อ 2 ต่อ 1, 9 ต่อ 3 ต่อ 3 ต่อ 1, Epistasis 9 ต่อ 3 ต่อ 4 และหมู่เลือด ABO"
    >
      <defs>
        <linearGradient id="bio-genetics-abo-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(139, 92, 246, 0.12)" />
          <stop offset="100%" stopColor="rgba(236, 72, 153, 0.08)" />
        </linearGradient>
      </defs>

      {/* Left card: Ratio Bars */}
      <rect x="14" y="12" width="298" height="278" rx="20" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="28" y="38" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        อัตราส่วนรุ่น F₂ ที่ต้องจำแม่น
      </text>

      {/* 3:1 Bar */}
      <text x="28" y="64" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        Monohybrid ข่มสมบูรณ์ (Aa × Aa) → 3 : 1
      </text>
      <rect x={barX} y="71" width={barW * 0.75 - 2} height="28" rx="9" fill={PALETTE.pinkDark} />
      <text x={barX + (barW * 0.75) / 2 - 1} y="89" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="800" fill="#ffffff">
        เด่น A_ (3/4 = 75%)
      </text>
      <rect x={barX + barW * 0.75 + 2} y="71" width={barW * 0.25 - 2} height="28" rx="9" fill={PALETTE.tealSoft} stroke={PALETTE.tealStroke} strokeWidth="1.2" />
      <text x={barX + barW * 0.875 + 1} y="89" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        aa (25%)
      </text>

      {/* 1:2:1 Bar */}
      <text x="28" y="122" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        จีโนไทป์ / ข่มไม่สมบูรณ์ (ดอกบานเย็น) → 1 : 2 : 1
      </text>
      <rect x={barX} y="129" width={barW * 0.25 - 2} height="28" rx="9" fill={PALETTE.roseDark} />
      <text x={barX + barW * 0.125 - 1} y="147" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
        1 แดง
      </text>
      <rect x={barX + barW * 0.25 + 2} y="129" width={barW * 0.5 - 4} height="28" rx="9" fill={PALETTE.pink} />
      <text x={barX + barW * 0.5} y="147" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="800" fill="#ffffff">
        2 ชมพู (พันทาง)
      </text>
      <rect x={barX + barW * 0.75 + 2} y="129" width={barW * 0.25 - 2} height="28" rx="9" fill={PALETTE.skySoft} stroke={PALETTE.skyStroke} strokeWidth="1.2" />
      <text x={barX + barW * 0.875 + 1} y="147" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        1 ขาว
      </text>

      {/* 9:3:3:1 Bar */}
      <text x="28" y="180" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        Dihybrid (AaBb × AaBb) → 9 : 3 : 3 : 1
      </text>
      <rect x={barX} y="187" width={(barW * 9) / 16 - 2} height="28" rx="9" fill={PALETTE.pinkDark} />
      <text x={barX + (barW * 4.5) / 16 - 1} y="205" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        9 (A_B_)
      </text>
      <rect x={barX + (barW * 9) / 16 + 1} y="187" width={(barW * 3) / 16 - 2} height="28" rx="9" fill={PALETTE.violetDark} />
      <text x={barX + (barW * 10.5) / 16} y="205" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        3
      </text>
      <rect x={barX + (barW * 12) / 16 + 1} y="187" width={(barW * 3) / 16 - 2} height="28" rx="9" fill={PALETTE.tealDark} />
      <text x={barX + (barW * 13.5) / 16} y="205" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        3
      </text>
      <rect x={barX + (barW * 15) / 16 + 1} y="187" width={(barW * 1) / 16 - 1} height="28" rx="6" fill={PALETTE.amberDark} />
      <text x={barX + (barW * 15.5) / 16 + 0.5} y="205" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10.5" fontWeight="800" fill="#ffffff">
        1
      </text>

      {/* Epistasis 9:3:4 Bar */}
      <text x="28" y="238" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        Epistasis (ลาบราดอร์) → 9 : 3 : 4 (รวม 16)
      </text>
      <rect x={barX} y="245" width={(barW * 9) / 16 - 2} height="28" rx="9" fill={PALETTE.violetDark} />
      <text x={barX + (barW * 4.5) / 16 - 1} y="263" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
        9 ดำ (B_E_)
      </text>
      <rect x={barX + (barW * 9) / 16 + 1} y="245" width={(barW * 3) / 16 - 2} height="28" rx="9" fill={PALETTE.pinkDark} />
      <text x={barX + (barW * 10.5) / 16} y="263" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        3
      </text>
      <rect x={barX + (barW * 12) / 16 + 1} y="245" width={(barW * 4) / 16 - 1} height="28" rx="9" fill={PALETTE.amberDark} />
      <text x={barX + (barW * 14) / 16} y="263" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
        4 เหลือง
      </text>

      {/* Right card: ABO Blood Group Grid */}
      <rect
        x="326"
        y="12"
        width="260"
        height="278"
        rx="20"
        fill="url(#bio-genetics-abo-bg)"
        stroke={PALETTE.violetStroke}
        strokeWidth="1.2"
      />
      <text x="344" y="38" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        หมู่เลือด ABO (ข่มร่วม + 3 แอลลีล)
      </text>
      <text x="344" y="56" fontFamily={FONT_TH} fontSize="11" fill="var(--text-sub)">
        Iᴬ, Iᴮ ข่มร่วมกัน • ทั้งคู่ข่ม i อย่างสมบูรณ์
      </text>

      {/* 2x2 Cards */}
      {[
        { x: 342, y: 69, type: 'A', geno: 'IᴬIᴬ, Iᴬi', desc: 'แอนติเจน A', color: PALETTE.pinkDark, soft: PALETTE.pinkSoft, stroke: PALETTE.pinkStroke },
        { x: 462, y: 69, type: 'B', geno: 'IᴮIᴮ, Iᴮi', desc: 'แอนติเจน B', color: PALETTE.skyDark, soft: PALETTE.skySoft, stroke: PALETTE.skyStroke },
        { x: 342, y: 147, type: 'AB', geno: 'IᴬIᴮ', desc: 'ข่มร่วม A+B', color: PALETTE.violetDark, soft: PALETTE.violetSoft, stroke: PALETTE.violetStroke },
        { x: 462, y: 147, type: 'O', geno: 'ii', desc: 'ไม่มี A, B', color: PALETTE.tealDark, soft: PALETTE.tealSoft, stroke: PALETTE.tealStroke },
      ].map((b) => (
        <g key={b.type}>
          <rect x={b.x} y={b.y} width="108" height="68" rx="14" fill="var(--glass-soft-bg)" stroke={b.stroke} strokeWidth="1.3" />
          <circle cx={b.x + 24} cy={b.y + 34} r="16.5" fill={b.color} />
          <text x={b.x + 24} y={b.y + 39} textAnchor="middle" fontFamily={FONT_NUM} fontSize="13.5" fontWeight="800" fill="#ffffff">
            {b.type}
          </text>
          <text x={b.x + 74} y={b.y + 29} textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="var(--text)">
            {b.geno}
          </text>
          <text x={b.x + 74} y={b.y + 48} textAnchor="middle" fontFamily={FONT_TH} fontSize="10.5" fontWeight="600" fill="var(--text-sub)">
            {b.desc}
          </text>
        </g>
      ))}

      {/* Gamete shortcut */}
      <rect x="342" y="226" width="228" height="24" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
      <text x="456" y="242" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        ชนิดเซลล์สืบพันธุ์ = 2ⁿ (n = คู่พันทางเท่านั้น)
      </text>
      <rect x="342" y="256" width="228" height="24" rx="12" fill={PALETTE.amberSoft} stroke={PALETTE.amberStroke} strokeWidth="1" />
      <text x="456" y="272" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        AB × O → ลูกได้แค่ A หรือ B อย่างละ 50%
      </text>
    </svg>
  );
}

function MiniPedigree({ fatherAffected, motherAffected, childSex, childAffected }) {
  const fillOf = (aff) => (aff ? PALETTE.pinkDark : 'var(--glass-soft-bg)');
  const strokeOf = (aff) => (aff ? PALETTE.pinkDark : 'var(--text-sub)');
  return (
    <g>
      {/* Mating line */}
      <line x1="25" y1="14" x2="55" y2="14" stroke="var(--text-sub)" strokeWidth="1.8" />
      {/* Drop line */}
      <line x1="40" y1="14" x2="40" y2="39" stroke="var(--text-sub)" strokeWidth="1.8" />
      {/* Father square */}
      <rect x="8" y="6" width="17" height="17" rx="3" fill={fillOf(fatherAffected)} stroke={strokeOf(fatherAffected)} strokeWidth="1.8" />
      {/* Mother circle */}
      <circle cx="64" cy="14.5" r="8.5" fill={fillOf(motherAffected)} stroke={strokeOf(motherAffected)} strokeWidth="1.8" />
      {/* Child */}
      {childSex === 'male' ? (
        <rect x="31.5" y="40" width="17" height="17" rx="3" fill={fillOf(childAffected)} stroke={strokeOf(childAffected)} strokeWidth="1.8" />
      ) : (
        <circle cx="40" cy="48.5" r="8.5" fill={fillOf(childAffected)} stroke={strokeOf(childAffected)} strokeWidth="1.8" />
      )}
    </g>
  );
}

function GeneticsPedigreeSvg() {
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 318"
      role="img"
      aria-label="แผนผังตัดสินใจพันธุประวัติ แยกโรคเด่นและโรคด้อย พร้อมกฎคัดออก XD และ XR โดยพ่อเป็นโรคแม่ปกติมีลูกชายเป็นโรคตัดได้เฉพาะ XD เท่านั้น ไม่ตัด XR"
    >
      <defs>
        <marker id="bio-genetics-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1.5 L8.5 5 L0 8.5 z" fill={PALETTE.violetDark} />
        </marker>
      </defs>

      {/* Top flowchart container */}
      <rect x="14" y="10" width="572" height="96" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />

      {/* Start node */}
      <rect x="26" y="39" width="102" height="38" rx="19" fill={PALETTE.violetDark} />
      <text x="77" y="56" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="800" fill="#ffffff">
        ขั้น 1
      </text>
      <text x="77" y="71" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="600" fill="#ffffff">
        เด่น หรือ ด้อย?
      </text>

      {/* Branch arrows */}
      <path d="M128 50 L152 34 L164 34" fill="none" stroke={PALETTE.violetDark} strokeWidth="2" markerEnd="url(#bio-genetics-arr)" />
      <path d="M128 66 L152 82 L164 82" fill="none" stroke={PALETTE.violetDark} strokeWidth="2" markerEnd="url(#bio-genetics-arr)" />

      {/* Branch 1: Recessive */}
      <rect x="168" y="18" width="234" height="32" rx="11" fill={PALETTE.skySoft} stroke={PALETTE.skyStroke} strokeWidth="1.2" />
      <text x="285" y="38" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        พ่อแม่ปกติ (□─○) → มีลูกเป็นโรค (■ / ●)
      </text>
      <line x1="402" y1="34" x2="424" y2="34" stroke={PALETTE.violetDark} strokeWidth="2" markerEnd="url(#bio-genetics-arr)" />
      <rect x="428" y="18" width="144" height="32" rx="16" fill={PALETTE.skyDark} />
      <text x="500" y="38" textAnchor="middle" fontFamily={FONT_TH} fontSize="12" fontWeight="800" fill="#ffffff">
        ด้อย (AR / XR)
      </text>

      {/* Branch 2: Dominant */}
      <rect x="168" y="66" width="234" height="32" rx="11" fill={PALETTE.pinkSoft} stroke={PALETTE.pinkStroke} strokeWidth="1.2" />
      <text x="285" y="86" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        พ่อแม่เป็นโรค (■─●) → มีลูกปกติ (□ / ○)
      </text>
      <line x1="402" y1="82" x2="424" y2="82" stroke={PALETTE.violetDark} strokeWidth="2" markerEnd="url(#bio-genetics-arr)" />
      <rect x="428" y="66" width="144" height="32" rx="16" fill={PALETTE.pinkDark} />
      <text x="500" y="86" textAnchor="middle" fontFamily={FONT_TH} fontSize="12" fontWeight="800" fill="#ffffff">
        เด่น (AD / XD)
      </text>

      {/* 2x2 Mini-Pedigree Rule-Out Cards */}
      {/* Card 1: Daughter affected, Father normal -> Rule out XR */}
      <g transform="translate(14, 116)">
        <rect width="279" height="84" rx="16" fill="var(--glass-soft-bg)" stroke={PALETTE.skyStroke} strokeWidth="1.3" />
        <g transform="translate(12, 12)">
          <MiniPedigree fatherAffected={false} motherAffected={false} childSex="female" childAffected={true} />
        </g>
        <rect x="96" y="10" width="96" height="22" rx="11" fill={PALETTE.skyDark} />
        <text x="144" y="25" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
          ตัด XR ทิ้ง
        </text>
        <text x="96" y="49" fontFamily={FONT_TH} fontSize="11.2" fontWeight="700" fill="var(--text)">
          ลูกสาวเป็นโรค แต่พ่อปกติ
        </text>
        <text x="96" y="67" fontFamily={FONT_TH} fontSize="10.5" fill="var(--text-sub)">
          ถ้าเป็น XR พ่อต้องเป็นโรคด้วย → AR
        </text>
      </g>

      {/* Card 2: Mother affected, Son normal -> Rule out XR */}
      <g transform="translate(307, 116)">
        <rect width="279" height="84" rx="16" fill="var(--glass-soft-bg)" stroke={PALETTE.skyStroke} strokeWidth="1.3" />
        <g transform="translate(12, 12)">
          <MiniPedigree fatherAffected={false} motherAffected={true} childSex="male" childAffected={false} />
        </g>
        <rect x="96" y="10" width="96" height="22" rx="11" fill={PALETTE.skyDark} />
        <text x="144" y="25" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
          ตัด XR ทิ้ง
        </text>
        <text x="96" y="49" fontFamily={FONT_TH} fontSize="11.2" fontWeight="700" fill="var(--text)">
          แม่เป็นโรค แต่ลูกชายปกติ
        </text>
        <text x="96" y="67" fontFamily={FONT_TH} fontSize="10.5" fill="var(--text-sub)">
          ถ้าเป็น XR ลูกชายเป็นโรค 100% → AR
        </text>
      </g>

      {/* Card 3: Father affected, Daughter normal -> Rule out XD */}
      <g transform="translate(14, 210)">
        <rect width="279" height="84" rx="16" fill="var(--glass-soft-bg)" stroke={PALETTE.pinkStroke} strokeWidth="1.3" />
        <g transform="translate(12, 12)">
          <MiniPedigree fatherAffected={true} motherAffected={false} childSex="female" childAffected={false} />
        </g>
        <rect x="96" y="10" width="96" height="22" rx="11" fill={PALETTE.pinkDark} />
        <text x="144" y="25" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
          ตัด XD ทิ้ง
        </text>
        <text x="96" y="49" fontFamily={FONT_TH} fontSize="11.2" fontWeight="700" fill="var(--text)">
          พ่อเป็นโรค แต่ลูกสาวปกติ
        </text>
        <text x="96" y="67" fontFamily={FONT_TH} fontSize="10.5" fill="var(--text-sub)">
          ถ้าเป็น XD ลูกสาวเป็นโรค 100% → AD
        </text>
      </g>

      {/* Card 4: AUDITED RULE - Father affected, Mother normal, Son affected -> Rules out XD ONLY (NOT XR!) */}
      <g transform="translate(307, 210)">
        <rect width="279" height="84" rx="16" fill={PALETTE.amberSoft} stroke={PALETTE.amberDark} strokeWidth="1.8" />
        <g transform="translate(12, 12)">
          <MiniPedigree fatherAffected={true} motherAffected={false} childSex="male" childAffected={true} />
        </g>
        <rect x="91" y="9" width="128" height="22" rx="11" fill={PALETTE.amberDark} />
        <text x="155" y="24" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="800" fill="#ffffff">
          ตัด XD เท่านั้น!
        </text>
        <text x="91" y="47" fontFamily={FONT_TH} fontSize="10.8" fontWeight="700" fill="var(--text)">
          พ่อโรค (แม่ปกติ) → ลูกชายโรค
        </text>
        <text x="91" y="65" fontFamily={FONT_TH} fontSize="10.6" fontWeight="700" fill="var(--text-sub)">
          ไม่ตัด XR! (แม่อาจเป็นพาหะ XᴬXᵃ)
        </text>
      </g>

      {/* Compact legend strip */}
      <text x="300" y="311" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="600" fill="var(--text-sub)">
        สัญลักษณ์:  □ ชายปกติ   ■ ชายป่วย   ○ หญิงปกติ   ● หญิงป่วย
      </text>
    </svg>
  );
}

function GeneticsLinkedSvg() {
  const barX = 32;
  const barW = 296;
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 302"
      role="img"
      aria-label="แผนภาพ Linked Gene การเกิด Crossing over ในระยะ Prophase I แท่งสัดส่วน Parental 83% ต่อ Recombinant 17% และระยะแผนที่ยีน 17 cM"
    >
      <defs>
        <marker id="bio-genetics-map-l" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M8.5 1.5 L0 5 L8.5 8.5 z" fill={PALETTE.pinkDark} />
        </marker>
        <marker id="bio-genetics-map-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1.5 1.5 L10 5 L1.5 8.5 z" fill={PALETTE.pinkDark} />
        </marker>
        <linearGradient id="bio-genetics-recomb-ab" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="50%" stopColor={PALETTE.pinkDark} />
          <stop offset="50%" stopColor={PALETTE.skyDark} />
        </linearGradient>
        <linearGradient id="bio-genetics-recomb-ba" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="50%" stopColor={PALETTE.skyDark} />
          <stop offset="50%" stopColor={PALETTE.pinkDark} />
        </linearGradient>
      </defs>

      {/* Top card: Crossing Over */}
      <rect x="14" y="12" width="572" height="134" rx="20" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="32" y="37" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        ยีนลิงก์ (Linked Genes) &amp; Crossing Over (Prophase I)
      </text>

      {/* Crossing over X-chiasma pair on left */}
      <path d="M46 66 L108 66 L146 112 L196 112" fill="none" stroke={PALETTE.pinkDark} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 112 L108 112 L146 66 L196 66" fill="none" stroke={PALETTE.skyDark} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <text x="64" y="70" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        B
      </text>
      <text x="178" y="116" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        v
      </text>
      <text x="64" y="116" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        b
      </text>
      <text x="178" y="70" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        V
      </text>
      <circle cx="127" cy="89" r="9" fill={PALETTE.amberSoft} stroke={PALETTE.amberDark} strokeWidth="1.6" />
      <text x="127" y="93" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill="var(--text)">
        ×
      </text>
      <text x="122" y="136" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fontWeight="600" fill="var(--text-sub)">
        จุดแลกเปลี่ยนชิ้นส่วนโครมาทิด
      </text>

      {/* Arrow */}
      <text x="234" y="94" textAnchor="middle" fontFamily={FONT_NUM} fontSize="20" fontWeight="800" fill={PALETTE.violetDark}>
        →
      </text>

      {/* Resulting 4 chromosome capsules */}
      <rect x="266" y="48" width="144" height="84" rx="14" fill={PALETTE.pinkSoft} stroke={PALETTE.pinkStroke} strokeWidth="1.1" />
      <text x="338" y="66" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        Parental (มากสุด!)
      </text>
      <rect x="284" y="74" width="108" height="21" rx="10.5" fill={PALETTE.pinkDark} />
      <text x="338" y="89" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        B ———— V
      </text>
      <rect x="284" y="101" width="108" height="21" rx="10.5" fill={PALETTE.skyDark} />
      <text x="338" y="116" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        b ———— v
      </text>

      <rect x="424" y="48" width="148" height="84" rx="14" fill={PALETTE.amberSoft} stroke={PALETTE.amberStroke} strokeWidth="1.1" />
      <text x="498" y="66" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        Recombinant (น้อย)
      </text>
      <rect x="444" y="74" width="108" height="21" rx="10.5" fill="url(#bio-genetics-recomb-ab)" />
      <text x="498" y="89" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        B ———— v
      </text>
      <rect x="444" y="101" width="108" height="21" rx="10.5" fill="url(#bio-genetics-recomb-ba)" />
      <text x="498" y="116" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        b ———— V
      </text>

      {/* Bottom Left: Worked Test Cross Bar */}
      <rect x="14" y="158" width="332" height="132" rx="20" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="32" y="184" fontFamily={FONT_TH} fontSize="12.5" fontWeight="700" fill="var(--text)">
        ตัวอย่าง Test Cross: BbVv × bbvv (รวม 1,000 ตัว)
      </text>
      <text x="32" y="203" fontFamily={FONT_TH} fontSize="10.8" fill="var(--text-sub)">
        ไม่เป็น 1:1:1:1 (250 เท่ากัน) เพราะยีนอยู่บนโครโมโซมเดียวกัน
      </text>

      {/* Stacked bar (415 + 415 + 85 + 85 = 1000) */}
      <rect x={barX} y="214" width={barW * 0.415 - 1} height="34" rx="9" fill={PALETTE.pinkDark} />
      <text x={barX + barW * 0.207} y="235" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        415
      </text>
      <rect x={barX + barW * 0.415 + 1} y="214" width={barW * 0.415 - 2} height="34" rx="9" fill={PALETTE.skyDark} />
      <text x={barX + barW * 0.622} y="235" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        415
      </text>
      <rect x={barX + barW * 0.83 + 1} y="214" width={barW * 0.085 - 1} height="34" rx="6" fill={PALETTE.tealDark} />
      <text x={barX + barW * 0.872} y="235" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill="#ffffff">
        85
      </text>
      <rect x={barX + barW * 0.915 + 1} y="214" width={barW * 0.085 - 1} height="34" rx="6" fill={PALETTE.amberDark} />
      <text x={barX + barW * 0.957} y="235" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill="#ffffff">
        85
      </text>

      {/* Brackets */}
      <path d={`M${barX + 2} 254 v5 h${barW * 0.83 - 4} v-5`} fill="none" stroke={PALETTE.pink} strokeWidth="1.8" />
      <text x={barX + barW * 0.415} y="274" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        Parental = 830 (83%)
      </text>
      <path d={`M${barX + barW * 0.83 + 2} 254 v5 h${barW * 0.17 - 4} v-5`} fill="none" stroke={PALETTE.amberDark} strokeWidth="1.8" />
      <text x={barX + barW * 0.915} y="274" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.5" fontWeight="700" fill="var(--text)">
        170 (17%)
      </text>

      {/* Bottom Right: Genetic Map */}
      <rect x="358" y="158" width="228" height="132" rx="20" fill={PALETTE.violetSoft} stroke={PALETTE.violetStroke} strokeWidth="1.2" />
      <text x="376" y="184" fontFamily={FONT_TH} fontSize="12.5" fontWeight="700" fill="var(--text)">
        แผนที่ยีน (Gene Map)
      </text>

      {/* Chromosome rod */}
      <rect x="380" y="218" width="184" height="10" rx="5" fill={PALETTE.violet} />
      <circle cx="412" cy="223" r="10" fill={PALETTE.pinkDark} stroke="#ffffff" strokeWidth="2" />
      <text x="412" y="227" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        B
      </text>
      <circle cx="532" cy="223" r="10" fill={PALETTE.tealDark} stroke="#ffffff" strokeWidth="2" />
      <text x="532" y="227" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        V
      </text>

      {/* Distance arrow */}
      <line
        x1="422"
        y1="201"
        x2="522"
        y2="201"
        stroke={PALETTE.pinkDark}
        strokeWidth="2"
        markerStart="url(#bio-genetics-map-l)"
        markerEnd="url(#bio-genetics-map-r)"
      />
      <rect x="438" y="190" width="68" height="20" rx="10" fill={PALETTE.pinkDark} />
      <text x="472" y="204" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        17 cM
      </text>

      <text x="472" y="254" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        RF = (170 ÷ 1,000) × 100% = 17%
      </text>
      <text x="472" y="274" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fill="var(--text-sub)">
        1% RF = 1 map unit (สูงสุด ≤ 50%)
      </text>
    </svg>
  );
}

function BioGeneticsInfographic({ accent = '#EC4899' }) {
  const [tabId, setTabId] = useState('ratios');
  const active = GENETICS_TABS.find((t) => t.id === tabId) || GENETICS_TABS[0];

  return (
    <>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">พันธุศาสตร์เมนเดล, พันธุประวัติ &amp; Linked Gene</h3>
          <p className="infographic-sub">{active.sub}</p>
        </div>
      </div>
      <InfographicTabs tabs={GENETICS_TABS} activeId={tabId} onChange={setTabId} accent={accent} ariaLabel="มุมมองแผนภาพพันธุศาสตร์เมนเดล พันธุประวัติ และยีนลิงก์" />
      <div className="infographic-canvas">
        {tabId === 'ratios' && <GeneticsRatiosSvg />}
        {tabId === 'pedigree' && <GeneticsPedigreeSvg />}
        {tabId === 'linked' && <GeneticsLinkedSvg />}
      </div>
      <InfographicCallouts chips={active.chips} />
    </>
  );
}

/* =========================================================================
   3. bio-tech: พลาสมิด & Recombinant | PCR 3 ขั้น (2ⁿ) | Gel & Hardy-Weinberg
   ========================================================================= */

const TECH_TABS = [
  {
    id: 'plasmid',
    label: 'พลาสมิด & Recombinant',
    sub: 'ตัดด้วย EcoRI ชนิดเดียวกัน → ได้ปลายเหนียวคู่สม → เชื่อมด้วย DNA Ligase',
    chips: [
      'Restriction Enzyme = กรรไกร • DNA Ligase = กาว',
      'EcoRI ตัด 5′-G↓AATTC-3′ ได้ Sticky ends (ปลายเหนียว)',
      'lacZ ถูกแทรก = โคโลนีสีขาว บนอาหารยาปฏิชีวนะ',
    ],
  },
  {
    id: 'pcr',
    label: 'PCR 3 ขั้น (2ⁿ)',
    sub: 'กราฟอุณหภูมิ 1 รอบของ Thermal Cycler พร้อมกราฟการเพิ่มปริมาณ DNA แบบ 2ⁿ',
    chips: [
      'Denature 94–95°C → Anneal 50–65°C → Extend 72°C',
      'ใช้ Taq DNA Pol (ทนร้อน 95°C ไม่เสียสภาพ)',
      'N = N₀ × 2ⁿ  (เช่น 5 รอบ = 32 • 10 รอบ = 1,024)',
    ],
  },
  {
    id: 'gel-hw',
    label: 'Gel & Hardy-Weinberg',
    sub: 'ลายพิมพ์ DNA แยกตามขนาด (− → +) และแท่งสมดุลความถี่แอลลีล-จีโนไทป์',
    chips: [
      'DNA ประจุลบ (หมู่ฟอสเฟต) วิ่ง (−) → (+) • ชิ้นสั้นไกลสุด',
      'ตรวจพ่อ-ลูก: ตัดแถบแม่ทิ้ง → ที่เหลือต้องตรงพ่อครบ',
      'เจอ % ด้อย = q² → ถอดรูทหา q ก่อนเสมอ!',
    ],
  },
];

function TechPlasmidSvg() {
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 302"
      role="img"
      aria-label="แผนภาพการสร้าง Recombinant DNA ด้วยพลาสมิด การตัดด้วย EcoRI ได้ปลายเหนียว การเชื่อมด้วย DNA Ligase และส่งเข้าเซลล์ E. coli"
    >
      <defs>
        <marker id="bio-tech-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 1.5 L8.5 5 L0 8.5 z" fill={PALETTE.pinkDark} />
        </marker>
      </defs>

      <rect x="14" y="12" width="572" height="278" rx="20" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="32" y="38" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        ขั้นตอนสร้างดีเอ็นเอสายผสม (Recombinant DNA)
      </text>

      {/* Stage 1: Plasmid + Gene insert */}
      <g transform="translate(26, 54)">
        <rect width="122" height="178" rx="16" fill="var(--glass-soft-bg)" stroke={PALETTE.violetStroke} strokeWidth="1.2" />
        <text x="61" y="22" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
          1. เตรียม DNA
        </text>
        {/* Target gene */}
        <line x1="16" y1="48" x2="106" y2="48" stroke={PALETTE.tealDark} strokeWidth="6" strokeLinecap="round" />
        <text x="61" y="66" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.2" fontWeight="700" fill="var(--text-sub)">
          ยีนเป้าหมาย (อินซูลิน)
        </text>
        {/* EcoRI cut ticks on gene */}
        <line x1="30" y1="39" x2="30" y2="57" stroke={PALETTE.amberDark} strokeWidth="2" strokeDasharray="2.5 2" />
        <line x1="92" y1="39" x2="92" y2="57" stroke={PALETTE.amberDark} strokeWidth="2" strokeDasharray="2.5 2" />

        {/* Intact circular plasmid */}
        <circle cx="61" cy="122" r="34" fill="none" stroke={PALETTE.violet} strokeWidth="6.5" />
        {/* ampR arc */}
        <path d="M 33 141 A 34 34 0 0 0 89 141" fill="none" stroke={PALETTE.pinkDark} strokeWidth="7" strokeLinecap="round" />
        <text x="61" y="126" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10.5" fontWeight="800" fill="var(--text)">
          Plasmid
        </text>
        {/* EcoRI cut mark at top */}
        <line x1="61" y1="80" x2="61" y2="96" stroke={PALETTE.amberDark} strokeWidth="2.4" />
        <rect x="33" y="157" width="56" height="17" rx="8.5" fill={PALETTE.pinkSoft} />
        <text x="61" y="169" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill="var(--text)">
          ampᴿ
        </text>
      </g>

      <line x1="150" y1="142" x2="165" y2="142" stroke={PALETTE.pinkDark} strokeWidth="2.2" markerEnd="url(#bio-tech-arr)" />

      {/* Stage 2: Cut with EcoRI */}
      <g transform="translate(168, 54)">
        <rect width="122" height="178" rx="16" fill={PALETTE.amberSoft} stroke={PALETTE.amberStroke} strokeWidth="1.2" />
        <text x="61" y="22" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
          2. ตัดด้วย EcoRI
        </text>
        <rect x="20" y="30" width="82" height="20" rx="10" fill={PALETTE.amberDark} />
        <text x="61" y="44" textAnchor="middle" fontFamily={FONT_TH} fontSize="10" fontWeight="800" fill="#ffffff">
          ชนิดเดียวกัน!
        </text>
        {/* Cut gene insert dropping down */}
        <rect x="33" y="64" width="56" height="12" rx="4" fill={PALETTE.tealDark} />
        <text x="61" y="88" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.2" fontWeight="700" fill="var(--text-sub)">
          ปลายเหนียว (AATT)
        </text>
        {/* Open plasmid arc */}
        <path d="M 41 101 A 34 34 0 1 0 81 101" fill="none" stroke={PALETTE.violet} strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 33 147 A 34 34 0 0 0 89 147" fill="none" stroke={PALETTE.pinkDark} strokeWidth="7" strokeLinecap="round" />
        {/* Sticky end ticks */}
        <circle cx="41" cy="101" r="4" fill={PALETTE.amberDark} />
        <circle cx="81" cy="101" r="4" fill={PALETTE.amberDark} />
        <text x="61" y="138" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.5" fontWeight="700" fill="var(--text)">
          จับคู่เบสสม
        </text>
      </g>

      <line x1="292" y1="142" x2="307" y2="142" stroke={PALETTE.pinkDark} strokeWidth="2.2" markerEnd="url(#bio-tech-arr)" />

      {/* Stage 3: Ligase */}
      <g transform="translate(310, 54)">
        <rect width="122" height="178" rx="16" fill={PALETTE.tealSoft} stroke={PALETTE.tealStroke} strokeWidth="1.2" />
        <text x="61" y="22" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
          3. DNA Ligase
        </text>
        <rect x="20" y="30" width="82" height="20" rx="10" fill={PALETTE.tealDark} />
        <text x="61" y="44" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.2" fontWeight="800" fill="#ffffff">
          กาวเชื่อมวง
        </text>

        {/* Recombinant plasmid */}
        <circle cx="61" cy="116" r="35" fill="none" stroke={PALETTE.violet} strokeWidth="6.5" />
        {/* Inserted teal gene arc at top */}
        <path d="M 38 90 A 35 35 0 0 1 84 90" fill="none" stroke={PALETTE.tealDark} strokeWidth="8.5" strokeLinecap="round" />
        {/* ampR arc */}
        <path d="M 33 136 A 35 35 0 0 0 89 136" fill="none" stroke={PALETTE.pinkDark} strokeWidth="7" strokeLinecap="round" />
        {/* Glue dots */}
        <circle cx="38" cy="90" r="4.5" fill={PALETTE.amber} stroke="#ffffff" strokeWidth="1.2" />
        <circle cx="84" cy="90" r="4.5" fill={PALETTE.amber} stroke="#ffffff" strokeWidth="1.2" />
        <text x="61" y="114" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill="var(--text)">
          Recombinant
        </text>
        <text x="61" y="128" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="700" fill="var(--text-sub)">
          DNA
        </text>
        <text x="61" y="168" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.2" fontWeight="700" fill="var(--text-sub)">
          เชื่อมฟอสโฟไดเอสเทอร์
        </text>
      </g>

      <line x1="434" y1="142" x2="449" y2="142" stroke={PALETTE.pinkDark} strokeWidth="2.2" markerEnd="url(#bio-tech-arr)" />

      {/* Stage 4: E. coli Transformation */}
      <g transform="translate(452, 54)">
        <rect width="122" height="178" rx="16" fill={PALETTE.pinkSoft} stroke={PALETTE.pinkStroke} strokeWidth="1.2" />
        <text x="61" y="22" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
          4. คัดเลือกเชื้อ
        </text>
        {/* Bacterial cell capsule */}
        <rect x="20" y="38" width="82" height="44" rx="22" fill="var(--glass-soft-bg)" stroke={PALETTE.pinkDark} strokeWidth="2" />
        <circle cx="46" cy="60" r="12" fill="none" stroke={PALETTE.violet} strokeWidth="2.8" />
        <path d="M 38 51 A 12 12 0 0 1 54 51" fill="none" stroke={PALETTE.tealDark} strokeWidth="3.2" />
        <path d="M68 54 c8 -6, 16 12, 24 2" fill="none" stroke={PALETTE.sky} strokeWidth="2" strokeLinecap="round" />
        <text x="61" y="99" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10.5" fontWeight="800" fill="var(--text)">
          E. coli (Host)
        </text>

        {/* Petri dish colonies */}
        <circle cx="61" cy="134" r="24" fill="var(--glass-soft-bg)" stroke="var(--text-muted)" strokeWidth="1.5" />
        <circle cx="51" cy="128" r="5" fill="#ffffff" stroke={PALETTE.tealDark} strokeWidth="1.8" />
        <circle cx="71" cy="140" r="5" fill="#ffffff" stroke={PALETTE.tealDark} strokeWidth="1.8" />
        <circle cx="69" cy="124" r="4.5" fill={PALETTE.skyDark} />
        <text x="61" y="170" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.5" fontWeight="700" fill="var(--text)">
          เลือกโคโลนีสีขาว
        </text>
      </g>

      {/* Bottom Palindrome strip */}
      <rect x="26" y="244" width="548" height="32" rx="12" fill="var(--glass-soft-bg)" stroke={PALETTE.pinkStroke} strokeWidth="1" />
      <text x="300" y="264" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.5" fontWeight="700" fill="var(--text)">
        ลำดับพาลินโดรม EcoRI:  5′-G↓AATTC-3′  |  3′-CTTAA↑G-5′  →  ได้ปลายเหนียว 5′-AATT-3′
      </text>
    </svg>
  );
}

function TechPcrSvg() {
  const barData = [
    { n: '1', val: '2', h: 16, c: PALETTE.skyDark },
    { n: '3', val: '8', h: 32, c: PALETTE.violetDark },
    { n: '5', val: '32', h: 58, c: PALETTE.pinkDark },
    { n: '10', val: '1,024', h: 108, c: PALETTE.tealDark },
  ];
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 304"
      role="img"
      aria-label="แผนภาพกราฟอุณหภูมิ PCR 3 ขั้นตอน Denaturation 94-95°C Annealing 50-65°C Extension 72°C และการเพิ่มจำนวน DNA แบบ 2 กำลัง n"
    >
      <defs>
        <linearGradient id="bio-tech-pcr-line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={PALETTE.roseDark} />
          <stop offset="48%" stopColor={PALETTE.skyDark} />
          <stop offset="100%" stopColor={PALETTE.tealDark} />
        </linearGradient>
        <linearGradient id="bio-tech-pcr-area" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(236, 72, 153, 0.16)" />
          <stop offset="100%" stopColor="rgba(20, 184, 166, 0.02)" />
        </linearGradient>
      </defs>

      {/* Left card: Thermal Cycler Curve */}
      <rect x="14" y="12" width="376" height="280" rx="20" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="32" y="38" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        กราฟอุณหภูมิ PCR 1 รอบ (Thermal Cycler)
      </text>

      {/* Horizontal temp gridlines */}
      {[
        { y: 78, lbl: '95°C' },
        { y: 130, lbl: '72°C' },
        { y: 184, lbl: '55°C' },
        { y: 230, lbl: '30°C' },
      ].map((g) => (
        <g key={g.lbl}>
          <line x1="64" y1={g.y} x2="372" y2={g.y} stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="56" y={g.y + 4} textAnchor="end" fontFamily={FONT_NUM} fontSize="11" fontWeight="700" fill="var(--text-muted)">
            {g.lbl}
          </text>
        </g>
      ))}

      {/* Area fill beneath stepped PCR curve */}
      <path
        d="M74 230 L74 78 L158 78 L178 184 L260 184 L276 130 L364 130 L364 230 Z"
        fill="url(#bio-tech-pcr-area)"
      />
      {/* Stepped curve line */}
      <path
        d="M74 130 L74 78 L158 78 L178 184 L260 184 L276 130 L364 130"
        fill="none"
        stroke="url(#bio-tech-pcr-line)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Repeat loop dashed arrow */}
      <path
        d="M364 130 C376 130, 376 248, 220 248 C96 248, 72 246, 72 200"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />
      <text x="220" y="266" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text-sub)">
        วนซ้ำ 25–35 รอบ เพื่อขยาย DNA เป้าหมาย
      </text>

      {/* Step 1 badge: Denaturation */}
      <rect x="56" y="48" width="122" height="24" rx="12" fill={PALETTE.roseDark} />
      <text x="117" y="64" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fontWeight="800" fill="#ffffff">
        1. Denature 94–95°C
      </text>
      <text x="116" y="99" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fontWeight="700" fill="var(--text)">
        แยกสายคู่ DNA
      </text>
      <text x="116" y="114" textAnchor="middle" fontFamily={FONT_TH} fontSize="10" fill="var(--text-sub)">
        สลายพันธะ H
      </text>

      {/* Step 2 badge: Annealing */}
      <rect x="157" y="196" width="122" height="24" rx="12" fill={PALETTE.skyDark} />
      <text x="218" y="212" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.6" fontWeight="800" fill="#ffffff">
        2. Anneal 50–65°C
      </text>
      <text x="219" y="160" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fontWeight="700" fill="var(--text)">
        ไพรเมอร์เข้าจับ
      </text>
      <text x="219" y="175" textAnchor="middle" fontFamily={FONT_TH} fontSize="10" fill="var(--text-sub)">
        ขอบเขตปลาย 3′
      </text>

      {/* Step 3 badge: Extension */}
      <rect x="268" y="96" width="108" height="24" rx="12" fill={PALETTE.tealDark} />
      <text x="322" y="112" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fontWeight="800" fill="#ffffff">
        3. Extend 72°C
      </text>
      <text x="320" y="152" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fontWeight="700" fill="var(--text)">
        Taq ต่อสายใหม่
      </text>
      <text x="320" y="167" textAnchor="middle" fontFamily={FONT_TH} fontSize="10" fill="var(--text-sub)">
        ทิศ 5′ → 3′
      </text>

      {/* Right card: Exponential Growth 2^n */}
      <rect x="404" y="12" width="182" height="280" rx="20" fill={PALETTE.pinkSoft} stroke={PALETTE.pinkStroke} strokeWidth="1.2" />
      <text x="495" y="38" textAnchor="middle" fontFamily={FONT_TH} fontSize="13.5" fontWeight="700" fill="var(--text)">
        เพิ่มทวีคูณ N = N₀ × 2ⁿ
      </text>
      <text x="495" y="56" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fill="var(--text-sub)">
        ตั้งต้น N₀ = 1 โมเลกุล
      </text>

      {/* Bars baseline */}
      <line x1="422" y1="196" x2="568" y2="196" stroke="var(--text-muted)" strokeWidth="1.4" />
      {barData.map((d, i) => {
        const bx = 428 + i * 35;
        const by = 196 - d.h;
        return (
          <g key={d.n}>
            <rect x={bx} y={by} width="26" height={d.h} rx="7" fill={d.c} />
            <text x={bx + 13} y={by - 6} textAnchor="middle" fontFamily={FONT_NUM} fontSize="10.5" fontWeight="800" fill="var(--text)">
              {d.val}
            </text>
            <text x={bx + 13} y="213" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
              n={d.n}
            </text>
          </g>
        );
      })}

      {/* Taq box */}
      <rect x="418" y="226" width="154" height="54" rx="13" fill="var(--glass-soft-bg)" stroke={PALETTE.tealStroke} strokeWidth="1.2" />
      <text x="495" y="247" textAnchor="middle" fontFamily={FONT_TH} fontSize="11.2" fontWeight="800" fill="var(--text)">
        Taq DNA Polymerase
      </text>
      <text x="495" y="266" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.2" fill="var(--text-sub)">
        จากแบคทีเรียพุน้ำร้อน ทน 95°C!
      </text>
    </svg>
  );
}

function TechGelHwSvg() {
  const hwX = 332;
  const hwW = 236;
  const bandY = { 1100: 106, 1000: 118, 850: 137, 700: 158, 500: 180, 300: 204 };
  return (
    <svg
      className="infographic-svg"
      viewBox="0 0 600 306"
      role="img"
      aria-label="แผนภาพ Gel Electrophoresis DNA ประจุลบจากหมู่ฟอสเฟตวิ่งจากขั้วลบไปขั้วบวก พร้อมลายพิมพ์ DNA ตรวจพ่อลูก และแท่งสมดุลฮาร์ดี-ไวน์เบิร์ก p² + 2pq + q² = 1"
    >
      <defs>
        <marker id="bio-tech-gel-arr" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1.5 0 L5 8.5 L8.5 0 z" fill={PALETTE.pinkDark} />
        </marker>
      </defs>

      {/* Left card: Agarose Gel */}
      <rect x="14" y="12" width="290" height="282" rx="20" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="30" y="36" fontFamily={FONT_TH} fontSize="13" fontWeight="700" fill="var(--text)">
        Gel Electrophoresis &amp; ลายพิมพ์ DNA
      </text>

      {/* Gel tank area */}
      <rect x="52" y="48" width="238" height="202" rx="14" fill="rgba(139, 92, 246, 0.08)" stroke={PALETTE.violetStroke} strokeWidth="1.2" />

      {/* Negative electrode top */}
      <rect x="64" y="54" width="214" height="18" rx="9" fill={PALETTE.skyDark} />
      <text x="171" y="67" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.5" fontWeight="800" fill="#ffffff">
        ขั้วลบ (−) • หลุมหยอดตัวอย่าง
      </text>

      {/* Vertical migration arrow on left */}
      <line x1="33" y1="68" x2="33" y2="232" stroke={PALETTE.pinkDark} strokeWidth="2.8" markerEnd="url(#bio-tech-gel-arr)" />
      <text x="33" y="250" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill={PALETTE.pinkDark}>
        ไวสุด
      </text>

      {/* Lane headers & wells */}
      {[
        { label: 'bp', x: 86 },
        { label: 'แม่', x: 140 },
        { label: 'ลูก', x: 194 },
        { label: 'พ่อแท้', x: 248 },
      ].map((l) => (
        <g key={l.label}>
          <text x={l.x} y="87" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.5" fontWeight="700" fill="var(--text)">
            {l.label}
          </text>
          <rect x={l.x - 16} y="91" width="32" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.5" />
        </g>
      ))}

      {/* Ladder labels aligned with marker ticks */}
      {[1100, 850, 500, 300].map((bp) => (
        <g key={bp}>
          <text x="95" y={bandY[bp] + 3.5} textAnchor="end" fontFamily={FONT_NUM} fontSize="10" fontWeight="700" fill="var(--text-sub)">
            {bp}
          </text>
          <rect x="99" y={bandY[bp] - 2.5} width="12" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.65" />
        </g>
      ))}

      {/* Mother bands: 1100, 700, 300 */}
      {[1100, 700, 300].map((bp) => (
        <rect key={`m-${bp}`} x="124" y={bandY[bp] - 3.5} width="32" height="7" rx="3.5" fill={PALETTE.skyDark} />
      ))}

      {/* Child bands: 1100 (mom), 850 (dad highlight), 500 (dad highlight), 300 (mom) */}
      <rect x="178" y={bandY[1100] - 3.5} width="32" height="7" rx="3.5" fill={PALETTE.skyDark} />
      <rect x="178" y={bandY[850] - 3.5} width="32" height="7" rx="3.5" fill={PALETTE.pinkDark} />
      <rect x="178" y={bandY[500] - 3.5} width="32" height="7" rx="3.5" fill={PALETTE.pinkDark} />
      <rect x="178" y={bandY[300] - 3.5} width="32" height="7" rx="3.5" fill={PALETTE.skyDark} />

      {/* Biological Father bands: 1000, 850 (match), 500 (match) */}
      <rect x="232" y={bandY[1000] - 3.5} width="32" height="7" rx="3.5" fill={PALETTE.violet} opacity="0.7" />
      <rect x="232" y={bandY[850] - 3.5} width="32" height="7" rx="3.5" fill={PALETTE.pinkDark} />
      <rect x="232" y={bandY[500] - 3.5} width="32" height="7" rx="3.5" fill={PALETTE.pinkDark} />

      {/* Match dashed guide lines for 850 and 500 */}
      <line x1="210" y1={bandY[850]} x2="232" y2={bandY[850]} stroke={PALETTE.pink} strokeWidth="1.5" strokeDasharray="3 2" />
      <line x1="210" y1={bandY[500]} x2="232" y2={bandY[500]} stroke={PALETTE.pink} strokeWidth="1.5" strokeDasharray="3 2" />

      {/* Positive electrode bottom */}
      <rect x="64" y="226" width="214" height="18" rx="9" fill={PALETTE.pinkDark} />
      <text x="171" y="239" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.5" fontWeight="800" fill="#ffffff">
        ขั้วบวก (+) • ชิ้นสั้นสุดอยู่ใกล้ที่นี่
      </text>

      {/* Phosphate negative charge note */}
      <text x="171" y="271" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.8" fontWeight="700" fill="var(--text)">
        DNA ประจุลบ (−) จากหมู่ฟอสเฟตบนแกน DNA
      </text>
      <text x="171" y="286" textAnchor="middle" fontFamily={FONT_TH} fontSize="10" fill="var(--text-sub)">
        แถบลูก 500 &amp; 850 bp ไม่มีในแม่ → ต้องตรงพ่อแท้
      </text>

      {/* Right card: Hardy-Weinberg Equilibrium */}
      <rect x="316" y="12" width="270" height="282" rx="20" fill={PALETTE.tealSoft} stroke={PALETTE.tealStroke} strokeWidth="1.2" />
      <text x="332" y="36" fontFamily={FONT_TH} fontSize="13" fontWeight="700" fill="var(--text)">
        สมดุลฮาร์ดี-ไวน์เบิร์ก
      </text>
      <text x="332" y="54" fontFamily={FONT_TH} fontSize="10.5" fill="var(--text-sub)">
        ตัวอย่าง: 1,000 คน, ผิวเผือก (aa) = 90 คน
      </text>

      {/* Allele frequency bar: p + q = 1 */}
      <text x="332" y="79" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="var(--text)">
        p + q = 1  (ความถี่แอลลีล)
      </text>
      <rect x={hwX} y="87" width={hwW * 0.7 - 2} height="30" rx="9" fill={PALETTE.pinkDark} />
      <text x={hwX + hwW * 0.35 - 1} y="106" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="#ffffff">
        p = 0.7 (70%)
      </text>
      <rect x={hwX + hwW * 0.7 + 2} y="87" width={hwW * 0.3 - 2} height="30" rx="9" fill={PALETTE.tealDark} />
      <text x={hwX + hwW * 0.85 + 1} y="106" textAnchor="middle" fontFamily={FONT_NUM} fontSize="11" fontWeight="800" fill="#ffffff">
        q = 0.3
      </text>

      {/* Genotype frequency bar: p^2 + 2pq + q^2 = 1 */}
      <text x="332" y="142" fontFamily={FONT_NUM} fontSize="11.5" fontWeight="800" fill="var(--text)">
        p² + 2pq + q² = 1  (จีโนไทป์)
      </text>
      <rect x={hwX} y="150" width={hwW * 0.49 - 1.5} height="34" rx="9" fill={PALETTE.pinkDark} />
      <text x={hwX + hwW * 0.245} y="171" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10.8" fontWeight="800" fill="#ffffff">
        p² 0.49 (AA)
      </text>
      <rect x={hwX + hwW * 0.49 + 1.5} y="150" width={hwW * 0.42 - 3} height="34" rx="9" fill={PALETTE.violetDark} />
      <text x={hwX + hwW * 0.7} y="171" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10.8" fontWeight="800" fill="#ffffff">
        2pq 0.42 (Aa)
      </text>
      <rect x={hwX + hwW * 0.91 + 1.5} y="150" width={hwW * 0.09 - 1.5} height="34" rx="6" fill={PALETTE.amberDark} />
      <text x={hwX + hwW * 0.955} y="171" textAnchor="middle" fontFamily={FONT_NUM} fontSize="10" fontWeight="800" fill="#ffffff">
        q²
      </text>

      <text x={hwX + hwW * 0.245} y="199" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.2" fontWeight="700" fill="var(--text)">
        490 คน
      </text>
      <text x={hwX + hwW * 0.7} y="199" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.2" fontWeight="700" fill="var(--text)">
        420 (พาหะ)
      </text>
      <text x={hwX + hwW * 0.955} y="199" textAnchor="middle" fontFamily={FONT_TH} fontSize="10.2" fontWeight="700" fill="var(--text)">
        90
      </text>

      {/* Shortcut step box */}
      <rect x="330" y="212" width="242" height="32" rx="12" fill="var(--glass-soft-bg)" stroke={PALETTE.amberStroke} strokeWidth="1.2" />
      <text x="451" y="232" textAnchor="middle" fontFamily={FONT_TH} fontSize="11" fontWeight="700" fill="var(--text)">
        q² = 0.09 → √q² = 0.3 → p = 0.7
      </text>

      {/* 5 equilibrium conditions pill */}
      <rect x="330" y="252" width="242" height="30" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
      <text x="451" y="271" textAnchor="middle" fontFamily={FONT_TH} fontSize="10" fontWeight="600" fill="var(--text-sub)">
        ใหญ่ • สุ่ม • ไม่มิวเทชัน • ไม่อพยพ • ไม่คัดเลือก
      </text>
    </svg>
  );
}

function BioTechInfographic({ accent = '#EC4899' }) {
  const [tabId, setTabId] = useState('plasmid');
  const active = TECH_TABS.find((t) => t.id === tabId) || TECH_TABS[0];

  return (
    <>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">พันธุวิศวกรรม, PCR, Gel &amp; ฮาร์ดี-ไวน์เบิร์ก</h3>
          <p className="infographic-sub">{active.sub}</p>
        </div>
      </div>
      <InfographicTabs tabs={TECH_TABS} activeId={tabId} onChange={setTabId} accent={accent} ariaLabel="มุมมองแผนภาพพันธุวิศวกรรม PCR และฮาร์ดี-ไวน์เบิร์ก" />
      <div className="infographic-canvas">
        {tabId === 'plasmid' && <TechPlasmidSvg />}
        {tabId === 'pcr' && <TechPcrSvg />}
        {tabId === 'gel-hw' && <TechGelHwSvg />}
      </div>
      <InfographicCallouts chips={active.chips} />
    </>
  );
}

export const BIOLOGY_INFOGRAPHICS = {
  'bio-dna': BioDnaInfographic,
  'bio-genetics': BioGeneticsInfographic,
  'bio-tech': BioTechInfographic,
};
