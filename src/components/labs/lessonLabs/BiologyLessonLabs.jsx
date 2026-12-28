import React, { useMemo, useState } from 'react';

const safeNum = (v, fallback = 0) => (Number.isFinite(v) ? v : fallback);
const clamp = (v, min, max) => Math.max(min, Math.min(max, safeNum(v, min)));

const BASE_COLORS = {
  A: '#ec4899',
  T: '#f59e0b',
  G: '#3b82f6',
  C: '#10b981',
  U: '#8b5cf6',
};

const COMP_RNA = { A: 'U', U: 'A', G: 'C', C: 'G' };

const CODON_TABLE = {
  AUG: 'Met', UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu',
  UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser', UAU: 'Tyr', UAC: 'Tyr',
  UAA: 'STOP', UAG: 'STOP', UGA: 'STOP', UGU: 'Cys', UGC: 'Cys', UGG: 'Trp',
  CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu', CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln', CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg',
  AUU: 'Ile', AUC: 'Ile', AUA: 'Ile', ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
  AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys', AGU: 'Ser', AGC: 'Ser', AGA: 'Arg', AGG: 'Arg',
  GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val', GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu', GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly',
};

function anticodonOf(codon) {
  if (!codon || codon.length !== 3) return '---';
  return codon.split('').map((b) => COMP_RNA[b] || '?').join('');
}

// ============================================================================
// 1. bd-1: กฎของชาร์กาฟฟ์ & โครงสร้าง DNA
// ============================================================================
function Bd1Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [pctA, setPctA] = useState(22);
  const [bpCount, setBpCount] = useState(1000);

  const a = clamp(pctA, 10, 40);
  const t = a;
  const g = 50 - a;
  const c = g;
  const atPct = a + t;
  const gcPct = g + c;
  const totalNt = bpCount * 2;
  const pairsAT = Math.round(bpCount * (atPct / 100));
  const pairsGC = Math.max(0, bpCount - pairsAT);
  const totalH = pairsAT * 2 + pairsGC * 3;
  const stability = clamp((gcPct - 20) / 60, 0, 1);
  const tmLabel = gcPct >= 62 ? 'สูงมาก' : gcPct >= 46 ? 'ปานกลาง' : 'ค่อนข้างต่ำ';

  // Build 5 illustrative rungs matching GC proportion
  const gcRungs = Math.round((gcPct / 100) * 5);
  const ladderPairs = [0, 1, 2, 3, 4].map((i) => {
    const isGC = i < gcRungs;
    return isGC
      ? { l: i % 2 === 0 ? 'G' : 'C', r: i % 2 === 0 ? 'C' : 'G', h: 3 }
      : { l: i % 2 === 0 ? 'A' : 'T', r: i % 2 === 0 ? 'T' : 'A', h: 2 };
  });

  const barScale = 1.65; // max 40% -> 66px

  return (
    <div>
      <h4 className="lab-title">เครื่องคิดเลขกฎชาร์กาฟฟ์ &amp; เสถียรภาพพันธะ H</h4>
      <p className="lab-desc">ปรับร้อยละเบส A เพื่อดูคู่สม %T, %G, %C จำนวนพันธะไฮโดรเจน และความทนความร้อน (Tm)</p>

      <div className="lab-pill-group">
        {[100, 500, 1000].map((bp) => (
          <button
            key={bp}
            type="button"
            className={`lab-pill ${bpCount === bp ? 'active' : ''}`}
            onClick={() => setBpCount(bp)}
          >
            {bp.toLocaleString()} bp ({(bp * 2).toLocaleString()} nt)
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ร้อยละเบสอะดีนีน (%A)</span>
          <span style={{ color: ac }}>{a}% (A=T, G=C={g}%)</span>
        </div>
        <input
          type="range"
          min="10"
          max="40"
          step="1"
          value={a}
          onChange={(e) => setPctA(Number(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bd1-tm-grad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>

          {/* Left panel: Chargaff Base Bars */}
          <text x={14} y={16} fontSize="10" fontWeight="700" fill="var(--text)">สัดส่วนเบสใน DNA สายคู่</text>
          {[
            { base: 'A', pct: a, x: 18, note: '2 วง' },
            { base: 'T', pct: t, x: 60, note: '1 วง' },
            { base: 'G', pct: g, x: 108, note: '2 วง' },
            { base: 'C', pct: c, x: 150, note: '1 วง' },
          ].map((item) => {
            const h = Math.max(6, item.pct * barScale);
            const y = 112 - h;
            return (
              <g key={item.base}>
                <rect x={item.x} y={42} width={28} height={70} rx={6} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1" />
                <rect x={item.x} y={y} width={28} height={h} rx={6} fill={BASE_COLORS[item.base]} className="svg-bar" />
                <text x={item.x + 14} y={y - 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">
                  {item.pct}%
                </text>
                <text x={item.x + 14} y={124} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={BASE_COLORS[item.base]}>
                  {item.base}
                </text>
                <text x={item.x + 14} y={134} textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
                  {item.note}
                </text>
              </g>
            );
          })}

          {/* H-bond symbols between A=T and G≡C */}
          <text x={53} y={96} textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--text-sub)">=</text>
          <text x={53} y={108} textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--text-muted)">2H</text>
          <text x={143} y={96} textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--text-sub)">≡</text>
          <text x={143} y={108} textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--text-muted)">3H</text>

          {/* Purine / Pyrimidine 50:50 bar */}
          <rect x={18} y={145} width={80} height={18} rx={6} fill={ac} />
          <rect x={100} y={145} width={80} height={18} rx={6} fill="#6366f1" />
          <text x={58} y={157} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">Purine A+G 50%</text>
          <text x={140} y={157} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">Pyrim. T+C 50%</text>

          {/* Divider */}
          <line x1={192} y1={14} x2={192} y2={164} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Right panel: DNA H-bond Ladder & Tm meter */}
          <text x={204} y={16} fontSize="10" fontWeight="700" fill="var(--text)">พันธะ H (5 คู่ตัวอย่าง)</text>
          <text x={215} y={32} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text-muted)">5′ (−)</text>
          <text x={287} y={32} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text-muted)">3′ (−)</text>
          <line x1={215} y1={37} x2={215} y2={146} stroke="var(--text-sub)" strokeWidth="3" strokeLinecap="round" />
          <line x1={287} y1={37} x2={287} y2={146} stroke="var(--text-sub)" strokeWidth="3" strokeLinecap="round" />

          {ladderPairs.map((pair, idx) => {
            const py = 50 + idx * 22;
            const ys = pair.h === 3 ? [py - 4, py, py + 4] : [py - 2.5, py + 2.5];
            return (
              <g key={idx}>
                {ys.map((hy, hi) => (
                  <line
                    key={hi}
                    x1={232}
                    y1={hy}
                    x2={270}
                    y2={hy}
                    stroke={pair.h === 3 ? '#3b82f6' : '#f59e0b'}
                    strokeWidth="1.6"
                    strokeDasharray="3 2"
                  />
                ))}
                <circle cx={215} cy={py} r={9} fill={BASE_COLORS[pair.l]} className="svg-spring" />
                <text x={215} y={py + 3.2} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">{pair.l}</text>
                <circle cx={287} cy={py} r={9} fill={BASE_COLORS[pair.r]} className="svg-spring" />
                <text x={287} y={py + 3.2} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">{pair.r}</text>
              </g>
            );
          })}
          <text x={215} y={160} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text-muted)">3′ (−)</text>
          <text x={287} y={160} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text-muted)">5′ (−)</text>

          {/* Melting stability meter */}
          <text x={327} y={28} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">Tm</text>
          <rect x={317} y={35} width={20} height={96} rx={10} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.2" />
          <rect
            x={320}
            y={38 + (1 - stability) * 90}
            width={14}
            height={Math.max(8, stability * 90)}
            rx={7}
            fill="url(#bd1-tm-grad)"
            className="svg-bar"
          />
          <text x={327} y={145} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={gcPct >= 55 ? '#ef4444' : 'var(--text)'}>
            GC {gcPct}%
          </text>
          <text x={327} y={158} textAnchor="middle" fontSize="7.5" fill="var(--text-sub)">
            {tmLabel}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนคู่เบส A–T / G–C ({totalNt.toLocaleString()} nt)</div>
          <div className="lab-readout-v" style={{ color: ac }}>
            {pairsAT.toLocaleString()} / {pairsGC.toLocaleString()} คู่
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">พันธะไฮโดรเจนรวม (2AT + 3GC)</div>
          <div className="lab-readout-v" style={{ color: '#3b82f6' }}>
            {totalH.toLocaleString()} พันธะ
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรจำแม่นยำ:</strong> ประจุลบของ DNA มาจาก<strong>หมู่ฟอสเฟตบนแกนน้ำตาล–ฟอสเฟต</strong> (ไม่ใช่ไอออนอิสระ PO₄³⁻) • หากเทียบการทดลองไอโซโทป: <strong>¹⁸O เป็นไอโซโทปหนักที่เสถียร (ไม่ใช่กัมมันตรังสี)</strong> ต่างจาก ³²P/³⁵S ของ Hershey–Chase ที่เป็นกัมมันตรังสี
      </div>
    </div>
  );
}

// ============================================================================
// 2. bd-2: DNA Replication — Leading vs Lagging
// ============================================================================
const REP_STEPS = [
  {
    id: 1,
    pill: 'Helicase',
    title: 'ขั้น 1: Helicase สลายพันธะ H เปิดเกลียวคู่',
    detail: 'Topoisomerase คลายแรงบิดด้านหน้า • Helicase เปิดง่าม Replication fork เป็น 2 สายแม่แบบสวนทิศ',
    color: '#f59e0b',
  },
  {
    id: 2,
    pill: 'Primase',
    title: 'ขั้น 2: Primase สร้าง RNA Primer',
    detail: 'Leading ใช้ Primer เพียง 1 อัน • Lagging ใช้หลายอันเพื่อจัดหาปลาย 3′-OH ให้เริ่มต่อสาย',
    color: '#8b5cf6',
  },
  {
    id: 3,
    pill: "DNA Pol III (5'→3')",
    title: "ขั้น 3: DNA Pol III สร้างสายใหม่ 5′→3′ ทั้งสองสาย!",
    detail: 'Leading สร้างต่อเนื่องเข้าหาง่าม • Lagging สร้างสวนทิศเป็นท่อน Okazaki fragments (แต่ยังเป็น 5′→3′ เหมือนกัน)',
    color: '#10b981',
  },
  {
    id: 4,
    pill: 'DNA Ligase',
    title: 'ขั้น 4: DNA Ligase เชื่อมท่อน Okazaki',
    detail: 'หลังแทนที่ Primer ด้วย DNA แล้ว Ligase สร้างพันธะฟอสโฟไดเอสเทอร์เชื่อมท่อนให้สมบูรณ์',
    color: '#ec4899',
  },
];

