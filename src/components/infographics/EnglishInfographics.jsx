import React, { useState } from 'react';

const FONT = "'IBM Plex Sans Thai', 'Plus Jakarta Sans', sans-serif";

const PAL = {
  sky: { stroke: '#0EA5E9', solid: '#0284C7', tint: 'rgba(14, 165, 233, 0.13)', tintHi: 'rgba(14, 165, 233, 0.22)' },
  blue: { stroke: '#3B82F6', solid: '#2563EB', tint: 'rgba(59, 130, 246, 0.13)', tintHi: 'rgba(59, 130, 246, 0.22)' },
  indigo: { stroke: '#6366F1', solid: '#4F46E5', tint: 'rgba(99, 102, 241, 0.13)', tintHi: 'rgba(99, 102, 241, 0.22)' },
  emerald: { stroke: '#10B981', solid: '#059669', tint: 'rgba(16, 185, 129, 0.13)', tintHi: 'rgba(16, 185, 129, 0.22)' },
  amber: { stroke: '#F59E0B', solid: '#D97706', tint: 'rgba(245, 158, 11, 0.14)', tintHi: 'rgba(245, 158, 11, 0.24)' },
  rose: { stroke: '#F43F5E', solid: '#E11D48', tint: 'rgba(244, 63, 94, 0.13)', tintHi: 'rgba(244, 63, 94, 0.22)' },
};

