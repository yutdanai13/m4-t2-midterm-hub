import React, { useMemo, useState } from 'react';

const DEFAULT_ACCENT = '#2563EB';
const SUPERSCRIPTS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const SUBSCRIPTS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];

function safeInt(val, min, max) {
  const n = Math.floor(Number(val));
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function toSup(n) {
  return String(Math.max(0, Math.floor(Number(n) || 0)))
    .split('')
    .map((ch) => SUPERSCRIPTS[Number(ch)] || ch)
    .join('');
}

function toSub(n) {
  return String(Math.max(0, Math.floor(Number(n) || 0)))
    .split('')
    .map((ch) => SUBSCRIPTS[Number(ch)] || ch)
    .join('');
}

function factorial(n) {
  const k = Math.floor(Number(n));
  if (!Number.isFinite(k) || k < 0) return 1;
  if (k > 20) return Infinity;
  let res = 1;
  for (let i = 2; i <= k; i++) res *= i;
  return res;
}

function nPr(n, r) {
  const nn = Math.floor(Number(n));
  const rr = Math.floor(Number(r));
  if (!Number.isFinite(nn) || !Number.isFinite(rr) || nn < 0 || rr < 0 || rr > nn) return 0;
  let res = 1;
  for (let i = 0; i < rr; i++) res *= nn - i;
  return res;
}

function nCr(n, r) {
  const nn = Math.floor(Number(n));
  const rr = Math.floor(Number(r));
  if (!Number.isFinite(nn) || !Number.isFinite(rr) || nn < 0 || rr < 0 || rr > nn) return 0;
  const k = Math.min(rr, nn - rr);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (nn - k + i)) / i;
  }
  return Math.round(res);
}