function Bd2Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [step, setStep] = useState(3);
  const info = REP_STEPS[clamp(step - 1, 0, 3)];
  const forkX = 110 + step * 35; // 145..250
  const showPrimer = step >= 2;
  const showPoly = step >= 3;
  const showLigase = step >= 4;

  return (
    <div>
      <h4 className="lab-title">เครื่องจำลองง่ามจำลอง DNA (Leading vs Lagging)</h4>
      <p className="lab-desc">เลือกเอนไซม์หรือเลื่อนขั้น เพื่อดูว่าทั้งสองสายสร้างในทิศ 5′→3′ เหมือนกันอย่างไร</p>

      <div className="lab-pill-group">
        {REP_STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`lab-pill ${step === s.id ? 'active' : ''}`}
            onClick={() => setStep(s.id)}
          >
            {s.id}. {s.pill}
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ลำดับขั้นตอน Replication Fork</span>
          <span style={{ color: info.color }}>ขั้น {step}/4</span>
        </div>
        <input
          type="range"
          min="1"
          max="4"
          step="1"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="bd2-arr-green" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#10b981" />
            </marker>
            <marker id="bd2-arr-blue" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#3b82f6" />
            </marker>
          </defs>

          {/* Direction of fork opening */}
          <text x={285} y={18} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">ทิศเปิดง่าม →</text>

          {/* Double helix parent ahead of fork */}
          <line x1={forkX + 26} y1={83} x2={342} y2={83} stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <line x1={forkX + 26} y1={95} x2={342} y2={95} stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => {
            const rx = forkX + 34 + i * 16;
            if (rx > 338) return null;
            return <line key={i} x1={rx} y1={83} x2={rx} y2={95} stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="2 2" />;
          })}

          {/* Upper template strand (3' left -> 5' fork) */}
          <path
            d={`M 22 44 L ${forkX - 18} 44 Q ${forkX + 8} 44 ${forkX + 26} 83`}
            fill="none"
            stroke="#64748b"
            strokeWidth="4"
            strokeLinecap="round"
            className="svg-smooth"
          />
          <text x={14} y={47} fontSize="8.5" fontWeight="800" fill="var(--text)">3′</text>
          <text x={346} y={85} fontSize="8.5" fontWeight="800" fill="var(--text)">5′</text>

          {/* Lower template strand (5' left -> 3' fork) */}
          <path
            d={`M 22 134 L ${forkX - 18} 134 Q ${forkX + 8} 134 ${forkX + 26} 95`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="4"
            strokeLinecap="round"
            className="svg-smooth"
          />
          <text x={14} y={137} fontSize="8.5" fontWeight="800" fill="var(--text)">5′</text>
          <text x={346} y={98} fontSize="8.5" fontWeight="800" fill="var(--text)">3′</text>

          {/* Helicase wedge */}
          <g transform={`translate(${forkX + 16}, 89)`} className="svg-spring">
            <polygon points="-14,-16 14,0 -14,16" fill="#f59e0b" opacity="0.92" />
            <text x={-4} y={3} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#ffffff">Hel</text>
          </g>

          {/* LEADING STRAND (top inner, 5' -> 3' toward fork) */}
          <text x={28} y={31} fontSize="8.5" fontWeight="700" fill="#10b981">Leading Strand (สร้างต่อเนื่อง 5′→3′ เข้าหาง่าม)</text>
          {showPrimer && (
            <rect
              x={28}
              y={53}
              width={showLigase ? 1 : 24}
              height={7}
              rx={3.5}
              fill={showLigase ? '#10b981' : '#8b5cf6'}
              opacity={showLigase ? 0 : 1}
              className="svg-smooth"
            />
          )}
          {showPoly && (
            <>
              <line
                x1={showLigase ? 28 : 54}
                y1={56.5}
                x2={forkX - 18}
                y2={56.5}
                stroke="#10b981"
                strokeWidth="5.5"
                strokeLinecap="round"
                markerEnd="url(#bd2-arr-green)"
                className="svg-smooth"
              />
              <text x={26} y={71} fontSize="8" fontWeight="800" fill="#10b981">5′</text>
              <text x={forkX - 16} y={71} textAnchor="middle" fontSize="8" fontWeight="800" fill="#10b981">3′</text>
              <g transform={`translate(${forkX - 24}, 56.5)`} className="svg-spring">
                <circle cx={0} cy={0} r={8.5} fill="#059669" />
                <text x={0} y={2.5} textAnchor="middle" fontSize="5.8" fontWeight="800" fill="#ffffff">Pol</text>
              </g>
            </>
          )}

          {/* LAGGING STRAND (bottom inner, Okazaki fragments 5' -> 3' away from fork) */}
          <text x={28} y={156} fontSize="8.5" fontWeight="700" fill="#3b82f6">Lagging Strand (ท่อน Okazaki — แต่ยัง 5′→3′ สวนง่าม!)</text>
          {[
            { start: 82, end: 30 },
            { start: 148, end: 94 },
            { start: 214, end: 160 },
          ].map((frag, idx) => {
            if (frag.start > forkX - 12 && idx === 2 && step < 3) return null;
            const fragStart = Math.min(frag.start, forkX - 20);
            const fragEnd = frag.end;
            if (fragStart - fragEnd < 20) return null;
            return (
              <g key={idx}>
                {showPrimer && !showLigase && (
                  <rect x={fragStart - 16} y={118} width={16} height={7} rx={3} fill="#8b5cf6" className="svg-smooth" />
                )}
                {showPoly && (
                  <line
                    x1={showLigase ? fragStart : fragStart - 16}
                    y1={121.5}
                    x2={fragEnd + 4}
                    y2={121.5}
                    stroke="#3b82f6"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    markerEnd="url(#bd2-arr-blue)"
                    className="svg-smooth"
                  />
                )}
                {showPoly && (
                  <>
                    <text x={fragStart} y={112} textAnchor="middle" fontSize="7" fontWeight="800" fill="#3b82f6">5′</text>
                    <text x={fragEnd + 4} y={112} textAnchor="middle" fontSize="7" fontWeight="800" fill="#3b82f6">3′</text>
                  </>
                )}
              </g>
            );
          })}

          {/* Ligase seals gaps */}
          {showLigase && [88, 154].map((lx, i) => (
            <g key={i} transform={`translate(${lx}, 121.5)`} className="svg-spring">
              <line x1={-7} y1={0} x2={7} y2={0} stroke={ac} strokeWidth="6" strokeLinecap="round" />
              <circle cx={0} cy={-11} r={7.5} fill={ac} />
              <text x={0} y={-8.5} textAnchor="middle" fontSize="5.4" fontWeight="800" fill="#ffffff">Lig</text>
            </g>
          ))}

          {/* Legend */}
          <g transform="translate(18, 165)">
            <rect x={0} y={-6} width={10} height={5} rx={2} fill="#8b5cf6" />
            <text x={14} y={-1} fontSize="7.5" fill="var(--text-sub)">RNA Primer</text>
            <rect x={76} y={-6} width={10} height={5} rx={2} fill="#10b981" />
            <text x={90} y={-1} fontSize="7.5" fill="var(--text-sub)">Leading</text>
            <rect x={140} y={-6} width={10} height={5} rx={2} fill="#3b82f6" />
            <text x={154} y={-1} fontSize="7.5" fill="var(--text-sub)">Okazaki (Lagging)</text>
            <rect x={242} y={-6} width={10} height={5} rx={2} fill={ac} />
            <text x={256} y={-1} fontSize="7.5" fill="var(--text-sub)">Ligase เชื่อม</text>
          </g>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k" style={{ color: info.color }}>{info.title}</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', fontWeight: 600 }}>{info.detail}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กับดักข้อสอบ:</strong> ห้ามตอบว่า Lagging strand สร้างในทิศ 3′→5′! เอนไซม์ <strong>DNA Polymerase สร้างทุกสายในทิศ 5′→3′ เสมอ</strong> (อ่านสายแม่แบบ 3′→5′) และจำลองแบบกึ่งอนุรักษ์ (Meselson–Stahl: รุ่น n ≥ 1 มีสายผสม ¹⁵N/¹⁴N คงที่ 2 โมเลกุล)
      </div>
    </div>
  );
}