function InfographicFrame({ accent = '#0EA5E9', title, subtitle, tabs, activeTab, onTabChange, ariaLabel, viewBox, children, callouts }) {
  return (
    <div style={{ '--card-accent': accent }}>
      <div className="infographic-head">
        <div>
          <h3 className="infographic-title">{title}</h3>
          <p className="infographic-sub">{subtitle}</p>
        </div>
      </div>

      <div className="infographic-tabs" role="tablist" aria-label={title}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            className={`infographic-tab${activeTab === t.id ? ' active' : ''}`}
            onClick={() => onTabChange(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox={viewBox}
          role="img"
          aria-label={ariaLabel}
          fontFamily={FONT}
        >
          {children}
        </svg>
      </div>

      <div className="infographic-callout">
        {callouts.map((c) => (
          <span key={c} className="infographic-callout-chip">{c}</span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   1. eng-tense — Tenses & Aspect Mastery
   ============================================================================ */
const TENSE_TABS = [
  { id: 'timeline', label: 'Timeline 12 Tenses' },
  { id: 'past', label: 'คู่เหตุการณ์อดีต' },
  { id: 'trap', label: 'Time Clause Trap' },
];

const TENSE_ROWS = [
  {
    aspect: 'Simple',
    th: 'ปกติ / จริง',
    pal: PAL.sky,
    cells: [
      { form: 'V.2', mark: 'yesterday, ago, in 2020' },
      { form: 'V.1 (s/es)', mark: 'always, every day' },
      { form: 'will + V.1', mark: 'tomorrow / going to' },
    ],
  },
  {
    aspect: 'Cont.',
    th: 'กำลังทำ',
    pal: PAL.blue,
    cells: [
      { form: 'was/were + V.ing', mark: 'at 9 p.m. / while' },
      { form: 'is/am/are + V.ing', mark: 'now, right now' },
      { form: 'will be + V.ing', mark: 'at 10 a.m. tomorrow' },
    ],
  },
  {
    aspect: 'Perfect',
    th: 'เชื่อม / เสร็จ',
    pal: PAL.indigo,
    cells: [
      { form: 'had + V.3', mark: 'before / by the time V.2' },
      { form: 'have/has + V.3', mark: 'since, for, yet, so far' },
      { form: 'will have + V.3', mark: 'by next month / 2030' },
    ],
  },
  {
    aspect: 'Perf. Cont.',
    th: 'ต่อเนื่องนาน',
    pal: PAL.emerald,
    cells: [
      { form: 'had been + V.ing', mark: 'for 1 hr before V.2' },
      { form: 'have/has been V.ing', mark: 'all morning, for hrs' },
      { form: 'will have been V.ing', mark: 'เน้นระยะเวลาในอนาคต' },
    ],
  },
];

function TenseTimelineSvg() {
  const colX = [104, 270, 436];
  const colW = 156;
  const cols = [
    { label: 'PAST (อดีต)', fill: PAL.indigo.solid },
    { label: 'NOW / PRESENT', fill: PAL.sky.solid },
    { label: 'FUTURE (อนาคต)', fill: PAL.emerald.solid },
  ];

  return (
    <>
      <defs>
        <linearGradient id="eng-tense-axis-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <marker id="eng-tense-arr-l" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 9 1.5 L 1.5 5 L 9 8.5" fill="none" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="eng-tense-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Top Timeline Axis: Past ← Now → Future */}
      <line
        x1="120"
        y1="20"
        x2="576"
        y2="20"
        stroke="url(#eng-tense-axis-grad)"
        strokeWidth="3"
        markerStart="url(#eng-tense-arr-l)"
        markerEnd="url(#eng-tense-arr-r)"
      />
      <circle cx="348" cy="20" r="6" fill="#0EA5E9" stroke="#ffffff" strokeWidth="2" />
      <rect x="10" y="9" width="86" height="22" rx="11" fill="var(--glass-soft-bg)" stroke="var(--border)" />
      <text x="53" y="20" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
        Aspect \ Time
      </text>

      {/* Column Headers */}
      {cols.map((c, idx) => (
        <g key={c.label}>
          <rect x={colX[idx]} y="34" width={colW} height="24" rx="12" fill={c.fill} />
          <text
            x={colX[idx] + colW / 2}
            y="46"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontWeight="700"
            fill="#ffffff"
          >
            {c.label}
          </text>
        </g>
      ))}

      {/* 4 Aspect Rows × 3 Time Columns */}
      {TENSE_ROWS.map((row, rIdx) => {
        const ry = 66 + rIdx * 53;
        return (
          <g key={row.aspect}>
            {/* Row Header */}
            <rect x="10" y={ry} width="86" height="46" rx="12" fill={row.pal.tintHi} stroke={row.pal.stroke} strokeWidth="1.2" />
            <text x="53" y={ry + 16} textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {row.aspect}
            </text>
            <text x="53" y={ry + 33} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="500" fill="var(--text-sub)">
              {row.th}
            </text>

            {/* Cells */}
            {row.cells.map((cell, cIdx) => {
              const cx = colX[cIdx];
              const isPresent = cIdx === 1;
              return (
                <g key={cell.form}>
                  <rect
                    x={cx}
                    y={ry}
                    width={colW}
                    height="46"
                    rx="12"
                    fill={isPresent ? row.pal.tintHi : 'var(--glass-soft-bg)'}
                    stroke={isPresent ? row.pal.stroke : 'var(--border)'}
                    strokeWidth={isPresent ? '1.4' : '1'}
                  />
                  {/* Micro aspect indicator */}
                  {rIdx === 0 && <circle cx={cx + 12} cy={ry + 12} r="3" fill={row.pal.stroke} opacity="0.85" />}
                  {rIdx === 1 && <line x1={cx + 8} y1={ry + 12} x2={cx + 19} y2={ry + 12} stroke={row.pal.stroke} strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />}
                  {rIdx === 2 && (
                    <g opacity="0.85">
                      <line x1={cx + 8} y1={ry + 12} x2={cx + 17} y2={ry + 12} stroke={row.pal.stroke} strokeWidth="2" strokeLinecap="round" />
                      <circle cx={cx + 18} cy={ry + 12} r="2.2" fill={row.pal.stroke} />
                    </g>
                  )}
                  {rIdx === 3 && (
                    <g opacity="0.85">
                      <line x1={cx + 7} y1={ry + 12} x2={cx + 19} y2={ry + 12} stroke={row.pal.stroke} strokeWidth="2" strokeDasharray="3 2" strokeLinecap="round" />
                    </g>
                  )}
                  <text
                    x={cx + colW / 2 + 4}
                    y={ry + 17}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={cell.form.length > 18 ? '10.2' : '11.2'}
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {cell.form}
                  </text>
                  <text
                    x={cx + colW / 2}
                    y={ry + 34}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="10"
                    fill="var(--text-sub)"
                  >
                    {cell.mark}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Stative Verbs Note Bar */}
      <rect x="10" y="279" width="582" height="26" rx="13" fill={PAL.amber.tint} stroke={PAL.amber.stroke} strokeWidth="1.2" />
      <text x="301" y="292" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--text)">
        Stative ห้าม -ing: know, believe, love, own, belong, seem, consist of  •  (ยกเว้น Action: have lunch / tasting)
      </text>
    </>
  );
}

function TensePastSvg() {
  return (
    <>
      <defs>
        <marker id="eng-tense-past-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="eng-tense-since-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Top banner */}
      <rect x="12" y="10" width="576" height="26" rx="13" fill={PAL.sky.tint} stroke={PAL.sky.stroke} strokeWidth="1.2" />
      <text x="300" y="23" textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="700" fill="var(--text)">
        4 คู่ทองคำบนเส้นเวลา: เกิดก่อน had V.3  •  กำลังทำ was/were V.ing  •  แทรก / หลัง V.2
      </text>

      {/* Card 1: Interrupted Action */}
      <rect x="12" y="44" width="282" height="96" rx="14" fill="var(--glass-soft-bg)" stroke={PAL.blue.stroke} strokeWidth="1.4" />
      <rect x="22" y="53" width="152" height="20" rx="10" fill={PAL.blue.solid} />
      <text x="98" y="63" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        1. กำลังทำ + เข้ามาแทรก
      </text>
      {/* Timeline bar */}
      <line x1="28" y1="95" x2="274" y2="95" stroke="var(--border)" strokeWidth="2" />
      <rect x="34" y="88" width="142" height="14" rx="7" fill={PAL.blue.tintHi} stroke={PAL.blue.stroke} strokeWidth="1.4" />
      <text x="105" y="95" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--text)">
        was studying
      </text>
      <line x1="188" y1="79" x2="188" y2="108" stroke={PAL.rose.stroke} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="188" cy="95" r="5" fill={PAL.rose.solid} stroke="#ffffff" strokeWidth="1.5" />
      <rect x="198" y="85" width="76" height="20" rx="8" fill={PAL.rose.tint} stroke={PAL.rose.stroke} strokeWidth="1.1" />
      <text x="236" y="95" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--text)">
        rang (V.2)
      </text>
      <text x="153" y="123" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="600" fill="var(--text-sub)">
        While I was studying, my phone rang.
      </text>

      {/* Card 2: Parallel Past Actions */}
      <rect x="306" y="44" width="282" height="96" rx="14" fill="var(--glass-soft-bg)" stroke={PAL.sky.stroke} strokeWidth="1.4" />
      <rect x="316" y="53" width="146" height="20" rx="10" fill={PAL.sky.solid} />
      <text x="389" y="63" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        2. ทำพร้อมกันในอดีต
      </text>
      <rect x="330" y="79" width="234" height="14" rx="7" fill={PAL.sky.tintHi} stroke={PAL.sky.stroke} strokeWidth="1.3" />
      <text x="447" y="86" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--text)">
        S₁ + was/were + V.ing
      </text>
      <rect x="330" y="98" width="234" height="14" rx="7" fill={PAL.emerald.tintHi} stroke={PAL.emerald.stroke} strokeWidth="1.3" />
      <text x="447" y="105" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--text)">
        S₂ + was/were + V.ing
      </text>
      <text x="447" y="125" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="600" fill="var(--text-sub)">
        เชื่อมด้วย while ทั้งสองฝั่งคู่ขนาน
      </text>

      {/* Card 3: Past-in-the-Past */}
      <rect x="12" y="149" width="282" height="94" rx="14" fill="var(--glass-soft-bg)" stroke={PAL.indigo.stroke} strokeWidth="1.4" />
      <rect x="22" y="158" width="154" height="20" rx="10" fill={PAL.indigo.solid} />
      <text x="99" y="168" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        3. เกิดก่อน + เกิดทีหลัง
      </text>
      <line x1="28" y1="199" x2="274" y2="199" stroke="var(--border)" strokeWidth="2" />
      <rect x="26" y="186" width="106" height="25" rx="10" fill={PAL.indigo.tintHi} stroke={PAL.indigo.stroke} strokeWidth="1.3" />
      <text x="79" y="198.5" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="700" fill="var(--text)">
        ① had + V.3
      </text>
      <line x1="136" y1="199" x2="162" y2="199" stroke={PAL.indigo.stroke} strokeWidth="2" markerEnd="url(#eng-tense-past-arr)" />
      <rect x="168" y="186" width="104" height="25" rx="10" fill={PAL.amber.tintHi} stroke={PAL.amber.stroke} strokeWidth="1.3" />
      <text x="220" y="198.5" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="700" fill="var(--text)">
        ② V.2 ( arrived )
      </text>
      <text x="153" y="227" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--text-sub)">
        By the time we arrived, the train had left.
      </text>

      {/* Card 4: Since bridge */}
      <rect x="306" y="149" width="282" height="94" rx="14" fill="var(--glass-soft-bg)" stroke={PAL.emerald.stroke} strokeWidth="1.4" />
      <rect x="316" y="158" width="168" height="20" rx="10" fill={PAL.emerald.solid} />
      <text x="400" y="168" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        4. คู่ since เชื่อมถึงปัจจุบัน
      </text>
      <rect x="320" y="186" width="100" height="25" rx="10" fill={PAL.amber.tintHi} stroke={PAL.amber.stroke} strokeWidth="1.3" />
      <text x="370" y="198.5" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="700" fill="var(--text)">
        since + V.2
      </text>
      <line x1="424" y1="199" x2="454" y2="199" stroke={PAL.emerald.stroke} strokeWidth="2.2" markerEnd="url(#eng-tense-since-arr)" />
      <rect x="460" y="186" width="114" height="25" rx="10" fill={PAL.emerald.tintHi} stroke={PAL.emerald.stroke} strokeWidth="1.3" />
      <text x="517" y="198.5" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="700" fill="var(--text)">
        have/has V.3
      </text>
      <text x="447" y="227" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--text-sub)">
        She has worked here since she graduated.
      </text>

      {/* Bottom Inversion Strip */}
      <rect x="12" y="252" width="576" height="50" rx="14" fill={PAL.amber.tint} stroke={PAL.amber.stroke} strokeWidth="1.3" />
      <text x="300" y="266" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--warning)">
        Inversion อดีต — สลับ had วางหน้า S เสมอ!
      </text>
      <rect x="26" y="276" width="268" height="20" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.indigo.stroke} strokeWidth="1" />
      <text x="160" y="286" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="700" fill="var(--text)">
        Hardly / Scarcely + had + S + V.3 + when + V.2
      </text>
      <rect x="306" y="276" width="268" height="20" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.rose.stroke} strokeWidth="1" />
      <text x="440" y="286" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="700" fill="var(--text)">
        No sooner + had + S + V.3 + than + V.2
      </text>
    </>
  );
}

function TenseTrapSvg() {
  const markers = ['when', 'while', 'as soon as', 'until / till', 'before', 'after', 'once', 'by the time'];

  return (
    <>
      <defs>
        <marker id="eng-tense-trap-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Main Clause */}
      <rect x="14" y="16" width="166" height="122" rx="16" fill={PAL.sky.tint} stroke={PAL.sky.stroke} strokeWidth="1.4" />
      <rect x="28" y="28" width="138" height="22" rx="11" fill={PAL.sky.solid} />
      <text x="97" y="39" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill="#ffffff">
        Main Clause (หลัก)
      </text>
      <text x="97" y="72" textAnchor="middle" dominantBaseline="central" fontSize="13.5" fontWeight="700" fill="var(--text)">
        S + will + V.1
      </text>
      <text x="97" y="96" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fill="var(--text-sub)">
        I will call you
      </text>
      <text x="97" y="116" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-muted)">
        (ฝั่งนี้ใช้ will ได้ปกติ)
      </text>

      {/* Connectors Gate */}
      <line x1="181" y1="77" x2="195" y2="77" stroke={PAL.sky.stroke} strokeWidth="2.2" markerEnd="url(#eng-tense-trap-arr)" />
      <rect x="198" y="16" width="204" height="122" rx="16" fill={PAL.amber.tint} stroke={PAL.amber.stroke} strokeWidth="1.4" />
      <text x="300" y="33" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill="var(--warning)">
        ด่านคำเชื่อมเวลาอนาคต
      </text>
      {markers.map((m, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const mx = 212 + col * 92;
        const my = 48 + row * 21;
        return (
          <g key={m}>
            <rect x={mx} y={my} width="84" height="17" rx="8.5" fill="var(--glass-soft-bg)" stroke={PAL.amber.stroke} strokeWidth="1" />
            <text x={mx + 42} y={my + 8.5} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--text)">
              {m}
            </text>
          </g>
        );
      })}
      <line x1="403" y1="77" x2="417" y2="77" stroke={PAL.sky.stroke} strokeWidth="2.2" markerEnd="url(#eng-tense-trap-arr)" />

      {/* Right Time Clause */}
      <rect x="420" y="16" width="166" height="122" rx="16" fill="var(--glass-soft-bg)" stroke={PAL.emerald.stroke} strokeWidth="1.4" />
      <rect x="434" y="28" width="138" height="22" rx="11" fill={PAL.emerald.solid} />
      <text x="503" y="39" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill="#ffffff">
        Time Clause (ห้าม will!)
      </text>
      <rect x="432" y="58" width="142" height="34" rx="10" fill={PAL.emerald.tint} stroke={PAL.emerald.stroke} strokeWidth="1.2" />
      <text x="503" y="70" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--success)">
        ✓ as soon as I arrive.
      </text>
      <text x="503" y="84" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
        ใช้ V.1 (Present Simple)
      </text>
      <rect x="432" y="98" width="142" height="30" rx="10" fill={PAL.rose.tint} stroke={PAL.rose.stroke} strokeWidth="1.2" />
      <text x="503" y="113" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        ✕ ...I will arrive.
      </text>

      {/* Mid Row: have been to vs have gone to */}
      <rect x="14" y="152" width="279" height="72" rx="14" fill={PAL.emerald.tint} stroke={PAL.emerald.stroke} strokeWidth="1.3" />
      <rect x="26" y="162" width="122" height="21" rx="10.5" fill={PAL.emerald.solid} />
      <text x="87" y="172.5" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        have been to ⇄
      </text>
      <text x="158" y="172.5" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text)">
        เคยไป (กลับมาแล้ว)
      </text>
      <text x="153" y="203" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="600" fill="var(--text-sub)">
        I have been to Japan twice.
      </text>

      <rect x="307" y="152" width="279" height="72" rx="14" fill={PAL.amber.tint} stroke={PAL.amber.stroke} strokeWidth="1.3" />
      <rect x="319" y="162" width="122" height="21" rx="10.5" fill={PAL.amber.solid} />
      <text x="380" y="172.5" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        have gone to →
      </text>
      <text x="451" y="172.5" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text)">
        ไปยังอยู่ที่นั่น!
      </text>
      <text x="446" y="203" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="600" fill="var(--text-sub)">
        She has gone to Japan.
      </text>

      {/* Bottom Row: at vs by + yesterday trap */}
      <rect x="14" y="236" width="279" height="64" rx="14" fill="var(--glass-soft-bg)" stroke={PAL.indigo.stroke} strokeWidth="1.3" />
      <text x="153" y="253" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--primary)">
        แยกจุดเวลาอนาคต: at vs by
      </text>
      <text x="153" y="272" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fill="var(--text)">
        at 5 p.m. tomorrow → will be V.ing (กำลังทำ)
      </text>
      <text x="153" y="288" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fill="var(--text)">
        by 5 p.m. tomorrow → will have V.3 (เสร็จแล้ว)
      </text>

      <rect x="307" y="236" width="279" height="64" rx="14" fill={PAL.rose.tint} stroke={PAL.rose.stroke} strokeWidth="1.3" />
      <text x="446" y="253" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        ✕ ห้าม Present Perfect + อดีตจบชัด!
      </text>
      <text x="446" y="272" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fill="var(--text-sub)">
        ✕ I have seen him yesterday.
      </text>
      <text x="446" y="288" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--success)">
        ✓ I saw him yesterday. (Past Simple)
      </text>
    </>
  );
}