function gcd(a, b) {
  let x = Math.abs(Math.floor(Number(a) || 0));
  let y = Math.abs(Math.floor(Number(b) || 0));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function formatFrac(num, den) {
  if (!Number.isFinite(num) || !Number.isFinite(den) || den <= 0) return '—';
  const n = Math.round(num);
  const d = Math.round(den);
  if (n <= 0) return '0';
  if (n === d) return '1';
  const g = gcd(n, d);
  const sn = n / g;
  const sd = d / g;
  return sd === 1 ? `${sn}` : `${sn}/${sd}`;
}

function fmtNum(n) {
  if (!Number.isFinite(n)) return '—';
  return Math.round(n).toLocaleString('en-US');
}

function fmtPct(num, den) {
  if (!Number.isFinite(num) || !Number.isFinite(den) || den <= 0) return '—';
  return `${((num / den) * 100).toFixed(1)}%`;
}

// ============================================================================
// 1. mc-1: กฎการบวก-คูณ & สร้างจำนวน 3 หลักมีเงื่อนไข
// ============================================================================
const DIGIT_POOLS = {
  '1-5': { label: '1–5', digits: [1, 2, 3, 4, 5] },
  '0-5': { label: '0–5', digits: [0, 1, 2, 3, 4, 5] },
  '0-9': { label: '0–9', digits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
};

function Mc1Lab({ accent = DEFAULT_ACCENT }) {
  const [poolKey, setPoolKey] = useState('0-5');
  const [allowRepeat, setAllowRepeat] = useState(false);
  const [evenOnly, setEvenOnly] = useState(true);
  const [mode, setMode] = useState('add'); // 'add' | 'mul'

  const calc = useMemo(() => {
    const pool = DIGIT_POOLS[poolKey]?.digits || DIGIT_POOLS['0-5'].digits;
    const m = pool.length;
    const hasZero = pool.includes(0);
    const nonZeroCount = hasZero ? m - 1 : m;
    const evenDigits = pool.filter((d) => d % 2 === 0);
    const nonZeroEvens = evenDigits.filter((d) => d !== 0);
    const oddDigits = pool.filter((d) => d % 2 !== 0);
    const hasCollision = hasZero && !allowRepeat && evenOnly;

    let total = 0;
    let singleSlots = [nonZeroCount, m, m];
    let slotOrder = ['ขั้น 1', 'ขั้น 2', 'ขั้น 3'];
    let case1 = { label: '', slots: [0, 0, 0], total: 0, note: '' };
    let case2 = { label: '', slots: [0, 0, 0], total: 0, note: '' };

    if (!evenOnly) {
      if (allowRepeat) {
        singleSlots = [nonZeroCount, m, m];
        slotOrder = ['ขั้น 1', 'ขั้น 2', 'ขั้น 3'];
        total = nonZeroCount * m * m;
        if (hasZero) {
          case1 = {
            label: 'หน่วย = 0',
            slots: [nonZeroCount, m, 1],
            total: nonZeroCount * m,
            note: 'ลงท้ายด้วย 0',
          };
          case2 = {
            label: 'หน่วย ≠ 0',
            slots: [nonZeroCount, m, nonZeroCount],
            total: nonZeroCount * m * nonZeroCount,
            note: `ลงท้ายด้วย ${nonZeroCount} ตัว`,
          };
        } else {
          case1 = {
            label: 'หน่วยคู่ {2,4}',
            slots: [m, m, evenDigits.length],
            total: m * m * evenDigits.length,
            note: 'จำนวนคู่',
          };
          case2 = {
            label: 'หน่วยคี่ {1,3,5}',
            slots: [m, m, oddDigits.length],
            total: m * m * oddDigits.length,
            note: 'จำนวนคี่',
          };
        }
      } else {
        singleSlots = [nonZeroCount, m - 1, m - 2];
        slotOrder = ['ขั้น 1', 'ขั้น 2', 'ขั้น 3'];
        total = nonZeroCount * (m - 1) * (m - 2);
        if (hasZero) {
          case1 = {
            label: 'หน่วย = 0',
            slots: [nonZeroCount, m - 2, 1],
            total: nonZeroCount * (m - 2),
            note: 'หลักร้อยไม่ชน 0',
          };
          case2 = {
            label: 'หน่วย ≠ 0',
            slots: [nonZeroCount - 1, m - 2, nonZeroCount],
            total: (nonZeroCount - 1) * (m - 2) * nonZeroCount,
            note: 'หลักร้อยห้าม 0 & ซ้ำหน่วย',
          };
        } else {
          case1 = {
            label: 'หน่วยคู่ {2,4}',
            slots: [m - 1, m - 2, evenDigits.length],
            total: (m - 1) * (m - 2) * evenDigits.length,
            note: 'จำนวนคู่',
          };
          case2 = {
            label: 'หน่วยคี่ {1,3,5}',
            slots: [m - 1, m - 2, oddDigits.length],
            total: (m - 1) * (m - 2) * oddDigits.length,
            note: 'จำนวนคี่',
          };
        }
      }
    } else if (allowRepeat) {
      singleSlots = [nonZeroCount, m, evenDigits.length];
      slotOrder = ['ขั้น 2', 'ขั้น 3', 'ขั้น 1'];
      total = nonZeroCount * m * evenDigits.length;
      if (hasZero) {
        case1 = {
          label: 'หน่วย = 0',
          slots: [nonZeroCount, m, 1],
          total: nonZeroCount * m,
          note: 'ซ้ำได้จึงไม่ชนกัน',
        };
        case2 = {
          label: nonZeroEvens.length > 2 ? 'หน่วยคู่ ≠ 0' : `หน่วย ∈ {${nonZeroEvens.join(',')}}`,
          slots: [nonZeroCount, m, nonZeroEvens.length],
          total: nonZeroCount * m * nonZeroEvens.length,
          note: 'หลักร้อย ≠ 0',
        };
      } else {
        case1 = {
          label: 'หน่วย = 2',
          slots: [m, m, 1],
          total: m * m,
          note: 'ลงท้ายด้วย 2',
        };
        case2 = {
          label: 'หน่วย = 4',
          slots: [m, m, 1],
          total: m * m,
          note: 'ลงท้ายด้วย 4',
        };
      }
    } else if (hasZero) {
      const c1 = nonZeroCount * (m - 2) * 1;
      const c2 = (nonZeroCount - 1) * (m - 2) * nonZeroEvens.length;
      total = c1 + c2;
      case1 = {
        label: 'หน่วย = 0',
        slots: [nonZeroCount, m - 2, 1],
        total: c1,
        note: 'หลักร้อยเลือก ≠ 0',
      };
      case2 = {
        label: nonZeroEvens.length > 2 ? 'หน่วยคู่ ≠ 0' : `หน่วย ∈ {${nonZeroEvens.join(',')}}`,
        slots: [nonZeroCount - 1, m - 2, nonZeroEvens.length],
        total: c2,
        note: 'หลักร้อย ≠ 0, หน่วย',
      };
      singleSlots = [nonZeroCount - 1, m - 2, evenDigits.length];
      slotOrder = ['ชน 0!', 'ขั้น 3', 'ขั้น 1'];
    } else {
      singleSlots = [m - 1, m - 2, evenDigits.length];
      slotOrder = ['ขั้น 2', 'ขั้น 3', 'ขั้น 1'];
      total = (m - 1) * (m - 2) * evenDigits.length;
      case1 = {
        label: 'หน่วย = 2',
        slots: [m - 1, m - 2, 1],
        total: (m - 1) * (m - 2),
        note: 'ลงท้ายด้วย 2',
      };
      case2 = {
        label: 'หน่วย = 4',
        slots: [m - 1, m - 2, 1],
        total: (m - 1) * (m - 2),
        note: 'ลงท้ายด้วย 4',
      };
    }

    const naiveWrong = hasCollision ? (nonZeroCount - 1) * (m - 2) * evenDigits.length : null;
    return {
      pool,
      hasZero,
      evenDigits,
      hasCollision,
      total,
      singleSlots,
      slotOrder,
      case1,
      case2,
      naiveWrong,
    };
  }, [poolKey, allowRepeat, evenOnly]);

  const slotNames = ['หลักร้อย', 'หลักสิบ', 'หลักหน่วย'];

  return (
    <div>
      <h4 className="lab-title">เครื่องจัดช่องสร้างจำนวน 3 หลัก (กฎคูณ × vs บวก +)</h4>
      <p className="lab-desc">
        เลือกชุดเลขโดด เงื่อนไขเลขคู่ และการซ้ำ แล้วดูจำนวนวิธีในแต่ละหลัก (หลักร้อยห้ามเป็น 0)
      </p>

      <div className="lab-pill-group">
        {Object.entries(DIGIT_POOLS).map(([k, info]) => (
          <button
            key={k}
            className={`lab-pill ${poolKey === k ? 'active' : ''}`}
            onClick={() => setPoolKey(k)}
          >
            ชุด {info.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button
          className={`lab-pill ${!allowRepeat ? 'active' : ''}`}
          onClick={() => setAllowRepeat(false)}
        >
          ห้ามใช้เลขซ้ำ
        </button>
        <button
          className={`lab-pill ${allowRepeat ? 'active' : ''}`}
          onClick={() => setAllowRepeat(true)}
        >
          ใช้เลขซ้ำได้
        </button>
        <button
          className={`lab-pill ${evenOnly ? 'active' : ''}`}
          onClick={() => setEvenOnly((v) => !v)}
        >
          {evenOnly ? '✓ เฉพาะเลขคู่' : 'ทุกจำนวน'}
        </button>
      </div>

      <div className="lab-pill-group">
        <button
          className={`lab-pill ${mode === 'add' ? 'active' : ''}`}
          onClick={() => setMode('add')}
        >
          + แยกกรณี (กฎการบวก)
        </button>
        <button
          className={`lab-pill ${mode === 'mul' ? 'active' : ''}`}
          onClick={() => setMode('mul')}
        >
          × ทำต่อเนื่อง (กฎการคูณ)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="mc1-accent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="mc1-case1-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor={accent} />
            </linearGradient>
            <linearGradient id="mc1-case2-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>

          {/* Digit pool chips at top */}
          <g transform="translate(0, 6)">
            <text x="14" y="13" fontSize="10" fontWeight="700" fill="var(--text-sub)">
              เลขโดด:
            </text>
            {calc.pool.map((d, i) => {
              const x = 58 + i * 28;
              const isZero = d === 0;
              const isEven = d % 2 === 0;
              const fill = isZero
                ? 'var(--warning-soft)'
                : evenOnly && isEven
                ? 'var(--primary-soft)'
                : 'var(--glass-soft-bg)';
              const stroke = isZero
                ? 'var(--warning)'
                : evenOnly && isEven
                ? accent
                : 'var(--border)';
              return (
                <g key={d} className="svg-spring" style={{ transform: `translate(${x}px, 0px)` }}>
                  <rect
                    x="0"
                    y="0"
                    width="22"
                    height="18"
                    rx="6"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isZero ? '1.4' : '1'}
                    strokeDasharray={isZero ? '3 2' : 'none'}
                  />
                  <text
                    x="11"
                    y="12.5"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill={isZero ? 'var(--warning)' : 'var(--text)'}
                  >
                    {d}
                  </text>
                </g>
              );
            })}
          </g>

          {mode === 'add' ? (
            <g>
              {[
                { info: calc.case1, y: 34, grad: 'url(#mc1-case1-grad)', tag: 'กรณี 1' },
                { info: calc.case2, y: 95, grad: 'url(#mc1-case2-grad)', tag: 'กรณี 2' },
              ].map((row, ri) => (
                <g key={ri} className="svg-smooth" style={{ transform: `translate(0px, ${row.y}px)` }}>
                  <rect
                    x="12"
                    y="0"
                    width="336"
                    height="46"
                    rx="12"
                    fill="var(--glass-soft-bg)"
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                  <text x="20" y="17" fontSize="10" fontWeight="800" fill="var(--text)">
                    {row.tag}
                  </text>
                  <text x="20" y="32" fontSize="10" fontWeight="600" fill="var(--text-sub)">
                    {row.info.label}
                  </text>

                  {row.info.slots.map((cnt, si) => {
                    const sx = 112 + si * 54;
                    return (
                      <g key={si} className="svg-spring" style={{ transform: `translate(${sx}px, 6px)` }}>
                        <rect width="38" height="34" rx="9" fill={row.grad} />
                        <text
                          x="19"
                          y="18"
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="800"
                          fill="#ffffff"
                        >
                          {cnt}
                        </text>
                        <text
                          x="19"
                          y="29"
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="600"
                          fill="#ffffff"
                          opacity="0.92"
                        >
                          {si === 0 ? 'ร้อย' : si === 1 ? 'สิบ' : 'หน่วย'}
                        </text>
                        {si < 2 && (
                          <text
                            x="46"
                            y="21"
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="800"
                            fill="var(--text-muted)"
                          >
                            ×
                          </text>
                        )}
                      </g>
                    );
                  })}

                  <text
                    x="279"
                    y="27"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="var(--text-muted)"
                  >
                    =
                  </text>
                  <rect x="292" y="10" width="48" height="26" rx="8" fill={row.grad} />
                  <text
                    x="316"
                    y="27.5"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {fmtNum(row.info.total)}
                  </text>
                </g>
              ))}

              {/* Plus connector badge */}
              <g className="svg-spring" style={{ transform: 'translate(180px, 87px)' }}>
                <circle cx="0" cy="0" r="10" fill="var(--success)" />
                <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
                  +
                </text>
              </g>

              {/* Total bar */}
              <rect
                x="62"
                y="148"
                width="236"
                height="22"
                rx="11"
                fill="url(#mc1-accent-grad)"
              />
              <text
                x="180"
                y="163"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="#ffffff"
              >
                รวม: {fmtNum(calc.case1.total)} + {fmtNum(calc.case2.total)} = {fmtNum(calc.total)} จำนวน
              </text>
            </g>
          ) : (
            <g>
              {/* Single row multiplication slots */}
              {calc.singleSlots.map((cnt, si) => {
                const sx = 30 + si * 108;
                const isFirstLocked = si === 0 && calc.hasCollision;
                return (
                  <g key={si} className="svg-spring" style={{ transform: `translate(${sx}px, 46px)` }}>
                    <rect
                      width="84"
                      height="68"
                      rx="14"
                      fill={isFirstLocked ? 'var(--danger-soft)' : 'var(--glass-soft-bg)'}
                      stroke={isFirstLocked ? 'var(--danger)' : accent}
                      strokeWidth="2"
                      strokeDasharray={isFirstLocked ? '5 3' : 'none'}
                    />
                    <rect
                      x="18"
                      y="-9"
                      width="48"
                      height="18"
                      rx="9"
                      fill={isFirstLocked ? 'var(--danger)' : accent}
                    />
                    <text
                      x="42"
                      y="3.5"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      {calc.slotOrder[si]}
                    </text>
                    <text
                      x="42"
                      y="36"
                      textAnchor="middle"
                      fontSize="24"
                      fontWeight="800"
                      fill={isFirstLocked ? 'var(--danger)' : 'var(--text)'}
                    >
                      {isFirstLocked ? '4/5?' : cnt}
                    </text>
                    <text
                      x="42"
                      y="55"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill="var(--text-sub)"
                    >
                      {slotNames[si]}
                    </text>
                    {si < 2 && (
                      <text
                        x="96"
                        y="40"
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="800"
                        fill="var(--text-muted)"
                      >
                        ×
                      </text>
                    )}
                  </g>
                );
              })}

              {calc.hasCollision ? (
                <g>
                  <rect
                    x="14"
                    y="124"
                    width="332"
                    height="42"
                    rx="11"
                    fill="var(--danger-soft)"
                    stroke="var(--danger)"
                    strokeWidth="1.2"
                  />
                  <text
                    x="180"
                    y="141"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="var(--danger)"
                  >
                    ⚠ คูณรวดเดียวไม่ได้! ได้แค่ {fmtNum(calc.naiveWrong)} ≠ {fmtNum(calc.total)}
                  </text>
                  <text
                    x="180"
                    y="157"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill="var(--text)"
                  >
                    เพราะ 0 เป็นเลขคู่แต่ห้ามอยู่หลักร้อย → กดสลับไป &ldquo;+ แยกกรณี&rdquo;
                  </text>
                </g>
              ) : (
                <g>
                  <rect
                    x="48"
                    y="130"
                    width="264"
                    height="30"
                    rx="15"
                    fill="url(#mc1-accent-grad)"
                  />
                  <text
                    x="180"
                    y="149.5"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {calc.singleSlots.join(' × ')} = {fmtNum(calc.total)} จำนวน
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวน 3 หลักทั้งหมด (ค่าจริง)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {fmtNum(calc.total)} จำนวน
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เงื่อนไขที่ต้องระวัง</div>
          <div
            className="lab-readout-v"
            style={{
              fontSize: '0.84rem',
              color: calc.hasCollision ? 'var(--danger)' : 'var(--success)',
            }}
          >
            {calc.hasCollision
              ? 'ชนเลข 0 → ต้องแยก 2 กรณี!'
              : calc.hasZero
              ? 'หลักร้อย ≠ 0 เสมอ'
              : 'ไม่มีเลข 0 ลงตรงๆ ได้'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>หลักจำ:</strong>{' '}
        {calc.hasCollision
          ? `ชุดที่มี 0 + เลขคู่ + ห้ามซ้ำ ห้ามลงหลักหน่วยแล้วคูณรวดเดียว! แยกกรณี [หน่วย = 0] (${fmtNum(calc.case1.total)}) + [หน่วย ≠ 0] (${fmtNum(calc.case2.total)}) = ${fmtNum(calc.total)} จำนวน`
          : `ทำต่อเนื่องใช้กฎการคูณ (×) และแยกกรณีที่ไม่ซ้ำกันใช้กฎการบวก (+) จะเห็นว่า ${fmtNum(calc.case1.total)} + ${fmtNum(calc.case2.total)} = ${fmtNum(calc.total)} เท่ากันเป๊ะ!`}
      </div>
    </div>
  );
}

// ============================================================================
// 2. mc-2: แฟกทอเรียล & การตัดทอน n! / (n - r)!
// ============================================================================
function Mc2Lab({ accent = DEFAULT_ACCENT }) {
  const [n, setN] = useState(6);
  const [r, setR] = useState(2);

  const safeN = safeInt(n, 0, 8);
  const safeR = safeInt(r, 0, safeN);
  const k = safeN - safeR; // denominator factorial (n - r)!
  const nFact = factorial(safeN);
  const kFact = factorial(k);
  const result = kFact > 0 ? Math.round(nFact / kFact) : 1;

  const numFactors = useMemo(
    () => (safeN === 0 ? [0] : Array.from({ length: safeN }, (_, i) => safeN - i)),
    [safeN]
  );
  const denFactors = useMemo(
    () => (k === 0 ? [0] : Array.from({ length: k }, (_, i) => k - i)),
    [k]
  );
  const keptFactors = useMemo(
    () => Array.from({ length: safeR }, (_, i) => safeN - i),
    [safeN, safeR]
  );

  const chipW = safeN >= 8 ? 31 : safeN >= 7 ? 34 : 38;
  const gap = safeN >= 8 ? 8 : 10;
  const numTotalW =
    safeN === 0 ? 54 : numFactors.length * chipW + Math.max(0, numFactors.length - 1) * gap;
  const numStartX = (360 - numTotalW) / 2;
  const denTotalW =
    k === 0 ? 54 : denFactors.length * chipW + Math.max(0, denFactors.length - 1) * gap;
  const denStartX = (360 - denTotalW) / 2;

  const applyPreset = (pn, pr) => {
    setN(pn);
    setR(pr);
  };

  return (
    <div>
      <h4 className="lab-title">เครื่องตัดทอนแฟกทอเรียล n! / (n − r)!</h4>
      <p className="lab-desc">
        เลื่อนค่า n และ r เพื่อดูพจน์ที่ตัดทอนกัน (ขีดฆ่าสีแดง) และนิยามพิเศษ 0! = 1
      </p>

      <div className="lab-pill-group">
        {[
          { label: '0! = 1', pn: 0, pr: 0 },
          { label: '4! / 2!', pn: 4, pr: 2 },
          { label: '6! / 4!', pn: 6, pr: 2 },
          { label: '8! / 5!', pn: 8, pr: 3 },
          { label: 'r = n (0!)', pn: 5, pr: 5 },
        ].map((p) => (
          <button
            key={p.label}
            className={`lab-pill ${safeN === p.pn && safeR === p.pr ? 'active' : ''}`}
            onClick={() => applyPreset(p.pn, p.pr)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="mc2-keep-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="mc2-zero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>

          {/* Numerator label */}
          <text x="14" y="20" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
            เศษ {safeN}! =
          </text>

          {/* Numerator chips */}
          {numFactors.map((val, idx) => {
            const x = numStartX + idx * (chipW + gap);
            const isZeroFact = val === 0;
            const isCancelled = !isZeroFact && val <= k;
            return (
              <g
                key={`n-${val}-${idx}`}
                className="svg-spring"
                style={{
                  transform: `translate(${x}px, 28px) scale(${isCancelled ? 0.94 : 1})`,
                  opacity: isCancelled ? 0.52 : 1,
                }}
              >
                <rect
                  width={isZeroFact ? 54 : chipW}
                  height="28"
                  rx="8"
                  fill={
                    isZeroFact
                      ? 'url(#mc2-zero-grad)'
                      : isCancelled
                      ? 'var(--glass-soft-bg)'
                      : 'url(#mc2-keep-grad)'
                  }
                  stroke={isCancelled ? 'var(--danger)' : 'none'}
                  strokeWidth={isCancelled ? '1.3' : '0'}
                />
                <text
                  x={(isZeroFact ? 54 : chipW) / 2}
                  y="18.5"
                  textAnchor="middle"
                  fontSize={isZeroFact ? '11' : '12'}
                  fontWeight="800"
                  fill={isCancelled ? 'var(--text-muted)' : '#ffffff'}
                >
                  {isZeroFact ? '0! = 1' : val}
                </text>
                {isCancelled && (
                  <line
                    x1="4"
                    y1="24"
                    x2={chipW - 4}
                    y2="4"
                    stroke="var(--danger)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
                {idx < numFactors.length - 1 && (
                  <text
                    x={chipW + gap / 2}
                    y="18"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="var(--text-muted)"
                  >
                    ×
                  </text>
                )}
              </g>
            );
          })}

          {/* Fraction bar */}
          <line
            x1="20"
            y1="69"
            x2="340"
            y2="69"
            stroke="var(--text-sub)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Denominator label */}
          <text x="14" y="88" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
            ส่วน ({safeN}−{safeR})! = {k}!
          </text>

          {/* Denominator chips */}
          {denFactors.map((val, idx) => {
            const x = denStartX + idx * (chipW + gap);
            const isZeroFact = val === 0;
            const isCancelled = !isZeroFact;
            return (
              <g
                key={`d-${val}-${idx}`}
                className="svg-spring"
                style={{
                  transform: `translate(${x}px, 95px) scale(${isCancelled ? 0.94 : 1})`,
                  opacity: isCancelled ? 0.52 : 1,
                }}
              >
                <rect
                  width={isZeroFact ? 54 : chipW}
                  height="28"
                  rx="8"
                  fill={isZeroFact ? 'url(#mc2-zero-grad)' : 'var(--glass-soft-bg)'}
                  stroke={isCancelled ? 'var(--danger)' : 'none'}
                  strokeWidth={isCancelled ? '1.3' : '0'}
                />
                <text
                  x={(isZeroFact ? 54 : chipW) / 2}
                  y="18.5"
                  textAnchor="middle"
                  fontSize={isZeroFact ? '11' : '12'}
                  fontWeight="800"
                  fill={isZeroFact ? '#ffffff' : 'var(--text-muted)'}
                >
                  {isZeroFact ? '0! = 1' : val}
                </text>
                {isCancelled && (
                  <line
                    x1="4"
                    y1="24"
                    x2={chipW - 4}
                    y2="4"
                    stroke="var(--danger)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
                {idx < denFactors.length - 1 && (
                  <text
                    x={chipW + gap / 2}
                    y="18"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="var(--text-muted)"
                  >
                    ×
                  </text>
                )}
              </g>
            );
          })}

          {/* Result summary pill */}
          <rect
            x="24"
            y="138"
            width="312"
            height="27"
            rx="13.5"
            fill={safeR === 0 || safeN === 0 ? 'url(#mc2-zero-grad)' : 'url(#mc2-keep-grad)'}
          />
          <text
            x="180"
            y="155.5"
            textAnchor="middle"
            fontSize={safeR >= 6 ? '10' : '11.2'}
            fontWeight="800"
            fill="#ffffff"
          >
            {safeN === 0
              ? 'นิยามพิเศษ: 0! / 0! = 1 / 1 = 1'
              : safeR === 0
              ? `ตัดทอนครบทั้งหมด (${safeN}! / ${safeN}!) = 1`
              : k === 0
              ? `หาร 0!=1 → ${keptFactors.join(safeR >= 6 ? '×' : ' × ')} = ${fmtNum(result)}`
              : `เหลือคูณ: ${keptFactors.join(safeR >= 6 ? '×' : ' × ')} = ${fmtNum(result)}`}
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ค่า n (0–8)</span>
            <span>{safeN}!</span>
          </div>
          <input
            type="range"
            min="0"
            max="8"
            value={safeN}
            onChange={(e) => {
              const nextN = safeInt(e.target.value, 0, 8);
              setN(nextN);
              if (r > nextN) setR(nextN);
            }}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ค่า r (0–{safeN})</span>
            <span>r = {safeR}</span>
          </div>
          <input
            type="range"
            min="0"
            max={Math.max(0, safeN)}
            value={safeR}
            onChange={(e) => setR(safeInt(e.target.value, 0, safeN))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">{safeN}! (ตัวเศษ)</div>
          <div className="lab-readout-v">{fmtNum(nFact)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">
            ({safeN}−{safeR})! = {k}! (ตัวส่วน)
          </div>
          <div className="lab-readout-v" style={{ color: k === 0 ? 'var(--warning)' : 'var(--text)' }}>
            {k === 0 ? '0! = 1' : fmtNum(kFact)}
          </div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">
            ผลลัพธ์ {safeN}! / {k}! = P({safeN}, {safeR})
          </div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {fmtNum(result)}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำให้แม่น:</strong> แตกตัวใหญ่ลงมาชนตัวเล็กแล้วตัดทิ้ง (ห้ามเอา {safeN}! ÷ {k}! ไปหารเป็น ({safeN}÷{k})!) และ{' '}
        <strong>0! = 1</strong> เสมอ จาก 1! = 1 × 0! ทำให้สูตร P(n, n) = n! / 0! = n! ใช้งานได้จริง
      </div>
    </div>
  );
}

// ============================================================================
// 3. mc-3: เรียงสับเปลี่ยน มัดติดกัน / แทรกช่องว่าง / ของซ้ำ / วงกลม
// ============================================================================
const REPEAT_PRESETS = [
  { label: 'BANANA', a: 3, b: 2, c: 1, letters: ['A', 'N', 'B'] },
  { label: 'BOOK', a: 2, b: 1, c: 1, letters: ['O', 'B', 'K'] },
  { label: 'MOM', a: 2, b: 1, c: 0, letters: ['M', 'O', ''] },
  { label: 'AABBBCC', a: 3, b: 2, c: 2, letters: ['B', 'A', 'C'] },
];

function Mc3Lab({ accent = DEFAULT_ACCENT }) {
  const [mode, setMode] = useState('gap'); // 'tie' | 'gap' | 'repeat' | 'circle'
  // tie mode
  const [tieOthers, setTieOthers] = useState(3);
  const [tieBundle, setTieBundle] = useState(2);
  // gap mode
  const [gapBase, setGapBase] = useState(4);
  const [gapNoTouch, setGapNoTouch] = useState(3);
  // repeat mode
  const [repA, setRepA] = useState(3);
  const [repB, setRepB] = useState(2);
  const [repC, setRepC] = useState(1);
  const [repLetters, setRepLetters] = useState(['A', 'N', 'B']);
  // circle mode
  const [circN, setCircN] = useState(5);
  const [flippable, setFlippable] = useState(false);

  const safeGapNoTouch = safeInt(gapNoTouch, 1, Math.min(4, gapBase + 1));

  const calc = useMemo(() => {
    if (mode === 'tie') {
      const blocks = tieOthers + 1;
      const total = factorial(blocks) * factorial(tieBundle);
      return {
        total,
        formula: `(${tieOthers} + 1)! × ${tieBundle}! = ${fmtNum(factorial(blocks))} × ${fmtNum(factorial(tieBundle))}`,
        note: `มัด ${tieBundle} คนเป็น 1 ก้อนใหญ่ รวมมี ${blocks} ก้อน เรียงได้ ${blocks}! วิธี แล้วสลับในมัดอีก ${tieBundle}! วิธี (อย่าลืมคูณในมัด!)`,
      };
    }
    if (mode === 'gap') {
      const gaps = gapBase + 1;
      const baseWays = factorial(gapBase);
      const permGaps = nPr(gaps, safeGapNoTouch);
      const total = baseWays * permGaps;
      return {
        total,
        formula: `${gapBase}! × P(${gaps}, ${safeGapNoTouch}) = ${fmtNum(baseWays)} × ${fmtNum(permGaps)}`,
        note:
          safeGapNoTouch >= 3
            ? `ห้ามใช้ "ทั้งหมด − มัด ${safeGapNoTouch} คนติดกัน" เพราะยังเหลือกรณีติดกัน 2 คนค้างอยู่! ต้องเรียงกลุ่มชาย ${gapBase} คนก่อนแล้วแทรก ${gaps} ช่องว่าง`
            : `เรียงกลุ่มปกติ ${gapBase} คน เกิดช่องว่าง ${gaps} ช่อง นำ ${safeGapNoTouch} คนไปแทรกได้ P(${gaps},${safeGapNoTouch}) = ${fmtNum(permGaps)} วิธี`,
      };
    }
    if (mode === 'repeat') {
      const totalN = repA + repB + repC;
      const denom = factorial(repA) * factorial(repB) * factorial(repC);
      const total = denom > 0 ? Math.round(factorial(totalN) / denom) : 1;
      const parts = [repA, repB, repC].filter((x) => x > 0).map((x) => `${x}!`);
      return {
        total,
        formula: `${totalN}! / (${parts.join(' × ')}) = ${fmtNum(factorial(totalN))} / ${fmtNum(denom)}`,
        note: `เรียงของ ${totalN} ชิ้นเสมือนต่างกันหมด (${totalN}!) แล้วหารด้วยแฟกทอเรียลของแต่ละกลุ่มที่ซ้ำกันเพื่อตัดรูปแบบซ้ำ`,
      };
    }
    const base = factorial(circN - 1);
    const total = flippable ? Math.round(base / 2) : base;
    return {
      total,
      formula: flippable
        ? `(${circN} − 1)! / 2 = ${fmtNum(base)} / 2`
        : `(${circN} − 1)! = ${circN - 1}!`,
      note: flippable
        ? 'วัตถุ 3 มิติที่พลิกหน้า-หลังได้ (สร้อยลูกปัด/พวงกุญแจ เมื่อ n ≥ 3) ต้องหาร 2 เพื่อตัดภาพสะท้อนที่เหมือนกัน'
        : 'วงกลมไม่มีหัว-ท้ายแถว จึงตรึง 1 คนไว้เป็นหลัก (หมุดสีทอง) แล้วเรียงอีก n − 1 คนที่เหลือ',
    };
  }, [mode, tieOthers, tieBundle, gapBase, safeGapNoTouch, repA, repB, repC, circN, flippable]);

  return (
    <div>
      <h4 className="lab-title">จำลองเรียงสับเปลี่ยน 4 รูปแบบยอดฮิต</h4>
      <p className="lab-desc">สลับเทคนิคมัดติดกัน แทรกช่องว่าง ของซ้ำ และเรียงวงกลม พร้อมปรับจำนวนคน/ของ</p>

      <div className="lab-pill-group">
        {[
          { id: 'tie', label: 'มัดติดกัน' },
          { id: 'gap', label: 'แทรกช่องว่าง (ห้ามติด)' },
          { id: 'repeat', label: 'ของซ้ำ' },
          { id: 'circle', label: 'เรียงวงกลม (n−1)!' },
        ].map((item) => (
          <button
            key={item.id}
            className={`lab-pill ${mode === item.id ? 'active' : ''}`}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="mc3-tie-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
            <linearGradient id="mc3-a-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="mc3-b-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="mc3-c-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          {mode === 'tie' && (() => {
            const totalItems = tieOthers + tieBundle;
            const unitW = Math.min(38, 286 / Math.max(1, totalItems + 0.6));
            const bundleW = tieBundle * unitW + (tieBundle - 1) * 4 + 14;
            const startX = (360 - (tieOthers * (unitW + 8) + bundleW)) / 2;
            const by = 68;
            return (
              <g>
                <text x="180" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-sub)">
                  มัด {tieBundle} คนเป็น 1 ก้อน + อีก {tieOthers} คน = {tieOthers + 1} ก้อน
                </text>
                {/* Rope bundle container */}
                <g className="svg-spring" style={{ transform: `translate(${startX}px, ${by - 12}px)` }}>
                  <rect
                    width={bundleW}
                    height="56"
                    rx="16"
                    fill="rgba(236,72,153,0.12)"
                    stroke="#EC4899"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                  {/* Internal swap curved arrow */}
                  <path
                    d={`M 16 -4 Q ${bundleW / 2} -22 ${bundleW - 16} -4`}
                    fill="none"
                    stroke="#EC4899"
                    strokeWidth="1.8"
                  />
                  <rect
                    x={bundleW / 2 - 26}
                    y="-24"
                    width="52"
                    height="16"
                    rx="8"
                    fill="url(#mc3-tie-grad)"
                  />
                  <text
                    x={bundleW / 2}
                    y="-12.5"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    สลับ {tieBundle}!
                  </text>
                  {Array.from({ length: tieBundle }, (_, i) => (
                    <g
                      key={i}
                      style={{ transform: `translate(${7 + i * (unitW + 4)}px, 12px)` }}
                    >
                      <rect width={unitW} height="32" rx="9" fill="url(#mc3-tie-grad)" />
                      <text
                        x={unitW / 2}
                        y="20.5"
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="800"
                        fill="#ffffff"
                      >
                        ญ{i + 1}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Other individual seats */}
                {Array.from({ length: tieOthers }, (_, i) => {
                  const x = startX + bundleW + 8 + i * (unitW + 8);
                  return (
                    <g key={i} className="svg-spring" style={{ transform: `translate(${x}px, ${by}px)` }}>
                      <rect width={unitW} height="32" rx="9" fill="url(#mc3-a-grad)" />
                      <text
                        x={unitW / 2}
                        y="20.5"
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="800"
                        fill="#ffffff"
                      >
                        ช{i + 1}
                      </text>
                    </g>
                  );
                })}

                <rect x="34" y="132" width="292" height="28" rx="14" fill="url(#mc3-a-grad)" />
                <text x="180" y="150.5" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                  เรียง {tieOthers + 1} ก้อน ({tieOthers + 1}!) × ในมัด ({tieBundle}!) = {fmtNum(calc.total)} วิธี
                </text>
              </g>
            );
          })()}

          {mode === 'gap' && (() => {
            const slotsCount = gapBase * 2 + 1;
            const step = Math.min(34, 326 / slotsCount);
            const startX = (360 - (slotsCount - 1) * step) / 2;
            const cy = 78;
            return (
              <g>
                <text x="180" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-sub)">
                  เรียงชาย {gapBase} คน เกิด {gapBase + 1} ช่องว่าง → แทรกหญิง {safeGapNoTouch} คน
                </text>
                {Array.from({ length: slotsCount }, (_, idx) => {
                  const x = startX + idx * step;
                  const isGap = idx % 2 === 0;
                  const gapIndex = Math.floor(idx / 2);
                  const manIndex = Math.floor(idx / 2);
                  const filled = isGap && gapIndex < safeGapNoTouch;

                  if (!isGap) {
                    return (
                      <g key={idx} className="svg-spring" style={{ transform: `translate(${x}px, ${cy}px)` }}>
                        <circle r="14" fill="url(#mc3-a-grad)" />
                        <text x="0" y="4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
                          ช{manIndex + 1}
                        </text>
                      </g>
                    );
                  }
                  return (
                    <g key={idx} className="svg-spring" style={{ transform: `translate(${x}px, ${cy}px)` }}>
                      <rect
                        x="-12"
                        y="-16"
                        width="24"
                        height="32"
                        rx="8"
                        fill={filled ? 'rgba(236,72,153,0.16)' : 'var(--glass-soft-bg)'}
                        stroke={filled ? '#EC4899' : 'var(--border)'}
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                      {filled ? (
                        <g>
                          <circle cy="-1" r="10" fill="url(#mc3-tie-grad)" />
                          <text x="0" y="3" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
                            ญ{gapIndex + 1}
                          </text>
                        </g>
                      ) : (
                        <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
                          _
                        </text>
                      )}
                      <text x="0" y="30" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--text-muted)">
                        {gapIndex + 1}
                      </text>
                    </g>
                  );
                })}

                <rect x="24" y="130" width="312" height="28" rx="14" fill="url(#mc3-tie-grad)" />
                <text x="180" y="148.5" textAnchor="middle" fontSize="11.2" fontWeight="800" fill="#ffffff">
                  {gapBase}! × P({gapBase + 1}, {safeGapNoTouch}) = {fmtNum(calc.total)} วิธี
                </text>
              </g>
            );
          })()}

          {mode === 'repeat' && (() => {
            const tiles = [
              ...Array.from({ length: repA }, () => ({ ch: repLetters[0] || 'A', grad: 'url(#mc3-a-grad)', grp: 0 })),
              ...Array.from({ length: repB }, () => ({ ch: repLetters[1] || 'B', grad: 'url(#mc3-b-grad)', grp: 1 })),
              ...Array.from({ length: repC }, () => ({ ch: repLetters[2] || 'C', grad: 'url(#mc3-c-grad)', grp: 2 })),
            ];
            const tw = Math.min(34, 290 / Math.max(1, tiles.length));
            const tGap = 5;
            const totalW = tiles.length * tw + Math.max(0, tiles.length - 1) * tGap;
            const startX = (360 - totalW) / 2;

            const groups = [
              { count: repA, label: `÷ ${repA}!`, x0: startX, color: accent },
              { count: repB, label: `÷ ${repB}!`, x0: startX + repA * (tw + tGap), color: '#D97706' },
              { count: repC, label: `÷ ${repC}!`, x0: startX + (repA + repB) * (tw + tGap), color: '#059669' },
            ].filter((g) => g.count > 0);

            return (
              <g>
                <text x="180" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-sub)">
                  ทั้งหมด {tiles.length} ชิ้น → หารออกตามจำนวนชิ้นที่ซ้ำในแต่ละสี
                </text>
                {tiles.map((t, i) => (
                  <g
                    key={i}
                    className="svg-spring"
                    style={{ transform: `translate(${startX + i * (tw + tGap)}px, 46px)` }}
                  >
                    <rect width={tw} height="38" rx="9" fill={t.grad} />
                    <text
                      x={tw / 2}
                      y="24.5"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      {t.ch}
                    </text>
                  </g>
                ))}

                {/* Brackets under groups */}
                {groups.map((g, gi) => {
                  const gw = g.count * tw + (g.count - 1) * tGap;
                  return (
                    <g key={gi} className="svg-smooth">
                      <path
                        d={`M ${g.x0 + 2} 90 L ${g.x0 + 2} 96 L ${g.x0 + gw - 2} 96 L ${g.x0 + gw - 2} 90`}
                        fill="none"
                        stroke={g.color}
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <text
                        x={g.x0 + gw / 2}
                        y="112"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="800"
                        fill={g.color}
                      >
                        {g.label}
                      </text>
                    </g>
                  );
                })}

                <rect x="28" y="130" width="304" height="28" rx="14" fill="url(#mc3-a-grad)" />
                <text x="180" y="148.5" textAnchor="middle" fontSize="11.2" fontWeight="800" fill="#ffffff">
                  {repA + repB + repC}! / ({[repA, repB, repC].filter((x) => x > 0).map((x) => `${x}!`).join('·')}) = {fmtNum(calc.total)} วิธี
                </text>
              </g>
            );
          })()}

          {mode === 'circle' && (() => {
            const cx = 180;
            const cy = 84;
            const rad = 52;
            return (
              <g>
                <circle
                  cx={cx}
                  cy={cy}
                  r={rad}
                  fill="var(--glass-soft-bg)"
                  stroke="var(--border)"
                  strokeWidth="2"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={rad - 20}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                {flippable && (
                  <g>
                    <line
                      x1={cx}
                      y1={14}
                      x2={cx}
                      y2={140}
                      stroke="var(--warning)"
                      strokeWidth="1.8"
                      strokeDasharray="4 3"
                    />
                    <rect x={cx - 24} y={cy - 9} width="48" height="18" rx="9" fill="var(--warning)" />
                    <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
                      พลิก ÷2
                    </text>
                  </g>
                )}

                {!flippable && (
                  <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--text-sub)">
                    เหลือ {circN - 1}!
                  </text>
                )}

                {Array.from({ length: circN }, (_, i) => {
                  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / circN;
                  const px = cx + rad * Math.cos(angle);
                  const py = cy + rad * Math.sin(angle);
                  const isPinned = i === 0;
                  return (
                    <g
                      key={i}
                      className="svg-spring"
                      style={{ transform: `translate(${px}px, ${py}px) scale(${isPinned ? 1.15 : 1})` }}
                    >
                      <circle
                        r="13"
                        fill={isPinned ? 'url(#mc3-b-grad)' : 'url(#mc3-a-grad)'}
                        stroke="var(--bg-elev)"
                        strokeWidth="2"
                      />
                      <text x="0" y="4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
                        {isPinned ? 'ตรึง' : i + 1}
                      </text>
                    </g>
                  );
                })}

                <rect x="44" y="144" width="272" height="24" rx="12" fill="url(#mc3-a-grad)" />
                <text x="180" y="160" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
                  {flippable ? `(${circN} − 1)! ÷ 2` : `(${circN} − 1)!`} = {fmtNum(calc.total)} วิธี
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {mode === 'tie' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>คนอื่น (นอกมัด)</span>
              <span>{tieOthers} คน</span>
            </div>
            <input
              type="range"
              min="1"
              max="4"
              value={tieOthers}
              onChange={(e) => setTieOthers(safeInt(e.target.value, 1, 4))}
              className="range-input"
            />
          </div>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>คนในมัด (ติดกัน)</span>
              <span>{tieBundle} คน</span>
            </div>
            <input
              type="range"
              min="2"
              max="4"
              value={tieBundle}
              onChange={(e) => setTieBundle(safeInt(e.target.value, 2, 4))}
              className="range-input"
            />
          </div>
        </div>
      )}

      {mode === 'gap' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>ชาย (ไม่มีเงื่อนไข)</span>
              <span>{gapBase} คน</span>
            </div>
            <input
              type="range"
              min="2"
              max="5"
              value={gapBase}
              onChange={(e) => {
                const nextBase = safeInt(e.target.value, 2, 5);
                setGapBase(nextBase);
                setGapNoTouch((prev) => Math.min(prev, Math.min(4, nextBase + 1)));
              }}
              className="range-input"
            />
          </div>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>หญิง (ห้ามติดกัน)</span>
              <span>{safeGapNoTouch} คน</span>
            </div>
            <input
              type="range"
              min="1"
              max={Math.min(4, gapBase + 1)}
              value={safeGapNoTouch}
              onChange={(e) => setGapNoTouch(safeInt(e.target.value, 1, Math.min(4, gapBase + 1)))}
              className="range-input"
            />
          </div>
        </div>
      )}

      {mode === 'repeat' && (
        <div>
          <div className="lab-pill-group">
            {REPEAT_PRESETS.map((p) => (
              <button
                key={p.label}
                className={`lab-pill ${repA === p.a && repB === p.b && repC === p.c && repLetters[0] === p.letters[0] ? 'active' : ''}`}
                onClick={() => {
                  setRepA(p.a);
                  setRepB(p.b);
                  setRepC(p.c);
                  setRepLetters(p.letters);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            <div className="slider-group">
              <div className="slider-label-row">
                <span>{repLetters[0] || 'A'} ซ้ำ</span>
                <span>{repA}</span>
              </div>
              <input
                type="range"
                min="1"
                max="4"
                value={repA}
                onChange={(e) => setRepA(safeInt(e.target.value, 1, 4))}
                className="range-input"
              />
            </div>
            <div className="slider-group">
              <div className="slider-label-row">
                <span>{repLetters[1] || 'B'} ซ้ำ</span>
                <span>{repB}</span>
              </div>
              <input
                type="range"
                min="1"
                max="3"
                value={repB}
                onChange={(e) => setRepB(safeInt(e.target.value, 1, 3))}
                className="range-input"
              />
            </div>
            <div className="slider-group">
              <div className="slider-label-row">
                <span>{repLetters[2] || 'C'} ซ้ำ</span>
                <span>{repC}</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                value={repC}
                onChange={(e) => setRepC(safeInt(e.target.value, 0, 2))}
                className="range-input"
              />
            </div>
          </div>
        </div>
      )}

      {mode === 'circle' && (
        <div>
          <div className="slider-group">
            <div className="slider-label-row">
              <span>จำนวนสิ่งของรอบวง (n)</span>
              <span>{circN} ชิ้น</span>
            </div>
            <input
              type="range"
              min="3"
              max="8"
              value={circN}
              onChange={(e) => setCircN(safeInt(e.target.value, 3, 8))}
              className="range-input"
            />
          </div>
          <div className="lab-pill-group">
            <button
              className={`lab-pill ${!flippable ? 'active' : ''}`}
              onClick={() => setFlippable(false)}
            >
              พลิกไม่ได้ (โต๊ะกลม)
            </button>
            <button
              className={`lab-pill ${flippable ? 'active' : ''}`}
              onClick={() => setFlippable(true)}
            >
              พลิกกลับได้ (สร้อยลูกปัด ÷ 2)
            </button>
          </div>
        </div>
      )}

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สูตรคำนวณ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
            {calc.formula}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนวิธีทั้งหมด</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {fmtNum(calc.total)} วิธี
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">{calc.note}</div>
    </div>
  );
}

// ============================================================================
// 4. mc-4: สามเหลี่ยมปาสคาล & ทฤษฎีบททวินาม (a + b)^n
// ============================================================================
function Mc4Lab({ accent = DEFAULT_ACCENT }) {
  const [n, setN] = useState(6);
  const [k, setK] = useState(2);
  const [exprMode, setExprMode] = useState('ab'); // 'ab' | 'minus' | 'x2'

  const safeN = safeInt(n, 1, 6);
  const safeK = safeInt(k, 0, safeN);
  const mirrorK = safeN - safeK;
  const coeff = nCr(safeN, safeK);
  const bPow = exprMode === 'x2' ? Math.pow(2, safeK) : exprMode === 'minus' ? Math.pow(-1, safeK) : 1;
  const numericCoeff = coeff * bPow;

  const formatTerm = (rowN, r, modeVal) => {
    const c = nCr(rowN, r);
    const aExp = rowN - r;
    const bExp = r;
    if (modeVal === 'ab') {
      const cStr = c === 1 && (aExp > 0 || bExp > 0) ? '' : `${c}`;
      const aStr = aExp === 0 ? '' : aExp === 1 ? 'a' : `a${toSup(aExp)}`;
      const bStr = bExp === 0 ? '' : bExp === 1 ? 'b' : `b${toSup(bExp)}`;
      return `${cStr}${aStr}${bStr}`;
    }
    if (modeVal === 'minus') {
      const sign = r % 2 === 1 ? '−' : '';
      const cStr = c === 1 && (aExp > 0 || bExp > 0) ? '' : `${c}`;
      const aStr = aExp === 0 ? '' : aExp === 1 ? 'a' : `a${toSup(aExp)}`;
      const bStr = bExp === 0 ? '' : bExp === 1 ? 'b' : `b${toSup(bExp)}`;
      return `${sign}${cStr}${aStr}${bStr}`;
    }
    const val = c * Math.pow(2, r);
    const xStr = aExp === 0 ? '' : aExp === 1 ? 'x' : `x${toSup(aExp)}`;
    return `${fmtNum(val)}${xStr}`;
  };

  const expansionTerms = useMemo(
    () => Array.from({ length: safeN + 1 }, (_, r) => formatTerm(safeN, r, exprMode)),
    [safeN, exprMode]
  );

  const cellPos = (row, col) => {
    const dx = 41;
    const dy = 22.5;
    return {
      x: 180 + (col - row / 2) * dx,
      y: 19 + row * dy,
    };
  };

  const activePos = cellPos(safeN, safeK);
  const hasLeftParent = safeK > 0;
  const hasRightParent = safeK < safeN;

  return (
    <div>
      <h4 className="lab-title">สามเหลี่ยมปาสคาล & หาพจน์ทวินาม (a + b)ⁿ</h4>
      <p className="lab-desc">
        แตะเลือกช่อง C(n, k) บนพีระมิดปาสคาลได้โดยตรง เพื่อไฮไลต์พจน์ทั่วไป Tₖ₊₁ = C(n, k)aⁿ⁻ᵏbᵏ
      </p>

      <div className="lab-pill-group">
        {[
          { id: 'ab', label: '(a + b)ⁿ' },
          { id: 'minus', label: '(a − b)ⁿ' },
          { id: 'x2', label: '(x + 2)ⁿ' },
        ].map((item) => (
          <button
            key={item.id}
            className={`lab-pill ${exprMode === item.id ? 'active' : ''}`}
            onClick={() => setExprMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="mc4-active-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <linearGradient id="mc4-parent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          {/* Connecting lines from the two Pascal parents */}
          {hasLeftParent && (() => {
            const p = cellPos(safeN - 1, safeK - 1);
            return (
              <line
                x1={p.x}
                y1={p.y + 8}
                x2={activePos.x - 6}
                y2={activePos.y - 8}
                stroke="#10B981"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            );
          })()}
          {hasRightParent && (() => {
            const p = cellPos(safeN - 1, safeK);
            return (
              <line
                x1={p.x}
                y1={p.y + 8}
                x2={activePos.x + 6}
                y2={activePos.y - 8}
                stroke="#10B981"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            );
          })()}

          {/* Pascal Pyramid rows 0..6 */}
          {Array.from({ length: 7 }, (_, row) => {
            const isTargetRow = row === safeN;
            const isDimmed = row > safeN;
            return (
              <g key={row} opacity={isDimmed ? 0.34 : 1}>
                <text
                  x="10"
                  y={cellPos(row, 0).y + 4}
                  fontSize="9.5"
                  fontWeight="700"
                  fill={isTargetRow ? accent : 'var(--text-muted)'}
                >
                  n={row}
                </text>
                {Array.from({ length: row + 1 }, (__, col) => {
                  const pos = cellPos(row, col);
                  const val = nCr(row, col);
                  const isActive = isTargetRow && col === safeK;
                  const isMirror = isTargetRow && col === mirrorK && col !== safeK;
                  const isParent =
                    row === safeN - 1 && (col === safeK - 1 || col === safeK);

                  return (
                    <g
                      key={col}
                      className="svg-spring"
                      style={{
                        cursor: 'pointer',
                        transform: `translate(${pos.x}px, ${pos.y}px) scale(${isActive ? 1.16 : isParent ? 1.06 : 1})`,
                      }}
                      onClick={() => {
                        setN(Math.max(1, row));
                        setK(row === 0 ? 0 : col);
                      }}
                    >
                      <rect
                        x="-18"
                        y="-9.5"
                        width="36"
                        height="19"
                        rx="9.5"
                        fill={
                          isActive
                            ? 'url(#mc4-active-grad)'
                            : isParent
                            ? 'url(#mc4-parent-grad)'
                            : isTargetRow
                            ? 'var(--primary-soft)'
                            : 'var(--glass-soft-bg)'
                        }
                        stroke={
                          isMirror
                            ? '#F59E0B'
                            : isTargetRow && !isActive
                            ? accent
                            : 'var(--border)'
                        }
                        strokeWidth={isMirror ? '1.8' : '1'}
                        strokeDasharray={isMirror ? '3 2' : 'none'}
                      />
                      <text
                        x="0"
                        y="3.8"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="800"
                        fill={isActive || isParent ? '#ffffff' : 'var(--text)'}
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>เลขชี้กำลัง n (1–6)</span>
          <span>
            {exprMode === 'x2' ? `(x + 2)${toSup(safeN)}` : exprMode === 'minus' ? `(a − b)${toSup(safeN)}` : `(a + b)${toSup(safeN)}`}
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="6"
          value={safeN}
          onChange={(e) => {
            const nextN = safeInt(e.target.value, 1, 6);
            setN(nextN);
            if (k > nextN) setK(nextN);
          }}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">
            พจน์ที่ {safeK + 1} (r = {safeK} ⇒ T{toSub(safeK + 1)})
          </div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {formatTerm(safeN, safeK, exprMode)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">
            C({safeN}, {safeK}) = C({safeN}, {mirrorK})
          </div>
          <div className="lab-readout-v">
            {coeff}
            {exprMode === 'x2' ? ` (×2${toSup(safeK)} = ${fmtNum(numericCoeff)})` : ''}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลบวกแถว n = {safeN} (∑C)</div>
          <div className="lab-readout-v">2{toSup(safeN)} = {Math.pow(2, safeN)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จำนวนพจน์ทั้งหมด</div>
          <div className="lab-readout-v">{safeN + 1} พจน์</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>การกระจายเต็มรูป:</strong>{' '}
        {expansionTerms.map((term, idx) => {
          const isCur = idx === safeK;
          const prefix =
            idx === 0 ? '' : exprMode === 'minus' && term.startsWith('−') ? ' − ' : ' + ';
          const clean = idx > 0 && exprMode === 'minus' && term.startsWith('−') ? term.slice(1) : term;
          return (
            <span key={idx}>
              {prefix}
              <span
                style={{
                  fontWeight: isCur ? 800 : 500,
                  color: isCur ? accent : 'inherit',
                  textDecoration: isCur ? 'underline' : 'none',
                }}
              >
                {clean}
              </span>
            </span>
          );
        })}
        <div style={{ marginTop: 4, fontSize: '0.76rem', color: 'var(--text-sub)' }}>
          *ระวัง: พจน์ที่ {safeK + 1} ต้องแทน r = {safeK} (น้อยกว่าลำดับพจน์อยู่ 1)
          {exprMode === 'minus' ? ' และ (-b)ʳ ติดลบเมื่อ r เป็นเลขคี่!' : ''}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. mpr-1: แซมเปิลสเปซ & เหตุการณ์ (เหรียญ 3 เหรียญ, ไพ่ 52 ใบ, ลูกบอลในกล่อง)
// ============================================================================
const COIN_OUTCOMES = ['HHH', 'HHT', 'HTH', 'THH', 'HTT', 'THT', 'TTH', 'TTT'];
const COIN_FILTERS = [
  { id: 'all', label: 'ทั้งหมด S', test: () => true },
  { id: 'h2', label: 'หัวพอดี 2', test: (o) => o.split('').filter((c) => c === 'H').length === 2 },
  { id: 'h1p', label: 'หัว ≥ 1', test: (o) => o.includes('H') },
  { id: 'same', label: 'หน้าเดียวกัน', test: (o) => o === 'HHH' || o === 'TTT' },
  { id: 't2p', label: 'ก้อย ≥ 2', test: (o) => o.split('').filter((c) => c === 'T').length >= 2 },
];

const SUITS = [
  { key: 'S', sym: '♠', name: 'โพดำ', isRed: false },
  { key: 'H', sym: '♥', name: 'โพแดง', isRed: true },
  { key: 'D', sym: '♦', name: 'ข้าวหลามตัด', isRed: true },
  { key: 'C', sym: '♣', name: 'ดอกจิก', isRed: false },
];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const CARD_FILTERS = [
  { id: 'all', label: 'ทั้งหมด S (52)', test: () => true },
  { id: 'face', label: 'หน้าคน J,Q,K (12)', test: (_, r) => r === 'J' || r === 'Q' || r === 'K' },
  { id: 'ace', label: 'เอซ A (4)', test: (_, r) => r === 'A' },
  { id: 'letter', label: 'ตัวอักษร A,J,Q,K (16)', test: (_, r) => ['A', 'J', 'Q', 'K'].includes(r) },
  { id: 'red', label: 'สีแดง ♥♦ (26)', test: (s) => s.isRed },
  { id: 'heart', label: 'โพแดง ♥ (13)', test: (s) => s.key === 'H' },
  { id: 'even', label: 'เลขคู่ 2–10 (20)', test: (_, r) => ['2', '4', '6', '8', '10'].includes(r) },
];

const BALL_ITEMS = [
  { id: 'R1', color: '#E11D48', group: 'R', num: 1 },
  { id: 'R2', color: '#E11D48', group: 'R', num: 2 },
  { id: 'R3', color: '#E11D48', group: 'R', num: 3 },
  { id: 'R4', color: '#E11D48', group: 'R', num: 4 },
  { id: 'B1', color: '#2563EB', group: 'B', num: 1 },
  { id: 'B2', color: '#2563EB', group: 'B', num: 2 },
  { id: 'B3', color: '#2563EB', group: 'B', num: 3 },
  { id: 'G1', color: '#10B981', group: 'G', num: 1 },
  { id: 'G2', color: '#10B981', group: 'G', num: 2 },
  { id: 'G3', color: '#10B981', group: 'G', num: 3 },
];
const BALL_FILTERS = [
  { id: 'all', label: 'ทั้งหมด S (10)', test: () => true },
  { id: 'red', label: 'สีแดง (R)', test: (b) => b.group === 'R' },
  { id: 'notG', label: 'ไม่ใช่เขียว', test: (b) => b.group !== 'G' },
  { id: 'even', label: 'หมายเลขคู่', test: (b) => b.num % 2 === 0 },
  { id: 'rOr1', label: 'แดง หรือ เลข 1', test: (b) => b.group === 'R' || b.num === 1 },
];

function Mpr1Lab({ accent = DEFAULT_ACCENT }) {
  const [exp, setExp] = useState('cards'); // 'coins' | 'cards' | 'balls'
  const [filterId, setFilterId] = useState('face');

  const filters = exp === 'coins' ? COIN_FILTERS : exp === 'cards' ? CARD_FILTERS : BALL_FILTERS;
  const activeFilter = filters.find((f) => f.id === filterId) || filters[0];

  const stats = useMemo(() => {
    if (exp === 'coins') {
      const nE = COIN_OUTCOMES.filter((o) => activeFilter.test(o)).length;
      return { nS: 8, nE, label: 'เหรียญเที่ยงตรง 3 เหรียญ (n(S) = 2³ = 8)' };
    }
    if (exp === 'cards') {
      let nE = 0;
      SUITS.forEach((s) => RANKS.forEach((r) => { if (activeFilter.test(s, r)) nE++; }));
      return { nS: 52, nE, label: 'ไพ่มาตรฐาน 1 สำรับ (หน้าคน J,Q,K = 12 | เอซ A = 4 | ตัวอักษร = 16)' };
    }
    const nE = BALL_ITEMS.filter((b) => activeFilter.test(b)).length;
    return { nS: 10, nE, label: 'กล่องลูกบอลที่มีหมายเลขกำกับ (แดง 4, น้ำเงิน 3, เขียว 3)' };
  }, [exp, activeFilter]);

  const switchExp = (next) => {
    setExp(next);
    setFilterId(next === 'cards' ? 'face' : next === 'coins' ? 'h2' : 'red');
  };

  return (
    <div>
      <h4 className="lab-title">สำรวจแซมเปิลสเปซ (S) และเหตุการณ์ (E)</h4>
      <p className="lab-desc">เลือกการทดลองสุ่มแล้วกดตัวกรองเหตุการณ์เพื่อเน้นผลลัพธ์ n(E) จากทั้งหมด n(S)</p>

      <div className="lab-pill-group">
        {[
          { id: 'coins', label: 'เหรียญ 3 เหรียญ' },
          { id: 'cards', label: 'ไพ่ 52 ใบ' },
          { id: 'balls', label: 'ลูกบอลในกล่อง' },
        ].map((item) => (
          <button
            key={item.id}
            className={`lab-pill ${exp === item.id ? 'active' : ''}`}
            onClick={() => switchExp(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`lab-pill ${activeFilter.id === f.id ? 'active' : ''}`}
            onClick={() => setFilterId(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="mpr1-coin-h" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="mpr1-coin-t" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="mpr1-match-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>

          {exp === 'coins' && (
            <g>
              {COIN_OUTCOMES.map((out, idx) => {
                const col = idx % 4;
                const row = Math.floor(idx / 4);
                const x = 22 + col * 81;
                const y = 18 + row * 66;
                const match = activeFilter.test(out);
                return (
                  <g
                    key={out}
                    className="svg-spring"
                    style={{
                      transform: `translate(${x}px, ${y}px) scale(${match ? 1.04 : 0.96})`,
                      opacity: match ? 1 : 0.42,
                    }}
                  >
                    <rect
                      width="72"
                      height="54"
                      rx="12"
                      fill={match ? 'var(--primary-soft)' : 'var(--glass-soft-bg)'}
                      stroke={match ? accent : 'var(--border)'}
                      strokeWidth={match ? '2' : '1'}
                    />
                    {out.split('').map((ch, ci) => (
                      <g key={ci} transform={`translate(${16 + ci * 20}, 21)`}>
                        <circle
                          r="8.5"
                          fill={ch === 'H' ? 'url(#mpr1-coin-h)' : 'url(#mpr1-coin-t)'}
                        />
                        <text
                          x="0"
                          y="3.5"
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="800"
                          fill="#ffffff"
                        >
                          {ch}
                        </text>
                      </g>
                    ))}
                    <text
                      x="36"
                      y="45"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fill="var(--text)"
                    >
                      {out}
                    </text>
                  </g>
                );
              })}
              <text x="180" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
                *HHT ≠ HTH ≠ THH ต้องแยกตำแหน่งแต่ละเหรียญเสมอ (S มี 8 แบบเท่ากัน)
              </text>
            </g>
          )}

          {exp === 'cards' && (
            <g>
              {RANKS.map((rk, ci) => (
                <text
                  key={rk}
                  x={43 + ci * 24.2}
                  y="19"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={['A', 'J', 'Q', 'K'].includes(rk) ? 'var(--warning)' : 'var(--text-sub)'}
                >
                  {rk}
                </text>
              ))}

              {SUITS.map((s, ri) => (
                <g key={s.key}>
                  <text
                    x="18"
                    y={46 + ri * 31}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill={s.isRed ? '#E11D48' : 'var(--text)'}
                  >
                    {s.sym}
                  </text>
                  {RANKS.map((rk, ci) => {
                    const match = activeFilter.test(s, rk);
                    const x = 32 + ci * 24.2;
                    const y = 28 + ri * 31;
                    return (
                      <g
                        key={`${s.key}-${rk}`}
                        className="svg-smooth"
                        style={{ opacity: match ? 1 : 0.28 }}
                      >
                        <rect
                          x={x}
                          y={y}
                          width="22"
                          height="26"
                          rx="4.5"
                          fill={
                            match
                              ? s.isRed
                                ? '#E11D48'
                                : accent
                              : 'var(--glass-soft-bg)'
                          }
                          stroke={match ? 'none' : 'var(--border)'}
                          strokeWidth="0.8"
                        />
                        <text
                          x={x + 11}
                          y={y + 16.5}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="800"
                          fill={match ? '#ffffff' : 'var(--text-muted)'}
                        >
                          {rk}
                        </text>
                      </g>
                    );
                  })}
                </g>
              ))}

              <text x="180" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">
                หน้าคน (J,Q,K) = 12 ใบ • เอซ (A) = 4 ใบ • ตัวอักษร = 16 ใบ • เลข = 36 ใบ
              </text>
            </g>
          )}

          {exp === 'balls' && (
            <g>
              <rect
                x="20"
                y="18"
                width="320"
                height="128"
                rx="18"
                fill="var(--glass-soft-bg)"
                stroke="var(--border)"
                strokeWidth="1.6"
              />
              {BALL_ITEMS.map((b, idx) => {
                const col = idx % 5;
                const row = Math.floor(idx / 5);
                const bx = 60 + col * 60;
                const by = 54 + row * 56;
                const match = activeFilter.test(b);
                return (
                  <g
                    key={b.id}
                    className="svg-spring"
                    style={{
                      transform: `translate(${bx}px, ${by}px) scale(${match ? 1.14 : 0.9})`,
                      opacity: match ? 1 : 0.34,
                    }}
                  >
                    {match && (
                      <circle r="22" fill="none" stroke={b.color} strokeWidth="2" strokeDasharray="3 2" />
                    )}
                    <circle r="18" fill={b.color} />
                    <text x="0" y="4.5" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                      {b.id}
                    </text>
                  </g>
                );
              })}
              <text x="180" y="164" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-sub)">
                ติดหมายเลข R1–R4, B1–B3, G1–G3 เพื่อให้ทุกลูกมีโอกาสเท่ากัน (1/10)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ขนาดเหตุการณ์ / แซมเปิลสเปซ</div>
          <div className="lab-readout-v">
            n(E) = {stats.nE} / n(S) = {stats.nS}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความน่าจะเป็น P(E)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {formatFrac(stats.nE, stats.nS)} ({fmtPct(stats.nE, stats.nS)})
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>{activeFilter.label}:</strong> {stats.label} — พบผลลัพธ์ตรงเงื่อนไข{' '}
        <strong>{stats.nE}</strong> แบบจากทั้งหมด <strong>{stats.nS}</strong> แบบ
      </div>
    </div>
  );
}

// ============================================================================
// 6. mpr-2: นิยาม P(E), เส้นสเกล 0 → 1 & กฎจำนวนมาก (Law of Large Numbers)
// ============================================================================
function Mpr2Lab({ accent = DEFAULT_ACCENT }) {
  const [favorable, setFavorable] = useState(3);
  const [trials, setTrials] = useState(0);
  const [hits, setHits] = useState(0);
  const [history, setHistory] = useState([]);

  const safeFav = safeInt(favorable, 0, 10);
  const theo = safeFav / 10;
  const expFreq = trials > 0 ? hits / trials : null;

  const runBatch = (count) => {
    const k = Math.max(1, Math.min(100, count));
    let newHits = 0;
    for (let i = 0; i < k; i++) {
      if (Math.random() < theo) newHits++;
    }
    const nextTrials = trials + k;
    const nextHits = hits + newHits;
    setTrials(nextTrials);
    setHits(nextHits);
    setHistory((prev) => {
      const next = [...prev, { t: nextTrials, f: nextHits / nextTrials }];
      return next.length > 36 ? next.slice(next.length - 36) : next;
    });
  };

  const resetSim = () => {
    setTrials(0);
    setHits(0);
    setHistory([]);
  };

  const barX0 = 36;
  const barW = 288;
  const theoX = barX0 + theo * barW;
  const expX = expFreq !== null ? barX0 + expFreq * barW : barX0;

  // Chart coordinates
  const cX0 = 36;
  const cY0 = 96;
  const cW = 288;
  const cH = 54;
  const theoY = cY0 + cH * (1 - theo);

  const linePath = useMemo(() => {
    if (history.length === 0) return '';
    return history
      .map((pt, i) => {
        const px =
          history.length === 1
            ? cX0 + cW * 0.5
            : cX0 + (i / (history.length - 1)) * cW;
        const py = cY0 + cH * (1 - pt.f);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');
  }, [history]);

  return (
    <div>
      <h4 className="lab-title">เส้นสเกล P(E): 0 → 1 & จำลองกฎจำนวนมาก</h4>
      <p className="lab-desc">
        ปรับจำนวนผลลัพธ์ n(E) จาก 10 แบบ แล้วกดสุ่มหลายครั้งเพื่อดูความถี่ทดลองลู่เข้าหา P(E)
      </p>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>จำนวนผลลัพธ์ที่สนใจ n(E) จาก 10 แบบ</span>
          <span style={{ color: accent }}>
            {safeFav}/10 = {theo.toFixed(1)}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          value={safeFav}
          onChange={(e) => {
            setFavorable(safeInt(e.target.value, 0, 10));
            resetSim();
          }}
          className="range-input"
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        <button className="btn btn-primary btn-sm" onClick={() => runBatch(10)}>
          สุ่ม 10 ครั้ง
        </button>
        <button className="btn btn-soft btn-sm" onClick={() => runBatch(100)}>
          สุ่ม 100 ครั้ง
        </button>
        <button className="btn btn-outline btn-sm" onClick={resetSim}>
          รีเซ็ต
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="mpr2-scale-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>

          {/* Scale bar */}
          <text x="180" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            ขอบเขตความน่าจะเป็น: 0 ≤ P(E) ≤ 1
          </text>
          <rect x={barX0} y="38" width={barW} height="12" rx="6" fill="url(#mpr2-scale-grad)" />

          {/* Tick labels */}
          <text x={barX0 - 4} y="64" textAnchor="start" fontSize="9.5" fontWeight="700" fill="var(--danger)">
            0 (เป็นไปไม่ได้)
          </text>
          <text x={barX0 + barW / 2} y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warning)">
            0.5
          </text>
          <text x={barX0 + barW + 4} y="64" textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--success)">
            1 (แน่นอน)
          </text>

          {/* Theoretical marker above bar */}
          <g className="svg-spring" style={{ transform: `translate(${theoX}px, 34px)` }}>
            <polygon points="0,3 -6,-6 6,-6" fill={accent} />
            <rect x="-20" y="-20" width="40" height="14" rx="5" fill={accent} />
            <text x="0" y="-9.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#ffffff">
              ทฤษฎี
            </text>
          </g>

          {/* Experimental marker below bar */}
          {expFreq !== null && (
            <g className="svg-spring" style={{ transform: `translate(${expX}px, 53px)` }}>
              <circle cy="0" r="5" fill="#EC4899" stroke="var(--bg-elev)" strokeWidth="1.5" />
            </g>
          )}

          {/* Convergence chart */}
          <rect
            x={cX0}
            y={cY0}
            width={cW}
            height={cH}
            rx="8"
            fill="var(--glass-soft-bg)"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text x="29" y={cY0 + 6} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
            1
          </text>
          <text x="29" y={cY0 + cH + 2} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
            0
          </text>
          {/* Dashed theoretical reference */}
          <line
            x1={cX0}
            y1={theoY}
            x2={cX0 + cW}
            y2={theoY}
            stroke={accent}
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
          {history.length > 0 ? (
            <g>
              {history.length > 1 && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="#EC4899"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {(() => {
                const last = history[history.length - 1];
                const lx = history.length === 1 ? cX0 + cW * 0.5 : cX0 + cW;
                const ly = cY0 + cH * (1 - last.f);
                return (
                  <circle
                    cx={lx}
                    cy={ly}
                    r="4"
                    fill="#EC4899"
                    stroke="var(--bg-elev)"
                    strokeWidth="1.5"
                    className="svg-spring"
                  />
                );
              })()}
            </g>
          ) : (
            <text
              x="180"
              y={cY0 + cH / 2 + 4}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="var(--text-muted)"
            >
              กดสุ่ม 10 หรือ 100 ครั้ง เพื่อดูกราฟลู่เข้าหาเส้นประ P(E)
            </text>
          )}

          <text x="180" y="167" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">
            <tspan fill={accent}>— ทฤษฎี P(E) = {theo.toFixed(2)}</tspan>
            <tspan dx="12" fill="#EC4899">
              ● ทดลอง {expFreq !== null ? `${expFreq.toFixed(2)} (${trials} ครั้ง)` : 'ยังไม่สุ่ม'}
            </tspan>
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ทฤษฎี P(E) = n(E)/n(S)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {formatFrac(safeFav, 10)} ({theo.toFixed(2)} = {safeFav * 10}%)
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลทดลอง ({fmtNum(trials)} ครั้ง)</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>
            {expFreq !== null ? `${hits}/${trials} (${expFreq.toFixed(2)})` : '—'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ส่วนต่าง |ทฤษฎี − ทดลอง|</div>
          <div className="lab-readout-v">
            {expFreq !== null ? Math.abs(theo - expFreq).toFixed(3) : '—'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เหตุการณ์เติมเต็ม P(E′)</div>
          <div className="lab-readout-v">
            {formatFrac(10 - safeFav, 10)} ({(1 - theo).toFixed(2)})
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>สมบัติเด่น:</strong>{' '}
        {safeFav === 0
          ? 'เมื่อ n(E) = 0 จะได้ P(∅) = 0 (เหตุการณ์ที่เป็นไปไม่ได้)'
          : safeFav === 10
          ? 'เมื่อ n(E) = n(S) จะได้ P(S) = 1 (เหตุการณ์ที่เกิดขึ้นแน่นอน)'
          : 'ยิ่งทดลองจำนวนมาก ความถี่สัมพัทธ์ (จุดสีชมพู) จะยิ่งเข้าใกล้ค่าทฤษฎี P(E) = n(E)/n(S)'}
      </div>
    </div>
  );
}

// ============================================================================
// 7. mpr-3: หยิบพร้อมกัน vs หยิบทีละลูก (ไม่ใส่คืน / ใส่คืน)
// ============================================================================
function Mpr3Lab({ accent = DEFAULT_ACCENT }) {
  const [red, setRed] = useState(4);
  const [blue, setBlue] = useState(6);
  const [mode, setMode] = useState('no-replace'); // 'simul' | 'no-replace' | 'replace'
  const [target, setTarget] = useState('RR'); // 'RR' | 'BB' | 'SAME' | 'DIFF'

  const R = safeInt(red, 1, 7);
  const B = safeInt(blue, 1, 7);
  const N = R + B;

  const calc = useMemo(() => {
    const cTotal = nCr(N, 2);
    const cRR = nCr(R, 2);
    const cBB = nCr(B, 2);
    const cDiff = R * B;

    const nrDen = N * (N - 1);
    const nrRR = R * (R - 1);
    const nrRB = R * B;
    const nrBR = B * R;
    const nrBB = B * (B - 1);

    const rpDen = N * N;
    const rpRR = R * R;
    const rpRB = R * B;
    const rpBR = B * R;
    const rpBB = B * B;

    const pick = (t, rr, bb, diff) => {
      if (t === 'RR') return rr;
      if (t === 'BB') return bb;
      if (t === 'SAME') return rr + bb;
      return diff;
    };

    const den = mode === 'simul' ? cTotal : mode === 'no-replace' ? nrDen : rpDen;
    const num =
      mode === 'simul'
        ? pick(target, cRR, cBB, cDiff)
        : mode === 'no-replace'
        ? pick(target, nrRR, nrBB, nrRB + nrBR)
        : pick(target, rpRR, rpBB, rpRB + rpBR);

    const noRepNum = pick(target, nrRR, nrBB, nrRB + nrBR);
    const simulNum = pick(target, cRR, cBB, cDiff);
    const repNum = pick(target, rpRR, rpBB, rpRB + rpBR);

    return {
      den,
      num,
      leaves:
        mode === 'no-replace'
          ? { den: nrDen, rr: nrRR, rb: nrRB, br: nrBR, bb: nrBB }
          : { den: rpDen, rr: rpRR, rb: rpRB, br: rpBR, bb: rpBB },
      simul: { den: cTotal, rr: cRR, diff: cDiff, bb: cBB },
      compare: {
        simul: formatFrac(simulNum, cTotal),
        noRep: formatFrac(noRepNum, nrDen),
        rep: formatFrac(repNum, rpDen),
      },
    };
  }, [R, B, N, mode, target]);

  const isLeafMatch = (leaf) => {
    if (target === 'RR') return leaf === 'RR';
    if (target === 'BB') return leaf === 'BB';
    if (target === 'SAME') return leaf === 'RR' || leaf === 'BB';
    return leaf === 'RB' || leaf === 'BR';
  };

  const balls = useMemo(() => [
    ...Array.from({ length: R }, (_, i) => ({ id: `r${i}`, isRed: true })),
    ...Array.from({ length: B }, (_, i) => ({ id: `b${i}`, isRed: false })),
  ], [R, B]);

  return (
    <div>
      <h4 className="lab-title">จำลองหยิบบอล 2 ลูก: พร้อมกัน vs ไม่ใส่คืน vs ใส่คืน</h4>
      <p className="lab-desc">
        ปรับจำนวนลูกบอลแดง-น้ำเงิน แล้วเทียบแผนภาพต้นไม้ความน่าจะเป็นและเศษส่วนอย่างต่ำ
      </p>

      <div className="lab-pill-group">
        {[
          { id: 'simul', label: 'หยิบพร้อมกัน C(n,2)' },
          { id: 'no-replace', label: 'ทีละลูกไม่ใส่คืน' },
          { id: 'replace', label: 'ทีละลูกใส่คืน' },
        ].map((m) => (
          <button
            key={m.id}
            className={`lab-pill ${mode === m.id ? 'active' : ''}`}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        {[
          { id: 'RR', label: 'แดงทั้งคู่ (RR)' },
          { id: 'BB', label: 'น้ำเงินทั้งคู่ (BB)' },
          { id: 'SAME', label: 'สีเดียวกัน' },
          { id: 'DIFF', label: 'ต่างสี (RB/BR)' },
        ].map((ev) => (
          <button
            key={ev.id}
            className={`lab-pill ${target === ev.id ? 'active' : ''}`}
            onClick={() => setTarget(ev.id)}
          >
            {ev.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <linearGradient id="mpr3-red-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
            <linearGradient id="mpr3-blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="mpr3-urn-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--glass-soft-bg)" />
              <stop offset="100%" stopColor="var(--primary-soft)" />
            </linearGradient>
          </defs>

          {/* Left Urn */}
          <g transform="translate(10, 18)">
            <rect
              x="0"
              y="12"
              width="66"
              height="120"
              rx="14"
              fill="url(#mpr3-urn-grad)"
              stroke="var(--border)"
              strokeWidth="1.6"
            />
            <rect x="8" y="4" width="50" height="12" rx="6" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            {balls.map((b, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              const bx = 17 + col * 16;
              const by = 118 - row * 18;
              return (
                <circle
                  key={b.id}
                  cx={bx}
                  cy={by}
                  r="6.8"
                  fill={b.isRed ? 'url(#mpr3-red-grad)' : 'url(#mpr3-blue-grad)'}
                  className="svg-spring"
                />
              );
            })}
            <text x="33" y="148" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-sub)">
              แดง {R} • น้ำเงิน {B}
            </text>
          </g>

          {/* Right Diagram: Tree vs Combination */}
          {mode !== 'simul' ? (
            <g>
              {/* Start node */}
              <circle cx="102" cy="86" r="14" fill="var(--glass-soft-bg)" stroke={accent} strokeWidth="2" />
              <text x="102" y="90" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--text)">
                เริ่ม
              </text>

              {/* Stage 1 edges */}
              {[
                { label: 'R', y: 48, frac: `${R}/${N}`, grad: 'url(#mpr3-red-grad)', active: isLeafMatch('RR') || isLeafMatch('RB') },
                { label: 'B', y: 124, frac: `${B}/${N}`, grad: 'url(#mpr3-blue-grad)', active: isLeafMatch('BR') || isLeafMatch('BB') },
              ].map((s1) => (
                <g key={s1.label} className="svg-smooth" opacity={s1.active ? 1 : 0.35}>
                  <line x1="115" y1="86" x2="170" y2={s1.y} stroke={s1.active ? accent : 'var(--text-muted)'} strokeWidth={s1.active ? '2.2' : '1.4'} />
                  <text x="142" y={(86 + s1.y) / 2 - 4} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
                    {s1.frac}
                  </text>
                  <circle cx="176" cy={s1.y} r="12" fill={s1.grad} />
                  <text x="176" y={s1.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
                    {s1.label}
                  </text>
                </g>
              ))}

              {/* Stage 2 edges & leaf pills */}
              {[
                { fromY: 48, toY: 26, key: 'RR', frac: mode === 'no-replace' ? `${R - 1}/${N - 1}` : `${R}/${N}`, num: calc.leaves.rr, color: '#E11D48' },
                { fromY: 48, toY: 66, key: 'RB', frac: mode === 'no-replace' ? `${B}/${N - 1}` : `${B}/${N}`, num: calc.leaves.rb, color: '#8B5CF6' },
                { fromY: 124, toY: 106, key: 'BR', frac: mode === 'no-replace' ? `${R}/${N - 1}` : `${R}/${N}`, num: calc.leaves.br, color: '#8B5CF6' },
                { fromY: 124, toY: 146, key: 'BB', frac: mode === 'no-replace' ? `${B - 1}/${N - 1}` : `${B}/${N}`, num: calc.leaves.bb, color: '#2563EB' },
              ].map((s2) => {
                const match = isLeafMatch(s2.key);
                const zero = s2.num === 0;
                return (
                  <g key={s2.key} className="svg-smooth" opacity={match && !zero ? 1 : 0.28}>
                    <line
                      x1="188"
                      y1={s2.fromY}
                      x2="254"
                      y2={s2.toY}
                      stroke={match ? s2.color : 'var(--text-muted)'}
                      strokeWidth={match ? '2.2' : '1.3'}
                      strokeDasharray={zero ? '3 2' : 'none'}
                    />
                    <text
                      x="221"
                      y={(s2.fromY + s2.toY) / 2 - 3}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--text)"
                    >
                      {s2.frac}
                    </text>
                    <rect
                      x="256"
                      y={s2.toY - 12}
                      width="94"
                      height="24"
                      rx="12"
                      fill={match ? s2.color : 'var(--glass-soft-bg)'}
                      stroke={match ? 'none' : 'var(--border)'}
                    />
                    <text
                      x="303"
                      y={s2.toY + 4}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill={match ? '#ffffff' : 'var(--text)'}
                    >
                      {s2.key}: {formatFrac(s2.num, calc.leaves.den)}
                    </text>
                  </g>
                );
              })}
            </g>
          ) : (
            <g>
              <text x="220" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-sub)">
                หยิบพร้อมกันไม่สนลำดับ → n(S) = C({N}, 2) = {calc.simul.den}
              </text>
              {[
                { label: '{R, R}', formula: `C(${R},2) = ${calc.simul.rr}`, num: calc.simul.rr, y: 40, match: target === 'RR' || target === 'SAME', color: '#E11D48' },
                { label: '{R, B}', formula: `C(${R},1)·C(${B},1) = ${calc.simul.diff}`, num: calc.simul.diff, y: 84, match: target === 'DIFF', color: '#8B5CF6' },
                { label: '{B, B}', formula: `C(${B},2) = ${calc.simul.bb}`, num: calc.simul.bb, y: 128, match: target === 'BB' || target === 'SAME', color: '#2563EB' },
              ].map((g) => (
                <g
                  key={g.label}
                  className="svg-spring"
                  style={{
                    transform: `translate(94px, ${g.y}px) scale(${g.match ? 1.03 : 0.97})`,
                    opacity: g.match ? 1 : 0.35,
                  }}
                >
                  <rect
                    width="254"
                    height="34"
                    rx="12"
                    fill={g.match ? g.color : 'var(--glass-soft-bg)'}
                    stroke={g.match ? 'none' : 'var(--border)'}
                  />
                  <text x="14" y="21.5" fontSize="11.5" fontWeight="800" fill={g.match ? '#ffffff' : 'var(--text)'}>
                    {g.label}
                  </text>
                  <text x="120" y="21" textAnchor="middle" fontSize="10" fontWeight="700" fill={g.match ? '#ffffff' : 'var(--text-sub)'}>
                    {g.formula}
                  </text>
                  <text x="240" y="21.5" textAnchor="end" fontSize="11" fontWeight="800" fill={g.match ? '#ffffff' : accent}>
                    {formatFrac(g.num, calc.simul.den)}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ลูกบอลสีแดง (R)</span>
            <span style={{ color: '#E11D48' }}>{R} ลูก</span>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            value={R}
            onChange={(e) => setRed(safeInt(e.target.value, 1, 7))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ลูกบอลสีน้ำเงิน (B)</span>
            <span style={{ color: '#2563EB' }}>{B} ลูก</span>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            value={B}
            onChange={(e) => setBlue(safeInt(e.target.value, 1, 7))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">โหมดปัจจุบัน (เศษส่วนอย่างต่ำ)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {calc.num}/{calc.den} = {formatFrac(calc.num, calc.den)} ({fmtPct(calc.num, calc.den)})
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เทียบครบทั้ง 3 วิธี</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>
            พร้อม: {calc.compare.simul} | ไม่คืน: {calc.compare.noRep} | คืน: {calc.compare.rep}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อสังเกตสำคัญ:</strong>{' '}
        {target === 'DIFF'
          ? 'ต่างสีกันแบบทีละลูกต้องนับ 2 ลำดับ (RB + BR) จึงได้ค่าเท่ากับการหยิบพร้อมกัน แต่แบบใส่คืนตัวส่วนคงที่!'
          : `เมื่อไม่ระบุลำดับสี "หยิบพร้อมกัน" (${calc.compare.simul}) และ "ทีละลูกไม่ใส่คืน" (${calc.compare.noRep}) จะเท่ากันเสมอ ส่วน "ใส่คืน" ได้ ${calc.compare.rep}`}
      </div>
    </div>
  );
}

// ============================================================================
// 8. mpr-4: แผนภาพเวนน์ P(A ∪ B) = P(A) + P(B) - P(A ∩ B) และ P(A′)
// ============================================================================
function Mpr4Lab({ accent = DEFAULT_ACCENT }) {
  const [venn, setVenn] = useState({ nS: 20, nA: 13, nB: 10, nAB: 6 });
  const [region, setRegion] = useState('union'); // 'union' | 'inter' | 'compA' | 'compUnion' | 'onlyA'

  const updateVenn = (next) => {
    const nS = safeInt(next.nS, 4, 52);
    const nA = safeInt(next.nA, 0, nS);
    const nB = safeInt(next.nB, 0, nS);
    const minAB = Math.max(0, nA + nB - nS);
    const maxAB = Math.min(nA, nB);
    const nAB = safeInt(next.nAB, minAB, maxAB);
    setVenn({ nS, nA, nB, nAB });
  };

  const { nS, nA, nB, nAB } = venn;
  const minAB = Math.max(0, nA + nB - nS);
  const maxAB = Math.min(nA, nB);
  const aOnly = nA - nAB;
  const bOnly = nB - nAB;
  const nUnion = nA + nB - nAB;
  const outside = nS - nUnion;
  const compA = nS - nA;
  const isDisjoint = nAB === 0;

  // Circle positions (disjoint slides cleanly apart!)
  const overlapRatio = maxAB > 0 ? nAB / maxAB : 0;
  const r = 49;
  const offset = isDisjoint ? 59 : 33 - overlapRatio * 9;
  const cxA = 180 - offset;
  const cxB = 180 + offset;
  const cy = 88;
  const aLabelX = isDisjoint ? cxA : cxA - 18;
  const bLabelX = isDisjoint ? cxB : cxB + 18;

  const regionInfo = useMemo(() => {
    if (region === 'union') {
      return {
        label: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
        count: nUnion,
        formula: `${nA}/${nS} + ${nB}/${nS} − ${nAB}/${nS} = ${formatFrac(nUnion, nS)}`,
      };
    }
    if (region === 'inter') {
      return {
        label: 'P(A ∩ B) (เกิดทั้งคู่)',
        count: nAB,
        formula: isDisjoint ? '0 (ไม่เกิดร่วมกัน A ∩ B = ∅)' : `${nAB}/${nS} = ${formatFrac(nAB, nS)}`,
      };
    }
    if (region === 'compA') {
      return {
        label: 'P(A′) = 1 − P(A) (ไม่เกิด A)',
        count: compA,
        formula: `1 − ${formatFrac(nA, nS)} = ${formatFrac(compA, nS)}`,
      };
    }
    if (region === 'compUnion') {
      return {
        label: 'P((A ∪ B)′) = P(A′ ∩ B′) (ไม่เกิดทั้งคู่)',
        count: outside,
        formula: `1 − ${formatFrac(nUnion, nS)} = ${formatFrac(outside, nS)}`,
      };
    }
    return {
      label: 'P(A − B) = P(A) − P(A ∩ B) (A อย่างเดียว)',
      count: aOnly,
      formula: `${nA}/${nS} − ${nAB}/${nS} = ${formatFrac(aOnly, nS)}`,
    };
  }, [region, nS, nA, nB, nAB, nUnion, compA, outside, aOnly, isDisjoint]);

  return (
    <div>
      <h4 className="lab-title">แผนภาพเวนน์ P(A ∪ B) & คอมพลีเมนต์ P(A′)</h4>
      <p className="lab-desc">
        ปรับขนาดเซตและส่วนซ้ำ A ∩ B หรือกดปุ่ม &ldquo;ไม่เกิดร่วมกัน&rdquo; เพื่อดูวงกลมแยกจากกัน
      </p>

      <div className="lab-pill-group">
        <button
          className={`lab-pill ${nS === 20 && nA === 13 && nB === 10 && nAB === 6 ? 'active' : ''}`}
          onClick={() => updateVenn({ nS: 20, nA: 13, nB: 10, nAB: 6 })}
        >
          ตัวอย่างคณิต-ฟิสิกส์
        </button>
        <button
          className={`lab-pill ${isDisjoint ? 'active' : ''}`}
          onClick={() => updateVenn({ nS: 20, nA: 8, nB: 6, nAB: 0 })}
        >
          ไม่เกิดร่วมกัน (A∩B=∅)
        </button>
        <button
          className={`lab-pill ${nS === 52 && nA === 13 && nB === 4 && nAB === 1 ? 'active' : ''}`}
          onClick={() => updateVenn({ nS: 52, nA: 13, nB: 4, nAB: 1 })}
        >
          ไพ่ ♥ หรือ K
        </button>
      </div>

      <div className="lab-pill-group">
        {[
          { id: 'union', label: 'A ∪ B' },
          { id: 'inter', label: 'A ∩ B' },
          { id: 'compA', label: 'A′' },
          { id: 'compUnion', label: '(A∪B)′' },
          { id: 'onlyA', label: 'A − B' },
        ].map((p) => (
          <button
            key={p.id}
            className={`lab-pill ${region === p.id ? 'active' : ''}`}
            onClick={() => setRegion(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mpr4-clip-a">
              <circle cx={cxA} cy={cy} r={r} />
            </clipPath>
            <mask id="mpr4-mask-not-a">
              <rect x="20" y="14" width="320" height="146" rx="14" fill="#ffffff" />
              <circle cx={cxA} cy={cy} r={r} fill="#000000" />
            </mask>
            <mask id="mpr4-mask-not-union">
              <rect x="20" y="14" width="320" height="146" rx="14" fill="#ffffff" />
              <circle cx={cxA} cy={cy} r={r} fill="#000000" />
              <circle cx={cxB} cy={cy} r={r} fill="#000000" />
            </mask>
            <mask id="mpr4-mask-a-only">
              <rect x="20" y="14" width="320" height="146" rx="14" fill="#000000" />
              <circle cx={cxA} cy={cy} r={r} fill="#ffffff" />
              <circle cx={cxB} cy={cy} r={r} fill="#000000" />
            </mask>
          </defs>

          {/* Universe box S */}
          <rect
            x="20"
            y="14"
            width="320"
            height="146"
            rx="14"
            fill="var(--glass-soft-bg)"
            stroke="var(--border)"
            strokeWidth="1.8"
          />
          <text x="32" y="30" fontSize="10.5" fontWeight="800" fill="var(--text-sub)">
            S ({nS})
          </text>

          {/* Highlighted shading layer */}
          {region === 'compA' && (
            <rect
              x="20"
              y="14"
              width="320"
              height="146"
              rx="14"
              fill="rgba(245, 158, 11, 0.28)"
              mask="url(#mpr4-mask-not-a)"
              className="svg-smooth"
            />
          )}
          {region === 'compUnion' && (
            <rect
              x="20"
              y="14"
              width="320"
              height="146"
              rx="14"
              fill="rgba(16, 185, 129, 0.28)"
              mask="url(#mpr4-mask-not-union)"
              className="svg-smooth"
            />
          )}
          {region === 'onlyA' && (
            <rect
              x="20"
              y="14"
              width="320"
              height="146"
              rx="14"
              fill="rgba(37, 99, 235, 0.34)"
              mask="url(#mpr4-mask-a-only)"
              className="svg-smooth"
            />
          )}

          {/* Circle A & B base fills */}
          <circle
            cx={cxA}
            cy={cy}
            r={r}
            fill={region === 'union' ? 'rgba(37, 99, 235, 0.28)' : 'rgba(37, 99, 235, 0.11)'}
            stroke={accent}
            strokeWidth="2.4"
            className="svg-smooth"
          />
          <circle
            cx={cxB}
            cy={cy}
            r={r}
            fill={region === 'union' ? 'rgba(236, 72, 153, 0.28)' : 'rgba(236, 72, 153, 0.11)'}
            stroke="#EC4899"
            strokeWidth="2.4"
            className="svg-smooth"
          />

          {/* Exact intersection lens */}
          {!isDisjoint && (
            <circle
              cx={cxB}
              cy={cy}
              r={r}
              clipPath="url(#mpr4-clip-a)"
              fill={region === 'inter' ? 'rgba(139, 92, 246, 0.56)' : region === 'union' ? 'rgba(139, 92, 246, 0.30)' : 'transparent'}
              className="svg-smooth"
            />
          )}

          {/* Labels A / B above circles */}
          <text x={cxA} y="32" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={accent}>
            A ({nA})
          </text>
          <text x={cxB} y="32" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#EC4899">
            B ({nB})
          </text>

          {/* Animated count badges */}
          <g className="svg-spring" style={{ transform: `translate(${aLabelX}px, ${cy}px) scale(${region === 'onlyA' || region === 'union' ? 1.12 : 1})` }}>
            <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--text)">
              {aOnly}
            </text>
          </g>
          <g className="svg-spring" style={{ transform: `translate(${bLabelX}px, ${cy}px) scale(${region === 'union' || region === 'compA' ? 1.12 : 1})` }}>
            <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--text)">
              {bOnly}
            </text>
          </g>
          <g className="svg-spring" style={{ transform: `translate(180px, ${cy}px) scale(${region === 'inter' ? 1.18 : 1})` }}>
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fontSize={isDisjoint ? '13' : '13.5'}
              fontWeight="800"
              fill={isDisjoint ? 'var(--text-muted)' : 'var(--text)'}
            >
              {isDisjoint ? '∅' : nAB}
            </text>
          </g>

          {/* Outside badge */}
          <g
            className="svg-spring"
            style={{
              transform: `translate(302px, 144px) scale(${region === 'compUnion' || region === 'compA' ? 1.08 : 1})`,
            }}
          >
            <rect x="-32" y="-11" width="64" height="20" rx="10" fill={region === 'compUnion' ? '#10B981' : 'var(--bg-elev)'} stroke="var(--border)" />
            <text
              x="0"
              y="3"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill={region === 'compUnion' ? '#ffffff' : 'var(--text-sub)'}
            >
              นอก: {outside}
            </text>
          </g>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ทั้งหมด n(S)</span>
            <span>{nS}</span>
          </div>
          <input
            type="range"
            min="4"
            max="52"
            value={nS}
            onChange={(e) => updateVenn({ ...venn, nS: Number(e.target.value) })}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ส่วนซ้ำ n(A ∩ B)</span>
            <span>{nAB}</span>
          </div>
          <input
            type="range"
            min={minAB}
            max={Math.max(minAB, maxAB)}
            value={nAB}
            disabled={minAB === maxAB}
            onChange={(e) => updateVenn({ ...venn, nAB: Number(e.target.value) })}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>เหตุการณ์ n(A)</span>
            <span style={{ color: accent }}>{nA}</span>
          </div>
          <input
            type="range"
            min="0"
            max={nS}
            value={nA}
            onChange={(e) => updateVenn({ ...venn, nA: Number(e.target.value) })}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>เหตุการณ์ n(B)</span>
            <span style={{ color: '#EC4899' }}>{nB}</span>
          </div>
          <input
            type="range"
            min="0"
            max={nS}
            value={nB}
            onChange={(e) => updateVenn({ ...venn, nB: Number(e.target.value) })}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">{regionInfo.label}</div>
          <div className="lab-readout-v" style={{ color: accent, fontSize: '0.92rem' }}>
            {regionInfo.formula} ({fmtPct(regionInfo.count, nS)})
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">P(A ∪ B)</div>
          <div className="lab-readout-v">
            {formatFrac(nUnion, nS)} ({(nUnion / nS).toFixed(2)})
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">P(A′) = 1 − P(A)</div>
          <div className="lab-readout-v">
            {formatFrac(compA, nS)} ({(compA / nS).toFixed(2)})
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริคสอบ:</strong>{' '}
        {isDisjoint
          ? 'เมื่อ A, B ไม่เกิดร่วมกัน (A ∩ B = ∅) จะได้ P(A ∩ B) = 0 ดังนั้น P(A ∪ B) = P(A) + P(B) (ระวังอย่าสับสนกับเหตุการณ์อิสระ P(A)P(B)!)'
          : `ต้องลบส่วนซ้ำ P(A ∩ B) = ${formatFrac(nAB, nS)} ออกหนึ่งครั้งเสมอ เพราะถูกนับซ้ำทั้งในวง A และวง B — และ "อย่างน้อย 1 อย่าง" = 1 − P(นอกวงกลม) = ${formatFrac(nUnion, nS)}`}
      </div>
    </div>
  );
}

export const MATH_BASIC_LESSON_LABS = {
  'mc-1': Mc1Lab,
  'mc-2': Mc2Lab,
  'mc-3': Mc3Lab,
  'mc-4': Mc4Lab,
  'mpr-1': Mpr1Lab,
  'mpr-2': Mpr2Lab,
  'mpr-3': Mpr3Lab,
  'mpr-4': Mpr4Lab,
};

export default function MathBasicLessonLabSwitch({ lessonId, accent }) {
  const LabComp = MATH_BASIC_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