// ============================================================================
// 3. bd-3: Transcription & Eukaryotic RNA Splicing
// ============================================================================
function Bd3Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [cutI1, setCutI1] = useState(false);
  const [cutI2, setCutI2] = useState(false);
  const [hasCap, setHasCap] = useState(true);
  const [hasPolyA, setHasPolyA] = useState(true);

  const lenExons = 120 + 90 + 93; // 303 nt matching biology.js bd-3 worked example!
  const matureLen = lenExons + (cutI1 ? 0 : 300) + (cutI2 ? 0 : 250);
  const codons = Math.floor(matureLen / 3);
  const maxAA = cutI1 && cutI2 ? Math.max(0, codons - 1) : null;
  const ready = cutI1 && cutI2 && hasCap && hasPolyA;

  // Dynamic segment layout inside SVG (centered around x = 158 inside nucleus x = 10..306)
  const segments = [
    { key: 'E1', label: 'Exon 1', nt: 120, w: 40, isIntron: false, cut: false, color: '#10b981' },
    { key: 'I1', label: 'Intron 1', nt: 300, w: 48, isIntron: true, cut: cutI1, color: '#f59e0b' },
    { key: 'E2', label: 'Exon 2', nt: 90, w: 34, isIntron: false, cut: false, color: '#3b82f6' },
    { key: 'I2', label: 'Intron 2', nt: 250, w: 44, isIntron: true, cut: cutI2, color: '#f97316' },
    { key: 'E3', label: 'Exon 3', nt: 93, w: 36, isIntron: false, cut: false, color: '#ec4899' },
  ];

  const totalActiveW = segments.reduce((sum, s) => sum + (s.cut ? 0 : s.w + 3), -3);
  const startX = 158 - totalActiveW / 2;
  let cursorX = startX;
  const positioned = segments.map((s) => {
    const x = cursorX;
    if (!s.cut) cursorX += s.w + 3;
    return { ...s, x };
  });

  const handleToggle = (key) => {
    if (key === 'I1') setCutI1((v) => !v);
    if (key === 'I2') setCutI2((v) => !v);
  };

  return (
    <div>
      <h4 className="lab-title">ห้องตัดต่อ RNA Splicing (pre-mRNA → Mature mRNA)</h4>
      <p className="lab-desc">แตะที่แท่ง Intron ในภาพหรือปุ่มด้านล่างเพื่อตัดทิ้ง พร้อมเติม 5′ Cap และ 3′ Poly-A tail</p>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${cutI1 ? 'active' : ''}`} onClick={() => setCutI1((v) => !v)}>
          {cutI1 ? '✓ ตัด Intron 1 แล้ว' : '✂ ตัด Intron 1 (300 nt)'}
        </button>
        <button type="button" className={`lab-pill ${cutI2 ? 'active' : ''}`} onClick={() => setCutI2((v) => !v)}>
          {cutI2 ? '✓ ตัด Intron 2 แล้ว' : '✂ ตัด Intron 2 (250 nt)'}
        </button>
        <button type="button" className={`lab-pill ${hasCap ? 'active' : ''}`} onClick={() => setHasCap((v) => !v)}>
          {hasCap ? '✓' : '+'} 5′ Cap
        </button>
        <button type="button" className={`lab-pill ${hasPolyA ? 'active' : ''}`} onClick={() => setHasPolyA((v) => !v)}>
          {hasPolyA ? '✓' : '+'} 3′ Poly-A
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Nucleus box */}
          <rect
            x={10}
            y={14}
            width={296}
            height={146}
            rx={18}
            fill="var(--glass-soft-bg)"
            stroke={ready ? '#10b981' : 'var(--border)'}
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />
          <text x={22} y={32} fontSize="9.5" fontWeight="700" fill="var(--text-sub)">นิวเคลียส (RNA Processing)</text>

          {/* Nuclear pore opening */}
          <rect x={300} y={70} width={14} height={42} rx={3} fill="var(--bg-elev)" />
          <text x={333} y={62} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">ไซโท-</text>
          <text x={333} y={72} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">พลาซึม</text>
          <text x={333} y={120} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={ready ? '#10b981' : 'var(--text-muted)'}>
            {ready ? 'ออกได้!' : 'รอตัดต่อ'}
          </text>

          {/* Export arrow */}
          <line
            x1={296}
            y1={91}
            x2={342}
            y2={91}
            stroke={ready ? '#10b981' : 'var(--text-muted)'}
            strokeWidth={ready ? '3.5' : '1.8'}
            strokeDasharray={ready ? 'none' : '4 3'}
            className="svg-smooth"
          />
          {ready && <polygon points="348,91 338,85 338,97" fill="#10b981" className="svg-spring" />}

          {/* Backbone line under active RNA */}
          <line x1={startX - 8} y1={91} x2={startX + totalActiveW + 8} y2={91} stroke="var(--text-muted)" strokeWidth="2.5" className="svg-smooth" />

          {/* 5' Cap */}
          <g style={{ transform: `translate(${startX - 18}px, 91px)` }} opacity={hasCap ? 1 : 0.28} className="svg-smooth">
            <rect x={-13} y={-14} width={26} height={28} rx={8} fill={hasCap ? '#eab308' : 'var(--glass-soft-bg)'} stroke={hasCap ? '#ca8a04' : 'var(--border)'} strokeWidth="1.2" />
            <text x={0} y={-2} textAnchor="middle" fontSize="7" fontWeight="800" fill={hasCap ? '#ffffff' : 'var(--text-muted)'}>5′</text>
            <text x={0} y={8} textAnchor="middle" fontSize="6.8" fontWeight="800" fill={hasCap ? '#ffffff' : 'var(--text-muted)'}>Cap</text>
          </g>

          {/* 3' Poly-A tail */}
          <g style={{ transform: `translate(${startX + totalActiveW + 20}px, 91px)` }} opacity={hasPolyA ? 1 : 0.28} className="svg-smooth">
            <rect x={-16} y={-11} width={32} height={22} rx={7} fill={hasPolyA ? '#06b6d4' : 'var(--glass-soft-bg)'} stroke={hasPolyA ? '#0891b2' : 'var(--border)'} strokeWidth="1.2" />
            <text x={0} y={3} textAnchor="middle" fontSize="6.8" fontWeight="800" fill={hasPolyA ? '#ffffff' : 'var(--text-muted)'}>AAA…</text>
          </g>

          {/* Exons & Introns */}
          {positioned.map((s) => (
            <g
              key={s.key}
              style={{
                cursor: s.isIntron ? 'pointer' : 'default',
                transform: `translate(${s.x}px, ${s.cut ? 46 : 91}px) scale(${s.cut ? 0.55 : 1})`,
              }}
              opacity={s.cut ? 0.24 : 1}
              onClick={() => s.isIntron && handleToggle(s.key)}
              className="svg-smooth"
            >
              <rect
                x={0}
                y={-18}
                width={s.w}
                height={36}
                rx={s.isIntron ? 10 : 8}
                fill={s.color}
                stroke={s.isIntron ? '#ffffff' : 'none'}
                strokeDasharray={s.isIntron ? '3 2' : 'none'}
                strokeWidth={s.isIntron ? 1.4 : 0}
              />
              <text x={s.w / 2} y={-2} textAnchor="middle" fontSize="7.3" fontWeight="800" fill="#ffffff">{s.label}</text>
              <text x={s.w / 2} y={10} textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#ffffff">{s.nt} nt</text>
              {s.isIntron && !s.cut && (
                <text x={s.w / 2} y={29} textAnchor="middle" fontSize="6.6" fontWeight="700" fill="var(--text-muted)">แตะตัดทิ้ง</text>
              )}
            </g>
          ))}

          {/* Status badge */}
          <text x={158} y={145} textAnchor="middle" fontSize="9" fontWeight="700" fill={ready ? '#10b981' : ac}>
            {ready
              ? 'Mature mRNA สมบูรณ์! พร้อมออกไปแปลรหัสที่ไรโบโซม'
              : `สถานะ: pre-mRNA (ความยาว ${matureLen} เบส — ต้องตัด Intron & เติม Cap/Poly-A)`}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ความยาว mRNA (ไม่รวม Cap/Tail)</div>
          <div className="lab-readout-v" style={{ color: ready ? '#10b981' : ac }}>
            {matureLen} เบส ({codons} โคดอน)
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">กรดอะมิโนสูงสุด (หัก Stop 1 ตัว)</div>
          <div className="lab-readout-v">
            {maxAA !== null ? `${maxAA} กรดอะมิโน` : 'ยังแปลรหัสไม่ได้'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริคจำ:</strong> <strong>Exon = Export</strong> (เก็บไว้ส่งออกแปลรหัส) • <strong>Intron = In</strong> (ตัดทิ้งในนิวเคลียส) • ส่วนโพรคาริโอตไม่มี Intron จึงเกิด Transcription และ Translation พร้อมกันได้เลย!
      </div>
    </div>
  );
}

// ============================================================================
// 4. bd-4: Translation Ribosome & Gene Mutation Types
// ============================================================================
const MUT_TARGETS = {
  UGU: {
    baseAA: 'Cys',
    silent: { label: 'UGC', pos: 2, desc: 'แทน U→C ตำแหน่ง 3: UGU→UGC ยังได้ Cys เดิม' },
    missense: { label: 'UGG', pos: 2, desc: 'แทน U→G ตำแหน่ง 3: UGU→UGG เปลี่ยน Cys เป็น Trp' },
    nonsense: { label: 'UGA', pos: 2, desc: 'แทน U→A ตำแหน่ง 3: UGU→UGA กลายเป็น STOP ก่อนกำหนด!' },
    insert: { seq: 'UCGUGGCUAA', pos: 1, desc: 'แทรกเบส C (+1) → กรอบการอ่านเลื่อนหมดทุกโคดอนหลังจุดกลาย!' },
    delete: { seq: 'UUGGCUAA', pos: 1, desc: 'ลบเบส G (−1) → กรอบการอ่านเลื่อนทั้งหมด!' },
  },
  UAC: {
    baseAA: 'Tyr',
    silent: { label: 'UAU', pos: 2, desc: 'แทน C→U ตำแหน่ง 3: UAC→UAU ยังได้ Tyr เดิม' },
    missense: { label: 'CAC', pos: 0, desc: 'แทน U→C ตำแหน่ง 1: UAC→CAC เปลี่ยน Tyr เป็น His' },
    nonsense: { label: 'UAA', pos: 2, desc: 'แทน C→A ตำแหน่ง 3: UAC→UAA กลายเป็น STOP ก่อนกำหนด!' },
    insert: { seq: 'UCACGGCUAA', pos: 1, desc: 'แทรกเบส C (+1) → กรอบการอ่านเลื่อนหมด!' },
    delete: { seq: 'UCGGCUAA', pos: 1, desc: 'ลบเบส A (−1) → กรอบการอ่านเลื่อนทั้งหมด!' },
  },
  GAA: {
    baseAA: 'Glu',
    silent: { label: 'GAG', pos: 2, desc: 'แทน A→G ตำแหน่ง 3: GAA→GAG ยังได้ Glu เดิม' },
    missense: { label: 'GUA', pos: 1, desc: 'แทน A→U ตำแหน่ง 2: GAA→GUA (Glu→Val เหมือนโรคเม็ดเลือดแดงรูปเคียว!)' },
    nonsense: { label: 'UAA', pos: 0, desc: 'แทน G→U ตำแหน่ง 1: GAA→UAA กลายเป็น STOP ก่อนกำหนด!' },
    insert: { seq: 'GCAAGGCUAA', pos: 1, desc: 'แทรกเบส C (+1) → กรอบการอ่านเลื่อนหมด!' },
    delete: { seq: 'AAGGCUAA', pos: 0, desc: 'ลบเบส G (−1) → กรอบการอ่านเลื่อนทั้งหมด!' },
  },
};

const MUT_MODES = [
  { id: 'normal', label: 'ปกติ', color: '#10b981' },
  { id: 'silent', label: 'Silent', color: '#06b6d4' },
  { id: 'missense', label: 'Missense', color: '#f59e0b' },
  { id: 'nonsense', label: 'Nonsense', color: '#ef4444' },
  { id: 'insert', label: 'Insert (+1)', color: '#8b5cf6' },
  { id: 'delete', label: 'Delete (−1)', color: '#ec4899' },
];

function Bd4Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [target, setTarget] = useState('GAA');
  const [mut, setMut] = useState('missense');

  const cfg = MUT_TARGETS[target];
  const mutInfo = MUT_MODES.find((m) => m.id === mut) || MUT_MODES[0];

  const { tailSeq, desc, resultType, changeIdx } = useMemo(() => {
    if (mut === 'normal') {
      return { tailSeq: `${target}GGCUAA`, desc: `โคดอนปกติ ${target} แปลได้ ${cfg.baseAA}`, resultType: 'ปกติ (Wild-type)', changeIdx: -1 };
    }
    if (mut === 'insert' || mut === 'delete') {
      return {
        tailSeq: cfg[mut].seq,
        desc: cfg[mut].desc,
        resultType: 'Frameshift Mutation',
        changeIdx: cfg[mut].pos,
      };
    }
    return {
      tailSeq: `${cfg[mut].label}GGCUAA`,
      desc: cfg[mut].desc,
      resultType: mut === 'silent' ? 'Silent Mutation' : mut === 'missense' ? 'Missense Mutation' : 'Nonsense Mutation (Stop)',
      changeIdx: cfg[mut].pos,
    };
  }, [target, mut, cfg]);

  const fullMrna = `AUG${tailSeq}`;
  const codons = [];
  let stopped = false;
  for (let i = 0; i + 2 < fullMrna.length; i += 3) {
    const c = fullMrna.slice(i, i + 3);
    const aa = CODON_TABLE[c] || '?';
    codons.push({ codon: c, aa, stopped });
    if (aa === 'STOP') stopped = true;
  }

  const aSite = codons[1] || { codon: '---', aa: '?', stopped: false };
  const isStop = aSite.aa === 'STOP';
  const normalChain = ['Met', cfg.baseAA, 'Gly'];
  const builtAA = codons.filter((c) => !c.stopped && c.aa !== 'STOP').map((c) => c.aa);

  return (
    <div>
      <h4 className="lab-title">ไรโบโซม &amp; ตัวเทียบมิวเทชัน (Silent / Missense / Nonsense / Frameshift)</h4>
      <p className="lab-desc">เลือกโคดอนเป้าหมายแล้วสลับชนิดการกลายพันธุ์ ดูการจับคู่ tRNA และการเปลี่ยนกรดอะมิโนทันที</p>

      <div className="lab-pill-group" style={{ marginBottom: 6 }}>
        {Object.keys(MUT_TARGETS).map((cd) => (
          <button
            key={cd}
            type="button"
            className={`lab-pill ${target === cd ? 'active' : ''}`}
            onClick={() => setTarget(cd)}
          >
            {cd} ({MUT_TARGETS[cd].baseAA})
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        {MUT_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`lab-pill ${mut === m.id ? 'active' : ''}`}
            style={mut === m.id ? { background: m.color } : undefined}
            onClick={() => setMut(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Ribosome large & small subunits */}
          <rect x={82} y={14} width={196} height={96} rx={36} fill="var(--glass-soft-bg)" stroke={mutInfo.color} strokeWidth="2" opacity="0.92" className="svg-smooth" />
          <text x={180} y={28} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">ไรโบโซม (E / P / A Sites)</text>

          {/* Site labels */}
          <rect x={95} y={36} width={44} height={60} rx={10} fill="none" stroke="var(--border)" strokeDasharray="3 2" />
          <text x={117} y={48} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">E</text>

          <rect x={148} y={36} width={54} height={60} rx={10} fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.2" />
          <text x={175} y={48} textAnchor="middle" fontSize="8" fontWeight="800" fill="#10b981">P (Met)</text>

          <rect x={212} y={36} width={54} height={60} rx={10} fill={isStop ? 'rgba(239,68,68,0.14)' : 'rgba(236,72,153,0.12)'} stroke={isStop ? '#ef4444' : mutInfo.color} strokeWidth="1.4" />
          <text x={239} y={48} textAnchor="middle" fontSize="8" fontWeight="800" fill={isStop ? '#ef4444' : mutInfo.color}>A</text>

          {/* tRNA in P site */}
          <g transform="translate(175, 76)">
            <rect x={-16} y={-20} width={32} height={30} rx={6} fill="#10b981" />
            <text x={0} y={-7} textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">Met</text>
            <text x={0} y={5} textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#ffffff">UAC</text>
          </g>

          {/* tRNA or Release Factor in A site */}
          <g key={`${target}-${mut}`} transform="translate(239, 76)" className="svg-spring">
            {isStop ? (
              <>
                <polygon points="-20,-18 20,-18 14,12 -14,12" fill="#ef4444" />
                <text x={0} y={-4} textAnchor="middle" fontSize="7" fontWeight="800" fill="#ffffff">Release</text>
                <text x={0} y={6} textAnchor="middle" fontSize="7" fontWeight="800" fill="#ffffff">Factor</text>
              </>
            ) : (
              <>
                <rect x={-18} y={-20} width={36} height={30} rx={6} fill={mutInfo.color} />
                <text x={0} y={-7} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">{aSite.aa}</text>
                <text x={0} y={5} textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#ffffff">{anticodonOf(aSite.codon)}</text>
              </>
            )}
          </g>

          {/* mRNA tape */}
          <rect x={16} y={102} width={328} height={24} rx={8} fill="var(--bg-elev)" stroke="var(--border)" strokeWidth="1.4" />
          <text x={24} y={118} fontSize="8" fontWeight="800" fill="var(--text-muted)">5′</text>
          <text x={336} y={118} textAnchor="end" fontSize="8" fontWeight="800" fill="var(--text-muted)">3′</text>

          {codons.slice(0, 4).map((c, idx) => {
            const cx = 42 + idx * 72;
            const isTargetSlot = idx === 1;
            const isMutatedAfter = (mut === 'insert' || mut === 'delete') && idx >= 1;
            return (
              <g key={idx}>
                <rect
                  x={cx}
                  y={104}
                  width={62}
                  height={20}
                  rx={6}
                  fill={
                    c.aa === 'STOP'
                      ? '#ef4444'
                      : isTargetSlot || isMutatedAfter
                      ? mutInfo.color
                      : idx === 0
                      ? '#10b981'
                      : 'var(--glass-soft-bg)'
                  }
                  opacity={c.stopped ? 0.35 : 1}
                />
                <text
                  x={cx + 31}
                  y={117}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="monospace"
                  fill={c.aa === 'STOP' || isTargetSlot || isMutatedAfter || idx === 0 ? '#ffffff' : 'var(--text)'}
                >
                  {c.codon}
                </text>
                {isTargetSlot && changeIdx >= 0 && (
                  <circle cx={cx + 18 + changeIdx * 13} cy={130} r={2.5} fill={mutInfo.color} />
                )}
              </g>
            );
          })}

          {/* Polypeptide chain comparison */}
          <text x={18} y={145} fontSize="8" fontWeight="700" fill="var(--text-sub)">เดิม:</text>
          <text x={44} y={145} fontSize="8.5" fontWeight="700" fill="var(--text-muted)">
            {normalChain.join(' – ')}
          </text>
          <text x={18} y={163} fontSize="8" fontWeight="700" fill={mutInfo.color}>ใหม่:</text>
          {builtAA.map((aa, i) => {
            const changed = normalChain[i] !== aa;
            return (
              <g key={i} transform={`translate(${54 + i * 58}, 159)`}>
                <rect x={-22} y={-9} width={44} height={17} rx={8} fill={changed ? mutInfo.color : '#10b981'} />
                <text x={0} y={3} textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">{aa}</text>
              </g>
            );
          })}
          {isStop && (
            <text x={54 + builtAA.length * 58} y={162} fontSize="8.5" fontWeight="800" fill="#ef4444">■ หยุด!</text>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ชนิดมิวเทชัน</div>
          <div className="lab-readout-v" style={{ color: mutInfo.color }}>{resultType}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">tRNA Anticodon ช่อง A</div>
          <div className="lab-readout-v" style={{ color: isStop ? '#ef4444' : ac }}>
            {isStop ? 'ไม่มี (Release Factor)' : `3′-${anticodonOf(aSite.codon)}-5′`}
          </div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ผลกระทบต่อโปรตีน</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', fontWeight: 600 }}>{desc}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำให้แม่น:</strong> Stop Codon (<strong>UAA, UAG, UGA</strong>) ไม่มี tRNA เข้าจับและ<strong>ห้ามนับเป็นกรดอะมิโน</strong> • การเพิ่ม/ลบเบสที่ไม่ใช่พหุคูณของ 3 ทำให้เกิด <strong>Frameshift</strong> รุนแรงกว่าการแทนที่เบสเดี่ยวมาก
      </div>
    </div>
  );
}

// ============================================================================
// 5. bg-1: Test Cross Detective (P_ × pp)
// ============================================================================
function Bg1Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [hiddenMode, setHiddenMode] = useState(true);
  const [secretParent, setSecretParent] = useState(() => (Math.random() < 0.5 ? 'PP' : 'Pp'));
  const [domCount, setDomCount] = useState(0);
  const [recCount, setRecCount] = useState(0);
  const [guess, setGuess] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const actualParent = secretParent;
  const total = domCount + recCount;
  const domPct = total > 0 ? (domCount / total) * 100 : 0;
  const recPct = total > 0 ? (recCount / total) * 100 : 0;
  const isSolved = !hiddenMode || revealed;

  const runCross = (batch = 20) => {
    let d = 0;
    let r = 0;
    for (let i = 0; i < batch; i++) {
      if (actualParent === 'PP') d += 1;
      else if (Math.random() < 0.5) d += 1;
      else r += 1;
    }
    setDomCount((v) => v + d);
    setRecCount((v) => v + r);
  };

  const resetCase = (nextParent) => {
    setSecretParent(nextParent || (Math.random() < 0.5 ? 'PP' : 'Pp'));
    setDomCount(0);
    setRecCount(0);
    setGuess(null);
    setRevealed(false);
  };

  return (
    <div>
      <h4 className="lab-title">นักสืบ Test Cross (P_ × pp)</h4>
      <p className="lab-desc">ผสมทดสอบกับตัวด้อยแท้ (pp) แล้วสังเกตสัดส่วนลูกเพื่อทายว่าพ่อแม่ลักษณะเด่นเป็น PP หรือ Pp!</p>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${hiddenMode ? 'active' : ''}`}
          onClick={() => {
            setHiddenMode(true);
            resetCase();
          }}
        >
          สุ่มปริศนา (ซ่อน)
        </button>
        <button
          type="button"
          className={`lab-pill ${!hiddenMode && actualParent === 'PP' ? 'active' : ''}`}
          onClick={() => {
            setHiddenMode(false);
            resetCase('PP');
          }}
        >
          กำหนด PP × pp
        </button>
        <button
          type="button"
          className={`lab-pill ${!hiddenMode && actualParent === 'Pp' ? 'active' : ''}`}
          onClick={() => {
            setHiddenMode(false);
            resetCase('Pp');
          }}
        >
          กำหนด Pp × pp
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Parents */}
          <g transform="translate(88, 36)">
            <rect x={-52} y={-22} width={104} height={44} rx={12} fill={isSolved ? ac : '#6366f1'} className="svg-smooth" />
            <text x={0} y={-3} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
              {isSolved ? actualParent : 'P_ (?)'}
            </text>
            <text x={0} y={13} textAnchor="middle" fontSize="8" fontWeight="700" fill="#ffffff">ดอกม่วง (ไม่ทราบ?)</text>
          </g>
          <text x={180} y={42} textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--text-sub)">×</text>
          <g transform="translate(272, 36)">
            <rect x={-52} y={-22} width={104} height={44} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="1.6" />
            <text x={0} y={-3} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--text)">pp</text>
            <text x={0} y={13} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-sub)">ดอกขาว (ตัวทดสอบ)</text>
          </g>

          {/* Offspring bars */}
          <text x={18} y={84} fontSize="9.5" fontWeight="700" fill="var(--text)">
            รุ่นลูกสะสม (รวม {total} ต้น)
          </text>
          <text x={342} y={84} textAnchor="end" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">
            เส้นประ = 50% (อัตราส่วน 1:1)
          </text>

          {/* 50% guide line */}
          <line x1={188} y1={92} x2={188} y2={150} stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* Dominant bar */}
          <text x={18} y={110} fontSize="9" fontWeight="700" fill={ac}>เด่น P_</text>
          <rect x={76} y={96} width={224} height={20} rx={7} fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect x={76} y={96} width={clamp((domPct / 100) * 224, 0, 224)} height={20} rx={7} fill={ac} className="svg-bar" />
          <text x={306} y={110} fontSize="9" fontWeight="800" fill="var(--text)">{domCount} ({domPct.toFixed(0)}%)</text>

          {/* Recessive bar */}
          <text x={18} y={142} fontSize="9" fontWeight="700" fill="var(--text-sub)">ด้อย pp</text>
          <rect x={76} y={128} width={224} height={20} rx={7} fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect x={76} y={128} width={clamp((recPct / 100) * 224, 0, 224)} height={20} rx={7} fill="#f59e0b" className="svg-bar" />
          <text x={306} y={142} fontSize="9" fontWeight="800" fill="var(--text)">{recCount} ({recPct.toFixed(0)}%)</text>

          {/* Deduction line */}
          <text x={180} y={166} textAnchor="middle" fontSize="9" fontWeight="700" fill={recCount > 0 ? '#f59e0b' : total > 0 ? '#10b981' : 'var(--text-muted)'}>
            {total === 0
              ? 'กด “ผสมทดสอบ!” เพื่อสร้างรุ่นลูก'
              : recCount > 0
              ? 'พบดอกขาว (pp)! สรุปได้ทันทีว่าพ่อแม่ต้องมีแอลลีลด้อย p → Pp!'
              : 'ยังเป็นเด่น 100% — ลองผสมเพิ่มเพื่อให้มั่นใจว่าเป็น PP'}
          </text>
        </svg>
      </div>

      <div className="lab-pill-group">
        <button type="button" className="btn btn-primary btn-sm" onClick={() => runCross(20)}>
          ผสมทดสอบ! (+20 ต้น)
        </button>
        {hiddenMode && total > 0 && (
          <>
            <button
              type="button"
              className={`lab-pill ${guess === 'PP' ? 'active' : ''}`}
              onClick={() => { setGuess('PP'); setRevealed(true); }}
            >
              ทาย: PP
            </button>
            <button
              type="button"
              className={`lab-pill ${guess === 'Pp' ? 'active' : ''}`}
              onClick={() => { setGuess('Pp'); setRevealed(true); }}
            >
              ทาย: Pp
            </button>
          </>
        )}
        <button type="button" className="btn btn-soft btn-sm" onClick={() => resetCase(hiddenMode ? undefined : actualParent)}>
          {hiddenMode ? 'สุ่มข้อใหม่' : 'ล้างจำนวนลูก'}
        </button>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราส่วนเด่น : ด้อย</div>
          <div className="lab-readout-v" style={{ color: ac }}>
            {total === 0 ? '—' : recCount === 0 ? 'เด่น 100%' : `${(domCount / Math.max(1, recCount)).toFixed(2)} : 1`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เฉลย / ผลทาย</div>
          <div className="lab-readout-v" style={{ color: guess ? (guess === actualParent ? '#10b981' : '#ef4444') : 'var(--text)' }}>
            {isSolved
              ? guess
                ? `${guess === actualParent ? 'ถูก!' : 'พลาด!'} ที่จริงคือ ${actualParent}`
                : actualParent
              : 'ซ่อนอยู่'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>หลัก Test Cross:</strong> ผสมกับตัวด้อยแท้เสมอ — <strong>เด่น 100% → PP</strong> | <strong>เด่น : ด้อย = 1 : 1 → Pp</strong> (ถ้า 2 ลักษณะ Dihybrid Test Cross: AaBb × aabb ได้ 1:1:1:1)
      </div>
    </div>
  );
}