function TenseInfographic({ accent }) {
  const [tab, setTab] = useState('timeline');
  return (
    <InfographicFrame
      accent={accent}
      title="แผนภาพ Tenses & Aspect Mastery"
      subtitle="Timeline 12 Tenses • คู่เหตุการณ์อดีต • กฎ Time Clause & Stative Verbs"
      tabs={TENSE_TABS}
      activeTab={tab}
      onTabChange={setTab}
      viewBox="0 0 600 312"
      ariaLabel={
        tab === 'timeline'
          ? 'ตาราง Timeline 12 Tenses แยกตาม Past Present Future และ Simple Continuous Perfect Perfect Continuous พร้อมคำเตือน Stative Verbs'
          : tab === 'past'
            ? 'แผนภาพจับคู่เหตุการณ์อดีต 4 คู่ทองคำ และ Inversion Hardly when กับ No sooner than'
            : 'แผนภาพกฎ Time Clause ห้ามใส่ will หลังคำเชื่อมเวลาอนาคต พร้อมคู่ been/gone และ at/by'
      }
      callouts={[
        'since + จุดเริ่ม / V.2  •  for + ระยะเวลา',
        'By the time + V.2 → had V.3 | + V.1 → will have V.3',
        'This is the best / first time + have/has (ever) V.3',
      ]}
    >
      {tab === 'timeline' && <TenseTimelineSvg />}
      {tab === 'past' && <TensePastSvg />}
      {tab === 'trap' && <TenseTrapSvg />}
    </InfographicFrame>
  );
}

/* ============================================================================
   2. eng-passive — Passive Voice & Causative
   ============================================================================ */
const PASSIVE_TABS = [
  { id: 'swap', label: 'Active → Passive' },
  { id: 'causative', label: 'Causative 3 แบบ' },
  { id: 'intransitive', label: 'กับดัก Intransitive' },
];

function PassiveSwapSvg() {
  const tenses = [
    { name: 'Simple', form: 'is/are/was/were + V.3', pal: PAL.sky },
    { name: 'Continuous', form: '... + being + V.3', pal: PAL.blue },
    { name: 'Perfect', form: '... + been + V.3', pal: PAL.indigo },
    { name: 'Modal', form: 'modal + be + V.3', pal: PAL.emerald },
  ];

  return (
    <>
      <defs>
        <marker id="eng-passive-arr-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="eng-passive-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="eng-passive-arr-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Active Row Label */}
      <rect x="20" y="10" width="166" height="20" rx="10" fill={PAL.blue.tint} stroke={PAL.blue.stroke} strokeWidth="1" />
      <text x="103" y="20" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text)">
        ACTIVE (ประธานทำเอง)
      </text>

      {/* Active Nodes */}
      <rect x="20" y="36" width="144" height="44" rx="14" fill={PAL.amber.tintHi} stroke={PAL.amber.stroke} strokeWidth="1.5" />
      <text x="92" y="51" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--warning)">
        S (ผู้กระทำ)
      </text>
      <text x="92" y="68" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="var(--text)">
        The chef
      </text>

      <rect x="184" y="36" width="160" height="44" rx="14" fill={PAL.indigo.tintHi} stroke={PAL.indigo.stroke} strokeWidth="1.5" />
      <text x="264" y="51" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--primary)">
        V (กริยาหลัก)
      </text>
      <text x="264" y="68" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="var(--text)">
        prepares
      </text>

      <rect x="364" y="36" width="216" height="44" rx="14" fill={PAL.sky.tintHi} stroke={PAL.sky.stroke} strokeWidth="1.5" />
      <text x="472" y="51" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--primary)">
        O (กรรม)
      </text>
      <text x="472" y="68" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="var(--text)">
        the meals (พหูพจน์!)
      </text>

      {/* Curved Crossing Swap Arrows */}
      <path
        d="M 92 81 C 92 122, 502 90, 502 134"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.2"
        strokeDasharray="6 4"
        markerEnd="url(#eng-passive-arr-amber)"
      />
      <path
        d="M 472 81 C 472 118, 102 92, 102 134"
        fill="none"
        stroke="#0EA5E9"
        strokeWidth="2.6"
        markerEnd="url(#eng-passive-arr-sky)"
      />
      <path
        d="M 264 81 L 264 134"
        fill="none"
        stroke="#6366F1"
        strokeWidth="2.4"
        markerEnd="url(#eng-passive-arr-indigo)"
      />

      {/* Mid Pills on Curves */}
      <rect x="86" y="96" width="124" height="20" rx="10" fill={PAL.sky.solid} />
      <text x="148" y="106" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
        ย้ายกรรมขึ้นเป็นประธาน
      </text>
      <rect x="378" y="96" width="128" height="20" rx="10" fill={PAL.amber.solid} />
      <text x="442" y="106" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
        (by S) ละได้ถ้าไม่เจาะจง
      </text>

      {/* Passive Nodes */}
      <rect x="20" y="138" width="166" height="44" rx="14" fill={PAL.sky.tintHi} stroke={PAL.sky.stroke} strokeWidth="1.6" />
      <text x="103" y="153" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--primary)">
        New S (O เดิม)
      </text>
      <text x="103" y="170" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="var(--text)">
        The meals
      </text>

      <rect x="200" y="138" width="202" height="44" rx="14" fill={PAL.indigo.tintHi} stroke={PAL.indigo.stroke} strokeWidth="1.6" />
      <text x="301" y="153" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--primary)">
        be (ตาม Tense + พจน์ใหม่) + V.3
      </text>
      <text x="301" y="170" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="var(--text)">
        are prepared
      </text>

      <rect x="416" y="138" width="164" height="44" rx="14" fill={PAL.amber.tint} stroke={PAL.amber.stroke} strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="498" y="153" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--warning)">
        Agent (ละได้)
      </text>
      <text x="498" y="170" textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="600" fill="var(--text-sub)">
        (by the chef)
      </text>

      {/* Passive Label */}
      <text x="300" y="198" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
        จำ 3 คำเปลี่ยน Verb to be ให้ถูก Tense (Continuous → being  •  Perfect → been  •  Modal → be)
      </text>

      {/* 4 Tense Cards */}
      {tenses.map((t, idx) => {
        const tx = 18 + idx * 143;
        return (
          <g key={t.name}>
            <rect x={tx} y="212" width="134" height="48" rx="12" fill={t.pal.tint} stroke={t.pal.stroke} strokeWidth="1.3" />
            <rect x={tx + 24} y="218" width="86" height="17" rx="8.5" fill={t.pal.solid} />
            <text x={tx + 67} y="226.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
              {t.name}
            </text>
            <text x={tx + 67} y="247" textAnchor="middle" dominantBaseline="central" fontSize={t.name === 'Simple' ? '10' : '10.6'} fontWeight="700" fill="var(--text)">
              {t.form}
            </text>
          </g>
        );
      })}

      {/* Impersonal Passive Ribbon */}
      <rect x="18" y="269" width="564" height="29" rx="14.5" fill={PAL.indigo.tint} stroke={PAL.indigo.stroke} strokeWidth="1.2" />
      <text x="300" y="283.5" textAnchor="middle" dominantBaseline="central" fontSize="10.4" fontWeight="600" fill="var(--text)">
        Impersonal: It is believed that S + V...  ≡  S + is/are believed + to V.1 (ปัจจุบัน) / to have V.3 (อดีต)
      </text>
    </>
  );
}

