import React, { useMemo, useState } from 'react';

const DEFAULT_ACCENT = '#4F6EF7';
const C_PINK = '#EC4899';
const C_GREEN = '#10B981';
const C_AMBER = '#F59E0B';
const C_RED = '#EF4444';
const C_VIOLET = '#8B5CF6';
const C_CYAN = '#06B6D4';

const SUP_MAP = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

function clamp(v, min, max) {
  if (!Number.isFinite(v)) return min;
  return Math.max(min, Math.min(max, v));
}

function safeNum(v, fallback = 0, min = -1e6, max = 1e6) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function safeInt(v, min, max) {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function fmt(v, digits = 2) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return '—';
  const cleaned = Math.abs(v) < 1e-9 ? 0 : v;
  const fixed = cleaned.toFixed(digits);
  return fixed.replace(/\.?0+$/, '') || '0';
}

function fmtFixed(v, digits = 3) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return '—';
  const cleaned = Math.abs(v) < 1e-9 ? 0 : v;
  return cleaned.toFixed(digits);
}

function toSup(n) {
  return String(n)
    .split('')
    .map((ch) => SUP_MAP[ch] || ch)
    .join('');
}

function gcd(a, b) {
  let x = Math.abs(Math.round(Number(a) || 0));
  let y = Math.abs(Math.round(Number(b) || 0));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function fmtShift(varName, shift) {
  if (Math.abs(shift) < 1e-9) return varName;
  return shift > 0 ? `(${varName} - ${fmt(shift)})` : `(${varName} + ${fmt(Math.abs(shift))})`;
}

function fmtConstTail(c) {
  if (Math.abs(c) < 1e-9) return '';
  return c > 0 ? ` + ${fmt(c)}` : ` - ${fmt(Math.abs(c))}`;
}

function fmtCoeffPrefix(a) {
  if (Math.abs(a - 1) < 1e-9) return '';
  if (Math.abs(a + 1) < 1e-9) return '-';
  return fmt(a);
}

function fmtGeneralLine(A, B, C) {
  let a = Math.round(A * 2);
  let b = Math.round(B * 2);
  let c = Math.round(C * 2);
  if (a === 0 && b === 0) return 'ไม่ใช่เส้นตรง';
  const g = gcd(gcd(a, b), c);
  a /= g;
  b /= g;
  c /= g;
  if (a < 0 || (a === 0 && b < 0)) {
    a = -a;
    b = -b;
    c = -c;
  }
  const parts = [];
  if (a !== 0) {
    parts.push(`${a === 1 ? '' : a}x`);
  }
  if (b !== 0) {
    const absB = Math.abs(b);
    const term = `${absB === 1 ? '' : absB}y`;
    if (parts.length === 0) parts.push(b < 0 ? `-${term}` : term);
    else parts.push(b < 0 ? `- ${term}` : `+ ${term}`);
  }
  if (c !== 0) {
    parts.push(c < 0 ? `- ${Math.abs(c)}` : `+ ${c}`);
  }
  return `${parts.join(' ')} = 0`;
}

function buildCurvePath(points) {
  let d = '';
  let pen = false;
  for (let i = 0; i < points.length; i++) {
    const pt = points[i];
    if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
      pen = false;
      continue;
    }
    d += `${pen ? 'L' : 'M'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)} `;
    pen = true;
  }
  return d;
}

function drawRightAngle(vx, vy, u1x, u1y, u2x, u2y, size = 7) {
  const p1x = vx + u1x * size;
  const p1y = vy + u1y * size;
  const p2x = p1x + u2x * size;
  const p2y = p1y + u2y * size;
  const p3x = vx + u2x * size;
  const p3y = vy + u2y * size;
  return `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)} L ${p3x.toFixed(1)} ${p3y.toFixed(1)}`;
}

function CoordGrid({
  cx,
  cy,
  scale,
  w = 360,
  h = 175,
  xStep = 1,
  yStep = 1,
  showTicks = true,
  labelStep = 2,
  padX = 8,
  padY = 8,
}) {
  const minX = Math.ceil((padX - cx) / scale / xStep) * xStep;
  const maxX = Math.floor((w - padX - cx) / scale / xStep) * xStep;
  const minY = Math.ceil((cy - (h - padY)) / scale / yStep) * yStep;
  const maxY = Math.floor((cy - padY) / scale / yStep) * yStep;

  const xLines = [];
  for (let x = minX; x <= maxX + 1e-6; x += xStep) {
    if (Math.abs(x) < 1e-6) continue;
    xLines.push(Math.round(x * 100) / 100);
  }
  const yLines = [];
  for (let y = minY; y <= maxY + 1e-6; y += yStep) {
    if (Math.abs(y) < 1e-6) continue;
    yLines.push(Math.round(y * 100) / 100);
  }

  return (
    <g>
      {xLines.map((x) => (
        <line
          key={`gx-${x}`}
          x1={cx + x * scale}
          y1={padY}
          x2={cx + x * scale}
          y2={h - padY}
          stroke="var(--border)"
          strokeWidth="0.9"
        />
      ))}
      {yLines.map((y) => (
        <line
          key={`gy-${y}`}
          x1={padX}
          y1={cy - y * scale}
          x2={w - padX}
          y2={cy - y * scale}
          stroke="var(--border)"
          strokeWidth="0.9"
        />
      ))}
      <line x1={padX} y1={cy} x2={w - padX} y2={cy} stroke="var(--text-muted)" strokeWidth="1.25" />
      <line x1={cx} y1={padY} x2={cx} y2={h - padY} stroke="var(--text-muted)" strokeWidth="1.25" />
      <text x={w - padX - 2} y={Math.max(16, cy - 5)} textAnchor="end" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        x
      </text>
      <text x={Math.min(w - 14, cx + 6)} y={padY + 9} textAnchor="start" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        y
      </text>
      {showTicks &&
        xLines
          .filter((x) => Math.abs(Math.round(x) % labelStep) === 0 && Math.abs(x - Math.round(x)) < 1e-6)
          .map((x) => {
            const px = cx + x * scale;
            if (px < padX + 10 || px > w - padX - 10) return null;
            return (
              <text
                key={`tx-${x}`}
                x={px}
                y={Math.min(h - 3, cy + 11)}
                textAnchor="middle"
                fontSize="8"
                fill="var(--text-muted)"
              >
                {x}
              </text>
            );
          })}
      {showTicks &&
        yLines
          .filter((y) => Math.abs(Math.round(y) % labelStep) === 0 && Math.abs(y - Math.round(y)) < 1e-6)
          .map((y) => {
            const py = cy - y * scale;
            if (py < padY + 8 || py > h - padY - 6) return null;
            return (
              <text
                key={`ty-${y}`}
                x={Math.max(12, cx - 5)}
                y={py + 3}
                textAnchor="end"
                fontSize="8"
                fill="var(--text-muted)"
              >
                {y}
              </text>
            );
          })}
    </g>
  );
}