// ============================================================================
// 6. bg-2: ส่วนขยายเมนเดล 4 รูปแบบ
// ============================================================================
const EXT_PATTERNS = {
  incomplete: {
    pill: 'Incomplete 1:2:1',
    title: 'ข่มไม่สมบูรณ์ (ดอกบานเย็น: RW × RW)',
    bars: [
      { label: 'แดง', sub: 'RR (1)', count: 1, color: '#ef4444' },
      { label: 'ชมพู', sub: 'RW (2)', count: 2, color: '#ec4899' },
      { label: 'ขาว', sub: 'WW (1)', count: 1, color: '#cbd5e1', textDark: true },
    ],
    total: 4,
    formula: 'F₂ = 1 แดง : 2 ชมพู : 1 ขาว',
    note: 'พันทาง (RW) แสดงสีผสมกึ่งกลาง ทำให้อัตราส่วนฟีโนไทป์ตรงกับจีโนไทป์ 1:2:1 พอดี',
  },
  codom: {
    pill: 'Codominance AB',
    title: 'ข่มร่วม + หลายแอลลีล (หมู่เลือด Iᴬi × Iᴮi)',
    bars: [
      { label: 'A', sub: 'Iᴬi', count: 1, color: '#3b82f6' },
      { label: 'B', sub: 'Iᴮi', count: 1, color: '#f59e0b' },
      { label: 'AB', sub: 'IᴬIᴮ', count: 1, color: '#8b5cf6' },
      { label: 'O', sub: 'ii', count: 1, color: '#10b981' },
    ],
    total: 4,
    formula: 'IᴬIᴮ แสดงทั้งแอนติเจน A และ B พร้อมกัน!',
    note: 'ABO มี 3 แอลลีล (Iᴬ, Iᴮ, i) = 6 จีโนไทป์ 4 ฟีโนไทป์ • พ่อ AB × แม่ O มีลูกได้แค่ A หรือ B อย่างละ 50%',
  },
  epistasis: {
    pill: 'Epistasis 9:3:4',
    title: 'ข่มข้ามคู่แบบด้อย (ลาบราดอร์: BbEe × BbEe)',
    bars: [
      { label: 'ดำ', sub: 'B_E_ (9)', count: 9, color: '#3f3f46' },
      { label: 'น้ำตาล', sub: 'bbE_ (3)', count: 3, color: '#b45309' },
      { label: 'เหลือง', sub: '__ee (4)', count: 4, color: '#eab308' },
    ],
    total: 16,
    formula: 'F₂ = 9 ดำ : 3 น้ำตาล : 4 เหลือง (รวม = 16)',
    note: 'เมื่อมีคู่ยีน ee จะบดบังยีน B ทำให้ไม่สะสมเม็ดสี (เกิดอัตราส่วนดัดแปลงจาก 9:3:3:1 → 9:3:4)',
  },
  polygenic: {
    pill: 'Polygenic Bell Curve',
    title: 'ยีนหลายคู่ (3 คู่ยีน: AaBbCc × AaBbCc)',
    bars: [
      { label: '0', sub: '1/64', count: 1, color: '#fde68a', textDark: true },
      { label: '1', sub: '6/64', count: 6, color: '#fcd34d' },
      { label: '2', sub: '15/64', count: 15, color: '#f59e0b' },
      { label: '3', sub: '20/64', count: 20, color: '#ec4899' },
      { label: '4', sub: '15/64', count: 15, color: '#db2777' },
      { label: '5', sub: '6/64', count: 6, color: '#9d174d' },
      { label: '6', sub: '1/64', count: 1, color: '#831843' },
    ],
    total: 64,
    formula: 'ยิ่งมีแอลลีลเด่นมาก (0→6) ลักษณะยิ่งเข้ม/สูงขึ้น!',
    note: 'เช่น สีผิว ความสูง แปรผันแบบต่อเนื่องเป็นกราฟรูประฆังคว่ำ (Normal distribution) และสิ่งแวดล้อมมีผลร่วม',
  },
};