function PassiveCausativeSvg() {
  const cards = [
    {
      badge: '1. สิ่งของ (ถูกทำ)',
      verbs: 'have / get',
      obj: '+ something (ของ)',
      res: '+ V.3',
      ex1: 'I had my hair cut.',
      ex2: 'get the AC checked',
      note: 'have ≈ get ใช้แทนกันได้',
      pal: PAL.sky,
    },
    {
      badge: '2. คนทำ (ไม่มี to)',
      verbs: 'have / make / let',
      obj: '+ someone (คน)',
      res: '+ V.1 (bare)',
      ex1: 'made us stay late',
      ex2: 'have driver leave it',
      note: 'จ้าง • บังคับ • อนุญาต',
      pal: PAL.indigo,
    },
    {
      badge: '3. คนทำ (ต้องมี to!)',
      verbs: 'get',
      obj: '+ someone (คน)',
      res: '+ to + V.1',
      ex1: 'got my brother',
      ex2: 'to clean his room',
      note: 'ขอร้อง / เกลี้ยกล่อม',
      pal: PAL.emerald,
    },
  ];

  return (
    <>
      <defs>
        <marker id="eng-passive-caus-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Top instruction strip */}
      <rect x="16" y="10" width="568" height="26" rx="13" fill={PAL.sky.tint} stroke={PAL.sky.stroke} strokeWidth="1.2" />
      <text x="300" y="23" textAnchor="middle" dominantBaseline="central" fontSize="11.2" fontWeight="700" fill="var(--text)">
        สูตร Causative 3 วินาที: เช็กก้อนที่ตามหลังว่าเป็น “สิ่งของ (V.3)” หรือ “คน (V.1 / to V.1)”
      </text>

      {/* 3 Feature Cards */}
      {cards.map((c, idx) => {
        const cx = 16 + idx * 193;
        return (
          <g key={c.badge}>
            <rect x={cx} y="46" width="182" height="176" rx="16" fill="var(--glass-soft-bg)" stroke={c.pal.stroke} strokeWidth="1.5" />
            <rect x={cx + 16} y="56" width="150" height="23" rx="11.5" fill={c.pal.solid} />
            <text x={cx + 91} y="67.5" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill="#ffffff">
              {c.badge}
            </text>

            {/* Big verb label */}
            <rect x={cx + 14} y="88" width="154" height="30" rx="10" fill={c.pal.tintHi} />
            <text x={cx + 91} y="103" textAnchor="middle" dominantBaseline="central" fontSize="13.5" fontWeight="800" fill="var(--text)">
              {c.verbs}
            </text>

            <text x={cx + 91} y="131" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="600" fill="var(--text-sub)">
              {c.obj}
            </text>

            {/* Solid result badge */}
            <rect x={cx + 30} y="143" width="122" height="26" rx="13" fill={c.pal.solid} />
            <text x={cx + 91} y="156" textAnchor="middle" dominantBaseline="central" fontSize="12.5" fontWeight="800" fill="#ffffff">
              {c.res}
            </text>

            <text x={cx + 91} y="182" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text)">
              {c.ex1}
            </text>
            <text x={cx + 91} y="196" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
              {c.ex2}
            </text>
            <text x={cx + 91} y="211" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--text-muted)">
              {c.note}
            </text>
          </g>
        );
      })}

      {/* Bottom Trap Box: Passive of make */}
      <rect x="16" y="234" width="568" height="62" rx="16" fill={PAL.rose.tint} stroke={PAL.rose.stroke} strokeWidth="1.5" />
      <rect x="28" y="242" width="212" height="19" rx="9.5" fill={PAL.rose.solid} />
      <text x="134" y="251.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
        ข้อหลอกยอดฮิต! Passive ของ make
      </text>
      <text x="252" y="251.5" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--danger)">
        ต้องคืน “to” กลับมาเสมอ!  (be made + to V.1)
      </text>

      <rect x="28" y="266" width="244" height="22" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
      <text x="150" y="277" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="600" fill="var(--text)">
        Active: The teacher made us stay late.
      </text>

      <line x1="278" y1="277" x2="316" y2="277" stroke="#F43F5E" strokeWidth="2.2" markerEnd="url(#eng-passive-caus-arr)" />

      <rect x="322" y="266" width="248" height="22" rx="10" fill={PAL.emerald.tintHi} stroke={PAL.emerald.stroke} strokeWidth="1.3" />
      <text x="446" y="277" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Passive: We were made to stay late.
      </text>
    </>
  );
}

const NO_PASSIVE_VERBS = [
  'happen', 'occur', 'take place', 'arrive',
  'die', 'exist', 'belong to', 'consist of',
  'appear', 'disappear', 'seem', 'rise',
];

function PassiveIntransitiveSvg() {
  return (
    <>
      {/* Top Warning Banner */}
      <rect x="16" y="10" width="568" height="40" rx="14" fill={PAL.rose.tint} stroke={PAL.rose.stroke} strokeWidth="1.5" />
      <circle cx="42" cy="30" r="12" fill={PAL.rose.solid} />
      <path d="M 37.5 25.5 L 46.5 34.5 M 46.5 25.5 L 37.5 34.5" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <text x="64" y="24" dominantBaseline="central" fontSize="12" fontWeight="700" fill="var(--danger)">
        กริยาอกรรม (Intransitive Verbs) ไม่มีกรรมรองรับ → ห้ามทำ Passive!
      </text>
      <text x="64" y="39" dominantBaseline="central" fontSize="10.2" fill="var(--text-sub)">
        เจอคำเหล่านี้ในรูป be + V.3 ในข้อสอบ Error ID หรือ Multiple Choice กาผิดทันที
      </text>

      {/* 12 Red-X Verb Chips (3 rows × 4 cols) */}
      {NO_PASSIVE_VERBS.map((v, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const vx = 16 + col * 144;
        const vy = 62 + row * 40;
        const isCore = ['happen', 'occur', 'arrive', 'die', 'consist of'].includes(v);
        return (
          <g key={v}>
            <rect
              x={vx}
              y={vy}
              width="134"
              height="32"
              rx="16"
              fill={isCore ? PAL.rose.tintHi : PAL.rose.tint}
              stroke={PAL.rose.stroke}
              strokeWidth={isCore ? '1.6' : '1.1'}
            />
            <circle cx={vx + 17} cy={vy + 16} r="9" fill={PAL.rose.solid} />
            <path
              d={`M ${vx + 13.5} ${vy + 12.5} L ${vx + 20.5} ${vy + 19.5} M ${vx + 20.5} ${vy + 12.5} L ${vx + 13.5} ${vy + 19.5}`}
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text x={vx + 76} y={vy + 16} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="var(--text)">
              {v}
            </text>
          </g>
        );
      })}

      {/* Wrong vs Right Bar */}
      <rect x="16" y="190" width="272" height="50" rx="14" fill={PAL.rose.tint} stroke={PAL.rose.stroke} strokeWidth="1.3" />
      <text x="152" y="206" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        ✕ ผิด (ห้าม be + V.3 เด็ดขาด)
      </text>
      <text x="152" y="226" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="600" fill="var(--text)">
        was happened • is consisted of • was died
      </text>

      <rect x="291" y="204" width="18" height="22" rx="9" fill={PAL.emerald.solid} />
      <text x="300" y="215" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="800" fill="#ffffff">
        →
      </text>

      <rect x="312" y="190" width="272" height="50" rx="14" fill={PAL.emerald.tint} stroke={PAL.emerald.stroke} strokeWidth="1.3" />
      <text x="448" y="206" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--success)">
        ✓ ถูก (ใช้ Active เท่านั้น)
      </text>
      <text x="448" y="226" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--text)">
        happened • consists of • died
      </text>

      {/* Bottom 2 Bonus Cards */}
      <rect x="16" y="250" width="278" height="46" rx="13" fill={PAL.amber.tint} stroke={PAL.amber.stroke} strokeWidth="1.2" />
      <text x="155" y="265" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--warning)">
        ข้อยกเว้นคู่เหมือน “ประกอบด้วย”
      </text>
      <text x="155" y="283" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text)">
        consist of (Active) ≠ be composed of (Passive!)
      </text>

      <rect x="306" y="250" width="278" height="46" rx="13" fill={PAL.blue.tint} stroke={PAL.blue.stroke} strokeWidth="1.2" />
      <text x="445" y="265" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--primary)">
        Participial Adjectives (-ing vs -ed)
      </text>
      <text x="445" y="283" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text)">
        V.ing = น่า... (boring)  •  V.ed = รู้สึก... (bored)
      </text>
    </>
  );
}

