import React, { useMemo, useState } from 'react';

// 1. Math Functions & Grapher Lab
export function MathFuncLab() {
  const [fnType, setFnType] = useState('quad'); // quad | abs | linear | sqrt
  const [a, setA] = useState(1);
  const [h, setH] = useState(1);
  const [k, setK] = useState(-1);
  const [testY, setTestY] = useState(1);

  const W = 320;
  const H = 220;
  const scale = 22;
  const cx = W / 2;
  const cy = H / 2;

  const toX = (x) => cx + x * scale;
  const toY = (y) => cy - y * scale;

  const evalFn = (x) => {
    if (fnType === 'quad') return a * (x - h) * (x - h) + k;
    if (fnType === 'abs') return a * Math.abs(x - h) + k;
    if (fnType === 'linear') return a * x + k;
    if (fnType === 'sqrt') return x >= h ? a * Math.sqrt(x - h) + k : null;
    return null;
  };

  const pathD = useMemo(() => {
    let d = '';
    let penDown = false;
    for (let px = -7; px <= 7; px += 0.1) {
      const y = evalFn(px);
      if (y === null || !Number.isFinite(y) || y > 6.5 || y < -6.5) {
        penDown = false;
        continue;
      }
      d += `${penDown ? 'L' : 'M'} ${toX(px).toFixed(1)} ${toY(y).toFixed(1)} `;
      penDown = true;
    }
    return d;
  }, [fnType, a, h, k]);

  const info = useMemo(() => {
    const aStr = a === 1 ? '' : a === -1 ? '-' : a.toFixed(1);
    const hStr = h === 0 ? 'x' : h > 0 ? `(x - ${h})` : `(x + ${Math.abs(h)})`;
    const kStr = k === 0 ? '' : k > 0 ? ` + ${k}` : ` - ${Math.abs(k)}`;
    if (fnType === 'quad') {
      return {
        eq: `f(x) = ${aStr}${hStr}²${kStr}`,
        domain: 'ℝ (ทุกจำนวนจริง)',
        range: a > 0 ? `[${k}, ∞)` : a < 0 ? `(-∞, ${k}]` : `{${k}}`,
        oneToOne: false,
      };
    }
    if (fnType === 'abs') {
      return {
        eq: `f(x) = ${aStr}|${h === 0 ? 'x' : h > 0 ? `x - ${h}` : `x + ${Math.abs(h)}`}|${kStr}`,
        domain: 'ℝ',
        range: a > 0 ? `[${k}, ∞)` : a < 0 ? `(-∞, ${k}]` : `{${k}}`,
        oneToOne: false,
      };
    }
    if (fnType === 'linear') {
      return {
        eq: `f(x) = ${a.toFixed(1)}x${kStr}`,
        domain: 'ℝ',
        range: a === 0 ? `{${k}}` : 'ℝ',
        oneToOne: a !== 0,
      };
    }
    return {
      eq: `f(x) = ${aStr}√${hStr}${kStr}`,
      domain: `[${h}, ∞)`,
      range: a > 0 ? `[${k}, ∞)` : a < 0 ? `(-∞, ${k}]` : `{${k}}`,
      oneToOne: a !== 0,
    };
  }, [fnType, a, h, k]);

  return (
    <div>
      <h3 className="lab-title">ห้องทดลองกราฟฟังก์ชัน & ทดสอบ 1-1</h3>
      <p className="lab-desc">เลือกชนิดกราฟ ปรับค่า a, h, k แล้วสังเกตเส้นประสีส้ม (Horizontal Line Test)</p>

      <div className="lab-pill-group">
        {[
          { id: 'quad', label: 'พาราโบลา x²' },
          { id: 'abs', label: 'ค่าสัมบูรณ์ |x|' },
          { id: 'linear', label: 'เส้นตรง' },
          { id: 'sqrt', label: 'รากที่สอง √x' },
        ].map((item) => (
          <button
            key={item.id}
            className={`lab-pill ${fnType === item.id ? 'active' : ''}`}
            onClick={() => setFnType(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox={`0 0 ${W} ${H}`} className="lab-svg">
          {/* Grid */}
          {[-6, -4, -2, 2, 4, 6].map((g) => (
            <g key={g}>
              <line x1={toX(g)} y1={0} x2={toX(g)} y2={H} stroke="var(--border)" strokeWidth="1" />
              <line x1={0} y1={toY(g)} x2={W} y2={toY(g)} stroke="var(--border)" strokeWidth="1" />
            </g>
          ))}
          {/* Axes */}
          <line x1={0} y1={cy} x2={W} y2={cy} stroke="var(--text-muted)" strokeWidth="1.5" />
          <line x1={cx} y1={0} x2={cx} y2={H} stroke="var(--text-muted)" strokeWidth="1.5" />
          {/* Horizontal test line */}
          <line
            x1={0}
            y1={toY(testY)}
            x2={W}
            y2={toY(testY)}
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <text x={8} y={toY(testY) - 5} fill="#f59e0b" fontSize="10" fontWeight="700">
            เส้นนอน y = {testY}
          </text>
          {/* Curve */}
          <path d={pathD} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
          {/* Vertex / Start point */}
          {fnType !== 'linear' && (
            <circle cx={toX(h)} cy={toY(k)} r="5" fill="#ec4899" />
          )}
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>ความชัน / ทิศเปิด (a)</span>
          <span>{a}</span>
        </div>
        <input
          type="range"
          min="-2"
          max="2"
          step="0.5"
          value={a}
          onChange={(e) => setA(parseFloat(e.target.value))}
          className="range-input"
        />
      </div>

      {fnType !== 'linear' && (
        <div className="slider-group">
          <div className="slider-label-row">
            <span>เลื่อนซ้าย-ขวา (h)</span>
            <span>{h}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="3"
            step="1"
            value={h}
            onChange={(e) => setH(parseInt(e.target.value, 10))}
            className="range-input"
          />
        </div>
      )}

      <div className="slider-group">
        <div className="slider-label-row">
          <span>เลื่อนขึ้น-ลง (k)</span>
          <span>{k}</span>
        </div>
        <input
          type="range"
          min="-3"
          max="3"
          step="1"
          value={k}
          onChange={(e) => setK(parseInt(e.target.value, 10))}
          className="range-input"
        />
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>เลื่อนเส้นทดสอบแนวนอน (y)</span>
          <span>y = {testY}</span>
        </div>
        <input
          type="range"
          min="-3"
          max="3"
          step="0.5"
          value={testY}
          onChange={(e) => setTestY(parseFloat(e.target.value))}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">สมการฟังก์ชัน</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>{info.eq}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">โดเมน (Df)</div>
          <div className="lab-readout-v">{info.domain}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เรนจ์ (Rf)</div>
          <div className="lab-readout-v">{info.range}</div>
        </div>
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">ผลทดสอบเส้นแนวนอน</div>
          <div className="lab-readout-v" style={{ color: info.oneToOne ? 'var(--success)' : 'var(--warning)' }}>
            {info.oneToOne
              ? 'เป็นฟังก์ชัน 1-1 ✓ (เส้นนอนตัดไม่เกิน 1 จุด → หา f⁻¹ ได้)'
              : 'ไม่เป็น 1-1 ✗ (เส้นนอนบางเส้นตัด 2 จุด)'}
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Exponential & Logarithm Explorer
export function MathExpLogLab() {
  const [base, setBase] = useState(2);
  const W = 320;
  const H = 220;
  const scale = 24;
  const cx = W / 2;
  const cy = H / 2;
  const toX = (x) => cx + x * scale;
  const toY = (y) => cy - y * scale;

  const isInc = base > 1;

  const expPath = useMemo(() => {
    let d = '';
    let pen = false;
    for (let x = -5.5; x <= 5.5; x += 0.1) {
      const y = Math.pow(base, x);
      if (y > 5 || y < -5) {
        pen = false;
        continue;
      }
      d += `${pen ? 'L' : 'M'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
      pen = true;
    }
    return d;
  }, [base]);

  const logPath = useMemo(() => {
    let d = '';
    let pen = false;
    for (let x = 0.08; x <= 6; x += 0.08) {
      const y = Math.log(x) / Math.log(base);
      if (y > 5 || y < -5) {
        pen = false;
        continue;
      }
      d += `${pen ? 'L' : 'M'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
      pen = true;
    }
    return d;
  }, [base]);

  return (
    <div>
      <h3 className="lab-title">เปรียบเทียบกราฟ y = aˣ กับ y = logₐx</h3>
      <p className="lab-desc">ปรับฐาน a ลองสลับระหว่าง a &gt; 1 และ 0 &lt; a &lt; 1 ดูความสมมาตรข้ามเส้น y = x</p>

      <div className="lab-pill-group">
        {[0.25, 0.5, 2, 3].map((b) => (
          <button
            key={b}
            className={`lab-pill ${base === b ? 'active' : ''}`}
            onClick={() => setBase(b)}
          >
            ฐาน a = {b}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox={`0 0 ${W} ${H}`} className="lab-svg">
          <line x1={0} y1={cy} x2={W} y2={cy} stroke="var(--text-muted)" strokeWidth="1.2" />
          <line x1={cx} y1={0} x2={cx} y2={H} stroke="var(--text-muted)" strokeWidth="1.2" />
          {/* Mirror y = x */}
          <line
            x1={toX(-5)}
            y1={toY(-5)}
            x2={toX(5)}
            y2={toY(5)}
            stroke="var(--text-muted)"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <path d={expPath} fill="none" stroke="#4f6ef7" strokeWidth="3" />
          <path d={logPath} fill="none" stroke="#ec4899" strokeWidth="3" />
          <circle cx={toX(0)} cy={toY(1)} r="4.5" fill="#4f6ef7" />
          <circle cx={toX(1)} cy={toY(0)} r="4.5" fill="#ec4899" />
          <text x={10} y={18} fill="#4f6ef7" fontSize="11" fontWeight="700">
            ● y = ({base})ˣ ผ่าน (0, 1)
          </text>
          <text x={10} y={34} fill="#ec4899" fontSize="11" fontWeight="700">
            ● y = log_({base}) x ผ่าน (1, 0)
          </text>
        </svg>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-readout-k">พฤติกรรมของฟังก์ชันเมื่อ a = {base}</div>
          <div className="lab-readout-v" style={{ color: isInc ? 'var(--success)' : 'var(--danger)' }}>
            {isInc
              ? 'ฟังก์ชันเพิ่ม (a > 1) → แก้อสมการคงเครื่องหมายเดิม!'
              : 'ฟังก์ชันลด (0 < a < 1) → แก้อสมการต้องกลับเครื่องหมาย!'}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ค่า ({base})²</div>
          <div className="lab-readout-v">{(base * base).toFixed(3)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ค่า log_({base})(4)</div>
          <div className="lab-readout-v">{(Math.log(4) / Math.log(base)).toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}

// 3. Analytic Geometry Coordinate Lab
export function MathGeoLab() {
  const [x1, setX1] = useState(-2);
  const [y1, setY1] = useState(-1);
  const [x2, setX2] = useState(2);
  const [y2, setY2] = useState(3);

  const W = 320;
  const H = 210;
  const scale = 22;
  const cx = W / 2;
  const cy = H / 2;
  const toX = (x) => cx + x * scale;
  const toY = (y) => cy - y * scale;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const slope = dx === 0 ? null : dy / dx;
  const perpSlope = slope === null ? 0 : slope === 0 ? null : -1 / slope;
  const lineEq =
    slope === null
      ? `x = ${x1}`
      : `y = ${slope.toFixed(2)}x ${y1 - slope * x1 >= 0 ? '+' : '-'} ${Math.abs(y1 - slope * x1).toFixed(2)}`;

  return (
    <div>
      <h3 className="lab-title">กระดานพิกัดเรขาคณิตวิเคราะห์</h3>
      <p className="lab-desc">ปรับพิกัดจุด A และ B ดูระยะห่าง จุดกึ่งกลาง ความชัน และสมการเส้นตรงทันที</p>

      <div className="lab-canvas-box">
        <svg viewBox={`0 0 ${W} ${H}`} className="lab-svg">
          {[-6, -4, -2, 2, 4, 6].map((g) => (
            <g key={g}>
              <line x1={toX(g)} y1={0} x2={toX(g)} y2={H} stroke="var(--border)" strokeWidth="1" />
              <line x1={0} y1={toY(g)} x2={W} y2={toY(g)} stroke="var(--border)" strokeWidth="1" />
            </g>
          ))}
          <line x1={0} y1={cy} x2={W} y2={cy} stroke="var(--text-muted)" strokeWidth="1.4" />
          <line x1={cx} y1={0} x2={cx} y2={H} stroke="var(--text-muted)" strokeWidth="1.4" />
          {/* Right triangle legs */}
          <line x1={toX(x1)} y1={toY(y1)} x2={toX(x2)} y2={toY(y1)} stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.6" />
          <line x1={toX(x2)} y1={toY(y1)} x2={toX(x2)} y2={toY(y2)} stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.6" />
          {/* Segment AB */}
          <line x1={toX(x1)} y1={toY(y1)} x2={toX(x2)} y2={toY(y2)} stroke="var(--primary)" strokeWidth="3" />
          <circle cx={toX(x1)} cy={toY(y1)} r="5.5" fill="#4f6ef7" />
          <circle cx={toX(x2)} cy={toY(y2)} r="5.5" fill="#ec4899" />
          <circle cx={toX(mx)} cy={toY(my)} r="4.5" fill="#10b981" />
          <text x={toX(x1) + 7} y={toY(y1) - 6} fontSize="11" fontWeight="700" fill="#4f6ef7">
            A({x1},{y1})
          </text>
          <text x={toX(x2) + 7} y={toY(y2) - 6} fontSize="11" fontWeight="700" fill="#ec4899">
            B({x2},{y2})
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>A: x₁</span><span>{x1}</span></div>
          <input type="range" min="-5" max="5" value={x1} onChange={(e) => setX1(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>A: y₁</span><span>{y1}</span></div>
          <input type="range" min="-4" max="4" value={y1} onChange={(e) => setY1(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>B: x₂</span><span>{x2}</span></div>
          <input type="range" min="-5" max="5" value={x2} onChange={(e) => setX2(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>B: y₂</span><span>{y2}</span></div>
          <input type="range" min="-4" max="4" value={y2} onChange={(e) => setY2(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะห่าง d = √(Δx²+Δy²)</div>
          <div className="lab-readout-v">{dist.toFixed(2)} หน่วย</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">จุดกึ่งกลาง M (สีเขียว)</div>
          <div className="lab-readout-v">({mx}, {my})</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความชัน m / ตั้งฉาก</div>
          <div className="lab-readout-v">
            {slope === null ? 'หาไม่ได้' : slope.toFixed(2)} /{' '}
            {perpSlope === null ? 'หาไม่ได้' : perpSlope.toFixed(2)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สมการเส้นตรง AB</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>{lineEq}</div>
        </div>
      </div>
    </div>
  );
}

// 4. Counting Principles: P(n,r) vs C(n,r) Visualizer
function fact(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function getPermutations(arr, r) {
  if (r === 0) return [[]];
  const res = [];
  arr.forEach((item, idx) => {
    const rest = [...arr.slice(0, idx), ...arr.slice(idx + 1)];
    getPermutations(rest, r - 1).forEach((p) => res.push([item, ...p]));
  });
  return res;
}

function getCombinations(arr, r) {
  if (r === 0) return [[]];
  const res = [];
  for (let i = 0; i <= arr.length - r; i++) {
    getCombinations(arr.slice(i + 1), r - 1).forEach((c) => res.push([arr[i], ...c]));
  }
  return res;
}

export function MathCountLab() {
  const [n, setN] = useState(4);
  const [r, setR] = useState(2);
  const [viewMode, setViewMode] = useState('P'); // 'P' | 'C'

  const safeR = Math.min(r, n);
  const items = ['A', 'B', 'C', 'D', 'E'].slice(0, n);
  const pVal = fact(n) / fact(n - safeR);
  const cVal = pVal / fact(safeR);

  const sampleList = useMemo(() => {
    const all = viewMode === 'P' ? getPermutations(items, safeR) : getCombinations(items, safeR);
    return all.slice(0, 24).map((x) => x.join(''));
  }, [n, safeR, viewMode]);

  return (
    <div>
      <h3 className="lab-title">เครื่องเทียบ P(n,r) สนลำดับ vs C(n,r) ไม่สนลำดับ</h3>
      <p className="lab-desc">ปรับจำนวนของ n และจำนวนที่เลือก r แล้วดูรายการจัดเรียงจริงด้านล่าง</p>

      <div className="slider-group">
        <div className="slider-label-row"><span>จำนวนสิ่งของทั้งหมด (n)</span><span>{n} ชิ้น ({items.join(', ')})</span></div>
        <input type="range" min="2" max="5" value={n} onChange={(e) => setN(+e.target.value)} className="range-input" />
      </div>
      <div className="slider-group">
        <div className="slider-label-row"><span>เลือกมา (r)</span><span>{safeR} ชิ้น</span></div>
        <input type="range" min="1" max={n} value={safeR} onChange={(e) => setR(+e.target.value)} className="range-input" />
      </div>

      <div className="lab-pill-group">
        <button className={`lab-pill ${viewMode === 'P' ? 'active' : ''}`} onClick={() => setViewMode('P')}>
          P({n},{safeR}) = {pVal} วิธี (AB ≠ BA)
        </button>
        <button className={`lab-pill ${viewMode === 'C' ? 'active' : ''}`} onClick={() => setViewMode('C')}>
          C({n},{safeR}) = {cVal} วิธี (AB = BA)
        </button>
      </div>

      <div className="lab-canvas-box" style={{ padding: 12 }}>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-sub)', marginBottom: 8 }}>
          {viewMode === 'P'
            ? `ตัวอย่างการจัดเรียงแบบสนใจลำดับ (${pVal} แบบ):`
            : `ตัวอย่างการจัดหมู่แบบไม่สนลำดับ (${cVal} แบบ):`}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {sampleList.map((s) => (
            <span
              key={s}
              style={{
                padding: '5px 10px',
                borderRadius: 10,
                background: 'var(--bg-elev)',
                border: '1px solid var(--border)',
                fontWeight: 700,
                fontSize: '0.84rem',
              }}
            >
              {s}
            </span>
          ))}
          {(viewMode === 'P' ? pVal : cVal) > 24 && (
            <span className="chip">+ อีก {(viewMode === 'P' ? pVal : cVal) - 24} แบบ</span>
          )}
        </div>
      </div>
    </div>
  );
}