function Bg2Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [mode, setMode] = useState('epistasis');
  const [selBar, setSelBar] = useState(null);

  const cfg = EXT_PATTERNS[mode];
  const maxCount = Math.max(...cfg.bars.map((b) => b.count), 1);
  const plotW = 304;
  const startX = 28;
  const gap = 8;
  const n = cfg.bars.length;
  const barW = (plotW - gap * (n - 1)) / n;
  const baseY = 132;
  const maxH = 88;

  const bellPath =
    mode === 'polygenic'
      ? cfg.bars
          .map((b, i) => {
            const x = startX + i * (barW + gap) + barW / 2;
            const y = baseY - (b.count / maxCount) * maxH;
            return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
          })
          .join(' ')
      : '';

  return (
    <div>
      <h4 className="lab-title">ตัวสำรวจส่วนขยายพันธุศาสตร์เมนเดล (4 รูปแบบ)</h4>
      <p className="lab-desc">สลับดูฮิสโตแกรมฟีโนไทป์ของข่มไม่สมบูรณ์, ข่มร่วม ABO, ข่มข้ามคู่ และยีนหลายคู่</p>

      <div className="lab-pill-group">
        {Object.entries(EXT_PATTERNS).map(([k, v]) => (
          <button
            key={k}
            type="button"
            className={`lab-pill ${mode === k ? 'active' : ''}`}
            onClick={() => { setMode(k); setSelBar(null); }}
          >
            {v.pill}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <text x={180} y={18} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            {cfg.title}
          </text>

          {/* Baseline */}
          <line x1={22} y1={baseY} x2={338} y2={baseY} stroke="var(--border)" strokeWidth="1.5" />

          {cfg.bars.map((b, i) => {
            const x = startX + i * (barW + gap);
            const h = Math.max(8, (b.count / maxCount) * maxH);
            const y = baseY - h;
            const pct = ((b.count / cfg.total) * 100).toFixed(mode === 'polygenic' ? 1 : 0);
            const isSel = selBar === i;
            return (
              <g
                key={`${mode}-${b.label}`}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelBar(isSel ? null : i)}
              >
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  rx={mode === 'polygenic' ? 6 : 10}
                  fill={b.color}
                  stroke={isSel ? ac : 'var(--border)'}
                  strokeWidth={isSel ? 2.4 : 0.8}
                  className="svg-bar"
                />
                <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize={n > 5 ? '8' : '9'} fontWeight="800" fill="var(--text)">
                  {pct}%
                </text>
                <text x={x + barW / 2} y={baseY + 13} textAnchor="middle" fontSize={n > 5 ? '8.5' : '9.5'} fontWeight="700" fill="var(--text)">
                  {b.label}
                </text>
                <text x={x + barW / 2} y={baseY + 25} textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
                  {b.sub}
                </text>
              </g>
            );
          })}

          {mode === 'polygenic' && (
            <path d={bellPath} fill="none" stroke={ac} strokeWidth="2.2" strokeDasharray="4 2" opacity="0.85" />
          )}

          {mode === 'polygenic' && (
            <text x={180} y={168} textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
              จำนวนแอลลีลเด่น (0 → 6 ตัว) — เส้นประแสดงแนวโน้มระฆังคว่ำ
            </text>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">อัตราส่วน / จุดเด่น</div>
          <div className="lab-readout-v" style={{ color: ac, fontSize: '0.88rem' }}>{cfg.formula}</div>
        </div>
        {selBar !== null && cfg.bars[selBar] && (
          <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
            <div className="lab-readout-k">รายละเอียดแท่งที่เลือก</div>
            <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
              {mode === 'polygenic' ? `แอลลีลเด่น ${cfg.bars[selBar].label} ตัว` : cfg.bars[selBar].label} ({cfg.bars[selBar].sub}) = {cfg.bars[selBar].count}/{cfg.total} ({((cfg.bars[selBar].count / cfg.total) * 100).toFixed(1)}%)
            </div>
          </div>
        )}
      </div>

      <div className="lesson-lab-note">{cfg.note}</div>
    </div>
  );
}

// ============================================================================
// 7. bg-3: Sex-linked vs Sex-influenced vs Sex-limited
// ============================================================================
function Bg3Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [trait, setTrait] = useState('influenced'); // influenced | xlinked | limited
  const [sex, setSex] = useState('M'); // M | F
  const [genoKey, setGenoKey] = useState("B'B");

  const switchTrait = (next) => {
    setTrait(next);
    if (next === 'influenced') setGenoKey("B'B");
    if (next === 'xlinked') setGenoKey(sex === 'M' ? 'XhY' : 'XHXh');
    if (next === 'limited') setGenoKey('Mm');
  };

  const switchSex = (nextSex) => {
    setSex(nextSex);
    if (trait === 'xlinked') {
      if (nextSex === 'M' && genoKey.startsWith('XHX')) setGenoKey('XHY');
      if (nextSex === 'M' && genoKey === 'XhXh') setGenoKey('XhY');
      if (nextSex === 'F' && genoKey === 'XHY') setGenoKey('XHXh');
      if (nextSex === 'F' && genoKey === 'XhY') setGenoKey('XhXh');
    }
  };

  const genoOptions =
    trait === 'influenced'
      ? ["B'B'", "B'B", 'BB']
      : trait === 'xlinked'
      ? sex === 'M'
        ? ['XHY', 'XhY']
        : ['XHXH', 'XHXh', 'XhXh']
      : ['MM', 'Mm', 'mm'];

  const safeGeno = genoOptions.includes(genoKey) ? genoKey : genoOptions[0];

  const getPheno = (t, s, g) => {
    if (t === 'influenced') {
      if (g === "B'B'") return { text: 'ศีรษะล้าน', short: 'ศีรษะล้าน', affected: true, color: '#ef4444' };
      if (g === 'BB') return { text: 'ผมดกปกติ', short: 'ผมดกปกติ', affected: false, color: '#10b981' };
      return s === 'M'
        ? { text: 'ศีรษะล้าน (ฮอร์โมนชายกระตุ้น)', short: 'ศีรษะล้าน (ชาย)', affected: true, color: '#f59e0b' }
        : { text: 'ผมดกปกติ (ไม่ล้าน)', short: 'ผมดกปกติ (หญิง)', affected: false, color: '#10b981' };
    }
    if (t === 'xlinked') {
      if (s === 'M') {
        return g === 'XhY'
          ? { text: 'เป็นฮีโมฟีเลีย (XʰY)', short: 'ฮีโมฟีเลีย', affected: true, color: '#ef4444' }
          : { text: 'เลือดปกติ (XᴴY)', short: 'เลือดปกติ', affected: false, color: '#10b981' };
      }
      if (g === 'XhXh') return { text: 'เป็นฮีโมฟีเลีย (XʰXʰ)', short: 'ฮีโมฟีเลีย', affected: true, color: '#ef4444' };
      if (g === 'XHXh') return { text: 'พาหะ (ไม่แสดงอาการ)', short: 'พาหะ (ไม่ป่วย)', affected: false, color: '#f59e0b' };
      return { text: 'เลือดปกติ (XᴴXᴴ)', short: 'เลือดปกติ', affected: false, color: '#10b981' };
    }
    // sex-limited (milk production)
    if (g === 'mm') return { text: 'ไม่ให้น้ำนม', short: 'ไม่ให้น้ำนม', affected: false, color: '#64748b' };
    return s === 'F'
      ? { text: 'ให้น้ำนมได้ ✓', short: 'ให้น้ำนมได้ ✓', affected: true, color: '#10b981' }
      : { text: 'ไม่แสดงออก (ส่งยีนได้)', short: 'ไม่แสดง (ส่งยีนได้)', affected: false, color: '#64748b' };
  };

  const maleView = getPheno(trait, 'M', trait === 'xlinked' ? (safeGeno.includes('h') ? 'XhY' : 'XHY') : safeGeno);
  const femaleView = getPheno(
    trait,
    'F',
    trait === 'xlinked' ? (safeGeno === 'XhY' ? 'XHXh' : safeGeno === 'XHY' ? 'XHXH' : safeGeno) : safeGeno
  );
  const cur = sex === 'M' ? maleView : femaleView;

  const formatGeno = (g) =>
    g.replace(/XH/g, 'Xᴴ').replace(/Xh/g, 'Xʰ');

  return (
    <div>
      <h4 className="lab-title">ตัวเทียบ Sex-linked vs Sex-influenced vs Sex-limited</h4>
      <p className="lab-desc">สลับเพศและจีโนไทป์ เพื่อเทียบว่าทำไมชายกับหญิงที่มีจีโนไทป์เดียวกันจึงแสดงออกต่างกัน</p>

      <div className="lab-pill-group" style={{ marginBottom: 6 }}>
        <button type="button" className={`lab-pill ${trait === 'influenced' ? 'active' : ''}`} onClick={() => switchTrait('influenced')}>
          ศีรษะล้าน (Sex-influenced)
        </button>
        <button type="button" className={`lab-pill ${trait === 'xlinked' ? 'active' : ''}`} onClick={() => switchTrait('xlinked')}>
          ฮีโมฟีเลีย (X-linked)
        </button>
        <button type="button" className={`lab-pill ${trait === 'limited' ? 'active' : ''}`} onClick={() => switchTrait('limited')}>
          ให้น้ำนม (Sex-limited)
        </button>
      </div>

      <div className="lab-pill-group">
        <button type="button" className={`lab-pill ${sex === 'M' ? 'active' : ''}`} onClick={() => switchSex('M')}>♂ เพศชาย</button>
        <button type="button" className={`lab-pill ${sex === 'F' ? 'active' : ''}`} onClick={() => switchSex('F')}>♀ เพศหญิง</button>
        {genoOptions.map((g) => (
          <button
            key={g}
            type="button"
            className={`lab-pill ${safeGeno === g ? 'active' : ''}`}
            style={safeGeno === g ? { background: '#6366f1' } : undefined}
            onClick={() => setGenoKey(g)}
          >
            {formatGeno(g)}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Left: Chromosome locus diagram */}
          <rect x={12} y={14} width={96} height={147} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x={60} y={30} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--text)">ตำแหน่งยีน</text>
          <text x={60} y={42} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={trait === 'xlinked' ? '#ef4444' : '#3b82f6'}>
            {trait === 'xlinked' ? 'โครโมโซม X' : 'ออโตโซม (คู่ 1–22)'}
          </text>

          {/* Pair of chromosomes */}
          <rect x={38} y={56} width={14} height={82} rx={7} fill="#6366f1" />
          <rect
            x={68}
            y={trait === 'xlinked' && sex === 'M' ? 84 : 56}
            width={14}
            height={trait === 'xlinked' && sex === 'M' ? 54 : 82}
            rx={7}
            fill={trait === 'xlinked' && sex === 'M' ? '#94a3b8' : '#8b5cf6'}
            className="svg-smooth"
          />
          <text x={45} y={151} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text-sub)">
            {trait === 'xlinked' ? 'X' : 'A'}
          </text>
          <text x={75} y={151} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text-sub)">
            {trait === 'xlinked' ? (sex === 'M' ? 'Y' : 'X') : 'A'}
          </text>
          {/* Allele bands */}
          <circle cx={45} cy={78} r={5} fill={cur.color} />
          {!(trait === 'xlinked' && sex === 'M') && (
            <circle cx={75} cy={78} r={5} fill={safeGeno === "B'B" || safeGeno === 'XHXh' || safeGeno === 'Mm' ? '#10b981' : cur.color} />
          )}

          {/* Side-by-side Male vs Female comparison */}
          {[
            { s: 'M', x: 174, label: '♂ ชาย (XY)', data: maleView, gText: trait === 'xlinked' ? (safeGeno.includes('h') ? 'XʰY' : 'XᴴY') : formatGeno(safeGeno) },
            { s: 'F', x: 294, label: '♀ หญิง (XX)', data: femaleView, gText: trait === 'xlinked' ? (safeGeno === 'XhY' ? 'XᴴXʰ' : safeGeno === 'XHY' ? 'XᴴXᴴ' : formatGeno(safeGeno)) : formatGeno(safeGeno) },
          ].map((card) => {
            const isSel = sex === card.s;
            return (
              <g
                key={card.s}
                transform={`translate(${card.x}, 88)`}
                style={{ cursor: 'pointer' }}
                onClick={() => switchSex(card.s)}
              >
                <rect
                  x={-52}
                  y={-72}
                  width={104}
                  height={145}
                  rx={14}
                  fill="var(--glass-soft-bg)"
                  stroke={isSel ? ac : 'var(--border)'}
                  strokeWidth={isSel ? 2.4 : 1.1}
                />
                <text x={0} y={-54} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">{card.label}</text>

                {/* Head / Hair visual */}
                <circle cx={0} cy={-16} r={22} fill="#fcd34d" stroke="#d97706" strokeWidth="1.2" />
                {trait === 'influenced' && !card.data.affected && (
                  <path d="M -22 -18 Q -22 -42 0 -42 Q 22 -42 22 -18 Q 10 -28 0 -26 Q -10 -28 -22 -18 Z" fill="#78350f" opacity="0.88" />
                )}
                {trait === 'influenced' && card.data.affected && (
                  <>
                    <path d="M -22 -18 Q -20 -30 -14 -28 L -14 -16 Z" fill="#78350f" opacity="0.72" />
                    <path d="M 22 -18 Q 20 -30 14 -28 L 14 -16 Z" fill="#78350f" opacity="0.72" />
                  </>
                )}
                {trait === 'xlinked' && (
                  <text x={0} y={-11} textAnchor="middle" fontSize="14" fontWeight="800" fill={card.data.affected ? '#dc2626' : '#059669'}>
                    {card.data.affected ? '!' : '✓'}
                  </text>
                )}
                {trait === 'limited' && (
                  <text x={0} y={-11} textAnchor="middle" fontSize="13" fontWeight="800" fill={card.data.affected ? '#059669' : '#64748b'}>
                    {card.data.affected ? '●' : '—'}
                  </text>
                )}

                <rect x={-32} y={14} width={64} height={20} rx={8} fill={card.data.color} />
                <text x={0} y={27} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">{card.gText}</text>

                <text x={0} y={49} textAnchor="middle" fontSize="7.7" fontWeight="700" fill={card.data.color}>
                  {card.data.short}
                </text>
                <text x={0} y={61} textAnchor="middle" fontSize="6.9" fill="var(--text-muted)">
                  {isSel ? '● กำลังเลือก' : 'แตะเพื่อเลือก'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">เพศ &amp; จีโนไทป์ที่เลือก</div>
          <div className="lab-readout-v" style={{ color: ac }}>
            {sex === 'M' ? 'ชาย' : 'หญิง'} • {formatGeno(safeGeno)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ฟีโนไทป์ที่แสดงออก</div>
          <div className="lab-readout-v" style={{ color: cur.color, fontSize: '0.88rem' }}>{cur.text}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จุดหลอกออกสอบ:</strong> ศีรษะล้านเป็น <strong>Sex-influenced บนออโตโซม</strong> (ไม่ใช่ยีนบน X!) — ในพันทาง <strong>B&apos;B</strong> (หรือ Bb) ชายจะล้านเพราะฮอร์โมนเพศชาย แต่หญิงผมปกติ! พ่อจึงส่งแอลลีลศีรษะล้านให้ลูกชายได้
      </div>
    </div>
  );
}

// ============================================================================
// 8. bg-4: Linked Genes, Crossing Over & Pedigree Mode Eliminator
// ============================================================================
const PEDIGREE_CASES = [
  {
    id: 'ar-only',
    pill: 'ปกติ×ปกติ → ลูกสาวเป็นโรค',
    fatherAff: false,
    motherAff: false,
    childSex: 'F',
    childAff: true,
    modes: {
      AD: { ok: false, why: 'พ่อแม่ aa ไม่มีแอลลีลเด่น' },
      AR: { ok: true, why: 'Aa × Aa → ลูก aa ได้!' },
      XD: { ok: false, why: 'XᵃY × XᵃXᵃ → เด่นไม่ได้' },
      XR: { ok: false, why: 'พ่อ XᴬY ให้ Xᴬ ลูกสาวทุกคน' },
    },
    summary: 'พิสูจน์ว่าเป็น Autosomal Recessive (AR) เท่านั้น!',
  },
  {
    id: 'xd-out',
    pill: 'พ่อเป็นโรค → ลูกชายเป็นโรค',
    fatherAff: true,
    motherAff: false,
    childSex: 'M',
    childAff: true,
    modes: {
      AD: { ok: true, why: 'พ่อ Aa ส่ง A ให้ลูกชายได้' },
      AR: { ok: true, why: 'aa × พาหะ Aa → aa ได้' },
      XD: { ok: false, why: 'พ่อให้ Y, แม่ปกติไม่มี Xᴬ' },
      XR: { ok: true, why: 'แม่พาหะ XᴬXᵃ ให้ Xᵃ ลูกชาย' },
    },
    summary: 'ตัดทิ้งได้เฉพาะ XD เท่านั้น — ห้ามตัด XR!',
  },
  {
    id: 'ad-only',
    pill: 'เป็นโรค×เป็นโรค → ลูกสาวปกติ',
    fatherAff: true,
    motherAff: true,
    childSex: 'F',
    childAff: false,
    modes: {
      AD: { ok: true, why: 'Aa × Aa → ลูกสาว aa ได้!' },
      AR: { ok: false, why: 'aa × aa → ลูกเป็นโรคทุกคน' },
      XD: { ok: false, why: 'พ่อ XᴬY ให้ Xᴬ ลูกสาวทุกคน' },
      XR: { ok: false, why: 'XᵃY × XᵃXᵃ → ปกติไม่ได้' },
    },
    summary: 'พิสูจน์ว่าเป็น Autosomal Dominant (AD) เท่านั้น!',
  },
  {
    id: 'xr-out',
    pill: 'แม่เป็นโรค → ลูกชายปกติ',
    fatherAff: false,
    motherAff: true,
    childSex: 'M',
    childAff: false,
    modes: {
      AD: { ok: true, why: 'แม่ Aa × พ่อ aa → aa ได้' },
      AR: { ok: true, why: 'aa × พาหะ Aa → Aa ได้' },
      XD: { ok: true, why: 'XᴬXᵃ × XᵃY → XᵃY ได้' },
      XR: { ok: false, why: 'แม่ XᵃXᵃ ให้ Xᵃ ลูกชายทุกคน' },
    },
    summary: 'ตัด X-linked Recessive (XR) ทิ้งได้ทันที!',
  },
];

function Bg4Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [caseIdx, setCaseIdx] = useState(1); // Start on critical XD-only nuance!
  const p = PEDIGREE_CASES[caseIdx];
  const modeKeys = ['AD', 'AR', 'XD', 'XR'];

  return (
    <div>
      <h4 className="lab-title">เครื่องตัดช้อยส์พันธุประวัติ (Pedigree Mode Eliminator)</h4>
      <p className="lab-desc">เลือกแผนภาพครอบครัวคลาสสิก 4 แบบ เพื่อดูว่ารูปแบบการถ่ายทอดใด “เป็นไปได้” และใด “ตัดทิ้ง”</p>

      <div className="lab-pill-group">
        {PEDIGREE_CASES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            className={`lab-pill ${caseIdx === idx ? 'active' : ''}`}
            onClick={() => setCaseIdx(idx)}
          >
            {c.pill}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Left: Family Tree */}
          <rect x={10} y={12} width={152} height={150} rx={14} fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x={86} y={28} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-sub)">แผนภาพครอบครัว</text>

          {/* Marriage line */}
          <line x1={62} y1={60} x2={110} y2={60} stroke="var(--text)" strokeWidth="2.2" />
          {/* Descent line */}
          <line x1={86} y1={60} x2={86} y2={108} stroke="var(--text)" strokeWidth="2.2" />

          {/* Father (Square) */}
          <rect
            x={32}
            y={44}
            width={32}
            height={32}
            rx={4}
            fill={p.fatherAff ? ac : 'var(--bg-elev)'}
            stroke={p.fatherAff ? ac : 'var(--text)'}
            strokeWidth="2.2"
            className="svg-smooth"
          />
          <text x={48} y={90} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--text-sub)">
            พ่อ {p.fatherAff ? 'เป็นโรค' : 'ปกติ'}
          </text>

          {/* Mother (Circle) */}
          <circle
            cx={124}
            cy={60}
            r={16}
            fill={p.motherAff ? ac : 'var(--bg-elev)'}
            stroke={p.motherAff ? ac : 'var(--text)'}
            strokeWidth="2.2"
            className="svg-smooth"
          />
          <text x={124} y={90} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--text-sub)">
            แม่ {p.motherAff ? 'เป็นโรค' : 'ปกติ'}
          </text>

          {/* Child */}
          {p.childSex === 'M' ? (
            <rect
              x={70}
              y={108}
              width={32}
              height={32}
              rx={4}
              fill={p.childAff ? ac : 'var(--bg-elev)'}
              stroke={p.childAff ? ac : 'var(--text)'}
              strokeWidth="2.2"
              className="svg-spring"
            />
          ) : (
            <circle
              cx={86}
              cy={124}
              r={16}
              fill={p.childAff ? ac : 'var(--bg-elev)'}
              stroke={p.childAff ? ac : 'var(--text)'}
              strokeWidth="2.2"
              className="svg-spring"
            />
          )}
          <text x={86} y={154} textAnchor="middle" fontSize="8" fontWeight="800" fill={p.childAff ? ac : 'var(--text)'}>
            ลูก{p.childSex === 'M' ? 'ชาย' : 'สาว'} {p.childAff ? 'เป็นโรค' : 'ปกติ'}
          </text>

          {/* Right: 4 Mode Cards */}
          {modeKeys.map((mk, idx) => {
            const m = p.modes[mk];
            const y = 14 + idx * 38;
            return (
              <g key={`${p.id}-${mk}`} transform={`translate(174, ${y})`} className="svg-smooth">
                <rect
                  x={0}
                  y={0}
                  width={176}
                  height={33}
                  rx={10}
                  fill={m.ok ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.14)'}
                  stroke={m.ok ? '#10b981' : '#ef4444'}
                  strokeWidth="1.5"
                />
                <rect x={6} y={6} width={34} height={21} rx={6} fill={m.ok ? '#10b981' : '#ef4444'} />
                <text x={23} y={20} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">{mk}</text>
                <text x={46} y={14} fontSize="8" fontWeight="800" fill={m.ok ? '#10b981' : '#ef4444'}>
                  {m.ok ? '✓ เป็นไปได้' : '✗ ตัดทิ้ง'}
                </text>
                <text x={46} y={26} fontSize="6.9" fontWeight="600" fill="var(--text-sub)">
                  {m.why.slice(0, 32)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ข้อสรุปสำคัญ</div>
          <div className="lab-readout-v" style={{ color: ac, fontSize: '0.88rem' }}>{p.summary}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ระวังจุดหลอก:</strong> พ่อเป็นโรค + แม่ปกติ → ลูกชายเป็นโรค <strong>ตัดทิ้งได้เฉพาะ XD เท่านั้น (ไม่ใช่ XR!)</strong> เพราะแม่ปกติอาจเป็นพาหะ XᴬXᵃ • ส่วน Linked Genes คำนวณแผนที่ยีนจาก <strong>RF(%) = (Recombinant ÷ รวม) × 100</strong> (1% = 1 cM, ไม่เกิน 50%)
      </div>
    </div>
  );
}

// ============================================================================
// 9. bt-1: Recombinant DNA & EcoRI Plasmid Cloner
// ============================================================================
const BT1_STEPS = [
  { id: 1, pill: 'ตัด EcoRI', title: '1. ตัดด้วยเอนไซม์ตัดจำเพาะ EcoRI (G↓AATTC)', desc: 'ใช้กรรไกรโมเลกุลชนิดเดียวกันตัดทั้งพลาสมิดและยีนอินซูลิน ให้ได้ปลายเหนียว 5′-AATT เข้าคู่กัน', color: '#f59e0b' },
  { id: 2, pill: 'จับปลายเหนียว', title: '2. จับคู่ปลายเหนียวด้วยพันธะไฮโดรเจน', desc: 'เบสคู่สม A–T และ G–C ของยีนเป้าหมายจะเข้าจับกับช่องว่างบนพลาสมิดพอดี', color: '#3b82f6' },
  { id: 3, pill: 'DNA Ligase', title: '3. เชื่อมด้วย DNA Ligase', desc: 'กาวโมเลกุลสร้างพันธะฟอสโฟไดเอสเทอร์ปิดวง DNA กลายเป็น Recombinant Plasmid สมบูรณ์', color: '#10b981' },
  { id: 4, pill: 'คัดเลือกแบคทีเรีย', title: '4. ส่งเข้า E. coli & คัดเลือกโคโลนีสีขาว', desc: 'เลี้ยงบนอาหารผสมแอมพิซิลลิน + X-gal → เลือกโคโลนีสีขาว (มี ampᴿ แต่ lacZ ถูกยีนแทรกจนเสียสภาพ)', color: '#ec4899' },
];

function Bt1Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [step, setStep] = useState(1);
  const s = BT1_STEPS[clamp(step - 1, 0, 3)];

  return (
    <div>
      <h4 className="lab-title">ห้องแล็บตัดต่อพลาสมิด (EcoRI G↓AATTC)</h4>
      <p className="lab-desc">กดไล่ทีละขั้น 1→4 เพื่อดูการตัดปลายเหนียว เชื่อมยีนอินซูลิน และคัดเลือกโคโลนีสีขาว</p>

      <div className="lab-pill-group">
        {BT1_STEPS.map((st) => (
          <button
            key={st.id}
            type="button"
            className={`lab-pill ${step === st.id ? 'active' : ''}`}
            style={step === st.id ? { background: st.color } : undefined}
            onClick={() => setStep(st.id)}
          >
            {st.id}. {st.pill}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="bt1-plasmid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {step < 4 ? (
            <>
              {/* Plasmid ring (with opening at top) */}
              <path
                d={step === 1 ? 'M 150 48 A 56 56 0 1 0 210 48' : 'M 148 48 A 56 56 0 1 0 212 48'}
                fill="none"
                stroke="url(#bt1-plasmid)"
                strokeWidth="12"
                strokeLinecap="round"
                className="svg-smooth"
              />
              {/* ori & ampR markers */}
              <rect x={92} y={102} width={38} height={17} rx={6} fill="#06b6d4" />
              <text x={111} y={114} textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">ampᴿ</text>
              <rect x={228} y={102} width={32} height={17} rx={6} fill="#8b5cf6" />
              <text x={244} y={114} textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">ori</text>
              <text x={180} y={112} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">Plasmid</text>
              <text x={180} y={124} textAnchor="middle" fontSize="7.5" fill="var(--text-sub)">(lacZ ที่ตำแหน่งตัด)</text>

              {/* Target gene sliding in */}
              <g
                transform={`translate(180, ${step === 1 ? 18 : step === 2 ? 42 : 47})`}
                className="svg-spring"
              >
                <rect x={-34} y={-9} width={68} height={18} rx={9} fill={step === 3 ? '#10b981' : ac} />
                <text x={0} y={3} textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">ยีนอินซูลิน</text>
                {step < 3 && (
                  <>
                    <text x={-48} y={3} textAnchor="middle" fontSize="7" fontWeight="800" fill={ac}>AATT</text>
                    <text x={48} y={3} textAnchor="middle" fontSize="7" fontWeight="800" fill={ac}>TTAA</text>
                  </>
                )}
              </g>

              {/* EcoRI sticky end callout */}
              {step === 1 && (
                <g transform="translate(180, 152)">
                  <rect x={-136} y={-11} width={272} height={22} rx={8} fill="rgba(245,158,11,0.16)" stroke="#f59e0b" />
                  <text x={0} y={3} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#f59e0b">
                    EcoRI: 5′-G↓AATTC-3′  /  3′-CTTAA↑G-5′ (ปลายเหนียว)
                  </text>
                </g>
              )}

              {/* H-bond dots on step 2 */}
              {step === 2 && (
                <>
                  <line x1={146} y1={42} x2={146} y2={52} stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="2 2" />
                  <line x1={214} y1={42} x2={214} y2={52} stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="2 2" />
                  <text x={180} y={160} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#3b82f6">
                    พันธะไฮโดรเจนช่วยยึดปลายเหนียวไว้ชั่วคราวก่อนเชื่อม
                  </text>
                </>
              )}

              {/* Ligase seal glow on step 3 */}
              {step === 3 && (
                <>
                  <circle cx={146} cy={47} r={7} fill="#10b981" stroke="#ffffff" strokeWidth="1.5" className="svg-spring" />
                  <circle cx={214} cy={47} r={7} fill="#10b981" stroke="#ffffff" strokeWidth="1.5" className="svg-spring" />
                  <text x={180} y={160} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#10b981">
                    DNA Ligase เชื่อมพันธะฟอสโฟไดเอสเทอร์ครบวง!
                  </text>
                </>
              )}
            </>
          ) : (
            /* Step 4: Transformation & Ampicillin + X-gal Selection Plate */
            <>
              {/* E. coli host cell */}
              <g transform="translate(88, 86)">
                <rect x={-58} y={-36} width={116} height={72} rx={36} fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="2.2" />
                <text x={0} y={-18} textAnchor="middle" fontSize="9" fontWeight="800" fill="#10b981">E. coli เจ้าบ้าน</text>
                <circle cx={0} cy={8} r={20} fill="none" stroke="url(#bt1-plasmid)" strokeWidth="6" />
                <path d="M -11 -9 A 20 20 0 0 1 11 -9" fill="none" stroke={ac} strokeWidth="6.5" strokeLinecap="round" />
                <text x={0} y={48} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-sub)">รับ Recombinant Plasmid</text>
              </g>

              <line x1={152} y1={86} x2={192} y2={86} stroke={ac} strokeWidth="2.8" />
              <polygon points="198,86 188,80 188,92" fill={ac} />

              {/* Petri Dish */}
              <g transform="translate(274, 86)">
                <circle cx={0} cy={0} r={58} fill="var(--glass-soft-bg)" stroke="var(--border)" strokeWidth="3" />
                <text x={0} y={-64} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">จาน Amp + X-gal</text>
                {/* Blue colonies (empty plasmid) */}
                <circle cx={-24} cy={-16} r={9} fill="#3b82f6" />
                <circle cx={20} cy={22} r={8} fill="#3b82f6" />
                {/* White colonies (recombinant!) */}
                <circle cx={18} cy={-16} r={10} fill="#ffffff" stroke={ac} strokeWidth="2.2" />
                <circle cx={-18} cy={20} r={10} fill="#ffffff" stroke={ac} strokeWidth="2.2" />
                <text x={0} y={71} textAnchor="middle" fontSize="8" fontWeight="800" fill={ac}>เลือกโคโลนีสีขาว ✓</text>
              </g>
            </>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k" style={{ color: s.color }}>{s.title}</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', fontWeight: 600 }}>{s.desc}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำสลับกันไม่ได้:</strong> <strong>Restriction Enzyme = กรรไกรตัด</strong> (ต้องใช้ชนิดเดียวกันทั้งยีนและพลาสมิด) • <strong>DNA Ligase = กาวเชื่อม</strong> • <strong>Plasmid</strong> พบในแบคทีเรีย (ไม่ใช่ไวรัส)
      </div>
    </div>
  );
}

// ============================================================================
// 10. bt-2: PCR 3-Temperature Thermal Cycler
// ============================================================================
const PCR_STAGES = [
  { id: 1, name: 'Denaturation', temp: '94–95°C', tempNum: 95, color: '#ef4444', bond: 'สลายพันธะไฮโดรเจนแยกสายคู่เป็นสายเดี่ยว 2 เส้น' },
  { id: 2, name: 'Annealing', temp: '50–65°C', tempNum: 55, color: '#3b82f6', bond: 'ไพรเมอร์เข้าจับปลาย 3′ ของสายแม่แบบด้วยพันธะ H' },
  { id: 3, name: 'Extension', temp: '72°C', tempNum: 72, color: '#10b981', bond: 'Taq DNA Pol ต่อ dNTPs สร้างสายใหม่ทิศ 5′→3′' },
];

function Bt2Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [stage, setStage] = useState(2);
  const [cycles, setCycles] = useState(5);

  const info = PCR_STAGES[clamp(stage - 1, 0, 2)];
  const copies = Math.pow(2, clamp(cycles, 1, 10));

  // Exponential curve points (n = 1..10)
  const curvePts = [];
  for (let n = 1; n <= 10; n++) {
    const x = 216 + ((n - 1) / 9) * 126;
    const y = 136 - (Math.pow(2, n) / 1024) * 94;
    curvePts.push({ n, x, y, val: Math.pow(2, n) });
  }
  const curvePath = curvePts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');
  const activePt = curvePts[clamp(cycles - 1, 0, 9)];
  const sepY = stage === 1 ? 24 : stage === 2 ? 22 : 22;

  return (
    <div>
      <h4 className="lab-title">เครื่อง PCR Thermal Cycler (3 อุณหภูมิ &amp; กราฟ 2ⁿ)</h4>
      <p className="lab-desc">สลับขั้นตอนความร้อนและปรับจำนวนรอบ n เพื่อดูพฤติกรรมสาย DNA และจำนวนสำเนา 2ⁿ</p>

      <div className="lab-pill-group">
        {PCR_STAGES.map((st) => (
          <button
            key={st.id}
            type="button"
            className={`lab-pill ${stage === st.id ? 'active' : ''}`}
            style={stage === st.id ? { background: st.color } : undefined}
            onClick={() => setStage(st.id)}
          >
            {st.id}. {st.name} {st.temp}
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>จำนวนรอบ PCR (n)</span>
          <span style={{ color: ac }}>n = {cycles} รอบ → {copies.toLocaleString()} โมเลกุล</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          step="1"
          value={cycles}
          onChange={(e) => setCycles(Number(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Left panel: Molecular reaction */}
          <rect x={10} y={14} width={186} height={146} rx={14} fill="var(--glass-soft-bg)" stroke={info.color} strokeWidth="1.8" />
          <rect x={18} y={22} width={66} height={20} rx={10} fill={info.color} />
          <text x={51} y={35} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">{info.temp}</text>
          <text x={188} y={35} textAnchor="end" fontSize="8.8" fontWeight="700" fill={info.color}>{info.name}</text>

          {/* Upper Template DNA (5' left -> 3' right) */}
          <g transform={`translate(0, ${-sepY})`} className="svg-smooth">
            <line x1={30} y1={96} x2={176} y2={96} stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
            <text x={20} y={99} fontSize="8" fontWeight="800" fill="var(--text)">5′</text>
            <text x={181} y={99} fontSize="8" fontWeight="800" fill="var(--text)">3′</text>
          </g>

          {/* Lower Template DNA (3' left -> 5' right) */}
          <g transform={`translate(0, ${sepY})`} className="svg-smooth">
            <line x1={30} y1={96} x2={176} y2={96} stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
            <text x={20} y={99} fontSize="8" fontWeight="800" fill="var(--text)">3′</text>
            <text x={181} y={99} fontSize="8" fontWeight="800" fill="var(--text)">5′</text>
          </g>

          {/* Stage 1 heat break dashes */}
          {stage === 1 && (
            <text x={103} y={100} textAnchor="middle" fontSize="9" fontWeight="800" fill="#ef4444">
              ⚡ แยกพันธะ H!
            </text>
          )}

          {/* Stage 2 Primers binding 3' ends */}
          {stage >= 2 && (
            <>
              <rect x={144} y={81} width={32} height={7} rx={3} fill="#3b82f6" className="svg-spring" />
              <rect x={30} y={104} width={32} height={7} rx={3} fill="#3b82f6" className="svg-spring" />
              {stage === 2 && (
                <>
                  <text x={160} y={62} textAnchor="middle" fontSize="7" fontWeight="800" fill="#3b82f6">Primer จับ 3′</text>
                  <text x={48} y={131} textAnchor="middle" fontSize="7" fontWeight="800" fill="#3b82f6">Primer จับ 3′</text>
                </>
              )}
            </>
          )}

          {/* Stage 3 Taq Pol extension */}
          {stage === 3 && (
            <>
              <line x1={144} y1={84.5} x2={34} y2={84.5} stroke="#10b981" strokeWidth="5" strokeLinecap="round" className="svg-smooth" />
              <line x1={62} y1={107.5} x2={172} y2={107.5} stroke="#10b981" strokeWidth="5" strokeLinecap="round" className="svg-smooth" />
              <circle cx={42} cy={84.5} r={8.5} fill="#059669" className="svg-spring" />
              <text x={42} y={87} textAnchor="middle" fontSize="5.8" fontWeight="800" fill="#ffffff">Taq</text>
              <circle cx={164} cy={107.5} r={8.5} fill="#059669" className="svg-spring" />
              <text x={164} y={110} textAnchor="middle" fontSize="5.8" fontWeight="800" fill="#ffffff">Taq</text>
            </>
          )}

          {/* Temperature ribbon */}
          {[
            { t: '95°', active: stage === 1, c: '#ef4444', x: 38 },
            { t: '55°', active: stage === 2, c: '#3b82f6', x: 103 },
            { t: '72°', active: stage === 3, c: '#10b981', x: 168 },
          ].map((rb) => (
            <g key={rb.t}>
              <rect x={rb.x - 19} y={136} width={38} height={16} rx={7} fill={rb.active ? rb.c : 'var(--bg-elev)'} stroke={rb.c} strokeWidth="1.2" />
              <text x={rb.x} y={147} textAnchor="middle" fontSize="8" fontWeight="800" fill={rb.active ? '#ffffff' : 'var(--text-sub)'}>{rb.t}</text>
            </g>
          ))}

          {/* Right panel: Exponential 2^n Curve */}
          <text x={280} y={24} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--text)">เพิ่มปริมาณแบบ N = 2ⁿ</text>
          <line x1={216} y1={42} x2={216} y2={136} stroke="var(--border)" strokeWidth="1.5" />
          <line x1={216} y1={136} x2={346} y2={136} stroke="var(--border)" strokeWidth="1.5" />
          <text x={212} y={44} textAnchor="end" fontSize="7" fill="var(--text-muted)">1024</text>
          <text x={212} y={138} textAnchor="end" fontSize="7" fill="var(--text-muted)">0</text>
          <text x={216} y={150} textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">1</text>
          <text x={280} y={150} textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">รอบ n</text>
          <text x={342} y={150} textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">10</text>

          <path d={curvePath} fill="none" stroke={ac} strokeWidth="2.5" strokeLinecap="round" />
          <line x1={activePt.x} y1={activePt.y} x2={activePt.x} y2={136} stroke={ac} strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx={activePt.x} cy={activePt.y} r={5.5} fill={ac} stroke="#ffffff" strokeWidth="1.5" className="svg-spring" />
          <text x={clamp(activePt.x, 238, 326)} y={Math.max(36, activePt.y - 10)} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={ac}>
            {copies.toLocaleString()}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนสำเนา (2^{cycles})</div>
          <div className="lab-readout-v" style={{ color: ac }}>{copies.toLocaleString()} โมเลกุล</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เอนไซม์ทนร้อนหลัก</div>
          <div className="lab-readout-v" style={{ fontSize: '0.88rem' }}>Taq DNA Pol</div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">{info.name} ({info.temp})</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', fontWeight: 600 }}>{info.bond}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>คีย์เวิร์ดออกสอบ:</strong> <strong>Taq DNA Polymerase</strong> สกัดจากแบคทีเรียพุน้ำร้อน <em>Thermus aquaticus</em> จึงทนความร้อน 95°C ในขั้น Denaturation ได้โดยไม่เสียสภาพ (ดูการแยกแถบเจลได้ที่ Lab หลัก <em>Gel Electrophoresis</em> ด้านล่าง)
      </div>
    </div>
  );
}

// ============================================================================
// 11. bt-3: ประยุกต์ DNA & Bioethics
// ============================================================================
const BT3_APPS = {
  insulin: {
    pill: 'อินซูลินมนุษย์',
    category: 'การแพทย์ (GMO)',
    nodes: [
      { title: 'ยีนอินซูลิน', sub: 'DNA มนุษย์', color: '#ec4899' },
      { title: 'E. coli พลาสมิด', sub: 'Recombinant', color: '#3b82f6' },
      { title: 'ฮอร์โมนบริสุทธิ์', sub: 'รักษาเบาหวาน', color: '#10b981' },
    ],
    pros: 'ผลิตได้ปริมาณมาก บริสุทธิ์ ปลอดภัย ลดอาการแพ้เมื่อเทียบกับอินซูลินจากสัตว์',
    ethics: 'ต้องควบคุมมาตรฐานการผลิต และสิทธิ์การเข้าถึงยาราคาเป็นธรรมแก่ผู้ป่วย',
  },
  bt: {
    pill: 'พืช Bt / GMOs',
    category: 'การเกษตร (GMO)',
    nodes: [
      { title: 'ยีนแบคทีเรีย', sub: 'B. thuringiensis', color: '#f59e0b' },
      { title: 'ตัดต่อใส่พืช', sub: 'ข้าวโพด / ฝ้าย', color: '#10b981' },
      { title: 'ต้านทานหนอน', sub: 'ลดสารเคมี', color: '#06b6d4' },
    ],
    pros: 'ลดการใช้ยาฆ่าแมลง เพิ่มผลผลิต เกษตรกรปลอดภัยจากสารเคมีตกค้าง',
    ethics: 'เฝ้าระวังยีนต้านทานแพร่สู่พืชป่า (Superweed) การแพ้โปรตีนใหม่ และสิทธิผู้บริโภคจากฉลาก GMOs',
  },
  crispr: {
    pill: 'CRISPR / ยีนบำบัด',
    category: 'การรักษาโรค',
    nodes: [
      { title: 'ยีนบกพร่อง', sub: 'ในเซลล์ร่างกาย', color: '#ef4444' },
      { title: 'ตัวนำ / CRISPR', sub: 'แก้/ส่งยีนปกติ', color: '#8b5cf6' },
      { title: 'เซลล์ทำงานปกติ', sub: 'ไม่ถ่ายทอดลูก', color: '#10b981' },
    ],
    pros: 'รักษาโรคพันธุกรรมถึงต้นเหตุได้เฉพาะจุดในเซลล์ร่างกาย (Somatic cell gene therapy)',
    ethics: 'ห้ามตัดต่อยีนในเซลล์สืบพันธุ์หรือตัวอ่อน (Germline) เพราะถ่ายทอดถาวรและเสี่ยงออกแบบทารก',
  },
  forensic: {
    pill: 'นิติวิทยาศาสตร์',
    category: 'DNA Fingerprint',
    nodes: [
      { title: 'เก็บตัวอย่าง', sub: 'เลือด / เส้นผม', color: '#6366f1' },
      { title: 'PCR & STR', sub: 'เทียบตำแหน่งซ้ำ', color: '#ec4899' },
      { title: 'ยืนยันตัวตน', sub: 'พ่อ-แม่-ลูก / คดี', color: '#10b981' },
    ],
    pros: 'ระบุตัวบุคคล คดีอาชญากรรม พิสูจน์พ่อ-แม่-ลูก และปราบปรามการลักลอบค้าสัตว์ป่าได้แม่นยำ',
    ethics: 'ต้องคุ้มครองความลับข้อมูลพันธุกรรมส่วนบุคคล ห้ามนำไปเลือกปฏิบัติในการทำงานหรือประกันภัย',
  },
};

function Bt3Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [app, setApp] = useState('insulin');
  const [view, setView] = useState('pros'); // pros | ethics
  const cfg = BT3_APPS[app];

  return (
    <div>
      <h4 className="lab-title">ตัวสำรวจการประยุกต์ DNA &amp; ชีวจริยธรรม</h4>
      <p className="lab-desc">เลือกเทคโนโลยีเพื่อดูขั้นตอนการทำงาน พร้อมสลับเปรียบเทียบประโยชน์กับข้อกังวลทางจริยธรรม</p>

      <div className="lab-pill-group" style={{ marginBottom: 6 }}>
        {Object.entries(BT3_APPS).map(([k, v]) => (
          <button
            key={k}
            type="button"
            className={`lab-pill ${app === k ? 'active' : ''}`}
            onClick={() => setApp(k)}
          >
            {v.pill}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          type="button"
          className={`lab-pill ${view === 'pros' ? 'active' : ''}`}
          style={view === 'pros' ? { background: '#10b981' } : undefined}
          onClick={() => setView('pros')}
        >
          ✓ ข้อดี / ประโยชน์
        </button>
        <button
          type="button"
          className={`lab-pill ${view === 'ethics' ? 'active' : ''}`}
          style={view === 'ethics' ? { background: '#f59e0b' } : undefined}
          onClick={() => setView('ethics')}
        >
          ⚠ ข้อกังวล / ชีวจริยธรรม
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <text x={180} y={20} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={ac}>
            {cfg.pill} — {cfg.category}
          </text>

          {/* 3-step pipeline */}
          {cfg.nodes.map((node, i) => {
            const x = 18 + i * 114;
            return (
              <g key={`${app}-${i}`} transform={`translate(${x}, 36)`} className="svg-spring">
                <rect x={0} y={0} width={96} height={54} rx={13} fill={node.color} />
                <text x={48} y={23} textAnchor="middle" fontSize="9" fontWeight="800" fill="#ffffff">{node.title}</text>
                <text x={48} y={38} textAnchor="middle" fontSize="7.6" fontWeight="600" fill="#ffffff" opacity="0.92">{node.sub}</text>
                {i < 2 && (
                  <>
                    <line x1={96} y1={27} x2={112} y2={27} stroke="var(--text-muted)" strokeWidth="2.4" />
                    <polygon points="114,27 107,22 107,32" fill="var(--text-muted)" />
                  </>
                )}
              </g>
            );
          })}

          {/* Balance card inside SVG */}
          <rect
            x={16}
            y={104}
            width={328}
            height={58}
            rx={14}
            fill={view === 'pros' ? 'rgba(16,185,129,0.14)' : 'rgba(245,158,11,0.14)'}
            stroke={view === 'pros' ? '#10b981' : '#f59e0b'}
            strokeWidth="1.6"
            className="svg-smooth"
          />
          <text x={30} y={124} fontSize="9.2" fontWeight="800" fill={view === 'pros' ? '#10b981' : '#f59e0b'}>
            {view === 'pros' ? '✓ ประโยชน์สำคัญ' : '⚠ ประเด็นชีวจริยธรรม & Biosafety'}
          </text>
          {(() => {
            const txt = view === 'pros' ? cfg.pros : cfg.ethics;
            let cut = txt.lastIndexOf(' ', 56);
            if (cut < 20) cut = txt.indexOf(' ', 32);
            const l1 = txt.length <= 56 ? txt : cut > 0 ? txt.slice(0, cut).trim() : txt.slice(0, 56);
            const l2 = txt.length <= 56 ? '' : cut > 0 ? txt.slice(cut + 1).trim() : txt.slice(56);
            return (
              <>
                <text x={30} y={142} fontSize="8" fontWeight="600" fill="var(--text)">
                  {l1}
                </text>
                {l2 && (
                  <text x={30} y={154} fontSize="8" fontWeight="600" fill="var(--text)">
                    {l2}
                  </text>
                )}
              </>
            );
          })()}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k" style={{ color: view === 'pros' ? '#10b981' : '#f59e0b' }}>
            {view === 'pros' ? 'ข้อดีที่ควรรู้' : 'ข้อควรระวัง / กฎหมาย'}
          </div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
            {view === 'pros' ? cfg.pros : cfg.ethics}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อสอบชอบหลอก:</strong> การเพาะเลี้ยงเนื้อเยื่อ การติดตาต่อกิ่ง และการผสมเทียม <strong>ไม่ใช่ GMOs</strong>! GMO ต้องมีการตัดต่อถ่ายโอนยีนในระดับโมเลกุลเท่านั้น
      </div>
    </div>
  );
}

// ============================================================================
// 12. bt-4: Hardy-Weinberg Dial (p + q = 1, p² + 2pq + q² = 1)
// ============================================================================
function Bt4Lab({ accent }) {
  const ac = accent || '#ec4899';
  const [p, setP] = useState(0.7);
  const [popN, setPopN] = useState(1000);

  const pSafe = clamp(Math.round(p * 100) / 100, 0.05, 0.95);
  const q = Math.round((1 - pSafe) * 100) / 100;
  const p2 = pSafe * pSafe;
  const twoPQ = 2 * pSafe * q;
  const q2 = q * q;

  const aaCount = Math.round(q2 * popN);
  const hetCount = Math.round(twoPQ * popN);
  const aaDomCount = Math.max(0, popN - aaCount - hetCount);

  // Stacked horizontal bar layout
  const barX = 16;
  const barW = 328;
  const wAA = p2 * barW;
  const wAa = twoPQ * barW;
  const wRec = q2 * barW;

  // Parabola plot (x: 24..206, y: 66..148)
  const px = (val) => 24 + val * 182;
  const py = (freq) => 148 - freq * 78;

  const buildCurve = (fn) => {
    let d = '';
    for (let i = 0; i <= 20; i++) {
      const pv = i / 20;
      d += `${i === 0 ? 'M' : 'L'} ${px(pv).toFixed(1)} ${py(fn(pv)).toFixed(1)} `;
    }
    return d;
  };

  return (
    <div>
      <h4 className="lab-title">หน้าปัดสมดุลฮาร์ดี–ไวน์เบิร์ก (p² + 2pq + q² = 1)</h4>
      <p className="lab-desc">ปรับความถี่แอลลีลเด่น p และขนาดประชากร N ดูสัดส่วนจีโนไทป์และจำนวนพาหะ (2pq·N)</p>

      <div className="slider-group" style={{ marginBottom: 6 }}>
        <div className="slider-label-row">
          <span>ความถี่แอลลีลเด่น (p)</span>
          <span style={{ color: ac }}>p = {pSafe.toFixed(2)} | q = {q.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0.05"
          max="0.95"
          step="0.05"
          value={pSafe}
          onChange={(e) => setP(Number(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ขนาดประชากร (N)</span>
          <span>{popN.toLocaleString()} คน</span>
        </div>
        <input
          type="range"
          min="100"
          max="2000"
          step="100"
          value={popN}
          onChange={(e) => setPopN(Number(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* Top stacked 100% genotype bar */}
          <text x={16} y={16} fontSize="8.8" fontWeight="700" fill="var(--text)">
            สัดส่วนจีโนไทป์รวม 100% (p² + 2pq + q² = 1)
          </text>
          <rect x={barX} y={23} width={Math.max(2, wAA)} height={26} rx={wAA > 8 ? 5 : 2} fill="#3b82f6" className="svg-bar" />
          <rect x={barX + wAA} y={23} width={Math.max(2, wAa)} height={26} rx={4} fill={ac} className="svg-bar" />
          <rect x={barX + wAA + wAa} y={23} width={Math.max(2, wRec)} height={26} rx={wRec > 8 ? 5 : 2} fill="#f59e0b" className="svg-bar" />

          {wAA >= 46 && (
            <text x={barX + wAA / 2} y={39} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#ffffff">
              AA {(p2 * 100).toFixed(0)}%
            </text>
          )}
          {wAa >= 46 && (
            <text x={barX + wAA + wAa / 2} y={39} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#ffffff">
              Aa {(twoPQ * 100).toFixed(0)}%
            </text>
          )}
          {wRec >= 46 && (
            <text x={barX + wAA + wAa + wRec / 2} y={39} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#ffffff">
              aa {(q2 * 100).toFixed(0)}%
            </text>
          )}

          {/* Left bottom: HW Parabola curves */}
          <text x={115} y={64} textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-sub)">
            กราฟความถี่เมื่อ p เปลี่ยน (พาหะสูงสุดที่ p=0.5)
          </text>
          <line x1={24} y1={148} x2={206} y2={148} stroke="var(--border)" strokeWidth="1.4" />
          <line x1={24} y1={70} x2={24} y2={148} stroke="var(--border)" strokeWidth="1.4" />
          <text x={20} y={73} textAnchor="end" fontSize="6.8" fill="var(--text-muted)">1</text>
          <text x={20} y={111} textAnchor="end" fontSize="6.8" fill="var(--text-muted)">.5</text>
          <text x={24} y={160} textAnchor="middle" fontSize="7" fill="var(--text-muted)">0</text>
          <text x={115} y={160} textAnchor="middle" fontSize="7" fill="var(--text-muted)">p = 0.5</text>
          <text x={206} y={160} textAnchor="middle" fontSize="7" fill="var(--text-muted)">1</text>

          <path d={buildCurve((x) => x * x)} fill="none" stroke="#3b82f6" strokeWidth="2" />
          <path d={buildCurve((x) => 2 * x * (1 - x))} fill="none" stroke={ac} strokeWidth="2.2" />
          <path d={buildCurve((x) => (1 - x) * (1 - x))} fill="none" stroke="#f59e0b" strokeWidth="2" />

          {/* Dial marker line */}
          <line x1={px(pSafe)} y1={70} x2={px(pSafe)} y2={148} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx={px(pSafe)} cy={py(p2)} r={4} fill="#3b82f6" stroke="#ffffff" strokeWidth="1" className="svg-smooth" />
          <circle cx={px(pSafe)} cy={py(twoPQ)} r={4.5} fill={ac} stroke="#ffffff" strokeWidth="1.2" className="svg-smooth" />
          <circle cx={px(pSafe)} cy={py(q2)} r={4} fill="#f59e0b" stroke="#ffffff" strokeWidth="1" className="svg-smooth" />

          {/* Right bottom: Population Counts */}
          <rect x={220} y={66} width={124} height={96} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x={282} y={82} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="var(--text)">
            จำนวนใน {popN.toLocaleString()} คน
          </text>
          <circle cx={232} cy={98} r={4} fill="#3b82f6" />
          <text x={241} y={101} fontSize="8.2" fontWeight="700" fill="var(--text)">AA = {aaDomCount.toLocaleString()}</text>
          <circle cx={232} cy={118} r={4} fill={ac} />
          <text x={241} y={121} fontSize="8.2" fontWeight="800" fill={ac}>Aa = {hetCount.toLocaleString()}</text>
          <circle cx={232} cy={138} r={4} fill="#f59e0b" />
          <text x={241} y={141} fontSize="8.2" fontWeight="700" fill="var(--text)">aa = {aaCount.toLocaleString()}</text>
          <text x={282} y={155} textAnchor="middle" fontSize="7" fill="var(--text-muted)">
            (เด่นทั้งหมด {(aaDomCount + hetCount).toLocaleString()} คน)
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">พาหะ (2pq · N)</div>
          <div className="lab-readout-v" style={{ color: ac }}>
            {hetCount.toLocaleString()} คน ({(twoPQ * 100).toFixed(1)}%)
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">q² (สัดส่วนลักษณะด้อย aa)</div>
          <div className="lab-readout-v" style={{ color: '#f59e0b' }}>
            {q2.toFixed(4)} ({aaCount.toLocaleString()} คน)
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>คีย์ลัดออกสอบ:</strong> ถ้าโจทย์บอกลักษณะด้อย (aa) = 4% <strong>นั่นคือค่า q² = 0.04</strong> ต้องถอดรากได้ <strong>q = 0.2</strong> ก่อน (ห้ามแทนเป็น q ตรงๆ!) • สมดุลคงที่เมื่อประชากรใหญ่ ผสมสุ่ม ไม่มีมิวเทชัน ไม่อพยพ และไม่คัดเลือกธรรมชาติ
      </div>
    </div>
  );
}

export const BIOLOGY_LESSON_LABS = {
  'bd-1': Bd1Lab,
  'bd-2': Bd2Lab,
  'bd-3': Bd3Lab,
  'bd-4': Bd4Lab,
  'bg-1': Bg1Lab,
  'bg-2': Bg2Lab,
  'bg-3': Bg3Lab,
  'bg-4': Bg4Lab,
  'bt-1': Bt1Lab,
  'bt-2': Bt2Lab,
  'bt-3': Bt3Lab,
  'bt-4': Bt4Lab,
};

export default function BiologyLessonLabSwitch({ lessonId, accent }) {
  const LabComp = BIOLOGY_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