function PassiveInfographic({ accent }) {
  const [tab, setTab] = useState('swap');
  return (
    <InfographicFrame
      accent={accent}
      title="แผนภาพ Passive Voice & Causative"
      subtitle="กลไกสลับ Active → Passive • Causative 3 แบบ • กับดักอกรรมกริยา"
      tabs={PASSIVE_TABS}
      activeTab={tab}
      onTabChange={setTab}
      viewBox="0 0 600 308"
      ariaLabel={
        tab === 'swap'
          ? 'แผนภาพลูกศรโค้งสลับประธานและกรรมจาก Active เป็น Passive พร้อมสรุป being been be และ Impersonal Passive'
          : tab === 'causative'
            ? 'แผนภาพ 3 การ์ด Causative: have/get something V.3, have/make/let someone V.1, get someone to V.1 และข้อหลอก be made to V.1'
            : 'รายการกริยาอกรรมห้ามทำ Passive ได้แก่ happen occur take place arrive die exist belong to consist of appear disappear seem rise'
      }
      callouts={[
        'Ditransitive: sb was given sth  |  sth was given to sb',
        'Modal Passive: must + be + V.3 (ห้าม must been V.3)',
        'Passive ของ make / let: be made to V.1 • be allowed to V.1',
      ]}
    >
      {tab === 'swap' && <PassiveSwapSvg />}
      {tab === 'causative' && <PassiveCausativeSvg />}
      {tab === 'intransitive' && <PassiveIntransitiveSvg />}
    </InfographicFrame>
  );
}

/* ============================================================================
   3. eng-cond — Conditionals (If-Clauses) & Wish
   ============================================================================ */
const COND_TABS = [
  { id: 'meter', label: 'Reality Meter 0–3' },
  { id: 'mixed', label: 'Mixed & Inversion' },
  { id: 'wish', label: 'Wish / If only' },
];

function CondMeterSvg() {
  const types = [
    {
      pill: 'TYPE 0 • 100%',
      title: 'ความจริง / กฎวิทย์',
      ifPart: 'If + V.1',
      mainPart: 'S + V.1',
      ex1: 'If you heat ice,',
      ex2: 'it melts.',
      note: 'ใช้ when แทน if ได้',
      cx: 84,
      pal: PAL.emerald,
    },
    {
      pill: 'TYPE 1 • LIKELY',
      title: 'อนาคตเป็นไปได้จริง',
      ifPart: 'If + V.1 / should',
      mainPart: 'will / can + V.1',
      ex1: 'If it rains tomorrow,',
      ex2: "we'll cancel it.",
      note: 'หรือคำสั่ง (Imperative)',
      cx: 228,
      pal: PAL.sky,
    },
    {
      pill: 'TYPE 2 • UNREAL',
      title: 'สมมติขัดปัจจุบัน',
      ifPart: 'If + V.2 / were',
      mainPart: 'would + V.1',
      ex1: 'If I were a bird,',
      ex2: 'I would fly away.',
      note: 'ใช้ were ทุกประธาน',
      cx: 372,
      pal: PAL.amber,
    },
    {
      pill: 'TYPE 3 • REGRET',
      title: 'เสียดายอดีต (0%)',
      ifPart: 'If + had + V.3',
      mainPart: 'would have + V.3',
      ex1: 'If she had left early,',
      ex2: 'she would have caught it.',
      note: 'จบแล้วแก้ไขไม่ได้',
      cx: 516,
      pal: PAL.rose,
    },
  ];

  return (
    <>
      <defs>
        <linearGradient id="eng-cond-gauge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="34%" stopColor="#0EA5E9" />
          <stop offset="68%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#F43F5E" />
        </linearGradient>
      </defs>

      {/* Top Reality Meter Labels */}
      <text x="20" y="18" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--success)">
        ● 100% Real (จริงเสมอ)
      </text>
      <text x="300" y="18" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text-muted)">
        ถอย Tense ทีละขั้นเมื่อความเป็นจริงลดลง →
      </text>
      <text x="580" y="18" textAnchor="end" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        0% Past Regret ●
      </text>

      {/* Horizontal Reality Gauge Bar */}
      <rect x="20" y="30" width="560" height="16" rx="8" fill="url(#eng-cond-gauge-grad)" />
      {types.map((t) => (
        <g key={t.pill}>
          <circle cx={t.cx} cy="38" r="9.5" fill={t.pal.solid} stroke="#ffffff" strokeWidth="2.5" />
          <line x1={t.cx} y1="48" x2={t.cx} y2="66" stroke={t.pal.stroke} strokeWidth="2" strokeDasharray="3 2" />
        </g>
      ))}

      {/* 4 Column Cards */}
      {types.map((t, idx) => {
        const rx = 17 + idx * 144;
        return (
          <g key={t.pill}>
            <rect x={rx} y="68" width="134" height="174" rx="15" fill="var(--glass-soft-bg)" stroke={t.pal.stroke} strokeWidth="1.5" />
            <rect x={rx + 10} y="78" width="114" height="21" rx="10.5" fill={t.pal.solid} />
            <text x={rx + 67} y="88.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
              {t.pill}
            </text>
            <text x={rx + 67} y="113" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--text)">
              {t.title}
            </text>

            {/* Formula Box */}
            <rect x={rx + 9} y="126" width="116" height="50" rx="10" fill={t.pal.tintHi} stroke={t.pal.stroke} strokeWidth="1" />
            <text x={rx + 67} y="142" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--text)">
              {t.ifPart}
            </text>
            <text x={rx + 67} y="160" textAnchor="middle" dominantBaseline="central" fontSize="10.6" fontWeight="700" fill="var(--text)">
              → {t.mainPart}
            </text>

            <text x={rx + 67} y="191" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
              {t.ex1}
            </text>
            <text x={rx + 67} y="205" textAnchor="middle" dominantBaseline="central" fontSize={idx === 3 ? '9.8' : '10'} fontWeight="600" fill="var(--text)">
              {t.ex2}
            </text>
            <text x={rx + 67} y="226" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--text-muted)">
              {t.note}
            </text>
          </g>
        );
      })}

      {/* Bottom Rule Strip */}
      <rect x="17" y="254" width="286" height="44" rx="13" fill={PAL.rose.tint} stroke={PAL.rose.stroke} strokeWidth="1.3" />
      <text x="160" y="269" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        ✕ กฎเหล็ก: ห้ามใส่ will / would ใน If-clause!
      </text>
      <text x="160" y="286" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
        If it rains (ห้าม will)  •  If I had known (ห้าม would)
      </text>

      <rect x="313" y="254" width="270" height="44" rx="13" fill={PAL.indigo.tint} stroke={PAL.indigo.stroke} strokeWidth="1.3" />
      <text x="448" y="269" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--primary)">
        ระวังรูปย่อ ’d ในข้อสอบ!
      </text>
      <text x="448" y="286" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="600" fill="var(--text)">
        ’d + V.1 = would  •  ’d + V.3 = had
      </text>
    </>
  );
}