// ============================================================================
// 1. mf-1: ผลคูณคาร์ทีเซียน ความสัมพันธ์ โดเมน (Dᵣ) และเรนจ์ (Rᵣ)
// ============================================================================
function Mf1Lab({ accent = DEFAULT_ACCENT }) {
  const [relType, setRelType] = useState('rat'); // 'sqrt' | 'inv' | 'rat'
  const [a, setA] = useState(2);

  const aVal = safeInt(a, -4, 4);
  const aExpr = aVal === 0 ? 'x' : aVal > 0 ? `x - ${aVal}` : `x + ${Math.abs(aVal)}`;
  const isDegenerateRat = relType === 'rat' && aVal === -1;

  const info = useMemo(() => {
    if (relType === 'sqrt') {
      return {
        eq: `y = √(${aExpr})`,
        domain: `[${aVal}, ∞)`,
        range: '[0, ∞)',
        cond: `${aExpr} ≥ 0  ⇒  x ≥ ${aVal}`,
        extra: 'เงื่อนไขแฝง: √A ≥ 0 เสมอ',
        extraColor: C_GREEN,
        dStart: aVal,
        dHole: null,
        rMode: 'ray',
        rVal: 0,
      };
    }
    if (relType === 'inv') {
      return {
        eq: `y = 1 / (${aExpr})`,
        domain: `ℝ - {${aVal}}`,
        range: 'ℝ - {0}',
        cond: `${aExpr} ≠ 0  ⇒  x ≠ ${aVal}`,
        extra: 'ad - bc = 0·(-a) - 1·1 = -1 ≠ 0 ✓',
        extraColor: accent,
        dStart: null,
        dHole: aVal,
        rMode: 'hole',
        rVal: 0,
      };
    }
    if (isDegenerateRat) {
      return {
        eq: `y = (x + 1) / (x + 1)`,
        domain: 'ℝ - {-1}',
        range: '{1}',
        cond: 'x + 1 ≠ 0 ⇒ x ≠ -1 (ตัดทอนได้!)',
        extra: 'ad = bc (1·1 = 1·1) สูตรลัดใช้ไม่ได้!',
        extraColor: C_RED,
        dStart: null,
        dHole: -1,
        rMode: 'dot',
        rVal: 1,
      };
    }
    return {
      eq: `y = (x + 1) / (${aExpr})`,
      domain: `ℝ - {${aVal}}`,
      range: 'ℝ - {1}',
      cond: `${aExpr} ≠ 0  ⇒  x ≠ ${aVal}`,
      extra: `ad - bc = ${-aVal - 1} ≠ 0 (ใช้สูตรลัดได้)`,
      extraColor: C_GREEN,
      dStart: null,
      dHole: aVal,
      rMode: 'hole',
      rVal: 1,
    };
  }, [relType, aVal, aExpr, isDegenerateRat, accent]);

  const x0 = 32;
  const x1 = 328;
  const span = x1 - x0;
  const numToX = (n) => x0 + ((clamp(n, -5, 5) + 5) / 10) * span;
  const dY = 66;
  const rY = 136;

  return (
    <div>
      <h4 className="lab-title">เส้นจำนวนตรวจโดเมน (Dᵣ) & เรนจ์ (Rᵣ)</h4>
      <p className="lab-desc">เลือกชนิดความสัมพันธ์แล้วเลื่อนค่า a เพื่อสังเกตจุดต้องห้ามและช่วงคำตอบบนเส้นจำนวน</p>

      <div className="lab-pill-group">
        {[
          { id: 'sqrt', label: 'y = √(x - a)' },
          { id: 'inv', label: 'y = 1/(x - a)' },
          { id: 'rat', label: 'y = (x+1)/(x-a)' },
        ].map((item) => (
          <button
            key={item.id}
            className={`lab-pill ${relType === item.id ? 'active' : ''}`}
            onClick={() => setRelType(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ค่าคงที่ a</span>
          <span style={{ color: accent }}>
            a = {aVal} {isDegenerateRat ? '(ระวัง: ad = bc!)' : ''}
          </span>
        </div>
        <input
          type="range"
          min="-4"
          max="4"
          step="1"
          value={aVal}
          onChange={(e) => setA(safeInt(e.target.value, -4, 4))}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="mf1-arr-ok" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill={accent} />
            </marker>
            <marker id="mf1-arr-l" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 8 1 L 1 4 L 8 7 Z" fill={accent} />
            </marker>
            <marker id="mf1-arr-gr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill={C_GREEN} />
            </marker>
            <marker id="mf1-arr-gl" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 8 1 L 1 4 L 8 7 Z" fill={C_GREEN} />
            </marker>
          </defs>

          {/* Equation banner */}
          <rect x="86" y="6" width="188" height="22" rx="11" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="180" y="20.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            {info.eq}
          </text>

          {/* Domain Number Line */}
          <text x="20" y="46" fontSize="10" fontWeight="700" fill={accent}>
            โดเมน Dᵣ (ค่า x ที่ใช้ได้)
          </text>
          <text x="340" y="46" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            {info.domain}
          </text>

          {/* Base axis */}
          <line x1={x0} y1={dY} x2={x1} y2={dY} stroke="var(--border)" strokeWidth="2.5" strokeLinecap="round" />

          {/* Forbidden zone for sqrt */}
          {relType === 'sqrt' && (
            <rect
              x={x0}
              y={dY - 8}
              width={Math.max(0, numToX(aVal) - x0)}
              height="16"
              rx="4"
              fill="rgba(239, 68, 68, 0.16)"
            />
          )}

          {/* Allowed domain segment */}
          {relType === 'sqrt' ? (
            <g>
              <line
                x1={numToX(aVal)}
                y1={dY}
                x2={x1 - 2}
                y2={dY}
                stroke={accent}
                strokeWidth="4.5"
                strokeLinecap="round"
                markerEnd="url(#mf1-arr-ok)"
              />
              <circle
                cx={numToX(aVal)}
                cy={dY}
                r="6"
                fill={accent}
                stroke="var(--bg-elev)"
                strokeWidth="2"
                className="svg-smooth"
              />
              <text x={numToX(aVal)} y={dY - 11} textAnchor="middle" fontSize="8.8" fontWeight="700" fill={accent}>
                รวม {aVal}
              </text>
              {aVal > -4.5 && (
                <text
                  x={(x0 + numToX(aVal)) / 2}
                  y={dY + 4}
                  textAnchor="middle"
                  fontSize="8.2"
                  fontWeight="700"
                  fill={C_RED}
                >
                  ห้าม (&lt; {aVal})
                </text>
              )}
            </g>
          ) : (
            <g>
              <line
                x1={x0 + 2}
                y1={dY}
                x2={numToX(aVal) - 6}
                y2={dY}
                stroke={accent}
                strokeWidth="4"
                markerStart="url(#mf1-arr-l)"
              />
              <line
                x1={numToX(aVal) + 6}
                y1={dY}
                x2={x1 - 2}
                y2={dY}
                stroke={accent}
                strokeWidth="4"
                markerEnd="url(#mf1-arr-ok)"
              />
              <circle
                cx={numToX(aVal)}
                cy={dY}
                r="5.8"
                fill="var(--bg-elev)"
                stroke={C_RED}
                strokeWidth="2.5"
                className="svg-smooth"
              />
              <text x={numToX(aVal)} y={dY - 10} textAnchor="middle" fontSize="8.8" fontWeight="700" fill={C_RED}>
                เว้น {aVal}
              </text>
            </g>
          )}

          {/* Domain Ticks */}
          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((t) => (
            <g key={`dt-${t}`}>
              <line x1={numToX(t)} y1={dY + 6} x2={numToX(t)} y2={dY + 10} stroke="var(--text-muted)" strokeWidth="1" />
              {t % 2 === 0 || t === 0 || t === aVal ? (
                <text x={numToX(t)} y={dY + 20} textAnchor="middle" fontSize="8.2" fill={t === aVal ? 'var(--text)' : 'var(--text-muted)'} fontWeight={t === aVal ? '700' : '400'}>
                  {t}
                </text>
              ) : null}
            </g>
          ))}

          {/* Range Number Line */}
          <text x="20" y="116" fontSize="10" fontWeight="700" fill={C_GREEN}>
            เรนจ์ Rᵣ (ค่า y ที่เกิดขึ้นได้)
          </text>
          <text x="340" y="116" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text-sub)">
            {info.range}
          </text>

          <line x1={x0} y1={rY} x2={x1} y2={rY} stroke="var(--border)" strokeWidth="2.5" strokeLinecap="round" />

          {info.rMode === 'ray' && (
            <g>
              <rect
                x={x0}
                y={rY - 8}
                width={numToX(0) - x0}
                height="16"
                rx="4"
                fill="rgba(239, 68, 68, 0.14)"
              />
              <line
                x1={numToX(0)}
                y1={rY}
                x2={x1 - 2}
                y2={rY}
                stroke={C_GREEN}
                strokeWidth="4.5"
                markerEnd="url(#mf1-arr-gr)"
              />
              <circle cx={numToX(0)} cy={rY} r="6" fill={C_GREEN} stroke="var(--bg-elev)" strokeWidth="2" />
              <text x={numToX(0)} y={rY - 10} textAnchor="middle" fontSize="8.8" fontWeight="700" fill={C_GREEN}>
                y ≥ 0
              </text>
              <text x={(x0 + numToX(0)) / 2} y={rY + 4} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={C_RED}>
                √ ไม่ติดลบ
              </text>
            </g>
          )}

          {info.rMode === 'hole' && (
            <g>
              <line
                x1={x0 + 2}
                y1={rY}
                x2={numToX(info.rVal) - 6}
                y2={rY}
                stroke={C_GREEN}
                strokeWidth="4"
                markerStart="url(#mf1-arr-gl)"
              />
              <line
                x1={numToX(info.rVal) + 6}
                y1={rY}
                x2={x1 - 2}
                y2={rY}
                stroke={C_GREEN}
                strokeWidth="4"
                markerEnd="url(#mf1-arr-gr)"
              />
              <circle cx={numToX(info.rVal)} cy={rY} r="5.8" fill="var(--bg-elev)" stroke={C_RED} strokeWidth="2.5" />
              <text x={numToX(info.rVal)} y={rY - 10} textAnchor="middle" fontSize="8.8" fontWeight="700" fill={C_RED}>
                เว้น y = {info.rVal}
              </text>
            </g>
          )}

          {info.rMode === 'dot' && (
            <g>
              <circle cx={numToX(1)} cy={rY} r="6.5" fill={C_GREEN} stroke="var(--bg-elev)" strokeWidth="2" />
              <text x={numToX(1)} y={rY - 11} textAnchor="middle" fontSize="9" fontWeight="700" fill={C_RED}>
                เหลือค่าเดียว y = 1 (ตัด (x+1) ได้!)
              </text>
            </g>
          )}

          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((t) => (
            <g key={`rt-${t}`}>
              <line x1={numToX(t)} y1={rY + 6} x2={numToX(t)} y2={rY + 10} stroke="var(--text-muted)" strokeWidth="1" />
              {t % 2 === 0 || t === 0 || t === 1 ? (
                <text x={numToX(t)} y={rY + 20} textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                  {t}
                </text>
              ) : null}
            </g>
          ))}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">โดเมน (Dᵣ)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {info.domain}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เรนจ์ (Rᵣ)</div>
          <div className="lab-readout-v" style={{ color: C_GREEN }}>
            {info.range}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เงื่อนไขหลักของ x</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
            {info.cond}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตรวจเงื่อนไขเศษส่วน / แฝง</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem', color: info.extraColor }}>
            {info.extra}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรระวัง:</strong> สูตรลัดเศษส่วนเชิงเส้น <code>y = (ax+b)/(cx+d)</code> ใช้ได้เมื่อ{' '}
        <strong>c ≠ 0 และ ad ≠ bc</strong> เท่านั้น (ลองเลื่อน <code>a = -1</code> เพื่อดูกรณีตัดทอนได้จน Rᵣ เหลือ {'{1}'}!) ส่วน{' '}
        <code>y = √(x - a)</code> ต้องคงเงื่อนไขแฝง <strong>y ≥ 0</strong> เสมอ
      </div>
    </div>
  );
}

// ============================================================================
// 2. mf-2: ตรวจฟังก์ชัน, 1-1 และทั่วถึง (Line Scanner)
// ============================================================================
const MF2_CURVES = {
  lin: { label: 'y = x', isFn: true, is11: true, isOntoR: true, rangeStr: 'ℝ' },
  quad: { label: 'y = x²', isFn: true, is11: false, isOntoR: false, rangeStr: '[0, ∞)' },
  cubic: { label: 'y = x³', isFn: true, is11: true, isOntoR: true, rangeStr: 'ℝ' },
  circle: { label: 'x²+y² = 9', isFn: false, is11: false, isOntoR: false, rangeStr: '[-3, 3]' },
};

function Mf2Lab({ accent = DEFAULT_ACCENT }) {
  const [curve, setCurve] = useState('quad');
  const [scanMode, setScanMode] = useState('h'); // 'v' | 'h'
  const [pos, setPos] = useState(2);

  const cx = 180;
  const cy = 90;
  const sc = 20; // ±8.5 x, ±4 y
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  const meta = MF2_CURVES[curve];
  const k = safeNum(pos, 0, -3.5, 3.5);

  const curvePaths = useMemo(() => {
    if (curve === 'lin') {
      return [buildCurvePath([{ x: toX(-4.2), y: toY(-4.2) }, { x: toX(4.2), y: toY(4.2) }])];
    }
    if (curve === 'quad') {
      const pts = [];
      for (let x = -2.1; x <= 2.11; x += 0.08) {
        const y = x * x;
        if (y <= 4.1) pts.push({ x: toX(x), y: toY(y) });
      }
      return [buildCurvePath(pts)];
    }
    if (curve === 'cubic') {
      const pts = [];
      for (let x = -1.62; x <= 1.63; x += 0.05) {
        const y = x * x * x;
        if (Math.abs(y) <= 4.1) pts.push({ x: toX(x), y: toY(y) });
      }
      return [buildCurvePath(pts)];
    }
    return [];
  }, [curve]);

  const intersections = useMemo(() => {
    const pts = [];
    const eps = 1e-7;
    if (scanMode === 'v') {
      // x = k
      if (curve === 'lin') pts.push({ x: k, y: k });
      else if (curve === 'quad') pts.push({ x: k, y: k * k });
      else if (curve === 'cubic') pts.push({ x: k, y: k * k * k });
      else if (curve === 'circle') {
        const rem = 9 - k * k;
        if (rem > eps) {
          const r = Math.sqrt(rem);
          pts.push({ x: k, y: r }, { x: k, y: -r });
        } else if (Math.abs(rem) <= eps) {
          pts.push({ x: k, y: 0 });
        }
      }
    } else {
      // y = k
      if (curve === 'lin') pts.push({ x: k, y: k });
      else if (curve === 'quad') {
        if (k > eps) {
          const r = Math.sqrt(k);
          pts.push({ x: -r, y: k }, { x: r, y: k });
        } else if (Math.abs(k) <= eps) {
          pts.push({ x: 0, y: 0 });
        }
      } else if (curve === 'cubic') {
        pts.push({ x: Math.cbrt(k), y: k });
      } else if (curve === 'circle') {
        const rem = 9 - k * k;
        if (rem > eps) {
          const r = Math.sqrt(rem);
          pts.push({ x: -r, y: k }, { x: r, y: k });
        } else if (Math.abs(rem) <= eps) {
          pts.push({ x: 0, y: k });
        }
      }
    }
    return pts;
  }, [curve, scanMode, k]);

  const count = intersections.length;
  const hitColor = count <= 1 ? C_GREEN : C_RED;

  return (
    <div>
      <h4 className="lab-title">เครื่องสแกนตรวจฟังก์ชัน 1-1 & ทั่วถึง</h4>
      <p className="lab-desc">เลือกความสัมพันธ์ สลับเส้นตั้ง/เส้นนอน แล้วเลื่อนสแกนนับจุดตัดจริงบนกราฟ</p>

      <div className="lab-pill-group">
        {Object.entries(MF2_CURVES).map(([id, item]) => (
          <button key={id} className={`lab-pill ${curve === id ? 'active' : ''}`} onClick={() => setCurve(id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button className={`lab-pill ${scanMode === 'v' ? 'active' : ''}`} onClick={() => setScanMode('v')}>
          เส้นตั้ง (ตรวจฟังก์ชัน)
        </button>
        <button className={`lab-pill ${scanMode === 'h' ? 'active' : ''}`} onClick={() => setScanMode('h')}>
          เส้นนอน (ตรวจ 1-1)
        </button>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>{scanMode === 'v' ? 'ตำแหน่งเส้นตั้ง (x)' : 'ตำแหน่งเส้นนอน (y)'}</span>
          <span style={{ color: C_AMBER }}>
            {scanMode === 'v' ? `x = ${fmt(k, 1)}` : `y = ${fmt(k, 1)}`} (ตัด {count} จุด)
          </span>
        </div>
        <input
          type="range"
          min="-3.5"
          max="3.5"
          step="0.5"
          value={k}
          onChange={(e) => setPos(safeNum(e.target.value, 0, -3.5, 3.5))}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mf2-clip">
              <rect x="8" y="8" width="344" height="159" rx="6" />
            </clipPath>
          </defs>

          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          <g clipPath="url(#mf2-clip)">
            {/* Curve */}
            {curve === 'circle' ? (
              <circle cx={cx} cy={cy} r={3 * sc} fill="none" stroke={accent} strokeWidth="2.8" />
            ) : (
              curvePaths.map((d, idx) => (
                <path key={idx} d={d} fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />
              ))
            )}

            {/* Scanner line */}
            {scanMode === 'v' ? (
              <line x1={toX(k)} y1={8} x2={toX(k)} y2={167} stroke={C_AMBER} strokeWidth="2" strokeDasharray="5 3" />
            ) : (
              <line x1={8} y1={toY(k)} x2={352} y2={toY(k)} stroke={C_AMBER} strokeWidth="2" strokeDasharray="5 3" />
            )}

            {/* Intersection dots */}
            {intersections.map((pt, i) => {
              const px = toX(pt.x);
              const py = toY(pt.y);
              if (py < 8 || py > 167 || px < 8 || px > 352) return null;
              return (
                <g key={i} className="svg-spring">
                  <circle cx={px} cy={py} r="6.5" fill={hitColor} opacity="0.25" />
                  <circle cx={px} cy={py} r="4.5" fill={hitColor} stroke="var(--bg-elev)" strokeWidth="1.5" />
                </g>
              );
            })}
          </g>

          {/* Badge */}
          <rect x="14" y="13" width="128" height="22" rx="11" fill={hitColor} />
          <text x="78" y="27.5" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
            ตัดกราฟ {count} จุด {count <= 1 ? '✓' : '✗ เกิน 1!'}
          </text>

          {/* Off-screen indicator for steep curves */}
          {intersections.some((p) => toY(p.y) < 8 || toY(p.y) > 167) && (
            <rect x="210" y="13" width="136" height="20" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          )}
          {intersections.some((p) => toY(p.y) < 8 || toY(p.y) > 167) && (
            <text x="278" y="26.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-sub)">
              จุดตัดอยู่นอกกรอบ y = {fmt(intersections[0].y, 2)}
            </text>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">เป็นฟังก์ชัน (Vertical)</div>
          <div className="lab-readout-v" style={{ color: meta.isFn ? C_GREEN : C_RED }}>
            {meta.isFn ? 'เป็นฟังก์ชัน ✓' : 'ไม่เป็น ✗ (ตัด 2 จุด)'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ฟังก์ชัน 1-1 (Horizontal)</div>
          <div className="lab-readout-v" style={{ color: meta.is11 ? C_GREEN : C_RED }}>
            {meta.is11 ? 'เป็น 1-1 ✓' : 'ไม่เป็น 1-1 ✗'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ทั่วถึง ℝ → ℝ (Onto)</div>
          <div className="lab-readout-v" style={{ color: meta.isOntoR ? C_GREEN : C_AMBER }}>
            {meta.isOntoR ? 'ทั่วถึง ℝ ✓' : `ไม่ทั่วถึง (R = ${meta.rangeStr})`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">พิกัดจุดตัดปัจจุบัน</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>
            {count === 0
              ? 'ไม่มีจุดตัด'
              : intersections.map((p) => `(${fmt(p.x, 1)}, ${fmt(p.y, 1)})`).join(', ')}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>สรุปจำไว:</strong> เส้นตั้งตัด ≤ 1 จุด → <strong>เป็นฟังก์ชัน</strong> | เส้นนอนตัด ≤ 1 จุด →{' '}
        <strong>เป็น 1-1</strong> (หา <code>f⁻¹</code> ได้) | <strong>ทั่วถึง</strong> คือ R<sub>f</sub> = เซตปลายทาง B พอดี (เช่น{' '}
        <code>f(x) = x²</code> ไม่ทั่วถึง ℝ แต่ทั่วถึง <code>[0, ∞)</code>)
      </div>
    </div>
  );
}

// ============================================================================
// 3. mf-3: พาราโบลา ค่าสูงสุด-ต่ำสุด & ค่าสัมบูรณ์
// ============================================================================
const MF3_A_STEPS = [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2];

function Mf3Lab({ accent = DEFAULT_ACCENT }) {
  const [kind, setKind] = useState('quad'); // 'quad' | 'abs'
  const [aIdx, setAIdx] = useState(5); // a = 1
  const [h, setH] = useState(1);
  const [k, setK] = useState(-2);

  const a = MF3_A_STEPS[safeInt(aIdx, 0, MF3_A_STEPS.length - 1)];
  const hVal = safeInt(h, -3, 3);
  const kVal = safeInt(k, -3, 3);

  const cx = 180;
  const cy = 92;
  const sc = 18;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  const evalFn = (x) => (kind === 'quad' ? a * (x - hVal) * (x - hVal) + kVal : a * Math.abs(x - hVal) + kVal);

  const pathD = useMemo(() => {
    const pts = [];
    for (let x = -9.5; x <= 9.5; x += 0.12) {
      const y = evalFn(x);
      if (y >= -5.2 && y <= 5.2) pts.push({ x: toX(x), y: toY(y) });
      else pts.push(null);
    }
    return buildCurvePath(pts);
  }, [kind, a, hVal, kVal]);

  const vertexEq =
    kind === 'quad'
      ? `y = ${fmtCoeffPrefix(a)}${fmtShift('x', hVal)}²${fmtConstTail(kVal)}`
      : `y = ${fmtCoeffPrefix(a)}|${hVal === 0 ? 'x' : hVal > 0 ? `x - ${hVal}` : `x + ${Math.abs(hVal)}`}|${fmtConstTail(kVal)}`;

  const bGen = -2 * a * hVal;
  const cGen = a * hVal * hVal + kVal;
  const genEq = `y = ${fmtCoeffPrefix(a)}x²${bGen === 0 ? '' : bGen > 0 ? ` + ${fmt(bGen)}x` : ` - ${fmt(Math.abs(bGen))}x`}${fmtConstTail(cGen)}`;

  const isUp = a > 0;
  const rangeStr = isUp ? `[${kVal}, ∞)` : `(-∞, ${kVal}]`;

  return (
    <div>
      <h4 className="lab-title">จุดยอดพาราโบลา ค่าสูงสุด-ต่ำสุด & ค่าสัมบูรณ์</h4>
      <p className="lab-desc">สลับรูป y = a(x-h)² + k กับ y = a|x-h| + k ปรับ a (≠ 0), h, k ดูจุดยอดและแกนสมมาตร</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${kind === 'quad' ? 'active' : ''}`} onClick={() => setKind('quad')}>
          พาราโบลา a(x-h)² + k
        </button>
        <button className={`lab-pill ${kind === 'abs' ? 'active' : ''}`} onClick={() => setKind('abs')}>
          ค่าสัมบูรณ์ a|x-h| + k
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>a</span>
            <span style={{ color: accent }}>{a}</span>
          </div>
          <input
            type="range"
            min="0"
            max={MF3_A_STEPS.length - 1}
            step="1"
            value={aIdx}
            onChange={(e) => setAIdx(safeInt(e.target.value, 0, MF3_A_STEPS.length - 1))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>h</span>
            <span>{hVal}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="3"
            step="1"
            value={hVal}
            onChange={(e) => setH(safeInt(e.target.value, -3, 3))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>k</span>
            <span>{kVal}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="3"
            step="1"
            value={kVal}
            onChange={(e) => setK(safeInt(e.target.value, -3, 3))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mf3-clip">
              <rect x="8" y="8" width="344" height="159" rx="6" />
            </clipPath>
          </defs>

          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          <g clipPath="url(#mf3-clip)">
            {/* Axis of symmetry x = h */}
            <line
              x1={toX(hVal)}
              y1={8}
              x2={toX(hVal)}
              y2={167}
              stroke={C_AMBER}
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            {/* Horizontal level y = k */}
            <line
              x1={8}
              y1={toY(kVal)}
              x2={352}
              y2={toY(kVal)}
              stroke={C_GREEN}
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
            />
            {/* Curve */}
            <path d={pathD} fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Vertex */}
            <circle cx={toX(hVal)} cy={toY(kVal)} r="5.5" fill={C_PINK} stroke="var(--bg-elev)" strokeWidth="2" />
          </g>

          {/* Vertex tag */}
          <text
            x={clamp(toX(hVal) + (hVal > 2 ? -8 : 8), 54, 306)}
            y={clamp(toY(kVal) + (isUp ? 16 : -10), 22, 160)}
            textAnchor={hVal > 2 ? 'end' : 'start'}
            fontSize="9.5"
            fontWeight="700"
            fill={C_PINK}
          >
            V({hVal}, {kVal})
          </text>
          <text
            x={clamp(toX(hVal) + 4, 20, 305)}
            y="20"
            fontSize="8.8"
            fontWeight="700"
            fill={C_AMBER}
          >
            แกน x = {hVal}
          </text>

          {/* Corner pill */}
          <rect x="14" y="13" width="96" height="20" rx="10" fill={isUp ? C_GREEN : C_RED} />
          <text x="62" y="26.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
            {isUp ? 'หงาย • ต่ำสุด' : 'คว่ำ • สูงสุด'} = {kVal}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">{kind === 'quad' ? 'รูปจุดยอด ↔ รูปทั่วไป (ax²+bx+c)' : 'สมการฟังก์ชันค่าสัมบูรณ์'}</div>
          <div className="lab-readout-v" style={{ color: accent, fontSize: '0.88rem' }}>
            {vertexEq} {kind === 'quad' ? `  ⇔  ${genEq}` : ''}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดยอด / แกนสมมาตร</div>
          <div className="lab-readout-v" style={{ color: C_PINK }}>
            ({hVal}, {kVal}) • x = {hVal}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{isUp ? 'ค่าต่ำสุด & เรนจ์' : 'ค่าสูงสุด & เรนจ์'}</div>
          <div className="lab-readout-v" style={{ color: isUp ? C_GREEN : C_RED }}>
            {kVal} • R = {rangeStr}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริคสอบ:</strong> สูตรจุดยอด <code>h = -b/(2a)</code>, <code>k = f(h)</code> — ระวังตอนจัดกำลังสองสมบูรณ์แบบ{' '}
        <code>2(x² - 4x + 4)</code> ต้องลบออกด้วย <strong>2 × 4 = 8</strong> ไม่ใช่แค่ 4!
      </div>
    </div>
  );
}

// ============================================================================
// 4. mf-4: ฟังก์ชันประกอบ f∘g, g∘f และผกผัน f⁻¹
// ============================================================================
const MF4_PAIRS = {
  linQuad: {
    label: 'f=3x-2, g=x²+1',
    fLabel: 'f(u) = 3u - 2',
    gLabel: 'g(x) = x² + 1',
    fInvLabel: 'f⁻¹(x) = (x+2)/3',
    f: (u) => 3 * u - 2,
    g: (x) => x * x + 1,
    fInv: (x) => (x + 2) / 3,
    isF11: true,
    note: 'ตัวอย่างจากบทเรียน: f เป็น 1-1 จึงหา f⁻¹ ได้',
  },
  linLin: {
    label: 'f=2x-5, g=(x+1)/3',
    fLabel: 'f(u) = 2u - 5',
    gLabel: 'g(x) = (x+1)/3',
    fInvLabel: 'f⁻¹(x) = (x+5)/2',
    f: (u) => 2 * u - 5,
    g: (x) => (x + 1) / 3,
    fInv: (x) => (x + 5) / 2,
    isF11: true,
    note: 'เป็น 1-1 ทั้งคู่ → (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹',
  },
  quadLin: {
    label: 'f=x²+1, g=2x-1',
    fLabel: 'f(u) = u² + 1',
    gLabel: 'g(x) = 2x - 1',
    fInvLabel: 'ไม่มี f⁻¹ บน ℝ',
    f: (u) => u * u + 1,
    g: (x) => 2 * x - 1,
    fInv: null,
    isF11: false,
    note: 'f ไม่เป็น 1-1 บน ℝ จึงไม่มี f⁻¹ ที่เป็นฟังก์ชัน',
  },
};

function Mf4Lab({ accent = DEFAULT_ACCENT }) {
  const [pairKey, setPairKey] = useState('linQuad');
  const [mode, setMode] = useState('fog'); // 'fog' | 'gof' | 'inv'
  const [x, setX] = useState(2);

  const pair = MF4_PAIRS[pairKey];
  const xVal = safeInt(x, -3, 5);

  const mid = mode === 'fog' ? pair.g(xVal) : mode === 'gof' ? pair.f(xVal) : pair.isF11 ? pair.fInv(xVal) : null;
  const out = mode === 'fog' ? pair.f(mid) : mode === 'gof' ? pair.g(mid) : pair.isF11 ? pair.f(mid) : null;
  const altFog = pair.f(pair.g(xVal));
  const altGof = pair.g(pair.f(xVal));

  const box1Title = mode === 'fog' ? 'g' : mode === 'gof' ? 'f' : 'f⁻¹';
  const box1Sub = mode === 'fog' ? pair.gLabel.replace('g(x) = ', '') : mode === 'gof' ? pair.fLabel.replace('f(u) = ', '').replace(/u/g, 'x') : pair.fInvLabel.replace('f⁻¹(x) = ', '');
  const box2Title = mode === 'fog' ? 'f' : mode === 'gof' ? 'g' : 'f';
  const box2Sub = mode === 'fog' ? pair.fLabel.replace('f(u) = ', '') : mode === 'gof' ? pair.gLabel.replace('g(x) = ', '').replace(/x/g, 'u') : pair.fLabel.replace('f(u) = ', '');
  const box1Color = mode === 'inv' ? (pair.isF11 ? C_PINK : C_RED) : mode === 'fog' ? C_GREEN : accent;
  const box2Color = mode === 'gof' ? C_GREEN : accent;

  return (
    <div>
      <h4 className="lab-title">เครื่องจักรฟังก์ชันประกอบ (f∘g) & ผกผัน (f⁻¹)</h4>
      <p className="lab-desc">ป้อนค่า x ไหลผ่านกล่องฟังก์ชันทีละขั้น สังเกตว่า f∘g ≠ g∘f และ f(f⁻¹(x)) = x</p>

      <div className="lab-pill-group">
        {Object.entries(MF4_PAIRS).map(([k, val]) => (
          <button key={k} className={`lab-pill ${pairKey === k ? 'active' : ''}`} onClick={() => setPairKey(k)}>
            {val.label}
          </button>
        ))}
      </div>

      <div className="lab-pill-group">
        <button className={`lab-pill ${mode === 'fog' ? 'active' : ''}`} onClick={() => setMode('fog')}>
          f(g(x)) = f∘g
        </button>
        <button className={`lab-pill ${mode === 'gof' ? 'active' : ''}`} onClick={() => setMode('gof')}>
          g(f(x)) = g∘f
        </button>
        <button className={`lab-pill ${mode === 'inv' ? 'active' : ''}`} onClick={() => setMode('inv')}>
          ตรวจ f⁻¹(x)
        </button>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ค่าเริ่มต้นที่ป้อนเข้า (x)</span>
          <span style={{ color: accent }}>x = {xVal}</span>
        </div>
        <input
          type="range"
          min="-3"
          max="5"
          step="1"
          value={xVal}
          onChange={(e) => setX(safeInt(e.target.value, -3, 5))}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="mf4-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {/* Header label */}
          <text x="180" y="21" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-sub)">
            {mode === 'fog'
              ? 'ลำดับ: เข้า g (ตัวหลัง) ก่อน → แล้วส่งเข้า f (ตัวหน้า)'
              : mode === 'gof'
              ? 'ลำดับ: เข้า f (ตัวหลัง) ก่อน → แล้วส่งเข้า g (ตัวหน้า)'
              : 'สมบัติผกผัน: f⁻¹(k) = a  ⇔  f(a) = k'}
          </text>

          {/* Input Node */}
          <g>
            <circle cx="34" cy="84" r="21" fill="var(--glass-soft-bg)" stroke={accent} strokeWidth="2.2" />
            <text x="34" y="79" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">
              เข้า x
            </text>
            <text x="34" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill={accent}>
              {xVal}
            </text>
          </g>

          {/* Arrow 1 */}
          <line x1="57" y1="84" x2="77" y2="84" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#mf4-arr)" />

          {/* Machine Box 1 */}
          <g className="svg-spring">
            <rect x="80" y="54" width="76" height="60" rx="14" fill={box1Color} />
            <text x="118" y="78" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
              {box1Title}
            </text>
            <text x="118" y="97" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#ffffff" opacity="0.92">
              {box1Sub}
            </text>
          </g>

          {/* Arrow 2 + Intermediate pill */}
          <line x1="158" y1="84" x2="201" y2="84" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#mf4-arr)" />
          <g>
            <rect x="163" y="42" width="34" height="22" rx="11" fill="var(--glass-soft-bg)" stroke={C_AMBER} strokeWidth="1.6" />
            <text x="180" y="56.5" textAnchor="middle" fontSize="10" fontWeight="800" fill={C_AMBER}>
              {mid === null ? '✗' : fmt(mid, 2)}
            </text>
            <text x="180" y="37" textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--text-muted)">
              ค่ากลาง
            </text>
          </g>

          {/* Machine Box 2 */}
          <g className="svg-spring">
            <rect x="204" y="54" width="76" height="60" rx="14" fill={mode === 'inv' && !pair.isF11 ? 'var(--border)' : box2Color} />
            <text
              x="242"
              y="78"
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill={mode === 'inv' && !pair.isF11 ? 'var(--text-muted)' : '#ffffff'}
            >
              {box2Title}
            </text>
            <text
              x="242"
              y="97"
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="600"
              fill={mode === 'inv' && !pair.isF11 ? 'var(--text-muted)' : '#ffffff'}
              opacity="0.92"
            >
              {box2Sub}
            </text>
          </g>

          {/* Arrow 3 */}
          <line x1="282" y1="84" x2="302" y2="84" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#mf4-arr)" />

          {/* Output Node */}
          <g>
            <circle
              cx="326"
              cy="84"
              r="22"
              fill={mode === 'inv' && !pair.isF11 ? 'rgba(239,68,68,0.14)' : 'var(--glass-soft-bg)'}
              stroke={mode === 'inv' && !pair.isF11 ? C_RED : C_PINK}
              strokeWidth="2.4"
            />
            <text x="326" y="79" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">
              ผลลัพธ์
            </text>
            <text x="326" y="92" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={mode === 'inv' && !pair.isF11 ? C_RED : C_PINK}>
              {out === null ? '—' : fmt(out, 2)}
            </text>
          </g>

          {/* Bottom comparison strip */}
          <rect x="24" y="132" width="312" height="30" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="180" y="150.5" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
            {mode === 'inv' && !pair.isF11
              ? 'f(x) = x² + 1 ไม่เป็น 1-1 → สลับ x, y แล้วได้ y = ±√(x-1) (ไม่ใช่ฟังก์ชัน!)'
              : `(f∘g)(${xVal}) = ${fmt(altFog, 2)}   |   (g∘f)(${xVal}) = ${fmt(altGof, 2)}   ${
                  Math.abs(altFog - altGof) < 1e-6 ? '(บังเอิญเท่ากัน!)' : '(ไม่เท่ากัน ≠)'
                }`}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ค่ากลางหลังกล่องแรก</div>
          <div className="lab-readout-v" style={{ color: C_AMBER }}>
            {mid === null ? 'ไม่เป็นฟังก์ชัน' : fmt(mid, 2)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">
            {mode === 'fog' ? `(f∘g)(${xVal})` : mode === 'gof' ? `(g∘f)(${xVal})` : `f(f⁻¹(${xVal}))`}
          </div>
          <div className="lab-readout-v" style={{ color: mode === 'inv' && !pair.isF11 ? C_RED : C_PINK }}>
            {out === null ? 'ไม่มี f⁻¹' : fmt(out, 2)}
          </div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">สถานะคู่นี้</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', color: pair.isF11 ? C_GREEN : C_RED }}>
            {pair.note}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กับดักข้อสอบ:</strong> ห้ามสลับลำดับ <code>f∘g</code> กับ <code>g∘f</code> และอินเวอร์สของฟังก์ชันประกอบต้องกลับลำดับเสมอ:{' '}
        <strong>(f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹</strong> (ถอดรองเท้าก่อนค่อยถอดถุงเท้า!)
      </div>
    </div>
  );
}

// ============================================================================
// 5. mel-1: เลขยกกำลังตรรกยะ & รากที่ n
// ============================================================================
function realNthRoot(a, n) {
  if (n <= 0 || !Number.isFinite(a)) return null;
  if (a < 0) {
    if (n % 2 === 0) return null; // undefined in R
    return -Math.pow(-a, 1 / n);
  }
  if (a === 0) return 0;
  return Math.pow(a, 1 / n);
}

function Mel1Lab({ accent = DEFAULT_ACCENT }) {
  const [a, setA] = useState(8);
  const [m, setM] = useState(2);
  const [n, setN] = useState(3);

  const aVal = safeInt(a, -8, 9);
  const mVal = safeInt(m, -2, 3);
  const nVal = safeInt(n, 2, 5);

  const isZeroUndefined = aVal === 0 && mVal <= 0;
  const isEvenNeg = aVal < 0 && nVal % 2 === 0;
  const isUndefined = isZeroUndefined || isEvenNeg;

  const rootVal = isEvenNeg ? null : realNthRoot(aVal, nVal);
  const finalVal = useMemo(() => {
    if (isUndefined || rootVal === null) return null;
    const res = Math.pow(rootVal, mVal);
    return Number.isFinite(res) && Math.abs(res) < 1e6 ? res : null;
  }, [isUndefined, rootVal, mVal]);

  const g = gcd(Math.abs(mVal), nVal);
  const rm = mVal / g;
  const rn = nVal / g;
  const fracStr = rn === 1 ? `${rm}` : `${rm}/${rn}`;
  const isAbsCase = mVal === nVal && nVal % 2 === 0 && aVal < 0;

  return (
    <div>
      <h4 className="lab-title">ตัวแปลงเลขยกกำลังตรรกยะ ↔ รากที่ n</h4>
      <p className="lab-desc">ปรับฐาน a (ลองค่าติดลบด้วย!), เศษ m และราก n เพื่อตรวจนิยามในจำนวนจริง ℝ</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ฐาน a</span>
            <span style={{ color: aVal < 0 ? C_AMBER : accent }}>{aVal}</span>
          </div>
          <input
            type="range"
            min="-8"
            max="9"
            step="1"
            value={aVal}
            onChange={(e) => setA(safeInt(e.target.value, -8, 9))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>กำลัง m</span>
            <span>{mVal}</span>
          </div>
          <input
            type="range"
            min="-2"
            max="3"
            step="1"
            value={mVal}
            onChange={(e) => setM(safeInt(e.target.value, -2, 3))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>รากที่ n</span>
            <span>{nVal} ({nVal % 2 === 0 ? 'คู่' : 'คี่'})</span>
          </div>
          <input
            type="range"
            min="2"
            max="5"
            step="1"
            value={nVal}
            onChange={(e) => setN(safeInt(e.target.value, 2, 5))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="mel1-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {/* Left box: Rational Exponent */}
          <rect x="14" y="24" width="128" height="68" rx="14" fill="var(--glass-soft-bg)" stroke={accent} strokeWidth="2" />
          <text x="78" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
            รูปเลขยกกำลังตรรกยะ
          </text>
          <text x="78" y="70" textAnchor="middle" fontSize="19" fontWeight="800" fill={accent}>
            ({aVal})<tspan fontSize="11" dy="-8">{mVal}/{nVal}</tspan>
          </text>

          {/* Bridge Arrow */}
          <line x1="146" y1="58" x2="178" y2="58" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#mel1-arr)" />
          <text x="162" y="48" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--text-sub)">
            ⇔
          </text>

          {/* Right box: Radical */}
          <rect
            x="182"
            y="24"
            width="164"
            height="68"
            rx="14"
            fill={isUndefined ? 'rgba(239,68,68,0.12)' : 'var(--glass-soft-bg)'}
            stroke={isUndefined ? C_RED : C_GREEN}
            strokeWidth="2"
          />
          <text x="264" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
            รูปรากที่ n (ค่าหลัก)
          </text>
          <text x="264" y="70" textAnchor="middle" fontSize="18" fontWeight="800" fill={isUndefined ? C_RED : C_GREEN}>
            ({toSup(nVal)}√{aVal}){toSup(mVal)}
          </text>

          {/* Bottom Step Banner */}
          {isUndefined ? (
            <g>
              <rect x="18" y="108" width="324" height="52" rx="12" fill={C_RED} />
              <text x="180" y="130" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                {isEvenNeg
                  ? `✗ ไม่นิยามในจำนวนจริง ℝ (รากคู่ n=${nVal} ของจำนวนลบ ${aVal})`
                  : `✗ ไม่นิยามใน ℝ (0⁰ หรือหารด้วย 0 จาก a=0, m=${mVal})`}
              </text>
              <text x="180" y="148" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#ffffff" opacity="0.9">
                {isEvenNeg
                  ? 'รากคู่ต้องได้จำนวนใต้ราก a ≥ 0 เสมอ (ลองเปลี่ยนเป็นรากคี่ n=3 หรือ 5)'
                  : 'เมื่อฐาน a = 0 ต้องให้เลขชี้กำลัง m > 0 เท่านั้น'}
              </text>
            </g>
          ) : (
            <g>
              <rect x="18" y="108" width="324" height="52" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="90" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
                ขั้น 1: {toSup(nVal)}√({aVal})
              </text>
              <text x="90" y="147" textAnchor="middle" fontSize="14" fontWeight="800" fill={accent}>
                ≈ {fmt(rootVal, 3)}
              </text>
              <line x1="158" y1="120" x2="158" y2="148" stroke="var(--border)" strokeWidth="1.5" />
              <text x="248" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
                ขั้น 2: ยกกำลัง {mVal}
              </text>
              <text x="248" y="147" textAnchor="middle" fontSize="14" fontWeight="800" fill={C_GREEN}>
                = {finalVal === null ? '—' : fmt(finalVal, 4)}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ค่าหลักราก {toSup(nVal)}√a</div>
          <div className="lab-readout-v" style={{ color: isEvenNeg ? C_RED : accent }}>
            {isEvenNeg ? 'ไม่นิยามใน ℝ' : fmt(rootVal, 3)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลลัพธ์ ({toSup(nVal)}√a){toSup(mVal)}</div>
          <div className="lab-readout-v" style={{ color: isUndefined ? C_RED : C_GREEN }}>
            {isUndefined ? 'ไม่มีค่าจริง' : finalVal === null ? '—' : fmt(finalVal, 4)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เศษส่วนอย่างต่ำของ m/n</div>
          <div className="lab-readout-v">{fracStr}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สถานะใน ℝ</div>
          <div className="lab-readout-v" style={{ color: isUndefined ? C_RED : C_GREEN, fontSize: '0.84rem' }}>
            {isUndefined ? 'ไม่นิยาม ✗' : nVal % 2 === 0 ? 'นิยาม (a ≥ 0) ✓' : 'นิยามทุกรากคี่ ✓'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จุดพลาดบ่อย:</strong> <code>ⁿ√(xⁿ) = |x|</code> เมื่อ n เป็นเลขคู่ (เช่น <code>√((-5)²) = |-5| = 5</code>) และ{' '}
        {isAbsCase
          ? 'เมื่อกำลังเท่ากับรากคู่ อย่าเผลอตัดเป็นค่าติดลบ!'
          : 'ในนิยาม a^(m/n) ต้องทำ m/n เป็นเศษส่วนอย่างต่ำก่อนเสมอ (ลอง a=8, m=2, n=3 จะได้ 4)'}
      </div>
    </div>
  );
}

// ============================================================================
// 6. mel-2: สมการ-อสมการเอกซ์โพเนนเชียล (กลับเครื่องหมายเมื่อ 0 < a < 1)
// ============================================================================
const MEL2_BASES = [0.25, 0.5, 0.75, 1.5, 2, 3];

function Mel2Lab({ accent = DEFAULT_ACCENT }) {
  const [bIdx, setBIdx] = useState(1); // 0.5
  const [k, setK] = useState(1);
  const [op, setOp] = useState('>'); // '>' | '>=' | '<' | '<='

  const base = MEL2_BASES[safeInt(bIdx, 0, MEL2_BASES.length - 1)];
  const kVal = safeNum(k, 1, -2.5, 2.5);
  const isInc = base > 1;
  const inclusive = op === '>=' || op === '<=';
  const isGt = op === '>' || op === '>=';

  const flippedOp = isInc
    ? op
    : op === '>'
    ? '<'
    : op === '>='
    ? '≤'
    : op === '<'
    ? '>'
    : '≥';
  const origSymbol = op === '>=' ? '≥' : op === '<=' ? '≤' : op;
  const solveRight = isInc ? isGt : !isGt;
  const intervalStr = solveRight
    ? `${inclusive ? '[' : '('}${fmt(kVal, 1)}, ∞)`
    : `(-∞, ${fmt(kVal, 1)}${inclusive ? ']' : ')'}`;

  const akVal = Math.pow(base, kVal);

  // Top curve viewport (y: 6..98)
  const gX0 = 36;
  const gX1 = 330;
  const gY0 = 14;
  const gY1 = 92;
  const gToX = (x) => gX0 + ((x + 3) / 6) * (gX1 - gX0);
  const maxY = 5.5;
  const gToY = (y) => gY1 - (clamp(y, 0, maxY) / maxY) * (gY1 - gY0);

  const curvePts = useMemo(() => {
    const pts = [];
    for (let x = -3; x <= 3.01; x += 0.1) {
      const y = Math.pow(base, x);
      if (y <= maxY + 0.3) pts.push({ x: gToX(x), y: gToY(y) });
      else pts.push(null);
    }
    return buildCurvePath(pts);
  }, [base]);

  const shadePts = useMemo(() => {
    const pts = [];
    const startX = solveRight ? kVal : -3;
    const endX = solveRight ? 3 : kVal;
    for (let x = startX; x <= endX + 0.01; x += 0.1) {
      const y = Math.pow(base, clamp(x, startX, endX));
      pts.push(`${gToX(clamp(x, startX, endX)).toFixed(1)},${gToY(y).toFixed(1)}`);
    }
    if (pts.length < 2) return '';
    return `M ${gToX(startX).toFixed(1)},${gY1} L ${pts.join(' L ')} L ${gToX(endX).toFixed(1)},${gY1} Z`;
  }, [base, kVal, solveRight]);

  // Number line (y: 138)
  const nlY = 140;
  const nlToX = (x) => gX0 + ((clamp(x, -3, 3) + 3) / 6) * (gX1 - gX0);
  const kPx = nlToX(kVal);
  const rayColor = isInc ? C_GREEN : C_RED;

  return (
    <div>
      <h4 className="lab-title">อสมการเอกซ์โพเนนเชียล: สลับเครื่องหมายเมื่อ 0 &lt; a &lt; 1</h4>
      <p className="lab-desc">เลื่อนฐาน a ข้ามเลข 1 ดูกราฟเปลี่ยนจากฟังก์ชันลดเป็นฟังก์ชันเพิ่ม พร้อมช่วงคำตอบบนเส้นจำนวน</p>

      <div className="lab-pill-group">
        {[
          { id: '>', label: 'aˣ > aᵏ' },
          { id: '>=', label: 'aˣ ≥ aᵏ' },
          { id: '<', label: 'aˣ < aᵏ' },
          { id: '<=', label: 'aˣ ≤ aᵏ' },
        ].map((item) => (
          <button key={item.id} className={`lab-pill ${op === item.id ? 'active' : ''}`} onClick={() => setOp(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ฐาน a (ข้าม 1!)</span>
            <span style={{ color: rayColor }}>a = {base}</span>
          </div>
          <input
            type="range"
            min="0"
            max={MEL2_BASES.length - 1}
            step="1"
            value={bIdx}
            onChange={(e) => setBIdx(safeInt(e.target.value, 0, MEL2_BASES.length - 1))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>เลขชี้กำลัง k</span>
            <span>k = {fmt(kVal, 1)}</span>
          </div>
          <input
            type="range"
            min="-2.5"
            max="2.5"
            step="0.5"
            value={kVal}
            onChange={(e) => setK(safeNum(e.target.value, 1, -2.5, 2.5))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="mel2-arr-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill={rayColor} />
            </marker>
            <marker id="mel2-arr-l" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 8 1 L 1 4 L 8 7 Z" fill={rayColor} />
            </marker>
            <clipPath id="mel2-clip">
              <rect x={gX0} y={gY0} width={gX1 - gX0} height={gY1 - gY0 + 1} />
            </clipPath>
          </defs>

          {/* Mini graph box */}
          <rect x={gX0} y={gY0} width={gX1 - gX0} height={gY1 - gY0} rx="6" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <line x1={gToX(0)} y1={gY0} x2={gToX(0)} y2={gY1} stroke="var(--border)" strokeWidth="1" />

          <g clipPath="url(#mel2-clip)">
            {shadePts && <path d={shadePts} fill={rayColor} opacity="0.18" />}
            <line x1={gX0} y1={gToY(akVal)} x2={gX1} y2={gToY(akVal)} stroke={C_AMBER} strokeDasharray="4 3" strokeWidth="1.4" />
            <path d={curvePts} fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <circle cx={gToX(kVal)} cy={gToY(akVal)} r="4.5" fill={C_PINK} stroke="var(--bg-elev)" strokeWidth="1.5" />

          {/* Status badge */}
          <rect x={isInc ? 42 : 210} y="19" width="114" height="19" rx="9.5" fill={rayColor} />
          <text x={isInc ? 99 : 267} y="31.8" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
            {isInc ? 'a > 1 คงเครื่องหมาย' : '0<a<1 กลับเครื่องหมาย!'}
          </text>

          <text x="180" y="109" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            ({base})ˣ {origSymbol} ({base}){Number.isInteger(kVal) ? toSup(kVal) : `^(${fmt(kVal, 1)})`}  ⇒  x {flippedOp} {fmt(kVal, 1)}
          </text>

          {/* Solution Number Line */}
          <line x1={gX0} y1={nlY} x2={gX1} y2={nlY} stroke="var(--border)" strokeWidth="2.5" strokeLinecap="round" />
          {solveRight ? (
            <line x1={kPx} y1={nlY} x2={gX1 - 2} y2={nlY} stroke={rayColor} strokeWidth="4.5" markerEnd="url(#mel2-arr-r)" />
          ) : (
            <line x1={gX0 + 2} y1={nlY} x2={kPx} y2={nlY} stroke={rayColor} strokeWidth="4.5" markerStart="url(#mel2-arr-l)" />
          )}
          <circle
            cx={kPx}
            cy={nlY}
            r="5.8"
            fill={inclusive ? rayColor : 'var(--bg-elev)'}
            stroke={rayColor}
            strokeWidth="2.5"
            className="svg-smooth"
          />
          <text x={kPx} y={nlY - 10} textAnchor="middle" fontSize="9" fontWeight="700" fill={rayColor}>
            {fmt(kVal, 1)}
          </text>

          {[-3, -2, -1, 0, 1, 2, 3].map((t) => (
            <g key={`t-${t}`}>
              <line x1={nlToX(t)} y1={nlY + 6} x2={nlToX(t)} y2={nlY + 10} stroke="var(--text-muted)" strokeWidth="1" />
              <text x={nlToX(t)} y={nlY + 21} textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
                {t}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ประเภทฟังก์ชัน</div>
          <div className="lab-readout-v" style={{ color: rayColor, fontSize: '0.86rem' }}>
            {isInc ? 'เพิ่ม (a > 1) คงเดิม' : 'ลด (0<a<1) กลับข้าง!'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ช่วงคำตอบ (Interval)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {intervalStr}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ค่าขอบเขต aᵏ</div>
          <div className="lab-readout-v">{fmt(akVal, 3)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดทึบ / โปร่ง</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>
            {inclusive ? '● จุดทึบ (รวมขอบ)' : '○ จุดโปร่ง (ไม่รวม)'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริคสอบ:</strong> หากเจอฐานเศษส่วนเช่น <code>(1/2)ˣ</code> ให้แปลงเป็น <code>2⁻ˣ</code> เพื่อให้ฐานมากกว่า 1 จะได้ไม่ต้องเสี่ยงลืมกลับเครื่องหมาย! และอย่าลืม <code>aˣ &gt; 0</code> เสมอตอนแทน <code>A = aˣ</code>
      </div>
    </div>
  );
}

// ============================================================================
// 7. mel-3: สมบัติลอการิทึม 10 ข้อ & เปลี่ยนฐาน
// ============================================================================
const MEL3_BASES = [2, 3, 5, 10];

function Mel3Lab({ accent = DEFAULT_ACCENT }) {
  const [tab, setTab] = useState('prod'); // 'prod' | 'quot' | 'pow' | 'cob' | 'id'
  const [bIdx, setBIdx] = useState(0); // base 2
  const [M, setM] = useState(8);
  const [N, setN] = useState(4);
  const [k, setK] = useState(2);

  const a = MEL3_BASES[safeInt(bIdx, 0, MEL3_BASES.length - 1)];
  const mVal = safeInt(M, 1, 16);
  const nVal = safeInt(N, 1, 8);
  const kVal = safeNum(k, 2, -2, 3);
  const lnA = Math.log(a);

  const calc = useMemo(() => {
    if (tab === 'prod') {
      const p1 = Math.log(mVal) / lnA;
      const p2 = Math.log(nVal) / lnA;
      return {
        ruleNum: 'ข้อ 1',
        lhsLabel: `log${a}(${mVal}×${nVal})`,
        rhsLabel: `log${a}(${mVal}) + log${a}(${nVal})`,
        lhs: Math.log(mVal * nVal) / lnA,
        rhs: p1 + p2,
        parts: [
          { label: `log${a}(${mVal})`, val: p1, color: accent },
          { label: `log${a}(${nVal})`, val: p2, color: C_CYAN },
        ],
        maxAbs: Math.max(2, Math.abs(Math.log(mVal * nVal) / lnA) * 1.15),
      };
    }
    if (tab === 'quot') {
      const p1 = Math.log(mVal) / lnA;
      const p2 = -Math.log(nVal) / lnA;
      const res = Math.log(mVal / nVal) / lnA;
      return {
        ruleNum: 'ข้อ 2',
        lhsLabel: `log${a}(${mVal}/${nVal})`,
        rhsLabel: `log${a}(${mVal}) - log${a}(${nVal})`,
        lhs: res,
        rhs: p1 + p2,
        parts: [
          { label: `log${a}(${mVal})`, val: p1, color: accent },
          { label: `-log${a}(${nVal})`, val: p2, color: C_AMBER },
        ],
        maxAbs: Math.max(2, p1 * 1.2, Math.abs(p2) * 1.2, Math.abs(res) * 1.2),
      };
    }
    if (tab === 'pow') {
      const baseLog = Math.log(mVal) / lnA;
      const res = kVal * baseLog;
      return {
        ruleNum: 'ข้อ 3',
        lhsLabel: `log${a}(${mVal}${toSup(fmt(kVal, 1))})`,
        rhsLabel: `${fmt(kVal, 1)} · log${a}(${mVal})`,
        lhs: Math.log(Math.pow(mVal, kVal)) / lnA,
        rhs: res,
        parts: [{ label: `${fmt(kVal, 1)}×${fmt(baseLog, 2)}`, val: res, color: C_GREEN }],
        maxAbs: Math.max(2, Math.abs(res) * 1.2),
      };
    }
    if (tab === 'cob') {
      const num = Math.log10(mVal);
      const den = Math.log10(a);
      const res = Math.log(mVal) / lnA;
      return {
        ruleNum: 'ข้อ 8 (เปลี่ยนฐาน)',
        lhsLabel: `log${a}(${mVal})`,
        rhsLabel: `log(${mVal}) / log(${a})`,
        lhs: res,
        rhs: den !== 0 ? num / den : 0,
        parts: [{ label: `${fmt(num, 3)} / ${fmt(den, 3)}`, val: num / den, color: C_VIOLET }],
        maxAbs: Math.max(1.5, Math.abs(res) * 1.2),
      };
    }
    // Identity: a^(log_a M) = M
    const exp = Math.log(mVal) / lnA;
    const lhs = Math.pow(a, exp);
    return {
      ruleNum: 'ข้อ 7 (เอกลักษณ์)',
      lhsLabel: `${a}^(log${a}(${mVal}))`,
      rhsLabel: `${mVal}`,
      lhs,
      rhs: mVal,
      parts: [{ label: `log${a}(${mVal}) = ${fmt(exp, 2)}`, val: mVal, color: C_PINK }],
      maxAbs: Math.max(8, mVal * 1.15),
    };
  }, [tab, a, mVal, nVal, kVal, lnA, accent]);

  const hasNeg = tab === 'quot' || (tab === 'pow' && kVal < 0);
  const barX0 = hasNeg ? 196 : 82;
  const halfW = hasNeg ? 110 : 206;
  const scaleX = (v) => (clamp(v, -calc.maxAbs, calc.maxAbs) / calc.maxAbs) * halfW;

  const drawBar = (y, val, color, label) => {
    const wPx = scaleX(val);
    const x = wPx >= 0 ? barX0 : barX0 + wPx;
    return (
      <g>
        <text x="16" y={y + 13} fontSize="8.8" fontWeight="700" fill="var(--text-sub)">
          {label}
        </text>
        <rect
          x={x}
          y={y}
          width={Math.max(2, Math.abs(wPx))}
          height="19"
          rx="5"
          fill={color}
          className="svg-bar"
        />
        <text
          x={wPx >= 0 ? Math.min(346, x + Math.abs(wPx) + 6) : Math.max(78, x - 6)}
          y={y + 13}
          textAnchor={wPx >= 0 ? 'start' : 'end'}
          fontSize="9"
          fontWeight="800"
          fill={color}
        >
          {fmtFixed(val, 3)}
        </text>
      </g>
    );
  };

  return (
    <div>
      <h4 className="lab-title">พิสูจน์สมบัติลอการิทึม & สูตรเปลี่ยนฐาน</h4>
      <p className="lab-desc">เลือกสมบัติแล้วปรับค่า สังเกตความยาวแท่ง LHS และ RHS เท่ากันเป๊ะทุกครั้ง</p>

      <div className="lab-pill-group">
        {[
          { id: 'prod', label: 'คูณ→บวก' },
          { id: 'quot', label: 'หาร→ลบ' },
          { id: 'pow', label: 'ดึงกำลัง' },
          { id: 'cob', label: 'เปลี่ยนฐาน' },
          { id: 'id', label: 'a^(logₐx)' },
        ].map((item) => (
          <button key={item.id} className={`lab-pill ${tab === item.id ? 'active' : ''}`} onClick={() => setTab(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: tab === 'prod' || tab === 'quot' || tab === 'pow' ? '1fr 1fr 1fr' : '1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ฐาน a</span>
            <span style={{ color: accent }}>{a}</span>
          </div>
          <input
            type="range"
            min="0"
            max={MEL3_BASES.length - 1}
            step="1"
            value={bIdx}
            onChange={(e) => setBIdx(safeInt(e.target.value, 0, MEL3_BASES.length - 1))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>{tab === 'cob' ? 'หลัง log b' : tab === 'id' ? 'ค่า x' : 'M'}</span>
            <span>{mVal}</span>
          </div>
          <input
            type="range"
            min="1"
            max="16"
            step="1"
            value={mVal}
            onChange={(e) => setM(safeInt(e.target.value, 1, 16))}
            className="range-input"
          />
        </div>
        {(tab === 'prod' || tab === 'quot') && (
          <div className="slider-group">
            <div className="slider-label-row">
              <span>N</span>
              <span>{nVal}</span>
            </div>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={nVal}
              onChange={(e) => setN(safeInt(e.target.value, 1, 8))}
              className="range-input"
            />
          </div>
        )}
        {tab === 'pow' && (
          <div className="slider-group">
            <div className="slider-label-row">
              <span>กำลัง k</span>
              <span>{fmt(kVal, 1)}</span>
            </div>
            <input
              type="range"
              min="-2"
              max="3"
              step="0.5"
              value={kVal}
              onChange={(e) => setK(safeNum(e.target.value, 2, -2, 3))}
              className="range-input"
            />
          </div>
        )}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <text x="180" y="18" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
            {calc.lhsLabel}  =  {calc.rhsLabel}
          </text>

          {/* Zero guideline */}
          <line x1={barX0} y1="30" x2={barX0} y2="146" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x={barX0} y="158" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            0
          </text>

          {/* LHS bar */}
          {drawBar(42, calc.lhs, accent, 'LHS')}

          {/* RHS bar */}
          {drawBar(74, calc.rhs, C_GREEN, 'RHS')}

          {/* Component breakdown / note bar */}
          <rect x="16" y="109" width="328" height="32" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="180" y="128.5" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text-sub)">
            {calc.parts.map((p) => `${p.label} = ${fmtFixed(p.val, 3)}`).join('   |   ')}
          </text>

          <rect x="116" y="150" width="128" height="19" rx="9.5" fill={C_GREEN} />
          <text x="180" y="162.8" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
            LHS = RHS ✓ ({calc.ruleNum})
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ฝั่งซ้าย (LHS)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {fmtFixed(calc.lhs, 4)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ฝั่งขวา (RHS)</div>
          <div className="lab-readout-v" style={{ color: C_GREEN }}>
            {fmtFixed(calc.rhs, 4)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลต่าง |LHS − RHS|</div>
          <div className="lab-readout-v">{Math.abs(calc.lhs - calc.rhs).toFixed(4)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เงื่อนไขสำคัญ</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
            M, N &gt; 0 • a &gt; 0, ≠ 1
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ห้ามจำสับสน:</strong> <code>log(A + B) ≠ log A + log B</code>! บวก-ลบใช้ได้เฉพาะเมื่อหลัง log คูณ/หารกัน และจำข้อ 4:{' '}
        <code>log_(aⁿ)(Mᵏ) = (k/n) logₐM</code> (กำลังบนเป็นเศษ กำลังฐานเป็นส่วน)
      </div>
    </div>
  );
}

// ============================================================================
// 8. mel-4: ลอการิทึมสามัญ (แมนทิสซา) & ตรวจโดเมนหลัง log > 0
// ============================================================================
function Mel4Lab({ accent = DEFAULT_ACCENT }) {
  const [m, setM] = useState(2.0);
  const [c, setC] = useState(-3);
  const [kDom, setKDom] = useState(2);
  const [xTest, setXTest] = useState(1);

  const mVal = safeNum(m, 2, 1, 9.9);
  const cVal = safeInt(c, -3, 5);
  const mantissa = Math.log10(Math.max(1, mVal)); // strictly [0, 1)
  const logN = cVal + mantissa;
  const nDisplay =
    cVal >= 0
      ? cVal <= 3
        ? fmt(mVal * Math.pow(10, cVal), 1)
        : `${fmt(mVal, 1)}×10${toSup(cVal)}`
      : (mVal * Math.pow(10, cVal)).toFixed(Math.abs(cVal) + 1);

  const kVal = safeInt(kDom, -3, 4);
  const xVal = safeNum(xTest, 1, -4, 7);
  const arg = xVal - kVal;
  const isLogValid = arg > 1e-9;
  const log2Val = isLogValid ? Math.log2(arg) : null;

  // Mantissa gauge (0..1)
  const mgX0 = 32;
  const mgW = 296;
  const mBarW = mantissa * mgW;

  // Domain guard number line (-4..7)
  const dX0 = 32;
  const dX1 = 328;
  const dToX = (v) => dX0 + ((clamp(v, -4, 7) + 4) / 11) * (dX1 - dX0);
  const kPx = dToX(kVal);
  const xPx = dToX(xVal);

  return (
    <div>
      <h4 className="lab-title">ตัวแยก แมนทิสซา-แคแรกเทอริสติก & ตรวจหลัง log &gt; 0</h4>
      <p className="lab-desc">แยก N = M×10ᶜ ดูส่วนทศนิยมไม่ติดลบ และเลื่อน x ทดสอบโดเมนของ log₂(x - k)</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>M (1–9.9)</span>
            <span style={{ color: C_GREEN }}>{fmt(mVal, 1)}</span>
          </div>
          <input
            type="range"
            min="1"
            max="9.9"
            step="0.1"
            value={mVal}
            onChange={(e) => setM(safeNum(e.target.value, 2, 1, 9.9))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>แคแรกฯ c</span>
            <span style={{ color: accent }}>{cVal}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="5"
            step="1"
            value={cVal}
            onChange={(e) => setC(safeInt(e.target.value, -3, 5))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ขอบเขต k</span>
            <span>k = {kVal}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="4"
            step="1"
            value={kVal}
            onChange={(e) => setKDom(safeInt(e.target.value, -3, 4))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ทดสอบ x</span>
            <span style={{ color: isLogValid ? C_GREEN : C_RED }}>x = {fmt(xVal, 1)}</span>
          </div>
          <input
            type="range"
            min="-4"
            max="7"
            step="0.5"
            value={xVal}
            onChange={(e) => setXTest(safeNum(e.target.value, 1, -4, 7))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <marker id="mel4-arr-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill={C_GREEN} />
            </marker>
          </defs>

          {/* Top Section: Common Log Splitter */}
          <text x="20" y="18" fontSize="9.8" fontWeight="700" fill="var(--text)">
            log({nDisplay}) = <tspan fill={accent}>{cVal}</tspan> + <tspan fill={C_GREEN}>{fmtFixed(mantissa, 4)}</tspan> = {fmtFixed(logN, 4)}
          </text>
          <text x="20" y="34" fontSize="8.6" fontWeight="700" fill="var(--text-muted)">
            เกจแมนทิสซา log M ∈ [0, 1) — ต้องไม่ติดลบเสมอ!
          </text>
          <rect x={mgX0} y="41" width={mgW} height="16" rx="8" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <rect x={mgX0} y="41" width={Math.max(3, mBarW)} height="16" rx="8" fill={C_GREEN} className="svg-bar" />
          <text x={mgX0} y="69" fontSize="8.2" fill="var(--text-muted)">
            0
          </text>
          <text x={mgX0 + mgW / 2} y="69" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={C_GREEN}>
            แมนทิสซา = {fmtFixed(mantissa, 4)}
          </text>
          <text x={mgX0 + mgW} y="69" textAnchor="end" fontSize="8.2" fill="var(--text-muted)">
            1
          </text>

          <line x1="16" y1="81" x2="344" y2="81" stroke="var(--border)" strokeWidth="1" />

          {/* Bottom Section: Domain Guard */}
          <text x="20" y="99" fontSize="9.8" fontWeight="700" fill="var(--text)">
            ตรวจโดเมน log₂(x {kVal >= 0 ? `- ${kVal}` : `+ ${Math.abs(kVal)}`}) → หลัง log = {fmt(arg, 1)}
          </text>

          <rect x={dX0} y="114" width={Math.max(0, kPx - dX0)} height="16" rx="4" fill="rgba(239,68,68,0.16)" />
          <line x1={dX0} y1="122" x2={dX1} y2="122" stroke="var(--border)" strokeWidth="2.5" />
          <line x1={kPx + 5} y1="122" x2={dX1 - 2} y2="122" stroke={C_GREEN} strokeWidth="4" markerEnd="url(#mel4-arr-g)" />
          <circle cx={kPx} cy="122" r="5" fill="var(--bg-elev)" stroke={C_RED} strokeWidth="2.2" />

          {/* Test x marker */}
          <circle cx={xPx} cy="122" r="6.5" fill={isLogValid ? accent : C_RED} stroke="var(--bg-elev)" strokeWidth="2" className="svg-smooth" />
          <text x={xPx} y="112" textAnchor="middle" fontSize="8.6" fontWeight="800" fill={isLogValid ? accent : C_RED}>
            x={fmt(xVal, 1)}
          </text>

          {[-4, -2, 0, 2, 4, 6].map((t) => (
            <text key={t} x={dToX(t)} y="142" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
              {t}
            </text>
          ))}

          {/* Status Pill */}
          <rect x="32" y="149" width="296" height="20" rx="10" fill={isLogValid ? C_GREEN : C_RED} />
          <text x="180" y="162.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
            {isLogValid
              ? `✓ ใช้ได้ (x - k = ${fmt(arg, 1)} > 0) → log₂(${fmt(arg, 1)}) = ${fmt(log2Val, 2)}`
              : `✗ คำตอบปลอม! (x - k = ${fmt(arg, 1)} ≤ 0) ต้องตัดทิ้ง!`}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">แคแรกเทอริสติก (c)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {cVal} ({cVal >= 0 ? `${cVal + 1} หลัก` : `0.${'0'.repeat(Math.abs(cVal) - 1)}...`})
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">แมนทิสซา (log M)</div>
          <div className="lab-readout-v" style={{ color: C_GREEN }}>
            {fmtFixed(mantissa, 4)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ค่ารวม log N</div>
          <div className="lab-readout-v">{fmtFixed(logN, 4)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">log₂(x - k)</div>
          <div className="lab-readout-v" style={{ color: isLogValid ? C_GREEN : C_RED }}>
            {isLogValid ? fmt(log2Val, 3) : 'ไม่นิยาม ✗'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กับดักคลาสสิก:</strong> เช่น <code>log(0.002) = -2.6990</code> ห้ามตอบแมนทิสซาเป็น <code>-0.6990</code>! ต้องเขียนเป็น{' '}
        <strong>-3 + 0.3010</strong> (แคแรกฯ = -3, แมนทิสซา = 0.3010) และตรวจ <strong>หลัง log &gt; 0</strong> ของโจทย์เดิมทุกพจน์เสมอ
      </div>
    </div>
  );
}

// ============================================================================
// 9. mg-1: ระยะทาง จุดกึ่งกลาง และจุดแบ่ง m : n
// ============================================================================
function Mg1Lab({ accent = DEFAULT_ACCENT }) {
  const [x1, setX1] = useState(-2);
  const [y1, setY1] = useState(-2);
  const [x2, setX2] = useState(4);
  const [y2, setY2] = useState(1);
  const [m, setM] = useState(1);
  const [n, setN] = useState(2);

  const ax = safeInt(x1, -5, 5);
  const ay = safeInt(y1, -3, 3);
  const bx = safeInt(x2, -5, 5);
  const by = safeInt(y2, -3, 3);
  const mVal = safeInt(m, 1, 5);
  const nVal = safeInt(n, 1, 5);

  const dist = Math.hypot(bx - ax, by - ay);
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  const pxCoord = (nVal * ax + mVal * bx) / (mVal + nVal);
  const pyCoord = (nVal * ay + mVal * by) / (mVal + nVal);

  const cx = 180;
  const cy = 90;
  const sc = 20;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  return (
    <div>
      <h4 className="lab-title">จุดแบ่งส่วนของเส้นตรง (Section Formula m : n)</h4>
      <p className="lab-desc">ปรับพิกัด A, B และอัตราส่วน AP : PB = m : n เพื่อดูจุดแบ่ง P คูณไขว้น้ำหนักเทียบจุดกึ่งกลาง M</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>A: x₁</span><span>{ax}</span></div>
          <input type="range" min="-5" max="5" value={ax} onChange={(e) => setX1(safeInt(e.target.value, -5, 5))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>A: y₁</span><span>{ay}</span></div>
          <input type="range" min="-3" max="3" value={ay} onChange={(e) => setY1(safeInt(e.target.value, -3, 3))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>m (ฝั่ง AP)</span><span style={{ color: C_PINK }}>{mVal}</span></div>
          <input type="range" min="1" max="5" value={mVal} onChange={(e) => setM(safeInt(e.target.value, 1, 5))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>B: x₂</span><span>{bx}</span></div>
          <input type="range" min="-5" max="5" value={bx} onChange={(e) => setX2(safeInt(e.target.value, -5, 5))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>B: y₂</span><span>{by}</span></div>
          <input type="range" min="-3" max="3" value={by} onChange={(e) => setY2(safeInt(e.target.value, -3, 3))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>n (ฝั่ง PB)</span><span style={{ color: accent }}>{nVal}</span></div>
          <input type="range" min="1" max="5" value={nVal} onChange={(e) => setN(safeInt(e.target.value, 1, 5))} className="range-input" />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          {/* Split segments AP (pink) and PB (accent) */}
          <line x1={toX(ax)} y1={toY(ay)} x2={toX(pxCoord)} y2={toY(pyCoord)} stroke={C_PINK} strokeWidth="3.8" strokeLinecap="round" />
          <line x1={toX(pxCoord)} y1={toY(pyCoord)} x2={toX(bx)} y2={toY(by)} stroke={accent} strokeWidth="3.8" strokeLinecap="round" />

          {/* Midpoint M */}
          <rect
            x={toX(mx) - 4}
            y={toY(my) - 4}
            width="8"
            height="8"
            rx="1.5"
            fill={C_GREEN}
            stroke="var(--bg-elev)"
            strokeWidth="1.3"
            transform={`rotate(45 ${toX(mx)} ${toY(my)})`}
          />

          {/* Point P */}
          <circle cx={toX(pxCoord)} cy={toY(pyCoord)} r="5.5" fill={C_AMBER} stroke="var(--bg-elev)" strokeWidth="2" className="svg-smooth" />

          {/* Endpoints A, B */}
          <circle cx={toX(ax)} cy={toY(ay)} r="5.2" fill={C_PINK} stroke="var(--bg-elev)" strokeWidth="1.5" />
          <circle cx={toX(bx)} cy={toY(by)} r="5.2" fill={accent} stroke="var(--bg-elev)" strokeWidth="1.5" />

          {/* Labels */}
          <text x={clamp(toX(ax), 28, 330)} y={clamp(toY(ay) + 15, 18, 166)} textAnchor="middle" fontSize="9" fontWeight="700" fill={C_PINK}>
            A({ax},{ay})
          </text>
          <text x={clamp(toX(bx), 28, 330)} y={clamp(toY(by) - 9, 18, 166)} textAnchor="middle" fontSize="9" fontWeight="700" fill={accent}>
            B({bx},{by})
          </text>
          <text x={clamp(toX(pxCoord), 36, 324)} y={clamp(toY(pyCoord) - 10, 16, 160)} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={C_AMBER}>
            P({fmt(pxCoord, 1)},{fmt(pyCoord, 1)})
          </text>

          {/* Ratio Legend */}
          <rect x="14" y="12" width="128" height="20" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="78" y="25.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
            AP:PB = <tspan fill={C_PINK}>{mVal}</tspan>:<tspan fill={accent}>{nVal}</tspan>  •  <tspan fill={C_GREEN}>◆M</tspan>
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะทาง d(A, B)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {fmt(dist, 2)} หน่วย
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดกึ่งกลาง M (◆ เขียว)</div>
          <div className="lab-readout-v" style={{ color: C_GREEN }}>
            ({fmt(mx, 1)}, {fmt(my, 1)})
          </div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">จุดแบ่ง P = ((n·x₁ + m·x₂)/(m+n), (n·y₁ + m·y₂)/(m+n))</div>
          <div className="lab-readout-v" style={{ color: C_AMBER }}>
            P({fmt(pxCoord, 2)}, {fmt(pyCoord, 2)}) — AP = {fmt(Math.hypot(pxCoord - ax, pyCoord - ay), 2)}, PB = {fmt(Math.hypot(bx - pxCoord, by - pyCoord), 2)}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริคคูณไขว้:</strong> เอาอัตราส่วนฝั่งไกลมาคูณพิกัดตรงข้าม (<strong>n·A + m·B</strong> หาร m+n)! ถ้าย้ายสัดส่วน m น้อยลง จุด P จะชิด A มากขึ้น และสำหรับสี่เหลี่ยมด้านขนาน ABCD ใช้ <code>A + C = B + D</code>
      </div>
    </div>
  );
}

// ============================================================================
// 10. mg-2: ความชัน เส้นขนาน เส้นตั้งฉาก และจุดร่วมเส้นตรง
// ============================================================================
function Mg2Lab({ accent = DEFAULT_ACCENT }) {
  const [mode, setMode] = useState('perp'); // 'par' | 'perp' | 'free'
  const [m1, setM1] = useState(0.5);
  const [m2Free, setM2Free] = useState(-1);
  const [b2, setB2] = useState(1.5);

  const m1Val = safeNum(m1, 0.5, -3, 3);
  const b2Val = safeNum(b2, 1.5, -2.5, 2.5);
  const isM1Zero = Math.abs(m1Val) < 1e-6;
  const isPerpVertical = mode === 'perp' && isM1Zero;
  const m2Val = mode === 'par' ? m1Val : mode === 'perp' ? (isM1Zero ? null : -1 / m1Val) : safeNum(m2Free, -1, -3, 3);

  const prod = m2Val === null ? null : m1Val * m2Val;
  const isParallel = m2Val !== null && Math.abs(m1Val - m2Val) < 1e-4;
  const isPerp = isPerpVertical || (prod !== null && Math.abs(prod + 1) < 1e-3);
  const isCoincident = isParallel && Math.abs(b2Val) < 1e-4;

  const cx = 180;
  const cy = 90;
  const sc = 19;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  const lineEndpoints = (m, b) => [
    { x: toX(-9.5), y: toY(m * -9.5 + b) },
    { x: toX(9.5), y: toY(m * 9.5 + b) },
  ];
  const l1 = lineEndpoints(m1Val, 0);
  const l2 = isPerpVertical
    ? [{ x: toX(b2Val), y: toY(-5) }, { x: toX(b2Val), y: toY(5) }]
    : lineEndpoints(m2Val, b2Val);

  // Intersection & right-angle square when perpendicular
  const ix = isPerpVertical ? b2Val : isParallel ? null : b2Val / (m1Val - m2Val);
  const iy = isPerpVertical ? 0 : ix !== null ? m1Val * ix : null;

  const rightAnglePath = useMemo(() => {
    if (!isPerp || ix === null || iy === null) return null;
    const len1 = Math.hypot(1, m1Val);
    const u1x = 1 / len1;
    const u1y = -m1Val / len1; // screen Y inverted
    let u2x = 0;
    let u2y = -1;
    if (!isPerpVertical && m2Val !== null) {
      const len2 = Math.hypot(1, m2Val);
      u2x = 1 / len2;
      u2y = -m2Val / len2;
    }
    return drawRightAngle(toX(ix), toY(iy), u1x, u1y, u2x, u2y, 8.5);
  }, [isPerp, isPerpVertical, ix, iy, m1Val, m2Val]);

  const theta1 = (Math.atan(m1Val) * 180) / Math.PI;
  const statusText = isCoincident
    ? 'ทับเส้นเดียวกัน (Collinear)'
    : isParallel
    ? 'ขนานกัน (L₁ ∥ L₂)'
    : isPerp
    ? 'ตั้งฉาก 90° (L₁ ⊥ L₂)'
    : 'ตัดกันทั่วไป';
  const statusColor = isParallel ? C_GREEN : isPerp ? C_PINK : C_AMBER;

  return (
    <div>
      <h4 className="lab-title">ความชัน เส้นขนาน เส้นตั้งฉาก & จุดร่วมเส้น</h4>
      <p className="lab-desc">ปรับความชัน m₁ และสลับโหมดขนาน / ตั้งฉาก (สังเกตมุมฉาก 90° และกรณี m₁ = 0!)</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${mode === 'par' ? 'active' : ''}`} onClick={() => setMode('par')}>
          ขนาน (m₁ = m₂)
        </button>
        <button className={`lab-pill ${mode === 'perp' ? 'active' : ''}`} onClick={() => setMode('perp')}>
          ตั้งฉาก (m₁·m₂ = -1)
        </button>
        <button className={`lab-pill ${mode === 'free' ? 'active' : ''}`} onClick={() => setMode('free')}>
          อิสระ (ปรับ m₂ เอง)
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: mode === 'free' ? '1fr 1fr 1fr' : '1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>m₁</span>
            <span style={{ color: accent }}>{fmt(m1Val, 1)}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="3"
            step="0.5"
            value={m1Val}
            onChange={(e) => setM1(safeNum(e.target.value, 0.5, -3, 3))}
            className="range-input"
          />
        </div>
        {mode === 'free' && (
          <div className="slider-group">
            <div className="slider-label-row">
              <span>m₂</span>
              <span style={{ color: C_PINK }}>{fmt(m2Free, 1)}</span>
            </div>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.5"
              value={m2Free}
              onChange={(e) => setM2Free(safeNum(e.target.value, -1, -3, 3))}
              className="range-input"
            />
          </div>
        )}
        <div className="slider-group">
          <div className="slider-label-row">
            <span>{isPerpVertical ? 'x ของ L₂' : 'จุดตัด b₂'}</span>
            <span>{fmt(b2Val, 1)}</span>
          </div>
          <input
            type="range"
            min="-2.5"
            max="2.5"
            step="0.5"
            value={b2Val}
            onChange={(e) => setB2(safeNum(e.target.value, 1.5, -2.5, 2.5))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mg2-clip">
              <rect x="8" y="8" width="344" height="159" rx="6" />
            </clipPath>
          </defs>

          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          <g clipPath="url(#mg2-clip)">
            <line x1={l1[0].x} y1={l1[0].y} x2={l1[1].x} y2={l1[1].y} stroke={accent} strokeWidth="2.8" />
            <line
              x1={l2[0].x}
              y1={l2[0].y}
              x2={l2[1].x}
              y2={l2[1].y}
              stroke={C_PINK}
              strokeWidth="2.6"
              strokeDasharray={isCoincident ? '6 4' : undefined}
            />

            {/* Right angle marker */}
            {rightAnglePath && (
              <path d={rightAnglePath} fill="none" stroke={C_AMBER} strokeWidth="2.2" />
            )}

            {/* Collinear reference points on L1 */}
            {[-2, 0, 2].map((tx) => (
              <circle key={tx} cx={toX(tx)} cy={toY(m1Val * tx)} r="3.2" fill={accent} stroke="var(--bg-elev)" strokeWidth="1" />
            ))}

            {/* Parallel chevron ticks */}
            {isParallel && !isCoincident && (() => {
              const ang = (Math.atan(m1Val) * -180) / Math.PI;
              return (
                <>
                  <g transform={`translate(${toX(0)}, ${toY(0)}) rotate(${ang})`}>
                    <path d="M -3,-4 L 2,0 L -3,4 M 2,-4 L 7,0 L 2,4" fill="none" stroke={C_GREEN} strokeWidth="1.8" />
                  </g>
                  <g transform={`translate(${toX(0)}, ${toY(b2Val)}) rotate(${ang})`}>
                    <path d="M -3,-4 L 2,0 L -3,4 M 2,-4 L 7,0 L 2,4" fill="none" stroke={C_GREEN} strokeWidth="1.8" />
                  </g>
                </>
              );
            })()}
          </g>

          <rect x="14" y="13" width="164" height="20" rx="10" fill={statusColor} />
          <text x="96" y="26.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
            {statusText}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">L₁: m₁ & มุม θ₁</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {fmt(m1Val, 2)} ({fmt(theta1 < 0 ? theta1 + 180 : theta1, 0)}°)
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">L₂: ความชัน m₂</div>
          <div className="lab-readout-v" style={{ color: C_PINK }}>
            {m2Val === null ? 'หาไม่ได้ (x = k)' : fmt(m2Val, 2)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลคูณ m₁ · m₂</div>
          <div className="lab-readout-v" style={{ color: isPerp ? C_PINK : 'var(--text)' }}>
            {isPerpVertical ? 'แนวนอน ⊥ แนวตั้ง' : fmt(prod, 2)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตรวจจุดร่วมเส้น L₁</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem', color: C_GREEN }}>
            m_AB = m_BC = {fmt(m1Val, 1)}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริคสอบ:</strong> ความชันตั้งฉาก = <strong>กลับเศษส่วน + เปลี่ยนเครื่องหมาย</strong> (เช่น <code>2/3 → -3/2</code>) กรณีพิเศษ{' '}
        <code>m₁ = 0</code> (แนวนอน) จะตั้งฉากกับเส้นแนวตั้ง <code>x = k</code> ที่หาความชันไม่ได้
      </div>
    </div>
  );
}

// ============================================================================
// 11. mg-3: สมการเส้นตรง 3 รูปแบบ
// ============================================================================
function Mg3Lab({ accent = DEFAULT_ACCENT }) {
  const [kind, setKind] = useState('slope'); // 'slope' | 'horiz' | 'vert'
  const [m, setM] = useState(1.5);
  const [c, setC] = useState(-1.5);

  const mVal = safeNum(m, 1.5, -3, 3);
  const cVal = safeNum(c, -1.5, -3, 3);

  const cx = 180;
  const cy = 90;
  const sc = 20;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  const info = useMemo(() => {
    if (kind === 'horiz') {
      return {
        pointSlope: `y ${cVal >= 0 ? `- ${fmt(cVal, 1)}` : `+ ${fmt(Math.abs(cVal), 1)}`} = 0(x - 1)`,
        slopeInt: `y = ${fmt(cVal, 1)}`,
        general: fmtGeneralLine(0, 1, -cVal),
        xInt: Math.abs(cVal) < 1e-6 ? 'ทับแกน X' : 'ไม่มี',
        yInt: `(0, ${fmt(cVal, 1)})`,
        px: 1,
        py: cVal,
        ix: null,
        iy: cVal,
      };
    }
    if (kind === 'vert') {
      return {
        pointSlope: 'ไม่มีรูป Point-Slope (m หาไม่ได้)',
        slopeInt: `x = ${fmt(cVal, 1)} (ไม่ใช่ y=mx+c)`,
        general: fmtGeneralLine(1, 0, -cVal),
        xInt: `(${fmt(cVal, 1)}, 0)`,
        yInt: Math.abs(cVal) < 1e-6 ? 'ทับแกน Y' : 'ไม่มี',
        px: cVal,
        py: 1,
        ix: cVal,
        iy: null,
      };
    }
    const px = 1;
    const py = mVal * px + cVal;
    const ix = Math.abs(mVal) < 1e-6 ? null : -cVal / mVal;
    return {
      pointSlope: `y ${py >= 0 ? `- ${fmt(py, 1)}` : `+ ${fmt(Math.abs(py), 1)}`} = ${fmt(mVal, 1)}(x - 1)`,
      slopeInt: Math.abs(mVal) < 1e-6 ? `y = ${fmt(cVal, 1)}` : `y = ${fmtCoeffPrefix(mVal)}x${fmtConstTail(cVal)}`,
      general: fmtGeneralLine(mVal, -1, cVal),
      xInt: ix === null ? (Math.abs(cVal) < 1e-6 ? 'ทับแกน X' : 'ไม่มี') : `(${fmt(ix, 2)}, 0)`,
      yInt: `(0, ${fmt(cVal, 1)})`,
      px,
      py,
      ix,
      iy: cVal,
    };
  }, [kind, mVal, cVal]);

  return (
    <div>
      <h4 className="lab-title">ตัวแปลงสมการเส้นตรง 3 รูปแบบ & จุดตัดแกน</h4>
      <p className="lab-desc">ปรับ m, c หรือเลือกเส้นแนวนอน/แนวตั้ง เพื่อดูทั้ง Point-Slope, y = mx+c และ Ax+By+C = 0</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${kind === 'slope' ? 'active' : ''}`} onClick={() => setKind('slope')}>
          เส้นเอียงทั่วไป
        </button>
        <button className={`lab-pill ${kind === 'horiz' ? 'active' : ''}`} onClick={() => setKind('horiz')}>
          แนวนอน (y = k)
        </button>
        <button className={`lab-pill ${kind === 'vert' ? 'active' : ''}`} onClick={() => setKind('vert')}>
          แนวตั้ง (x = h)
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: kind === 'slope' ? '1fr 1fr' : '1fr', gap: 10 }}>
        {kind === 'slope' && (
          <div className="slider-group">
            <div className="slider-label-row">
              <span>ความชัน m</span>
              <span style={{ color: accent }}>{fmt(mVal, 1)}</span>
            </div>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.5"
              value={mVal}
              onChange={(e) => setM(safeNum(e.target.value, 1.5, -3, 3))}
              className="range-input"
            />
          </div>
        )}
        <div className="slider-group">
          <div className="slider-label-row">
            <span>{kind === 'vert' ? 'ตำแหน่ง x = h' : kind === 'horiz' ? 'ตำแหน่ง y = k' : 'จุดตัดแกน Y (c)'}</span>
            <span style={{ color: C_GREEN }}>{fmt(cVal, 1)}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="3"
            step="0.5"
            value={cVal}
            onChange={(e) => setC(safeNum(e.target.value, -1.5, -3, 3))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mg3-clip">
              <rect x="8" y="8" width="344" height="159" rx="6" />
            </clipPath>
          </defs>

          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          <g clipPath="url(#mg3-clip)">
            {kind === 'vert' ? (
              <line x1={toX(cVal)} y1={8} x2={toX(cVal)} y2={167} stroke={accent} strokeWidth="2.8" />
            ) : kind === 'horiz' ? (
              <line x1={8} y1={toY(cVal)} x2={352} y2={toY(cVal)} stroke={accent} strokeWidth="2.8" />
            ) : (
              <line
                x1={toX(-9.5)}
                y1={toY(mVal * -9.5 + cVal)}
                x2={toX(9.5)}
                y2={toY(mVal * 9.5 + cVal)}
                stroke={accent}
                strokeWidth="2.8"
              />
            )}

            {/* Intercept dots */}
            {info.ix !== null && Number.isFinite(info.ix) && Math.abs(info.ix) <= 8.5 && (
              <g>
                <circle cx={toX(info.ix)} cy={toY(0)} r="5" fill={C_AMBER} stroke="var(--bg-elev)" strokeWidth="1.5" />
                <text x={clamp(toX(info.ix), 34, 326)} y={toY(0) + 14} textAnchor="middle" fontSize="8.3" fontWeight="700" fill={C_AMBER}>
                  ({fmt(info.ix, 1)}, 0)
                </text>
              </g>
            )}
            {info.iy !== null && Number.isFinite(info.iy) && Math.abs(info.iy) <= 4 && (
              <g>
                <circle cx={toX(0)} cy={toY(info.iy)} r="5" fill={C_GREEN} stroke="var(--bg-elev)" strokeWidth="1.5" />
                <text x={toX(0) - 8} y={clamp(toY(info.iy) - 5, 18, 160)} textAnchor="end" fontSize="8.3" fontWeight="700" fill={C_GREEN}>
                  (0, {fmt(info.iy, 1)})
                </text>
              </g>
            )}

            {/* Anchor point P */}
            {Math.abs(info.py) <= 4.1 && (
              <circle cx={toX(info.px)} cy={toY(info.py)} r="4" fill={C_PINK} stroke="var(--bg-elev)" strokeWidth="1.3" />
            )}
          </g>

          <rect x="14" y="12" width="128" height="20" rx="10" fill={accent} />
          <text x="78" y="25.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
            {info.general}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">รูปจุด-ความชัน (Point-Slope)</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem', color: C_PINK }}>
            {info.pointSlope}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">Slope-Intercept (y = mx+c)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {info.slopeInt}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">รูปทั่วไป (Ax+By+C = 0)</div>
          <div className="lab-readout-v">{info.general}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดตัดแกน X / Y</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
            <span>{info.xInt}</span> / {info.yInt}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริคสอบ:</strong> อ่านความชันจาก <code>Ax + By + C = 0</code> ได้จาก <strong>m = -A / B</strong> (อย่าลืมเครื่องหมายลบ!) — เส้นขนานเปลี่ยนแค่ C′ ส่วนเส้นตั้งฉากสลับเป็น <code>Bx - Ay + C′ = 0</code>
      </div>
    </div>
  );
}

// ============================================================================
// 12. mg-4: ระยะจุดถึงเส้น & ระยะห่างระหว่างเส้นขนาน
// ============================================================================
function Mg4Lab({ accent = DEFAULT_ACCENT }) {
  const [mode, setMode] = useState('point'); // 'point' | 'parallel'
  const [A, setA] = useState(3);
  const [B, setB] = useState(4);
  const [C, setC] = useState(-10);
  const [C2, setC2] = useState(5);
  const [x0, setX0] = useState(4);
  const [y0, setY0] = useState(2);

  const aVal = safeInt(A, -4, 4);
  const rawB = safeInt(B, -4, 4);
  const bVal = aVal === 0 && rawB === 0 ? 1 : rawB; // prevent A=B=0
  const cVal = safeInt(C, -12, 12);
  const c2Val = safeInt(C2, -12, 12);
  const px = safeNum(x0, 4, -4, 4);
  const py = safeNum(y0, 2, -3, 3);

  const norm = Math.hypot(aVal, bVal); // > 0 guaranteed
  const denom = aVal * aVal + bVal * bVal;

  const numVal = mode === 'point' ? Math.abs(aVal * px + bVal * py + cVal) : Math.abs(cVal - c2Val);
  const dist = numVal / norm;

  // Points for drawing perpendicular segment
  let p1x = px;
  let p1y = py;
  let hx = px;
  let hy = py;
  if (mode === 'point') {
    const t = (aVal * px + bVal * py + cVal) / denom;
    hx = px - aVal * t;
    hy = py - bVal * t;
  } else {
    // Pick point on L1 closest to origin, then drop perpendicular to L2
    const t1 = cVal / denom;
    p1x = -aVal * t1;
    p1y = -bVal * t1;
    const t2 = c2Val / denom;
    hx = -aVal * t2;
    hy = -bVal * t2;
  }

  const cx = 180;
  const cy = 90;
  const sc = 18;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  const getLineCoords = (a, b, c) => {
    if (Math.abs(b) > 1e-6) {
      return [
        { x: toX(-9.5), y: toY((-a * -9.5 - c) / b) },
        { x: toX(9.5), y: toY((-a * 9.5 - c) / b) },
      ];
    }
    const xLine = -c / a;
    return [
      { x: toX(xLine), y: toY(-5) },
      { x: toX(xLine), y: toY(5) },
    ];
  };

  const l1 = getLineCoords(aVal, bVal, cVal);
  const l2 = getLineCoords(aVal, bVal, c2Val);

  const rightAngle = useMemo(() => {
    if (dist < 0.15) return null;
    // Tangent along line (b, -a), normal toward P (a, b) with screen Y flipped
    const tx = bVal / norm;
    const ty = aVal / norm;
    const dx = p1x - hx;
    const dy = p1y - hy;
    const dLen = Math.hypot(dx, dy);
    if (dLen < 1e-6) return null;
    const nx = dx / dLen;
    const ny = -dy / dLen;
    return drawRightAngle(toX(hx), toY(hy), tx, ty, nx, ny, 7.5);
  }, [aVal, bVal, norm, p1x, p1y, hx, hy, dist]);

  return (
    <div>
      <h4 className="lab-title">ระยะตั้งฉาก: จุดถึงเส้นตรง & เส้นขนาน</h4>
      <p className="lab-desc">ปรับสัมประสิทธิ์ Ax + By + C = 0 และจุด P(x₀, y₀) หรือเส้นขนาน L₂ ดูระยะตั้งฉาก d</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${mode === 'point' ? 'active' : ''}`} onClick={() => setMode('point')}>
          จุด P ถึงเส้นตรง
        </button>
        <button className={`lab-pill ${mode === 'parallel' ? 'active' : ''}`} onClick={() => setMode('parallel')}>
          เส้นขนาน L₁ ∥ L₂
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>A</span><span>{aVal}</span></div>
          <input type="range" min="-4" max="4" step="1" value={aVal} onChange={(e) => setA(safeInt(e.target.value, -4, 4))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>B</span><span>{bVal}</span></div>
          <input type="range" min="-4" max="4" step="1" value={bVal} onChange={(e) => setB(safeInt(e.target.value, -4, 4))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>{mode === 'point' ? 'C' : 'C₁'}</span><span>{cVal}</span></div>
          <input type="range" min="-12" max="12" step="1" value={cVal} onChange={(e) => setC(safeInt(e.target.value, -12, 12))} className="range-input" />
        </div>
      </div>

      {mode === 'point' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div className="slider-group">
            <div className="slider-label-row"><span>จุด P: x₀</span><span style={{ color: C_PINK }}>{fmt(px, 1)}</span></div>
            <input type="range" min="-4" max="4" step="0.5" value={px} onChange={(e) => setX0(safeNum(e.target.value, 4, -4, 4))} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>จุด P: y₀</span><span style={{ color: C_PINK }}>{fmt(py, 1)}</span></div>
            <input type="range" min="-3" max="3" step="0.5" value={py} onChange={(e) => setY0(safeNum(e.target.value, 2, -3, 3))} className="range-input" />
          </div>
        </div>
      ) : (
        <div className="slider-group">
          <div className="slider-label-row"><span>เส้นขนาน L₂: C₂</span><span style={{ color: C_GREEN }}>{c2Val}</span></div>
          <input type="range" min="-12" max="12" step="1" value={c2Val} onChange={(e) => setC2(safeInt(e.target.value, -12, 12))} className="range-input" />
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mg4-clip">
              <rect x="8" y="8" width="344" height="159" rx="6" />
            </clipPath>
          </defs>

          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          <g clipPath="url(#mg4-clip)">
            <line x1={l1[0].x} y1={l1[0].y} x2={l1[1].x} y2={l1[1].y} stroke={accent} strokeWidth="2.6" />
            {mode === 'parallel' && (
              <line x1={l2[0].x} y1={l2[0].y} x2={l2[1].x} y2={l2[1].y} stroke={C_GREEN} strokeWidth="2.6" />
            )}

            {/* Perpendicular dashed segment */}
            <line
              x1={toX(p1x)}
              y1={toY(p1y)}
              x2={toX(hx)}
              y2={toY(hy)}
              stroke={C_PINK}
              strokeWidth="2.5"
              strokeDasharray="4 3"
            />
            {rightAngle && <path d={rightAngle} fill="none" stroke={C_AMBER} strokeWidth="1.9" />}

            {/* Foot H */}
            <circle cx={toX(hx)} cy={toY(hy)} r="3.8" fill={C_AMBER} stroke="var(--bg-elev)" strokeWidth="1.3" />
            {/* Point P or L1 anchor */}
            <circle cx={toX(p1x)} cy={toY(p1y)} r="5.2" fill={C_PINK} stroke="var(--bg-elev)" strokeWidth="1.8" />
          </g>

          {/* Badge */}
          <rect x="14" y="13" width="118" height="22" rx="11" fill={C_PINK} />
          <text x="73" y="27.5" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
            d = {fmt(dist, 2)} หน่วย
          </text>

          {mode === 'point' && (
            <text
              x={clamp(toX(px) + 8, 30, 310)}
              y={clamp(toY(py) - 6, 18, 160)}
              fontSize="8.8"
              fontWeight="700"
              fill={C_PINK}
            >
              P({fmt(px, 1)}, {fmt(py, 1)})
            </text>
          )}
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">L₁ (จัดฝั่งขวา = 0)</div>
          <div className="lab-readout-v" style={{ color: accent, fontSize: '0.86rem' }}>
            {fmtGeneralLine(aVal, bVal, cVal)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">{mode === 'point' ? 'ตัวเศษ |Ax₀+By₀+C|' : 'ตัวเศษ |C₁ - C₂|'}</div>
          <div className="lab-readout-v">{fmt(numVal, 1)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ตัวส่วน √(A² + B²)</div>
          <div className="lab-readout-v">
            √{denom} = {fmt(norm, 2)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะตั้งฉาก (d)</div>
          <div className="lab-readout-v" style={{ color: C_PINK }}>
            {fmt(dist, 3)} หน่วย
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จุดหลอกประจำ:</strong> ย้ายทุกพจน์มาฝั่งเดียวกัน (= 0) ก่อนอ่าน C! และหากหาเส้นขนานเช่น <code>3x-4y+5=0</code> กับ{' '}
        <code>6x-8y-30=0</code> ต้องหาร 2 ปรับให้ <strong>A, B เท่ากัน</strong>ก่อนนำ C มาลบกันเสมอ
      </div>
    </div>
  );
}

// ============================================================================
// 13. mcn-1: วงกลม ตำแหน่งจุดทดสอบ & เส้นสัมผัส
// ============================================================================
function Mcn1Lab({ accent = DEFAULT_ACCENT }) {
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [r, setR] = useState(2.5);
  const [x1, setX1] = useState(1.5);
  const [y1, setY1] = useState(2.0);

  const hVal = safeNum(h, 0, -2, 2);
  const kVal = safeNum(k, 0, -1.5, 1.5);
  const rVal = safeNum(r, 2.5, 1, 3.5);
  const px = safeNum(x1, 1.5, -4, 4);
  const py = safeNum(y1, 2, -3.5, 3.5);

  const dx = px - hVal;
  const dy = py - kVal;
  const d = Math.hypot(dx, dy);
  const tol = 0.04;
  const pos = Math.abs(d - rVal) <= tol ? 'on' : d < rVal ? 'in' : 'out';

  const D = -2 * hVal;
  const E = -2 * kVal;
  const F = hVal * hVal + kVal * kVal - rVal * rVal;

  const cx = 180;
  const cy = 90;
  const sc = 20;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  // Tangent line if ON circle, or tangent point T if OUTSIDE circle
  const tangentInfo = useMemo(() => {
    if (pos === 'on' && d > 1e-6) {
      // (x1-h)(x-h)+(y1-k)(y-k) = r^2  ->  dx*x + dy*y - (dx*h+dy*k+r^2) = 0
      const A = dx;
      const B = dy;
      const C = -(dx * hVal + dy * kVal + rVal * rVal);
      const pts =
        Math.abs(B) > 1e-5
          ? [
              { x: toX(-9), y: toY((-A * -9 - C) / B) },
              { x: toX(9), y: toY((-A * 9 - C) / B) },
            ]
          : [
              { x: toX(-C / A), y: toY(-5) },
              { x: toX(-C / A), y: toY(5) },
            ];
      const uRadX = dx / d;
      const uRadY = -dy / d;
      const uTanX = -dy / d;
      const uTanY = -dx / d;
      return {
        type: 'line',
        pts,
        ra: drawRightAngle(toX(px), toY(py), -uRadX, -uRadY, uTanX, uTanY, 7),
        len: 0,
      };
    }
    if (pos === 'out' && d > rVal) {
      const L = Math.sqrt(Math.max(0, d * d - rVal * rVal));
      const baseAngle = Math.atan2(dy, dx);
      const offset = Math.acos(clamp(rVal / d, -1, 1));
      const tAng = baseAngle + offset;
      const tx = hVal + rVal * Math.cos(tAng);
      const ty = kVal + rVal * Math.sin(tAng);
      const vRx = (hVal - tx) / rVal;
      const vRy = -(kVal - ty) / rVal;
      const vTx = (px - tx) / Math.max(L, 1e-6);
      const vTy = -(py - ty) / Math.max(L, 1e-6);
      return {
        type: 'seg',
        tx,
        ty,
        len: L,
        ra: drawRightAngle(toX(tx), toY(ty), vRx, vRy, vTx, vTy, 6.5),
      };
    }
    return null;
  }, [pos, d, dx, dy, hVal, kVal, rVal, px, py]);

  const statusMeta =
    pos === 'on'
      ? { label: 'บนเส้นรอบวง (d = r) • วาดเส้นสัมผัส!', color: C_GREEN }
      : pos === 'in'
      ? { label: 'ภายในวงกลม (d < r)', color: C_AMBER }
      : { label: 'ภายนอกวงกลม (d > r)', color: C_PINK };

  const snapToCircle = () => {
    const sx = hVal + rVal * 0.6;
    const sy = kVal + rVal * 0.8;
    const isSlantExact = Math.abs(Math.hypot(sx - hVal, sy - kVal) - rVal) < 0.01 && Math.abs(sx * 2 - Math.round(sx * 2)) < 1e-6 && Math.abs(sy * 2 - Math.round(sy * 2)) < 1e-6 && sx >= -4 && sx <= 4 && sy >= -3.5 && sy <= 3.5;
    if (isSlantExact) {
      setX1(sx);
      setY1(sy);
      return;
    }
    if (kVal + rVal <= 3.5) { setX1(hVal); setY1(kVal + rVal); }
    else if (kVal - rVal >= -3.5) { setX1(hVal); setY1(kVal - rVal); }
    else if (hVal + rVal <= 4) { setX1(hVal + rVal); setY1(kVal); }
    else { setX1(hVal - rVal); setY1(kVal); }
  };

  return (
    <div>
      <h4 className="lab-title">วงกลม ตำแหน่งจุดทดสอบ & เส้นสัมผัส</h4>
      <p className="lab-desc">ปรับ (h, k), รัศมี r และจุด P(x₁, y₁) เทียบ d กับ r — ดูเส้นสัมผัสและมุมฉากกับรัศมี!</p>

      <div style={{ display: 'flex', gap: 7, marginBottom: 9, flexWrap: 'wrap' }}>
        <button className="lab-pill active" onClick={snapToCircle} type="button">
          แตะเพื่อวาง P บนวงกลม (3-4-5)
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>h</span><span>{fmt(hVal, 1)}</span></div>
          <input type="range" min="-2" max="2" step="0.5" value={hVal} onChange={(e) => setH(safeNum(e.target.value, 0, -2, 2))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>k</span><span>{fmt(kVal, 1)}</span></div>
          <input type="range" min="-1.5" max="1.5" step="0.5" value={kVal} onChange={(e) => setK(safeNum(e.target.value, 0, -1.5, 1.5))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>r</span><span style={{ color: accent }}>{fmt(rVal, 1)}</span></div>
          <input type="range" min="1" max="3.5" step="0.5" value={rVal} onChange={(e) => setR(safeNum(e.target.value, 2.5, 1, 3.5))} className="range-input" />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>P: x₁</span><span style={{ color: statusMeta.color }}>{fmt(px, 1)}</span></div>
          <input type="range" min="-4" max="4" step="0.5" value={px} onChange={(e) => setX1(safeNum(e.target.value, 1.5, -4, 4))} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>P: y₁</span><span style={{ color: statusMeta.color }}>{fmt(py, 1)}</span></div>
          <input type="range" min="-3.5" max="3.5" step="0.5" value={py} onChange={(e) => setY1(safeNum(e.target.value, 2, -3.5, 3.5))} className="range-input" />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mcn1-clip">
              <rect x="8" y="8" width="344" height="159" rx="6" />
            </clipPath>
          </defs>

          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          <g clipPath="url(#mcn1-clip)">
            <circle
              cx={toX(hVal)}
              cy={toY(kVal)}
              r={rVal * sc}
              fill="rgba(79,110,247,0.12)"
              stroke={accent}
              strokeWidth="2.6"
              className="svg-smooth"
            />

            {/* Radius / distance CP */}
            <line x1={toX(hVal)} y1={toY(kVal)} x2={toX(px)} y2={toY(py)} stroke={statusMeta.color} strokeWidth="2" strokeDasharray="4 3" />

            {/* Tangent line (ON) */}
            {tangentInfo?.type === 'line' && (
              <>
                <line x1={tangentInfo.pts[0].x} y1={tangentInfo.pts[0].y} x2={tangentInfo.pts[1].x} y2={tangentInfo.pts[1].y} stroke={C_GREEN} strokeWidth="2.4" />
                <path d={tangentInfo.ra} fill="none" stroke={C_AMBER} strokeWidth="1.9" />
              </>
            )}

            {/* Tangent segment (OUT) */}
            {tangentInfo?.type === 'seg' && (
              <>
                <line x1={toX(hVal)} y1={toY(kVal)} x2={toX(tangentInfo.tx)} y2={toY(tangentInfo.ty)} stroke={accent} strokeWidth="1.6" strokeDasharray="3 2" />
                <line x1={toX(px)} y1={toY(py)} x2={toX(tangentInfo.tx)} y2={toY(tangentInfo.ty)} stroke={C_PINK} strokeWidth="2.4" />
                <path d={tangentInfo.ra} fill="none" stroke={C_AMBER} strokeWidth="1.9" />
                <circle cx={toX(tangentInfo.tx)} cy={toY(tangentInfo.ty)} r="3.8" fill={C_GREEN} stroke="var(--bg-elev)" strokeWidth="1.2" />
              </>
            )}

            <circle cx={toX(hVal)} cy={toY(kVal)} r="4" fill={accent} stroke="var(--bg-elev)" strokeWidth="1.3" />
            <circle cx={toX(px)} cy={toY(py)} r="5.2" fill={statusMeta.color} stroke="var(--bg-elev)" strokeWidth="1.8" />
          </g>

          <rect x="14" y="13" width="166" height="20" rx="10" fill={statusMeta.color} />
          <text x="97" y="26.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
            {statusMeta.label}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สมการมาตรฐาน</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem', color: accent }}>
            {fmtShift('x', hVal)}²+{fmtShift('y', kVal)}² = {fmt(rVal * rVal, 2)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เทียบระยะ d กับรัศมี r</div>
          <div className="lab-readout-v" style={{ color: statusMeta.color }}>
            d = {fmt(d, 2)} {pos === 'on' ? '=' : pos === 'in' ? '<' : '>'} r = {fmt(rVal, 1)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">รูปทั่วไป (x²+y²+Dx+Ey+F=0)</div>
          <div className="lab-readout-v" style={{ fontSize: '0.78rem' }}>
            D={fmt(D, 1)}, E={fmt(E, 1)}, F={fmt(F, 2)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความยาวเส้นสัมผัส (L)</div>
          <div className="lab-readout-v" style={{ color: pos === 'out' ? C_PINK : C_GREEN }}>
            {pos === 'out'
              ? `√(d²-r²) = ${fmt(tangentInfo?.len, 2)}`
              : pos === 'on'
              ? 'ตั้งฉากรัศมี 90°'
              : 'ไม่มี (จุดอยู่ด้านใน)'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรระวัง:</strong> ก่อนใช้สูตร <code>(-D/2, -E/2)</code> ต้องหารสัมประสิทธิ์หน้า <code>x², y²</code> ให้เป็น <strong>1</strong> เสมอ และระวังเครื่องหมายเช่น <code>(y + 3)²</code> คือ <strong>k = -3</strong>
      </div>
    </div>
  );
}

// ============================================================================
// 14. mcn-2: พาราโบลา โฟกัส เส้นไดเรกตริกซ์ & เลตัสเรกตัม
// ============================================================================
function Mcn2Lab({ accent = DEFAULT_ACCENT }) {
  const [dir, setDir] = useState('up'); // 'up' | 'down' | 'right' | 'left'
  const [cAbs, setCAbs] = useState(1.0);

  const cMag = safeNum(cAbs, 1, 0.5, 2.0);
  const cSigned = dir === 'up' || dir === 'right' ? cMag : -cMag;
  const isVertical = dir === 'up' || dir === 'down';

  const fx = isVertical ? 0 : cSigned;
  const fy = isVertical ? cSigned : 0;
  const lr = 4 * cMag;

  // Center shifted slightly so focus & directrix stay comfortably framed
  const sc = 22;
  const cx = isVertical ? 180 : 180 - cSigned * 12;
  const cy = isVertical ? 96 + cSigned * 12 : 90;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  const paraPath = useMemo(() => {
    const pts = [];
    for (let t = -4.2; t <= 4.21; t += 0.1) {
      if (isVertical) {
        const y = (t * t) / (4 * cSigned);
        if (Math.abs(y) <= 6) pts.push({ x: toX(t), y: toY(y) });
      } else {
        const x = (t * t) / (4 * cSigned);
        if (Math.abs(x) <= 9) pts.push({ x: toX(x), y: toY(t) });
      }
    }
    return buildCurvePath(pts);
  }, [isVertical, cSigned, cx, cy]);

  const eqStr = isVertical
    ? `x² = ${fmt(4 * cSigned, 1)}y`
    : `y² = ${fmt(4 * cSigned, 1)}x`;
  const directrixStr = isVertical ? `y = ${fmt(-cSigned, 2)}` : `x = ${fmt(-cSigned, 2)}`;

  // Latus rectum endpoints
  const lr1 = isVertical ? { x: -2 * cMag, y: cSigned } : { x: cSigned, y: -2 * cMag };
  const lr2 = isVertical ? { x: 2 * cMag, y: cSigned } : { x: cSigned, y: 2 * cMag };

  return (
    <div>
      <h4 className="lab-title">พาราโบลา: โฟกัส (F), ไดเรกตริกซ์ & เลตัสเรกตัม</h4>
      <p className="lab-desc">เลือกทิศเปิด 4 แบบ และปรับระยะ |c| (≠ 0) สังเกตโค้งโอบล้อมจุดโฟกัสและหันหลังให้ไดเรกตริกซ์</p>

      <div className="lab-pill-group">
        {[
          { id: 'up', label: 'เปิดบน (c>0)' },
          { id: 'down', label: 'เปิดล่าง (c<0)' },
          { id: 'right', label: 'เปิดขวา (c>0)' },
          { id: 'left', label: 'เปิดซ้าย (c<0)' },
        ].map((item) => (
          <button key={item.id} className={`lab-pill ${dir === item.id ? 'active' : ''}`} onClick={() => setDir(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ระยะโฟกัส |c| (ห่างจากยอด)</span>
          <span style={{ color: C_PINK }}>
            c = {fmt(cSigned, 2)} (|4c| = {fmt(lr, 1)})
          </span>
        </div>
        <input
          type="range"
          min="0.5"
          max="2.0"
          step="0.25"
          value={cMag}
          onChange={(e) => setCAbs(safeNum(e.target.value, 1, 0.5, 2))}
          className="range-input"
        />
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mcn2-clip">
              <rect x="8" y="8" width="344" height="159" rx="6" />
            </clipPath>
          </defs>

          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          <g clipPath="url(#mcn2-clip)">
            {/* Directrix */}
            {isVertical ? (
              <line x1={8} y1={toY(-cSigned)} x2={352} y2={toY(-cSigned)} stroke={C_AMBER} strokeWidth="2" strokeDasharray="5 3" />
            ) : (
              <line x1={toX(-cSigned)} y1={8} x2={toX(-cSigned)} y2={167} stroke={C_AMBER} strokeWidth="2" strokeDasharray="5 3" />
            )}

            {/* Latus rectum chord */}
            <line x1={toX(lr1.x)} y1={toY(lr1.y)} x2={toX(lr2.x)} y2={toY(lr2.y)} stroke={C_GREEN} strokeWidth="2.4" />
            <circle cx={toX(lr1.x)} cy={toY(lr1.y)} r="3.5" fill={C_GREEN} />
            <circle cx={toX(lr2.x)} cy={toY(lr2.y)} r="3.5" fill={C_GREEN} />

            {/* Parabola curve */}
            <path d={paraPath} fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />

            {/* Vertex & Focus */}
            <circle cx={toX(0)} cy={toY(0)} r="4.5" fill={accent} stroke="var(--bg-elev)" strokeWidth="1.5" />
            <circle cx={toX(fx)} cy={toY(fy)} r="5.2" fill={C_PINK} stroke="var(--bg-elev)" strokeWidth="1.8" className="svg-smooth" />
          </g>

          {/* Directrix label */}
          <text
            x={isVertical ? 344 : clamp(toX(-cSigned) + (dir === 'right' ? -4 : 4), 24, 336)}
            y={isVertical ? clamp(toY(-cSigned) + (dir === 'up' ? 12 : -5), 18, 162) : 22}
            textAnchor={isVertical ? 'end' : dir === 'right' ? 'end' : 'start'}
            fontSize="8.8"
            fontWeight="700"
            fill={C_AMBER}
          >
            ไดเรกตริกซ์ {directrixStr}
          </text>

          {/* Equation legend */}
          <rect x="14" y="13" width="124" height="20" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="76" y="26.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
            {eqStr} • <tspan fill={C_GREEN}>LR={fmt(lr, 1)}</tspan>
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">สมการมาตรฐาน (ยอด 0,0)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {eqStr}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดโฟกัส F</div>
          <div className="lab-readout-v" style={{ color: C_PINK }}>
            ({fmt(fx, 2)}, {fmt(fy, 2)})
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เส้นไดเรกตริกซ์</div>
          <div className="lab-readout-v" style={{ color: C_AMBER }}>
            {directrixStr}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความยาวเลตัสเรกตัม |4c|</div>
          <div className="lab-readout-v" style={{ color: C_GREEN }}>
            {fmt(lr, 2)} หน่วย (e = 1)
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>หลักจำ:</strong> พาราโบลา<strong>โอบล้อมโฟกัส F</strong> และ<strong>หันหลังให้ไดเรกตริกซ์</strong> — ระวัง! ความยาวเลตัสเรกตัม <code>|4c|</code> เป็น<strong>บวกเสมอ</strong>แม้ c ติดลบ และต้องดึง สปส. หน้าตัวแปรกำลังหนึ่งออกก่อนอ่าน 4c
      </div>
    </div>
  );
}

// ============================================================================
// 15. mcn-3: วงรี (a² = b² + c²) & ความเยื้องศูนย์กลาง e
// ============================================================================
function Mcn3Lab({ accent = DEFAULT_ACCENT }) {
  const [orient, setOrient] = useState('h'); // 'h' | 'v'
  const [a, setA] = useState(4.0);
  const [b, setB] = useState(2.4);

  const aVal = clamp(safeNum(a, 4, 2, 4.5), 2, 4.5);
  const bVal = clamp(safeNum(b, 2.4, 0.75, aVal - 0.25), 0.75, aVal - 0.25);
  const cVal = Math.sqrt(Math.max(0, aVal * aVal - bVal * bVal));
  const eVal = cVal / aVal;
  const lr = (2 * bVal * bVal) / aVal;

  const isHoriz = orient === 'h';
  const rxUnits = isHoriz ? aVal : bVal;
  const ryUnits = isHoriz ? bVal : aVal;

  const sc = isHoriz ? 19 : 16;
  const cx = 180;
  const cy = 88;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  const f1 = isHoriz ? { x: -cVal, y: 0 } : { x: 0, y: -cVal };
  const f2 = isHoriz ? { x: cVal, y: 0 } : { x: 0, y: cVal };
  // Sample point P at 50° on ellipse perimeter to illustrate PF1 + PF2 = 2a
  const theta = (52 * Math.PI) / 180;
  const pxU = rxUnits * Math.cos(theta);
  const pyU = ryUnits * Math.sin(theta);
  const pf1 = Math.hypot(pxU - f1.x, pyU - f1.y);
  const pf2 = Math.hypot(pxU - f2.x, pyU - f2.y);

  const eqStr = isHoriz
    ? `x²/${fmt(aVal * aVal, 1)} + y²/${fmt(bVal * bVal, 1)} = 1`
    : `x²/${fmt(bVal * bVal, 1)} + y²/${fmt(aVal * aVal, 1)} = 1`;

  return (
    <div>
      <h4 className="lab-title">วงรี: a² = b² + c² & ความเยื้องศูนย์กลาง (e)</h4>
      <p className="lab-desc">ปรับ a และ b (บังคับ a &gt; b เสมอ) สังเกตโฟกัสวิ่งเข้า-ออก ค่า e (0 → 1) และผลบวก PF₁ + PF₂ = 2a</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${isHoriz ? 'active' : ''}`} onClick={() => setOrient('h')}>
          แกนเอกแนวนอน (a² ใต้ x)
        </button>
        <button className={`lab-pill ${!isHoriz ? 'active' : ''}`} onClick={() => setOrient('v')}>
          แกนเอกแนวตั้ง (a² ใต้ y)
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ครึ่งแกนเอก a</span>
            <span style={{ color: accent }}>{fmt(aVal, 2)}</span>
          </div>
          <input
            type="range"
            min="2"
            max="4.5"
            step="0.25"
            value={aVal}
            onChange={(e) => {
              const nextA = safeNum(e.target.value, 4, 2, 4.5);
              setA(nextA);
              if (bVal > nextA - 0.25) setB(Math.max(0.75, nextA - 0.25));
            }}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>ครึ่งแกนโท b (&lt; a)</span>
            <span style={{ color: C_GREEN }}>{fmt(bVal, 2)}</span>
          </div>
          <input
            type="range"
            min="0.75"
            max={Math.max(0.75, aVal - 0.25)}
            step="0.25"
            value={bVal}
            onChange={(e) => setB(safeNum(e.target.value, 2.4, 0.75, aVal - 0.25))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          {/* Ellipse */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={rxUnits * sc}
            ry={ryUnits * sc}
            fill="rgba(79,110,247,0.12)"
            stroke={accent}
            strokeWidth="2.6"
            className="svg-smooth"
          />

          {/* Major & minor dashed axes */}
          <line x1={toX(-rxUnits)} y1={cy} x2={toX(rxUnits)} y2={cy} stroke={isHoriz ? accent : C_GREEN} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
          <line x1={cx} y1={toY(ryUnits)} x2={cx} y2={toY(-ryUnits)} stroke={isHoriz ? C_GREEN : accent} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />

          {/* Focal strings PF1 + PF2 = 2a */}
          <line x1={toX(f1.x)} y1={toY(f1.y)} x2={toX(pxU)} y2={toY(pyU)} stroke={C_PINK} strokeWidth="1.6" strokeDasharray="3 2" />
          <line x1={toX(f2.x)} y1={toY(f2.y)} x2={toX(pxU)} y2={toY(pyU)} stroke={C_AMBER} strokeWidth="1.6" strokeDasharray="3 2" />

          {/* Foci & point P */}
          <circle cx={toX(f1.x)} cy={toY(f1.y)} r="4.8" fill={C_PINK} stroke="var(--bg-elev)" strokeWidth="1.5" />
          <circle cx={toX(f2.x)} cy={toY(f2.y)} r="4.8" fill={C_PINK} stroke="var(--bg-elev)" strokeWidth="1.5" />
          <circle cx={toX(pxU)} cy={toY(pyU)} r="4" fill={C_AMBER} stroke="var(--bg-elev)" strokeWidth="1.3" />

          {/* Eccentricity mini gauge */}
          <g transform="translate(248, 12)">
            <rect x="0" y="0" width="98" height="32" rx="9" fill="var(--glass-soft-bg)" stroke="var(--border)" />
            <text x="49" y="12.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-sub)">
              e = {fmt(eVal, 2)} ({eVal < 0.45 ? 'เกือบกลม' : eVal < 0.78 ? 'รีปานกลาง' : 'รีแบนมาก'})
            </text>
            <rect x="9" y="18" width="80" height="7" rx="3.5" fill="var(--border)" />
            <rect x="9" y="18" width={Math.max(4, eVal * 80)} height="7" rx="3.5" fill={C_PINK} className="svg-bar" />
          </g>

          {/* PF1+PF2 badge */}
          <rect x="12" y="12" width="128" height="20" rx="10" fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x="76" y="25.5" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
            PF₁+PF₂ = {fmt(pf1 + pf2, 2)} = 2a
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">สมการมาตรฐาน (ศูนย์กลาง 0, 0)</div>
          <div className="lab-readout-v" style={{ color: accent }}>
            {eqStr}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะโฟกัส c = √(a² - b²)</div>
          <div className="lab-readout-v" style={{ color: C_PINK }}>
            {fmt(cVal, 2)} (2c = {fmt(2 * cVal, 2)})
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความเยื้อง e = c/a • LR</div>
          <div className="lab-readout-v">
            {fmt(eVal, 3)} • {fmt(lr, 2)}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำคู่ตรงข้าม:</strong> สมการวงรีเชื่อมด้วย <strong>+</strong> แต่สูตรหาโฟกัสใช้ <strong>-</strong> (<code>c² = a² - b²</code> เพราะ a ใหญ่สุด!) ยิ่ง <code>e → 0</code> ยิ่งใกล้เคียงวงกลม ยิ่ง <code>e → 1</code> ยิ่งรีแบน
      </div>
    </div>
  );
}

// ============================================================================
// 16. mcn-4: ไฮเพอร์โบลา เส้นกำกับ & จำแนกภาคตัดกรวย Ax² + Cy² + Dx + Ey + F = 0
// ============================================================================
function Mcn4Lab({ accent = DEFAULT_ACCENT }) {
  const [A, setA] = useState(1);
  const [C, setC] = useState(-1);

  const aVal = safeInt(A, -4, 4);
  const cVal = safeInt(C, -4, 4);

  const cx = 180;
  const cy = 88;
  const sc = 18;
  const toX = (x) => cx + x * sc;
  const toY = (y) => cy - y * sc;

  const info = useMemo(() => {
    // Line case (both 0)
    if (aVal === 0 && cVal === 0) {
      return {
        kind: 'line',
        title: 'เส้นตรง (ไม่ใช่ภาคตัดกรวย!)',
        color: C_RED,
        cond: 'A = 0 และ C = 0 พร้อมกัน',
        eq: 'Dx + Ey + F = 0 (เช่น x + y - 1 = 0)',
        metric: 'ไม่มีค่า c / e',
      };
    }
    // Circle (A = C != 0)
    if (aVal === cVal) {
      return {
        kind: 'circle',
        title: 'วงกลม (Circle)',
        color: C_CYAN,
        cond: `A = C = ${aVal} (≠ 0)`,
        eq: `${aVal === 1 ? '' : fmtCoeffPrefix(aVal)}x² ${cVal > 0 ? '+' : '-'} ${Math.abs(cVal) === 1 ? '' : Math.abs(cVal)}y² = ${4 * aVal}`,
        metric: 'r = 2, e = 0',
      };
    }
    // Parabola (A = 0 xor C = 0)
    if (aVal === 0 || cVal === 0) {
      const isVert = cVal === 0;
      return {
        kind: 'parabola',
        title: 'พาราโบลา (Parabola)',
        color: C_AMBER,
        cond: isVert ? `C = 0, A = ${aVal}` : `A = 0, C = ${cVal}`,
        eq: isVert ? `y = ${fmt(aVal * 0.4, 1)}x²` : `x = ${fmt(cVal * 0.4, 1)}y²`,
        metric: `เปิด${isVert ? (aVal > 0 ? 'บน' : 'ล่าง') : cVal > 0 ? 'ขวา' : 'ซ้าย'} • e = 1`,
        isVert,
        coeff: isVert ? aVal : cVal,
      };
    }
    // Ellipse (AC > 0, A != C)
    if (aVal * cVal > 0) {
      const absA = Math.abs(aVal);
      const absC = Math.abs(cVal);
      const K = 12;
      const rx = Math.sqrt(K / absA);
      const ry = Math.sqrt(K / absC);
      const big = Math.max(rx, ry);
      const sml = Math.min(rx, ry);
      const cF = Math.sqrt(Math.max(0, big * big - sml * sml));
      return {
        kind: 'ellipse',
        title: 'วงรี (Ellipse)',
        color: C_GREEN,
        cond: `A·C = ${aVal * cVal} > 0, A ≠ C`,
        eq: `x²/${fmt(rx * rx, 1)} + y²/${fmt(ry * ry, 1)} = 1`,
        metric: `e = ${fmt(cF / big, 2)} (0 < e < 1)`,
        rx,
        ry,
        cF,
        isHoriz: rx >= ry,
      };
    }
    // Hyperbola (AC < 0)
    const K = 4;
    const isHoriz = aVal > 0;
    const aa = Math.sqrt(K / Math.abs(isHoriz ? aVal : cVal)); // under positive term
    const bb = Math.sqrt(K / Math.abs(isHoriz ? cVal : aVal)); // under negative term
    const cc = Math.sqrt(aa * aa + bb * bb);
    const slope = isHoriz ? bb / aa : aa / bb;
    return {
      kind: 'hyperbola',
      title: `ไฮเพอร์โบลา (${isHoriz ? 'ซ้าย-ขวา' : 'บน-ล่าง'})`,
      color: C_PINK,
      cond: `A·C = ${aVal * cVal} < 0 (ต่างเครื่องหมาย)`,
      eq: isHoriz
        ? `x²/${fmt(aa * aa, 2)} - y²/${fmt(bb * bb, 2)} = 1`
        : `y²/${fmt(aa * aa, 2)} - x²/${fmt(bb * bb, 2)} = 1`,
      metric: `เส้นกำกับ y = ±${fmt(slope, 2)}x • e = ${fmt(cc / aa, 2)}`,
      aa,
      bb,
      cc,
      isHoriz,
      slope,
    };
  }, [aVal, cVal]);

  // Precompute plotted paths
  const hyperPaths = useMemo(() => {
    if (info.kind !== 'hyperbola') return [];
    const { aa, bb, isHoriz } = info;
    const makeBranch = (sign) => {
      const pts = [];
      for (let t = -4.2; t <= 4.21; t += 0.14) {
        if (isHoriz) {
          const x = sign * aa * Math.sqrt(1 + (t * t) / (bb * bb));
          if (Math.abs(x) <= 9.2) pts.push({ x: toX(x), y: toY(t) });
        } else {
          const y = sign * aa * Math.sqrt(1 + (t * t) / (bb * bb));
          if (Math.abs(y) <= 4.8) pts.push({ x: toX(t), y: toY(y) });
        }
      }
      return buildCurvePath(pts);
    };
    return [makeBranch(1), makeBranch(-1)];
  }, [info]);

  const paraPath = useMemo(() => {
    if (info.kind !== 'parabola') return '';
    const pts = [];
    for (let t = -4.2; t <= 4.21; t += 0.12) {
      const val = 0.4 * info.coeff * t * t;
      if (info.isVert) {
        if (Math.abs(val) <= 4.8) pts.push({ x: toX(t), y: toY(val) });
      } else {
        if (Math.abs(val) <= 9.2) pts.push({ x: toX(val), y: toY(t) });
      }
    }
    return buildCurvePath(pts);
  }, [info]);

  return (
    <div>
      <h4 className="lab-title">จำแนกภาคตัดกรวย & เส้นกำกับไฮเพอร์โบลา</h4>
      <p className="lab-desc">ปรับ A, C ในสมการ Ax² + Cy² + Dx + Ey + F = 0 ดูกราฟ เส้นกำกับ y = ±(b/a)x และกรณี A=C=0</p>

      <div className="lab-pill-group">
        {[
          { label: 'วงกลม', a: 1, c: 1 },
          { label: 'พาราโบลา', a: 1, c: 0 },
          { label: 'วงรี', a: 1, c: 3 },
          { label: 'ไฮเพอร์', a: 1, c: -1 },
          { label: 'เส้นตรง (0,0)', a: 0, c: 0 },
        ].map((p) => (
          <button
            key={p.label}
            className={`lab-pill ${aVal === p.a && cVal === p.c ? 'active' : ''}`}
            onClick={() => {
              setA(p.a);
              setC(p.c);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>สปส. หน้า x² (A)</span>
            <span style={{ color: accent }}>{aVal}</span>
          </div>
          <input
            type="range"
            min="-4"
            max="4"
            step="1"
            value={aVal}
            onChange={(e) => setA(safeInt(e.target.value, -4, 4))}
            className="range-input"
          />
        </div>
        <div className="slider-group">
          <div className="slider-label-row">
            <span>สปส. หน้า y² (C)</span>
            <span style={{ color: C_PINK }}>{cVal}</span>
          </div>
          <input
            type="range"
            min="-4"
            max="4"
            step="1"
            value={cVal}
            onChange={(e) => setC(safeInt(e.target.value, -4, 4))}
            className="range-input"
          />
        </div>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <defs>
            <clipPath id="mcn4-clip">
              <rect x="8" y="8" width="344" height="159" rx="6" />
            </clipPath>
          </defs>

          <CoordGrid cx={cx} cy={cy} scale={sc} labelStep={2} />

          <g clipPath="url(#mcn4-clip)">
            {info.kind === 'line' && (
              <line x1={toX(-5)} y1={toY(6)} x2={toX(6)} y2={toY(-5)} stroke={C_RED} strokeWidth="2.8" />
            )}

            {info.kind === 'circle' && (
              <circle cx={cx} cy={cy} r={2 * sc} fill="rgba(6,182,212,0.14)" stroke={C_CYAN} strokeWidth="2.6" />
            )}

            {info.kind === 'parabola' && (
              <path d={paraPath} fill="none" stroke={C_AMBER} strokeWidth="2.8" strokeLinecap="round" />
            )}

            {info.kind === 'ellipse' && (
              <>
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx={info.rx * sc}
                  ry={info.ry * sc}
                  fill="rgba(16,185,129,0.14)"
                  stroke={C_GREEN}
                  strokeWidth="2.6"
                  className="svg-smooth"
                />
                <circle cx={toX(info.isHoriz ? info.cF : 0)} cy={toY(info.isHoriz ? 0 : info.cF)} r="4" fill={C_PINK} />
                <circle cx={toX(info.isHoriz ? -info.cF : 0)} cy={toY(info.isHoriz ? 0 : -info.cF)} r="4" fill={C_PINK} />
              </>
            )}

            {info.kind === 'hyperbola' && (
              <>
                {/* Auxiliary rectangle */}
                <rect
                  x={toX(-(info.isHoriz ? info.aa : info.bb))}
                  y={toY(info.isHoriz ? info.bb : info.aa)}
                  width={2 * (info.isHoriz ? info.aa : info.bb) * sc}
                  height={2 * (info.isHoriz ? info.bb : info.aa) * sc}
                  fill="none"
                  stroke="var(--text-muted)"
                  strokeWidth="1.1"
                  strokeDasharray="3 3"
                  opacity="0.7"
                />
                {/* Asymptotes */}
                <line x1={toX(-9.5)} y1={toY(-9.5 * info.slope)} x2={toX(9.5)} y2={toY(9.5 * info.slope)} stroke={C_AMBER} strokeWidth="1.5" strokeDasharray="5 3" />
                <line x1={toX(-9.5)} y1={toY(9.5 * info.slope)} x2={toX(9.5)} y2={toY(-9.5 * info.slope)} stroke={C_AMBER} strokeWidth="1.5" strokeDasharray="5 3" />
                {/* Branches */}
                {hyperPaths.map((d, i) => (
                  <path key={i} d={d} fill="none" stroke={C_PINK} strokeWidth="2.8" strokeLinecap="round" />
                ))}
                {/* Foci */}
                <circle cx={toX(info.isHoriz ? info.cc : 0)} cy={toY(info.isHoriz ? 0 : info.cc)} r="4.2" fill={accent} stroke="var(--bg-elev)" strokeWidth="1.3" />
                <circle cx={toX(info.isHoriz ? -info.cc : 0)} cy={toY(info.isHoriz ? 0 : -info.cc)} r="4.2" fill={accent} stroke="var(--bg-elev)" strokeWidth="1.3" />
              </>
            )}
          </g>

          <rect x="14" y="13" width="164" height="20" rx="10" fill={info.color} />
          <text x="96" y="26.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
            {info.title}
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ชนิดกราฟที่จำแนกได้</div>
          <div className="lab-readout-v" style={{ color: info.color, fontSize: '0.88rem' }}>
            {info.title}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เงื่อนไขของ A และ C</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem' }}>
            {info.cond}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สมการตัวอย่าง</div>
          <div className="lab-readout-v" style={{ fontSize: '0.82rem', color: accent }}>
            {info.eq}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เส้นกำกับ / ความเยื้อง (e)</div>
          <div className="lab-readout-v" style={{ fontSize: '0.8rem' }}>
            {info.metric}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำแนก 3 วิ:</strong> <code>A=C</code> กลม • <code>A=0</code> หรือ <code>C=0</code> พาราโบลา (แต่ถ้า <strong>A = C = 0 ทั้งคู่คือเส้นตรง!</strong>) • <code>AC&gt;0</code> วงรี • <code>AC&lt;0</code> ไฮเพอร์โบลา (<code>a²</code> อยู่ใต้พจน์<strong>บวก</strong>เสมอ, <code>c² = a²+b²</code>, <code>e &gt; 1</code>)
      </div>
    </div>
  );
}

export const MATH_ADD_LESSON_LABS = {
  'mf-1': Mf1Lab,
  'mf-2': Mf2Lab,
  'mf-3': Mf3Lab,
  'mf-4': Mf4Lab,
  'mel-1': Mel1Lab,
  'mel-2': Mel2Lab,
  'mel-3': Mel3Lab,
  'mel-4': Mel4Lab,
  'mg-1': Mg1Lab,
  'mg-2': Mg2Lab,
  'mg-3': Mg3Lab,
  'mg-4': Mg4Lab,
  'mcn-1': Mcn1Lab,
  'mcn-2': Mcn2Lab,
  'mcn-3': Mcn3Lab,
  'mcn-4': Mcn4Lab,
};

export default function MathAddLessonLabSwitch({ lessonId, accent }) {
  const LabComp = MATH_ADD_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