function CondMixedSvg() {
  const inversions = [
    { pill: 'INVERSION T1', form: 'Should + S + V.1', note: 'แทน If S should V.1', ex: 'Should you need help...', pal: PAL.sky },
    { pill: 'INVERSION T2', form: 'Were + S + to V.1', note: 'กริยาแท้ต้องมี “to”!', ex: 'Were she to discover...', pal: PAL.amber },
    { pill: 'INVERSION T3', form: 'Had + S + (not) V.3', note: "ห้าม Hadn't ขึ้นหน้า!", ex: 'Had I not seen him...', pal: PAL.rose },
  ];

  const subs = [
    { word: 'Unless', sub: '= if ... not', note: '+ บอกเล่า (ห้ามซ้อน not)', pal: PAL.rose },
    { word: 'As long as', sub: 'Provided (that)', note: 'ตราบใดที่ / มีเงื่อนไขว่า', pal: PAL.emerald },
    { word: 'In case', sub: 'เผื่อว่า (เตรียมไว้)', note: '+ S + V.1 / V.2', pal: PAL.sky },
    { word: 'Without / But for', sub: 'ถ้าไม่ได้ / ปราศจาก', note: '+ Noun / V.ing', pal: PAL.indigo },
  ];

  return (
    <>
      <defs>
        <marker id="eng-cond-mix-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Mixed Conditional Hero Card (3 + 2) */}
      <rect x="16" y="10" width="568" height="90" rx="16" fill="var(--glass-soft-bg)" stroke={PAL.indigo.stroke} strokeWidth="1.5" />
      <rect x="28" y="19" width="234" height="20" rx="10" fill={PAL.indigo.solid} />
      <text x="145" y="29" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        Mixed Conditional (3 + 2): อดีต → ตอนนี้
      </text>
      <text x="276" y="29" dominantBaseline="central" fontSize="10.2" fill="var(--text-muted)">
        (เช็กคำว่า now / today ท้าย Main clause!)
      </text>

      <rect x="28" y="45" width="228" height="44" rx="12" fill={PAL.rose.tintHi} stroke={PAL.rose.stroke} strokeWidth="1.3" />
      <text x="142" y="60" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Type 3: If + had + V.3
      </text>
      <text x="142" y="77" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
        If Tom had saved money last year,
      </text>

      <line x1="262" y1="67" x2="328" y2="67" stroke="#F59E0B" strokeWidth="2.4" markerEnd="url(#eng-cond-mix-arr)" />
      <rect x="268" y="49" width="54" height="16" rx="8" fill={PAL.amber.solid} />
      <text x="295" y="57" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fontWeight="700" fill="#ffffff">
        ส่งผลตอนนี้
      </text>

      <rect x="334" y="45" width="238" height="44" rx="12" fill={PAL.amber.tintHi} stroke={PAL.amber.stroke} strokeWidth="1.3" />
      <text x="453" y="60" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Type 2: would + V.1 + now
      </text>
      <text x="453" y="77" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
        he would be able to buy a laptop now.
      </text>

      {/* Inversion Label */}
      <text x="300" y="116" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill="var(--text-sub)">
        Inversion (การละ If แล้วกลับกริยาช่วยขึ้นหน้าประโยค)
      </text>

      {/* 3 Inversion Cards */}
      {inversions.map((inv, idx) => {
        const ix = 16 + idx * 193;
        return (
          <g key={inv.pill}>
            <rect x={ix} y="129" width="182" height="92" rx="14" fill={inv.pal.tint} stroke={inv.pal.stroke} strokeWidth="1.4" />
            <rect x={ix + 34} y="138" width="114" height="19" rx="9.5" fill={inv.pal.solid} />
            <text x={ix + 91} y="147.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
              {inv.pill}
            </text>
            <text x={ix + 91} y="172" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="800" fill="var(--text)">
              {inv.form}
            </text>
            <text x={ix + 91} y="191" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill={idx === 2 ? 'var(--danger)' : 'var(--text-sub)'}>
              {inv.note}
            </text>
            <text x={ix + 91} y="207" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-muted)">
              {inv.ex}
            </text>
          </g>
        );
      })}

      {/* Substitute Connectors Label */}
      <text x="300" y="236" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="var(--text-sub)">
        คำเชื่อมเงื่อนไขที่ใช้แทน If
      </text>

      {/* 4 Substitute Connector Chips */}
      {subs.map((s, idx) => {
        const sx = 16 + idx * 144;
        return (
          <g key={s.word}>
            <rect x={sx} y="248" width="136" height="54" rx="13" fill="var(--glass-soft-bg)" stroke={s.pal.stroke} strokeWidth="1.3" />
            <text x={sx + 68} y="264" textAnchor="middle" dominantBaseline="central" fontSize="11.2" fontWeight="700" fill="var(--text)">
              {s.word}
            </text>
            <text x={sx + 68} y="280" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--text-sub)">
              {s.sub}
            </text>
            <text x={sx + 68} y="293" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fill="var(--text-muted)">
              {s.note}
            </text>
          </g>
        );
      })}
    </>
  );
}

function CondWishSvg() {
  const lanes = [
    {
      time: 'ปัจจุบัน (Now)',
      reality: 'ความจริง: V.1 / am-is-are',
      relEx: 'I am not tall now.',
      arrowLbl: 'ถอย 1 ขั้น ◄',
      wishForm: 'wish / If only + V.2 / were / could V.1',
      wishEx: 'I wish I were taller.',
      pal: PAL.amber,
      marker: 'url(#eng-cond-wish-amber)',
    },
    {
      time: 'อดีต (Past)',
      reality: "ความจริง: V.2 / didn't",
      relEx: 'She bought that phone.',
      arrowLbl: 'ถอย 1 ขั้น ◄',
      wishForm: 'wish / If only + had + V.3',
      wishEx: "She wishes she hadn't bought it last week.",
      pal: PAL.rose,
      marker: 'url(#eng-cond-wish-rose)',
    },
    {
      time: 'รำคาญ / อากาศ',
      reality: 'ประธานต่างกัน! (คนอื่น)',
      relEx: 'It keeps raining all day.',
      arrowLbl: 'อยากให้เปลี่ยน ►',
      wishForm: 'wish / If only + would + V.1',
      wishEx: 'If only it would stop raining!',
      pal: PAL.indigo,
      marker: 'url(#eng-cond-wish-indigo)',
    },
  ];

  return (
    <>
      <defs>
        <marker id="eng-cond-wish-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#F59E0B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="eng-cond-wish-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#F43F5E" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="eng-cond-wish-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#6366F1" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Header Pill */}
      <text x="300" y="16" textAnchor="middle" dominantBaseline="central" fontSize="11.2" fontWeight="700" fill="var(--text-sub)">
        Backshift Diagram: Wish / If only ต้อง “ถอย Tense” เหมือน If-Clause เสมอ
      </text>

      {/* 3 Backshift Lanes */}
      {lanes.map((ln, idx) => {
        const ly = 30 + idx * 60;
        return (
          <g key={ln.time}>
            {/* Left Reality Card */}
            <rect x="16" y={ly} width="198" height="50" rx="13" fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
            <rect x="26" y={ly + 7} width="90" height="17" rx="8.5" fill={ln.pal.solid} />
            <text x="71" y={ly + 15.5} textAnchor="middle" dominantBaseline="central" fontSize="9.8" fontWeight="700" fill="#ffffff">
              {ln.time}
            </text>
            <text x="115" y={ly + 35} textAnchor="middle" dominantBaseline="central" fontSize="10.4" fontWeight="600" fill="var(--text)">
              {ln.reality}
            </text>
            <text x="172" y={ly + 15.5} textAnchor="middle" dominantBaseline="central" fontSize="9.8" fill="var(--text-muted)">
              {idx === 2 ? 'คนอื่น' : 'จริง'}
            </text>

            {/* Arrow + Backshift Pill */}
            <line x1="219" y1={ly + 25} x2="305" y2={ly + 25} stroke={ln.pal.stroke} strokeWidth="2.4" markerEnd={ln.marker} />
            <rect x="221" y={ly + 5} width="82" height="17" rx="8.5" fill={ln.pal.tintHi} stroke={ln.pal.stroke} strokeWidth="1" />
            <text x="262" y={ly + 13.5} textAnchor="middle" dominantBaseline="central" fontSize="9.8" fontWeight="700" fill="var(--text)">
              {ln.arrowLbl}
            </text>

            {/* Right Wish Card */}
            <rect x="312" y={ly} width="272" height="50" rx="13" fill={ln.pal.tint} stroke={ln.pal.stroke} strokeWidth="1.5" />
            <text x="448" y={ly + 17} textAnchor="middle" dominantBaseline="central" fontSize="11.2" fontWeight="800" fill="var(--text)">
              {ln.wishForm}
            </text>
            <text x="448" y={ly + 35} textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="600" fill="var(--text-sub)">
              {ln.wishEx}
            </text>
          </g>
        );
      })}

      {/* Bottom Sibling Subjunctive Cards */}
      <rect x="16" y="216" width="278" height="84" rx="15" fill={PAL.sky.tint} stroke={PAL.sky.stroke} strokeWidth="1.4" />
      <rect x="28" y="226" width="166" height="20" rx="10" fill={PAL.sky.solid} />
      <text x="111" y="236" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        would rather (อยากให้มากกว่า)
      </text>
      <text x="155" y="259" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text)">
        1 ประธาน: S + would rather + V.1
      </text>
      <text x="155" y="275" textAnchor="middle" dominantBaseline="central" fontSize="10.3" fontWeight="600" fill="var(--text)">
        2 ประธาน: S₁ would rather S₂ + V.2 (ตอนนี้)
      </text>
      <text x="155" y="290" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
        อดีต → had + V.3 (I’d rather you had told me)
      </text>

      <rect x="306" y="216" width="278" height="84" rx="15" fill={PAL.emerald.tint} stroke={PAL.emerald.stroke} strokeWidth="1.4" />
      <rect x="318" y="226" width="184" height="20" rx="10" fill={PAL.emerald.solid} />
      <text x="410" y="236" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="#ffffff">
        It’s (high / about) time + S + V.2
      </text>
      <text x="445" y="259" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text)">
        ถึงเวลาสมควรแล้วที่... (บังคับ V.2!)
      </text>
      <text x="445" y="276" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--success)">
        ✓ It’s high time we went home.
      </text>
      <text x="445" y="291" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--danger)">
        ✕ It’s high time we go home.
      </text>
    </>
  );
}

function ConditionalsInfographic({ accent }) {
  const [tab, setTab] = useState('meter');
  return (
    <InfographicFrame
      accent={accent}
      title="แผนภาพ Conditionals (If-Clauses) & Wish"
      subtitle="มาตรวัดความเป็นจริง Type 0–3 • Mixed & Inversion • การถอย Tense ของ Wish"
      tabs={COND_TABS}
      activeTab={tab}
      onTabChange={setTab}
      viewBox="0 0 600 312"
      ariaLabel={
        tab === 'meter'
          ? 'มาตรวัดความเป็นจริงของ If-Clause จาก Type 0 จริง 100 เปอร์เซ็นต์ ถึง Type 3 เสียดายอดีต'
          : tab === 'mixed'
            ? 'แผนภาพ Mixed Conditional แบบ 3 ผสม 2 การละ If Inversion Should Were Had และคำเชื่อมแทน If'
            : 'แผนภาพการถอย Tense สำหรับ Wish If only พร้อมโครงสร้าง would rather และ It is high time'
      }
      callouts={[
        'Had it not been for + N  =  But for + N (ถ้าไม่ได้...)',
        'Paraphrase: สลับบอกเล่า ↔ ปฏิเสธ + ถอย Tense',
        'ห้าม I wish I would... (ประธานเดียวกันให้ใช้ could)',
      ]}
    >
      {tab === 'meter' && <CondMeterSvg />}
      {tab === 'mixed' && <CondMixedSvg />}
      {tab === 'wish' && <CondWishSvg />}
    </InfographicFrame>
  );
}

/* ============================================================================
   4. eng-rel — Relative Clauses & Connectors
   ============================================================================ */
const REL_TABS = [
  { id: 'flow', label: 'เลือก Relative Pronoun' },
  { id: 'comma', label: 'Comma Gate & ลดรูป' },
  { id: 'connectors', label: 'Connectors: Clause vs NP' },
];

function RelFlowSvg() {
  const cols = [
    {
      x: 14,
      w: 136,
      title: 'คน (Person)',
      pal: PAL.sky,
      items: [
        { cond: '+ V (ขาดประธาน)', ans: 'who' },
        { cond: '+ S+V (ขาดกรรม)', ans: 'whom' },
        { cond: '+ Noun (เจ้าของ)', ans: 'whose' },
      ],
    },
    {
      x: 160,
      w: 136,
      title: 'สัตว์ / สิ่งของ',
      pal: PAL.blue,
      items: [
        { cond: 'ขาด S หรือ O', ans: 'which' },
        { cond: 'ไม่มีคอมมา (,)', ans: 'that' },
        { cond: '+ Noun (เจ้าของ)', ans: 'whose' },
      ],
    },
    {
      x: 306,
      w: 144,
      title: 'สถานที่ (Place)',
      pal: PAL.amber,
      items: [
        { cond: 'S+V ครบ (stay in)', ans: 'where' },
        { cond: 'ขาด S/O (visit)', ans: 'which' },
        { cond: 'มี prep ท้ายประโยค', ans: 'which' },
      ],
    },
    {
      x: 460,
      w: 126,
      title: 'เวลา / เหตุผล',
      pal: PAL.indigo,
      items: [
        { cond: 'เวลา (S+V ครบ)', ans: 'when' },
        { cond: 'the reason (ครบ)', ans: 'why' },
        { cond: 'รูป prep ทางการ', ans: 'on/for which' },
      ],
    },
  ];

  return (
    <>
      <defs>
        <linearGradient id="eng-rel-root-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>

      {/* Root Node */}
      <rect x="176" y="10" width="248" height="34" rx="17" fill="url(#eng-rel-root-grad)" />
      <text x="300" y="27" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="#ffffff">
        1. ดูคำนามข้างหน้า (Antecedent)
      </text>

      {/* Branch Paths */}
      <path d="M 300 44 L 300 55 M 82 55 L 523 55 M 82 55 L 82 67 M 228 55 L 228 67 M 378 55 L 378 67 M 523 55 L 523 67" fill="none" stroke="var(--border)" strokeWidth="2.2" strokeLinecap="round" />

      {/* 4 Decision Columns */}
      {cols.map((col) => (
        <g key={col.title}>
          <rect x={col.x} y="68" width={col.w} height="172" rx="15" fill="var(--glass-soft-bg)" stroke={col.pal.stroke} strokeWidth="1.5" />
          <rect x={col.x + 10} y="78" width={col.w - 20} height="22" rx="11" fill={col.pal.solid} />
          <text x={col.x + col.w / 2} y="89" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="#ffffff">
            {col.title}
          </text>

          {col.items.map((it, idx) => {
            const iy = 109 + idx * 41;
            return (
              <g key={it.cond}>
                <rect x={col.x + 9} y={iy} width={col.w - 18} height="35" rx="10" fill={col.pal.tint} stroke={col.pal.stroke} strokeWidth="0.9" />
                <text x={col.x + col.w / 2} y={iy + 11} textAnchor="middle" dominantBaseline="central" fontSize="9.8" fill="var(--text-sub)">
                  {it.cond}
                </text>
                <rect x={col.x + col.w / 2 - 38} y={iy + 18} width="76" height="14" rx="7" fill={col.pal.solid} />
                <text x={col.x + col.w / 2} y={iy + 25} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
                  {it.ans}
                </text>
              </g>
            );
          })}
        </g>
      ))}

      {/* Bottom Preposition Rule & Hotel Example */}
      <rect x="14" y="251" width="572" height="51" rx="14" fill={PAL.emerald.tint} stroke={PAL.emerald.stroke} strokeWidth="1.4" />
      <rect x="26" y="259" width="136" height="18" rx="9" fill={PAL.emerald.solid} />
      <text x="94" y="268" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
        Preposition + Rel
      </text>
      <text x="174" y="268" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--text)">
        ✓ in/at/for + which  •  ✓ to/with + whom
      </text>
      <text x="458" y="268" dominantBaseline="central" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        ✕ in that / to who
      </text>
      <text x="300" y="288" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text-sub)">
        The hotel in which we stayed (= where)   vs   The hotel which we visited (visit ขาดกรรม → ห้าม where!)
      </text>
    </>
  );
}

function RelCommaSvg() {
  const reductions = [
    {
      pill: '1. ACTIVE (ทำเอง)',
      before: 'the boy who sits / is sitting',
      after: 'V-ing',
      ex: 'the boy sitting here',
      pal: PAL.sky,
    },
    {
      pill: '2. PASSIVE (ถูกทำ)',
      before: 'which was built in 1932',
      after: 'V3',
      ex: 'the bridge built in 1932',
      pal: PAL.indigo,
    },
    {
      pill: '3. FIRST / LAST / ONLY',
      before: 'the first man who walked',
      after: 'to + V1',
      ex: 'the first man to walk',
      pal: PAL.emerald,
    },
  ];

  return (
    <>
      {/* 3 Comma Gate Cards */}
      <rect x="16" y="12" width="178" height="136" rx="15" fill={PAL.emerald.tint} stroke={PAL.emerald.stroke} strokeWidth="1.4" />
      <rect x="28" y="22" width="154" height="22" rx="11" fill={PAL.emerald.solid} />
      <text x="105" y="33" textAnchor="middle" dominantBaseline="central" fontSize="10.6" fontWeight="700" fill="#ffffff">
        Defining (ไม่มีคอมมา)
      </text>
      <text x="105" y="59" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text)">
        ข้อมูลจำเป็น (ชี้เฉพาะ)
      </text>
      <rect x="26" y="72" width="158" height="20" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.emerald.stroke} strokeWidth="1" />
      <text x="105" y="82" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="700" fill="var(--success)">
        ✓ ใช้ that แทนได้
      </text>
      <rect x="26" y="96" width="158" height="20" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.emerald.stroke} strokeWidth="1" />
      <text x="105" y="106" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="700" fill="var(--success)">
        ✓ ละตัวเชื่อม (กรรม) ได้
      </text>
      <text x="105" y="131" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
        The book (that) I read was great.
      </text>

      <rect x="206" y="12" width="192" height="136" rx="15" fill={PAL.rose.tint} stroke={PAL.rose.stroke} strokeWidth="1.5" />
      <rect x="218" y="22" width="168" height="22" rx="11" fill={PAL.rose.solid} />
      <text x="302" y="33" textAnchor="middle" dominantBaseline="central" fontSize="10.6" fontWeight="700" fill="#ffffff">
        Non-defining ( , ... , )
      </text>
      <text x="302" y="59" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text)">
        ข้อมูลเสริม (ชื่อเฉพาะ / my+N)
      </text>
      <rect x="216" y="72" width="172" height="20" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.rose.stroke} strokeWidth="1" />
      <text x="302" y="82" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        ✕ ห้ามใช้ “, that” เด็ดขาด!
      </text>
      <rect x="216" y="96" width="172" height="20" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.rose.stroke} strokeWidth="1" />
      <text x="302" y="106" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        ✕ ห้ามละตัวเชื่อม (กรรม)
      </text>
      <text x="302" y="131" textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-sub)">
        My car, which I bought, is fast.
      </text>

      <rect x="410" y="12" width="174" height="136" rx="15" fill={PAL.indigo.tint} stroke={PAL.indigo.stroke} strokeWidth="1.4" />
      <rect x="422" y="22" width="150" height="22" rx="11" fill={PAL.indigo.solid} />
      <text x="497" y="33" textAnchor="middle" dominantBaseline="central" fontSize="10.6" fontWeight="700" fill="#ffffff">
        Sentential “, which”
      </text>
      <text x="497" y="59" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text)">
        ขยายทั้งประโยคข้างหน้า
      </text>
      <rect x="426" y="72" width="142" height="24" rx="12" fill={PAL.indigo.solid} />
      <text x="497" y="84" textAnchor="middle" dominantBaseline="central" fontSize="10.8" fontWeight="700" fill="#ffffff">
        , which + V เอกพจน์
      </text>
      <text x="497" y="110" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--danger)">
        ✕ ห้ามใช้ what หรือ that
      </text>
      <text x="497" y="131" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fill="var(--text-sub)">
        ..., which surprised everyone.
      </text>

      {/* Rule Ribbon */}
      <rect x="16" y="156" width="568" height="26" rx="13" fill={PAL.amber.tint} stroke={PAL.amber.stroke} strokeWidth="1.2" />
      <text x="300" y="169" textAnchor="middle" dominantBaseline="central" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Comma Gate: เจอคอมมา ( , ) หรือบุพบท → ตัด that ทิ้งทันที!  •  ..., two of whom (ห้าม two of them!)
      </text>

      {/* Reduction Section Label */}
      <text x="300" y="197" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill="var(--text-sub)">
        3 สูตรลดรูป Relative Clause (เมื่อประโยคมี Main Verb อยู่แล้ว & ตัวเชื่อมเป็นประธาน)
      </text>

      {/* 3 Reduction Cards */}
      {reductions.map((r, idx) => {
        const rx = 16 + idx * 193;
        return (
          <g key={r.pill}>
            <rect x={rx} y="210" width="182" height="92" rx="14" fill="var(--glass-soft-bg)" stroke={r.pal.stroke} strokeWidth="1.4" />
            <rect x={rx + 18} y="219" width="146" height="19" rx="9.5" fill={r.pal.solid} />
            <text x={rx + 91} y="228.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
              {r.pill}
            </text>
            <text x={rx + 91} y="250" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fill="var(--text-muted)">
              {r.before}
            </text>
            <rect x={rx + 46} y="260" width="90" height="20" rx="10" fill={r.pal.tintHi} stroke={r.pal.stroke} strokeWidth="1.1" />
            <text x={rx + 91} y="270" textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="800" fill="var(--text)">
              → {r.after}
            </text>
            <text x={rx + 91} y="291" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--text-sub)">
              {r.ex}
            </text>
          </g>
        );
      })}
    </>
  );
}

function RelConnectorsSvg() {
  return (
    <>
      {/* Left Side: Conjunction + Clause (S + V) */}
      <rect x="16" y="14" width="272" height="178" rx="16" fill={PAL.sky.tint} stroke={PAL.sky.stroke} strokeWidth="1.5" />
      <rect x="30" y="26" width="244" height="26" rx="13" fill={PAL.sky.solid} />
      <text x="152" y="39" textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="700" fill="#ffffff">
        Conjunction + Clause (S + V)
      </text>

      <rect x="28" y="62" width="248" height="38" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.sky.stroke} strokeWidth="1" />
      <text x="38" y="74" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--primary)">
        ขัดแย้ง (แม้ว่า):
      </text>
      <text x="38" y="90" dominantBaseline="central" fontSize="11" fontWeight="700" fill="var(--text)">
        although • even though • though • while
      </text>

      <rect x="28" y="106" width="248" height="38" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.sky.stroke} strokeWidth="1" />
      <text x="38" y="118" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--primary)">
        สาเหตุ (เพราะว่า):
      </text>
      <text x="38" y="134" dominantBaseline="central" fontSize="11" fontWeight="700" fill="var(--text)">
        because • since • as • now that
      </text>

      <text x="152" y="158" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text-sub)">
        Although it rained, we went out.
      </text>
      <rect x="36" y="168" width="232" height="18" rx="9" fill={PAL.rose.tintHi} stroke={PAL.rose.stroke} strokeWidth="1" />
      <text x="152" y="177" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        ✕ ห้ามใช้ Although ... but ... ซ้อนกัน!
      </text>

      {/* Right Side: Preposition + Noun / V-ing */}
      <rect x="312" y="14" width="272" height="178" rx="16" fill={PAL.amber.tint} stroke={PAL.amber.stroke} strokeWidth="1.5" />
      <rect x="326" y="26" width="244" height="26" rx="13" fill={PAL.amber.solid} />
      <text x="448" y="39" textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="700" fill="#ffffff">
        Preposition + Noun / V-ing
      </text>

      <rect x="324" y="62" width="248" height="38" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.amber.stroke} strokeWidth="1" />
      <text x="334" y="74" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--warning)">
        ขัดแย้ง (ทั้งๆ ที่):
      </text>
      <text x="334" y="90" dominantBaseline="central" fontSize="11.2" fontWeight="700" fill="var(--text)">
        despite • in spite of
      </text>

      <rect x="324" y="106" width="248" height="38" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.amber.stroke} strokeWidth="1" />
      <text x="334" y="118" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--warning)">
        สาเหตุ (เนื่องจาก):
      </text>
      <text x="334" y="134" dominantBaseline="central" fontSize="11" fontWeight="700" fill="var(--text)">
        because of • due to • owing to
      </text>

      <text x="448" y="158" textAnchor="middle" dominantBaseline="central" fontSize="10.2" fontWeight="600" fill="var(--text-sub)">
        Despite being exhausted / because of fog.
      </text>
      <rect x="332" y="168" width="232" height="18" rx="9" fill={PAL.rose.tintHi} stroke={PAL.rose.stroke} strokeWidth="1" />
      <text x="448" y="177" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        ✕ ห้ามเขียน “Despite of” เด็ดขาด!
      </text>

      {/* Center VS Circle */}
      <circle cx="300" cy="103" r="17" fill={PAL.indigo.solid} stroke="#ffffff" strokeWidth="2.5" />
      <text x="300" y="103" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="800" fill="#ffffff">
        VS
      </text>

      {/* Bridge Tip */}
      <rect x="16" y="200" width="568" height="27" rx="13.5" fill={PAL.emerald.tint} stroke={PAL.emerald.stroke} strokeWidth="1.2" />
      <text x="300" y="213.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--text)">
        ตามด้วย S + V หลัง Despite / In spite of → เติม “the fact that” (Despite the fact that it rained...)
      </text>

      {/* Bottom Transitions Card */}
      <rect x="16" y="235" width="568" height="69" rx="15" fill={PAL.indigo.tint} stroke={PAL.indigo.stroke} strokeWidth="1.4" />
      <rect x="28" y="242" width="214" height="18" rx="9" fill={PAL.indigo.solid} />
      <text x="135" y="251" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="#ffffff">
        Transitions ข้ามประโยค ( . / ; _____, )
      </text>
      <text x="252" y="251" dominantBaseline="central" fontSize="9.9" fontWeight="600" fill="var(--danger)">
        ✕ ห้าม “, however,” คั่นประโยคเต็มโดยไม่มี . หรือ ;
      </text>

      <rect x="28" y="265" width="176" height="32" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.indigo.stroke} strokeWidth="1" />
      <text x="116" y="275" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fontWeight="700" fill="var(--primary)">
        ขัดแย้ง
      </text>
      <text x="116" y="288" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--text)">
        ; however, / nevertheless,
      </text>

      <rect x="212" y="265" width="176" height="32" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.indigo.stroke} strokeWidth="1" />
      <text x="300" y="275" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fontWeight="700" fill="var(--primary)">
        ผลลัพธ์
      </text>
      <text x="300" y="288" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--text)">
        ; therefore, / consequently,
      </text>

      <rect x="396" y="265" width="176" height="32" rx="10" fill="var(--glass-soft-bg)" stroke={PAL.indigo.stroke} strokeWidth="1" />
      <text x="484" y="275" textAnchor="middle" dominantBaseline="central" fontSize="9.8" fontWeight="700" fill="var(--primary)">
        เพิ่มเติม
      </text>
      <text x="484" y="288" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--text)">
        ; moreover, / furthermore,
      </text>
    </>
  );
}

function RelativeInfographic({ accent }) {
  const [tab, setTab] = useState('flow');
  return (
    <InfographicFrame
      accent={accent}
      title="แผนภาพ Relative Clauses & Connectors"
      subtitle="ผังเลือกตัวเชื่อม • ด่าน Comma & ลดรูป • แยก Clause vs Noun Phrase"
      tabs={REL_TABS}
      activeTab={tab}
      onTabChange={setTab}
      viewBox="0 0 600 312"
      ariaLabel={
        tab === 'flow'
          ? 'ผังตัดสินใจเลือก Relative Pronoun และ Relative Adverb who whom whose which that where when why พร้อมกฎ Preposition'
          : tab === 'comma'
            ? 'เปรียบเทียบ Defining และ Non-defining Relative Clause ด่านคอมมา Sentential which และสูตรลดรูป V-ing V3 to V1'
            : 'เปรียบเทียบคำเชื่อม although because ตามด้วย S+V กับ despite because of ตามด้วย Noun หรือ V-ing และ Transitions'
      }
      callouts={[
        '1 ประโยค = 1 Main Verb ต่อ 1 ตัวเชื่อม',
        'Preposition + which / whom (ห้าม in that / to who)',
        'Despite + N/V-ing (ไม่มี of!)  ≠  In spite of',
      ]}
    >
      {tab === 'flow' && <RelFlowSvg />}
      {tab === 'comma' && <RelCommaSvg />}
      {tab === 'connectors' && <RelConnectorsSvg />}
    </InfographicFrame>
  );
}

export const ENGLISH_INFOGRAPHICS = {
  'eng-tense': TenseInfographic,
  'eng-passive': PassiveInfographic,
  'eng-cond': ConditionalsInfographic,
  'eng-rel': RelativeInfographic,
};
