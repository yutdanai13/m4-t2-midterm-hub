import React, { useEffect, useRef, useState } from 'react';

const G = 10; // สอดคล้องกับโจทย์ทุกข้อใน physics.js และ extraTopics.js (g = 10 m/s²)
const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const safeNum = (v, fallback = 0) => (Number.isFinite(v) ? v : fallback);
const fmt = (v, d = 1) => safeNum(v).toFixed(d);

function ArrowDefs({ idPrefix, items }) {
  return (
    <defs>
      {items.map(([key, color]) => (
        <marker
          key={key}
          id={`${idPrefix}-${key}`}
          viewBox="0 0 10 10"
          refX="8.2"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill={color} />
        </marker>
      ))}
    </defs>
  );
}

// =========================================================
// 1. pe-1: CM/CG & เสถียรภาพของสมดุล 3 แบบ
// =========================================================
function Pe1Lab() {
  const [mode, setMode] = useState('stable'); // stable | unstable | neutral
  const [angle, setAngle] = useState(18);

  const groundY = 148;
  const centerX = 180;
  const rad = angle * DEG;

  // คำนวณพิกัด CG และแนวดิ่งตกฐาน
  let cgX = centerX;
  let cgY = groundY;
  let baseLeft = centerX;
  let baseRight = centerX;
  let baseCgH = 42;
  let curCgH = 42;
  let status = 'กลับคืนตำแหน่งเดิม';
  let statusColor = 'var(--success)';
  let shapeEl = null;

  if (mode === 'stable') {
    const halfB = 26;
    const height = 100;
    const localCgH = 42; // ความสูง CG ของกรวย/สามเหลี่ยมบนฐานกว้าง
    baseCgH = localCgH;
    const pivotX = angle >= 0 ? centerX + halfB : centerX - halfB;
    const pivotY = groundY;
    const lx = angle >= 0 ? -halfB : halfB;
    const ly = -localCgH;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);
    const dx = lx * cosA - ly * sinA;
    const dy = lx * sinA + ly * cosA;
    cgX = pivotX + dx;
    cgY = pivotY + dy;
    curCgH = Math.max(0, groundY - cgY);
    baseLeft = angle >= 0 ? pivotX - 2 * halfB : pivotX;
    baseRight = angle >= 0 ? pivotX : pivotX + 2 * halfB;
    const critDeg = Math.atan(halfB / localCgH) * RAD;
    const absA = Math.abs(angle);

    if (absA < 1) {
      status = 'ตั้งสมดุลตรงกลาง';
      statusColor = 'var(--success)';
    } else if (absA < critDeg - 0.5) {
      status = 'CG สูงขึ้น → กลับที่เดิม';
      statusColor = 'var(--success)';
    } else if (absA <= critDeg + 0.5) {
      status = 'จวนล้ม! (แนวดิ่งชิดขอบฐาน)';
      statusColor = 'var(--warning)';
    } else {
      status = 'เกินฐานรองรับ → ล้มคว่ำ!';
      statusColor = 'var(--danger)';
    }

    const triPoints =
      angle >= 0
        ? `${-2 * halfB},0 0,0 ${-halfB},${-height}`
        : `0,0 ${2 * halfB},0 ${halfB},${-height}`;

    shapeEl = (
      <g
        style={{
          transform: `translate(${pivotX}px, ${pivotY}px) rotate(${angle}deg)`,
          transition: 'transform 0.28s cubic-bezier(0.32, 0.72, 0, 1)',
        }}
      >
        <polygon
          points={triPoints}
          fill="rgba(139, 92, 246, 0.26)"
          stroke="#8B5CF6"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx={lx} cy={ly} r={5.5} fill="#EC4899" />
      </g>
    );
  } else if (mode === 'unstable') {
    const halfB = 26;
    const height = 94;
    const localCgH = 62;
    baseCgH = localCgH;
    const pivotX = centerX;
    const pivotY = groundY;
    cgX = pivotX + localCgH * Math.sin(rad);
    cgY = pivotY - localCgH * Math.cos(rad);
    curCgH = Math.max(0, groundY - cgY);
    baseLeft = pivotX - 2;
    baseRight = pivotX + 2;

    if (Math.abs(angle) < 1) {
      status = 'สมดุลหมิ่นเหม่ (แตะนิดก็ล้ม)';
      statusColor = 'var(--warning)';
    } else {
      status = 'CG ต่ำลง → ล้มคว่ำเลย!';
      statusColor = 'var(--danger)';
    }

    shapeEl = (
      <g
        style={{
          transform: `translate(${pivotX}px, ${pivotY}px) rotate(${angle}deg)`,
          transition: 'transform 0.28s cubic-bezier(0.32, 0.72, 0, 1)',
        }}
      >
        <polygon
          points={`0,0 ${-halfB},${-height} ${halfB},${-height}`}
          fill="rgba(239, 68, 68, 0.22)"
          stroke="#EF4444"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx={0} cy={-localCgH} r={5.5} fill="#EC4899" />
      </g>
    );
  } else {
    const r = 30;
    baseCgH = r;
    curCgH = r;
    const shiftX = (angle / 45) * 86;
    cgX = centerX + shiftX;
    cgY = groundY - r;
    baseLeft = cgX - 3;
    baseRight = cgX + 3;
    status = 'CG สูงเท่าเดิม → หยุดที่ใหม่';
    statusColor = '#3B82F6';

    shapeEl = (
      <g
        style={{
          transform: `translate(${cgX}px, ${cgY}px) rotate(${angle * 3}deg)`,
          transition: 'transform 0.28s cubic-bezier(0.32, 0.72, 0, 1)',
        }}
      >
        <circle cx={0} cy={0} r={r} fill="rgba(59, 130, 246, 0.22)" stroke="#3B82F6" strokeWidth="2.4" />
        <line x1={-r + 4} y1={0} x2={r - 4} y2={0} stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1={0} y1={-r + 4} x2={0} y2={r - 4} stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx={0} cy={0} r={5.5} fill="#EC4899" />
      </g>
    );
  }

  const deltaH = curCgH - baseCgH;
  const cgLineOutside =
    mode === 'stable'
      ? angle >= 0
        ? cgX > centerX + 26 + 0.5
        : cgX < centerX - 26 - 0.5
      : mode === 'unstable'
        ? Math.abs(angle) >= 1
        : false;

  const refY = groundY - baseCgH;

  return (
    <div>
      <h4 className="lab-title">จำลองเสถียรภาพ 3 แบบ & แนวดิ่งจากจุด CG</h4>
      <p className="lab-desc">เลือกแบบสมดุลแล้วลองเอียง/กลิ้งวัตถุ ดูความสูงจุด CG และแนวดิ่งเทียบฐานรองรับ</p>

      <div className="lab-pill-group">
        {[
          ['stable', 'สมดุลเสถียร'],
          ['unstable', 'ไม่เสถียร'],
          ['neutral', 'สะเทิน'],
        ].map(([k, label]) => (
          <button
            key={k}
            className={`lab-pill ${mode === k ? 'active' : ''}`}
            onClick={() => {
              setMode(k);
              setAngle(k === 'neutral' ? 20 : 18);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs idPrefix="pe1" items={[['plumb', cgLineOutside ? '#EF4444' : '#EC4899']]} />
          {/* ระดับอ้างอิงความสูง CG เดิม */}
          <line x1={28} y1={refY} x2={332} y2={refY} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x={32} y={refY - 5} fontSize="9.5" fill="var(--text-muted)">CG เดิม</text>

          {/* พื้นรองรับ */}
          <line x1={24} y1={groundY} x2={336} y2={groundY} stroke="var(--text-muted)" strokeWidth="2.5" />

          {/* แถบฐานรองรับกรณีเสถียร */}
          {mode === 'stable' && (
            <line
              x1={centerX - 26}
              y1={groundY}
              x2={centerX + 26}
              y2={groundY}
              stroke="#10B981"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.7"
            />
          )}

          {/* วัตถุ */}
          {shapeEl}

          {/* แนวดิ่งจากจุด CG ลงพื้น */}
          <line
            x1={cgX}
            y1={cgY + 4}
            x2={cgX}
            y2={groundY - 2}
            stroke={cgLineOutside ? '#EF4444' : '#EC4899'}
            strokeWidth="2"
            strokeDasharray="3 3"
            markerEnd="url(#pe1-plumb)"
          />
          <circle cx={cgX} cy={groundY} r={3.5} fill={cgLineOutside ? '#EF4444' : '#10B981'} />

          {/* ป้าย CG */}
          <text x={cgX + 10} y={Math.max(24, cgY - 6)} fontSize="10" fontWeight="700" fill="#EC4899">CG</text>

          {/* แถบสถานะด้านบน */}
          <text x={180} y={20} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={statusColor}>
            {status}
          </text>
          {mode === 'stable' && (
            <text x={180} y={165} textAnchor="middle" fontSize="9.5" fill="var(--text-sub)">
              ฐานกว้าง (มุมวิกฤต ≈ 31.8°) — แนวดิ่งตกนอกฐานเมื่อไหร่จะล้ม!
            </text>
          )}
          {mode === 'unstable' && (
            <text x={180} y={165} textAnchor="middle" fontSize="9.5" fill="var(--text-sub)">
              ปลายยอดแหลม (ฐานแคบเป็นจุด) — CG ลดต่ำลงทันทีที่เอียง
            </text>
          )}
          {mode === 'neutral' && (
            <text x={180} y={165} textAnchor="middle" fontSize="9.5" fill="var(--text-sub)">
              ทรงกลมบนพื้นราบ — กลิ้งไปไหน CG ก็สูงเท่าเดิมเสมอ
            </text>
          )}
        </svg>
      </div>

      <div className="slider-group">
        <div className="slider-label-row">
          <span>{mode === 'neutral' ? 'มุมการกลิ้ง' : 'มุมเอียง θ'}</span>
          <span>{angle > 0 ? `+${angle}°` : `${angle}°`}</span>
        </div>
        <input
          type="range"
          min="-45"
          max="45"
          step="1"
          value={angle}
          onChange={(e) => setAngle(+e.target.value)}
          className="range-input"
        />
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ความสูง CG เทียบเดิม (Δh)</div>
          <div className="lab-readout-v" style={{ color: deltaH > 0.2 ? 'var(--success)' : deltaH < -0.2 ? 'var(--danger)' : '#3B82F6' }}>
            {Math.abs(deltaH) < 0.2 ? '0.0 px (เท่าเดิม)' : `${deltaH > 0 ? '+' : ''}${fmt(deltaH, 1)} px`}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">แนวดิ่งจาก CG</div>
          <div className="lab-readout-v" style={{ color: cgLineOutside ? 'var(--danger)' : 'var(--success)' }}>
            {mode === 'neutral' ? 'ผ่านจุดสัมผัส' : cgLineOutside ? 'ตกนอกฐาน!' : 'ตกภายในฐาน'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทริคจำสอบ:</strong> ในสนามโน้มถ่วงสม่ำเสมอ <code>CM = CG</code> — เสถียร (CG สูงขึ้น → กลับเดิม), ไม่เสถียร (CG ต่ำลง → ล้ม), สะเทิน (CG เท่าเดิม → หยุดที่ใหม่) และวัตถุที่<strong>ฐานกว้าง + CG ต่ำ</strong>จะเสถียรมากที่สุด!
      </div>
    </div>
  );
}

// =========================================================
// 2. pe-2: สมดุลเลื่อนที่ & ทฤษฎีของลามี
// =========================================================
function Pe2Lab() {
  const [mass, setMass] = useState(10);
  const [theta1, setTheta1] = useState(37);
  const [theta2, setTheta2] = useState(53);

  const w = mass * G;
  const r1 = theta1 * DEG;
  const r2 = theta2 * DEG;

  // มุมตรงข้ามแต่ละแรงตามทฤษฎีของลามี
  const alpha = 90 + theta2; // ตรงข้าม T1
  const beta = 90 + theta1; // ตรงข้าม T2
  const gamma = 180 - (theta1 + theta2); // ตรงข้าม W (ระหว่าง T1 กับ T2)

  const sinG = Math.max(0.05, Math.sin(gamma * DEG));
  const t1 = (w * Math.sin(alpha * DEG)) / sinG;
  const t2 = (w * Math.sin(beta * DEG)) / sinG;

  // คำนวณจุดปมและจุดยึดเพดานให้มุมตรงสเกลจริงและไม่ล้นกรอบ
  const ceilY = 22;
  const knotX = 180;
  const minTan = Math.min(Math.tan(r1), Math.tan(r2));
  const dy = clamp(138 * minTan, 30, 74);
  const knotY = ceilY + dy;
  const a1X = clamp(knotX - dy / Math.max(0.15, Math.tan(r1)), 28, 174);
  const a2X = clamp(knotX + dy / Math.max(0.15, Math.tan(r2)), 186, 332);

  // เวกเตอร์แรงบนเชือกสำหรับหัวลูกศร
  const len1 = clamp(24 + (t1 / Math.max(10, w)) * 34, 24, 62);
  const len2 = clamp(24 + (t2 / Math.max(10, w)) * 34, 24, 62);
  const v1x = knotX - Math.cos(r1) * len1;
  const v1y = knotY - Math.sin(r1) * len1;
  const v2x = knotX + Math.cos(r2) * len2;
  const v2y = knotY - Math.sin(r2) * len2;

  const isRightAngle = Math.abs(gamma - 90) <= 1;

  return (
    <div>
      <h4 className="lab-title">แขวนน้ำหนัก & ทฤษฎีของลามี (3 แรงร่วมจุด)</h4>
      <p className="lab-desc">ปรับมวลและมุมเชือกเทียบเพดาน ดูแรงตึงเชือก T₁, T₂ จาก T₁/sinα = T₂/sinβ = mg/sinγ</p>

      <div className="lab-pill-group">
        {[
          [37, 53, '37° / 53° (ฉาก!)'],
          [30, 30, '30° / 30°'],
          [60, 60, '60° / 60°'],
          [45, 45, '45° / 45°'],
        ].map(([a, b, label]) => (
          <button
            key={label}
            className={`lab-pill ${theta1 === a && theta2 === b ? 'active' : ''}`}
            onClick={() => {
              setTheta1(a);
              setTheta2(b);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pe2"
            items={[
              ['t1', '#8B5CF6'],
              ['t2', '#10B981'],
              ['w', '#EC4899'],
            ]}
          />
          {/* เพดาน */}
          <line x1={18} y1={ceilY} x2={342} y2={ceilY} stroke="var(--text-muted)" strokeWidth="3" strokeLinecap="round" />
          {[32, 60, 88, 116, 144, 172, 200, 228, 256, 284, 312].map((x) => (
            <line key={x} x1={x} y1={ceilY} x2={x + 6} y2={ceilY - 8} stroke="var(--text-muted)" strokeWidth="1.2" opacity="0.55" />
          ))}

          {/* เส้นเชือกถึงเพดาน */}
          <line x1={knotX} y1={knotY} x2={a1X} y2={ceilY} stroke="var(--text-sub)" strokeWidth="2.2" />
          <line x1={knotX} y1={knotY} x2={a2X} y2={ceilY} stroke="var(--text-sub)" strokeWidth="2.2" />

          {/* เส้นประแนวดิ่ง & มุม θ1 θ2 */}
          <line x1={knotX} y1={knotY} x2={knotX} y2={knotY + 38} stroke="#EC4899" strokeWidth="2.6" markerEnd="url(#pe2-w)" />
          <text x={a1X + 18} y={ceilY + 13} fontSize="9.5" fontWeight="700" fill="#8B5CF6">θ₁={theta1}°</text>
          <text x={a2X - 50} y={ceilY + 13} fontSize="9.5" fontWeight="700" fill="#10B981">θ₂={theta2}°</text>

          {/* เวกเตอร์แรง T1, T2 */}
          <line x1={knotX} y1={knotY} x2={v1x} y2={v1y} stroke="#8B5CF6" strokeWidth="3" markerEnd="url(#pe2-t1)" />
          <line x1={knotX} y1={knotY} x2={v2x} y2={v2y} stroke="#10B981" strokeWidth="3" markerEnd="url(#pe2-t2)" />
          <text x={v1x - 16} y={v1y + 4} fontSize="10" fontWeight="700" fill="#8B5CF6">T₁</text>
          <text x={v2x + 7} y={v2y + 4} fontSize="10" fontWeight="700" fill="#10B981">T₂</text>

          {/* ป้ายมุมตรงข้าม α, β, γ */}
          <text x={knotX} y={knotY - 12} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isRightAngle ? 'var(--success)' : 'var(--text-sub)'}>
            γ={gamma}°
          </text>
          <text x={knotX - 30} y={knotY + 17} fontSize="9.5" fill="var(--text-sub)">β={beta}°</text>
          <text x={knotX + 10} y={knotY + 17} fontSize="9.5" fill="var(--text-sub)">α={alpha}°</text>

          {/* ปมเชือก */}
          <circle cx={knotX} cy={knotY} r={4.5} fill="var(--text)" />

          {/* ก้อนมวล */}
          <rect x={knotX - 24} y={knotY + 40} width={48} height={28} rx={7} fill="#EC4899" />
          <text x={knotX} y={knotY + 58} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
            {w} N
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>m</span><span>{mass} kg</span></div>
          <input type="range" min="1" max="15" step="1" value={mass} onChange={(e) => setMass(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>θ₁</span><span>{theta1}°</span></div>
          <input type="range" min="15" max="75" step="1" value={theta1} onChange={(e) => setTheta1(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>θ₂</span><span>{theta2}°</span></div>
          <input type="range" min="15" max="75" step="1" value={theta2} onChange={(e) => setTheta2(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">T₁ = mg·sinα / sinγ</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(t1, 1)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">T₂ = mg·sinβ / sinγ</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(t2, 1)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">น้ำหนัก W = mg</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>{w} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เช็กแกน X (T₂cosθ₂ − T₁cosθ₁)</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)' }}>
            {fmt(Math.abs(t2 * Math.cos(r2) - t1 * Math.cos(r1)), 2)} N
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ทฤษฎีลามี:</strong> <code>T₁/sin{alpha}° = T₂/sin{beta}° = {w}/sin{gamma}°</code>
        {isRightAngle
          ? ' — เชือกตั้งฉากกันพอดี! ใช้สูตรลัด T₁ = W sinθ₁, T₂ = W sinθ₂ ได้ทันที!'
          : ' — สังเกตว่ามุมกับเพดานยิ่งน้อย (เชือกยิ่งราบ) แรงตึงเชือกยิ่งพุ่งสูงมาก!'}
      </div>
    </div>
  );
}

// =========================================================
// 3. pe-3: โมเมนต์แรงเฉียง M = F·r·sinθ & แรงคู่ควบ
// =========================================================
function Pe3Lab() {
  const [force, setForce] = useState(40);
  const [r, setR] = useState(0.5);
  const [theta, setTheta] = useState(53);

  const rad = theta * DEG;
  const sinT = Math.sin(rad);
  const cosT = Math.cos(rad);
  const dPerp = r * Math.max(0, sinT);
  const fPerp = force * Math.max(0, sinT);
  const torque = force * dPerp;
  const torqueMax = force * r;
  const effRatio = torqueMax > 0 ? (torque / torqueMax) * 100 : 0;

  // พิกัดประแจใน SVG
  const ox = 86;
  const oy = 104;
  const handlePx = r * 170; // 0.1..1.0 m -> 17..170 px
  const tipX = ox + handlePx;
  const tipY = oy;

  // แนวแรง F และจุดตกตั้งฉาก H จากจุดหมุน O บนแนวแรง
  const fLen = 30 + (force / 100) * 34;
  const fEndX = tipX + cosT * fLen;
  const fEndY = tipY - sinT * fLen;

  // แนวเส้นประยืดแนวแรงทั้งสองฝั่ง
  const lineExt = 130;
  const la1x = tipX - cosT * lineExt;
  const la1y = tipY + sinT * lineExt;
  const la2x = tipX + cosT * lineExt;
  const la2y = tipY - sinT * lineExt;

  // จุดตั้งฉาก H = P + t·u โดย u = (cosθ, -sinθ), t = (O-P)·u = -handlePx*cosθ
  const footX = tipX - handlePx * cosT * cosT;
  const footY = tipY + handlePx * cosT * sinT;

  const isZero = Math.abs(sinT) < 0.02;
  const isMax = Math.abs(theta - 90) <= 1;

  return (
    <div>
      <h4 className="lab-title">โมเมนต์แรงเฉียงบนประแจ (M = F·r·sinθ)</h4>
      <p className="lab-desc">ปรับมุมดึง θ เพื่อดูแขนโมเมนต์ตั้งฉาก d⊥ = r·sinθ — สูงสุดที่ 90°, เป็นศูนย์ที่ 0° และ 180°</p>

      <div className="lab-pill-group">
        {[0, 30, 60, 90, 150, 180].map((a) => (
          <button
            key={a}
            className={`lab-pill ${theta === a ? 'active' : ''}`}
            onClick={() => setTheta(a)}
          >
            {a}°
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pe3"
            items={[
              ['f', '#EC4899'],
              ['m', '#8B5CF6'],
            ]}
          />
          {/* เส้นแนวแรง (Line of action) */}
          <line x1={la1x} y1={la1y} x2={la2x} y2={la2y} stroke="#EC4899" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.55" />

          {/* ด้ามประแจ */}
          <line x1={ox} y1={oy} x2={tipX} y2={tipY} stroke="var(--text-muted)" strokeWidth="12" strokeLinecap="round" opacity="0.45" />
          <line x1={ox} y1={oy} x2={tipX} y2={tipY} stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />

          {/* เส้นแขนโมเมนต์ตั้งฉาก d⊥ */}
          {!isZero && (
            <>
              <line x1={ox} y1={oy} x2={footX} y2={footY} stroke="#10B981" strokeWidth="2.8" />
              <circle cx={footX} cy={footY} r={3.5} fill="#10B981" />
              <text
                x={(ox + footX) / 2 - 4}
                y={(oy + footY) / 2 - 6}
                fontSize="10"
                fontWeight="700"
                fill="#10B981"
                textAnchor="middle"
              >
                d⊥
              </text>
            </>
          )}

          {/* ลูกศรหมุนรอบน็อต */}
          {!isZero && (
            <path
              d="M 106 86 A 26 26 0 0 0 66 86"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="2.2"
              markerEnd="url(#pe3-m)"
            />
          )}

          {/* น็อตจุดหมุน O */}
          <polygon
            points={`${ox},${oy - 13} ${ox + 11},${oy - 6.5} ${ox + 11},${oy + 6.5} ${ox},${oy + 13} ${ox - 11},${oy + 6.5} ${ox - 11},${oy - 6.5}`}
            fill="#8B5CF6"
            stroke="var(--bg-elev)"
            strokeWidth="2"
          />
          <circle cx={ox} cy={oy} r={4.5} fill="var(--bg-elev)" />
          <text x={ox} y={oy + 27} textAnchor="middle" fontSize="9.5" fill="var(--text-sub)">จุดหมุน O</text>

          {/* แรงดึง F */}
          <line x1={tipX} y1={tipY} x2={fEndX} y2={fEndY} stroke="#EC4899" strokeWidth="3.2" markerEnd="url(#pe3-f)" />
          <circle cx={tipX} cy={tipY} r={4} fill="#EC4899" />
          <text x={clamp(fEndX + 8, 22, 326)} y={clamp(fEndY + 2, 22, 152)} fontSize="10.5" fontWeight="700" fill="#EC4899">
            F={force}N
          </text>

          {/* ป้ายสถานะ */}
          <text x={180} y={19} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isMax ? 'var(--success)' : isZero ? 'var(--danger)' : 'var(--text)'}>
            {isMax
              ? 'ตั้งฉาก 90° — โมเมนต์สูงสุด!'
              : isZero
                ? 'แนวแรงผ่านจุดหมุน → M = 0!'
                : `มุม θ = ${theta}° → ได้ ${fmt(effRatio, 0)}% ของค่าสูงสุด`}
          </text>
          <text x={(ox + tipX) / 2} y={oy + 18} textAnchor="middle" fontSize="9.5" fill="var(--text-sub)">
            r = {fmt(r, 2)} m
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>F</span><span>{force} N</span></div>
          <input type="range" min="10" max="100" step="5" value={force} onChange={(e) => setForce(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>r</span><span>{fmt(r, 2)} m</span></div>
          <input type="range" min="0.1" max="1.0" step="0.05" value={r} onChange={(e) => setR(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>θ</span><span>{theta}°</span></div>
          <input type="range" min="0" max="180" step="1" value={theta} onChange={(e) => setTheta(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">โมเมนต์ M = F·r·sinθ</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(torque, 2)} N·m</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะตั้งฉาก d⊥ = r·sinθ</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(dPerp, 3)} m</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">แรงตั้งฉาก F⊥ = F·sinθ</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>{fmt(fPerp, 1)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สูงสุดเมื่อ θ=90° (F·r)</div>
          <div className="lab-readout-v">{fmt(torqueMax, 2)} N·m</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>แรงคู่ควบ (Couple):</strong> หากออกแรง <code>{force} N</code> สวนทางกันสองขอบพวงมาลัยรัศมี <code>{fmt(r, 2)} m</code> จะได้ <code>ΣF = 0</code> แต่เกิดโมเมนต์ <code>Mc = F·(2r) = {fmt(force * 2 * r, 2)} N·m</code> (อย่าลืมคูณ 2!)
      </div>
    </div>
  );
}

// =========================================================
// 4. pe-4: ไถล vs ล้ม & บันไดพาดผนัง
// =========================================================
function Pe4Lab() {
  const [h, setH] = useState(2.0);
  const [b, setB] = useState(1.0);
  const [mu, setMu] = useState(0.4);
  const [pushF, setPushF] = useState(14);

  const m = 4; // มวล 4 kg → mg = 40 N (ตรงตัวอย่าง pe-4!)
  const mg = m * G;
  const fMax = mu * mg; // Fไถล = μs·mg
  const fTip = (mg * b) / (2 * Math.max(0.1, h)); // Fล้ม = mg·b/(2h)
  const bOver2h = b / (2 * Math.max(0.1, h));

  const diffCrit = fTip - fMax;
  const eventType = Math.abs(diffCrit) < 0.15 ? 'tie' : fTip < fMax ? 'tip' : 'slide';

  let state = 'still'; // still | tip | slide | tie
  if (pushF > Math.min(fMax, fTip) + 0.01) {
    state = eventType;
  }

  const fsActual = state === 'still' ? pushF : Math.min(pushF, fMax);

  // สเกลรูปกล่อง
  const floorY = 146;
  const pxPerM = 46;
  const boxH = 2.4 * pxPerM; // กล่องสูง 2.4 m
  const boxW = b * pxPerM;
  const baseLeftX = 128;
  const baseRightX = baseLeftX + boxW;
  const pushY = floorY - h * pxPerM;

  const slideOffset = state === 'slide' || state === 'tie' ? clamp((pushF - fMax) * 2.2, 8, 56) : 0;
  const tiltDeg = state === 'tip' || state === 'tie' ? clamp((pushF - fTip) * 2.4, 12, 34) : 0;

  let statusText = 'อยู่นิ่ง (fs = F ผลัก)';
  let statusColor = '#3B82F6';
  if (state === 'tip') {
    statusText = 'ล้มก่อน! (F > Fล้ม และ Fล้ม < Fไถล)';
    statusColor = 'var(--danger)';
  } else if (state === 'slide') {
    statusText = 'ไถลก่อน! (F > Fไถล และ Fไถล < Fล้ม)';
    statusColor = 'var(--warning)';
  } else if (state === 'tie') {
    statusText = 'ไถลและล้มพร้อมกันพอดี! (μs = b/2h)';
    statusColor = '#A855F7';
  }

  return (
    <div>
      <h4 className="lab-title">ทดสอบกล่อง: ไถลก่อน หรือ ล้มก่อน?</h4>
      <p className="lab-desc">กล่องมวล 4 kg (mg = 40 N, สูง 2.4 m) — เทียบ Fล้ม = mg·b/(2h) กับ f_max = μs·mg</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pe4"
            items={[
              ['f', '#EC4899'],
              ['w', '#8B5CF6'],
              ['fr', '#F59E0B'],
            ]}
          />
          {/* พื้นฝืด */}
          <line x1={20} y1={floorY} x2={340} y2={floorY} stroke="var(--text-muted)" strokeWidth="2.5" />
          {[32, 56, 80, 104, 128, 152, 176, 200, 224, 248, 272, 296, 320].map((x) => (
            <line key={x} x1={x} y1={floorY} x2={x - 6} y2={floorY + 7} stroke="var(--text-muted)" strokeWidth="1" opacity="0.45" />
          ))}

          {/* กล่องสี่เหลี่ยม (หมุนรอบมุมล่างขวาเมื่อล้ม, เลื่อนขวาเมื่อไถล) */}
          <g
            style={{
              transform: `translate(${baseRightX + slideOffset}px, ${floorY}px) rotate(${tiltDeg}deg)`,
              transition: 'transform 0.42s cubic-bezier(0.34, 1.35, 0.64, 1)',
            }}
          >
            <rect
              x={-boxW}
              y={-boxH}
              width={boxW}
              height={boxH}
              rx={5}
              fill={state === 'tip' ? 'rgba(239, 68, 68, 0.24)' : state === 'slide' ? 'rgba(245, 158, 11, 0.24)' : 'rgba(139, 92, 246, 0.22)'}
              stroke={state === 'tip' ? '#EF4444' : state === 'slide' ? '#F59E0B' : '#8B5CF6'}
              strokeWidth="2.4"
            />
            {/* CG */}
            <circle cx={-boxW / 2} cy={-boxH / 2} r={4.5} fill="#8B5CF6" />
            <text x={-boxW / 2} y={-boxH / 2 - 8} textAnchor="middle" fontSize="9" fontWeight="700" fill="#8B5CF6">CG</text>
            {/* น้ำหนัก mg */}
            <line x1={-boxW / 2} y1={-boxH / 2 + 4} x2={-boxW / 2} y2={-boxH / 2 + 34} stroke="#8B5CF6" strokeWidth="2.2" markerEnd="url(#pe4-w)" />
            {/* จุดหมุนมุมหน้า */}
            {state === 'tip' && <circle cx={0} cy={0} r={4.5} fill="#EF4444" />}
          </g>

          {/* แรงผลัก F ที่ความสูง h */}
          <line
            x1={Math.max(24, baseLeftX + slideOffset - 54)}
            y1={pushY}
            x2={baseLeftX + slideOffset - 2}
            y2={pushY}
            stroke="#EC4899"
            strokeWidth="3"
            markerEnd="url(#pe4-f)"
          />
          <text x={Math.max(26, baseLeftX + slideOffset - 54)} y={pushY - 6} fontSize="10" fontWeight="700" fill="#EC4899">
            F = {pushF} N
          </text>

          {/* แรงเสียดทาน fs ต้านที่พื้น */}
          {fsActual > 0.2 && (
            <>
              <line
                x1={baseLeftX + slideOffset + boxW * 0.5}
                y1={floorY - 2}
                x2={Math.max(24, baseLeftX + slideOffset + boxW * 0.5 - clamp(fsActual * 1.9, 14, 64))}
                y2={floorY - 2}
                stroke="#F59E0B"
                strokeWidth="2.6"
                markerEnd="url(#pe4-fr)"
              />
              <text x={baseLeftX + slideOffset + boxW * 0.5 - 26} y={floorY + 18} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#F59E0B">
                fs = {fmt(fsActual, 1)} N
              </text>
            </>
          )}

          {/* ป้ายสัดส่วน b และ h */}
          <text x={baseLeftX + slideOffset + boxW + 10} y={pushY + 4} fontSize="9.5" fill="var(--text-sub)">
            h = {fmt(h, 1)} m
          </text>
          <text x={baseLeftX + slideOffset + boxW / 2} y={floorY + 18} textAnchor="middle" fontSize="9.5" fill="var(--text-sub)" dx={fsActual > 0.2 ? 42 : 0}>
            b = {fmt(b, 1)} m
          </text>

          {/* สถานะด้านบน */}
          <text x={180} y={19} textAnchor="middle" fontSize="11.2" fontWeight="700" fill={statusColor}>
            {statusText}
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความสูงแรงผลัก h</span><span>{fmt(h, 1)} m</span></div>
          <input type="range" min="0.4" max="2.4" step="0.1" value={h} onChange={(e) => setH(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความกว้างฐาน b</span><span>{fmt(b, 1)} m</span></div>
          <input type="range" min="0.4" max="2.0" step="0.1" value={b} onChange={(e) => setB(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>สัมประสิทธิ์ μs</span><span>{fmt(mu, 2)}</span></div>
          <input type="range" min="0.1" max="0.9" step="0.05" value={mu} onChange={(e) => setMu(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>แรงผลัก F</span><span>{pushF} N</span></div>
          <input type="range" min="0" max="40" step="1" value={pushF} onChange={(e) => setPushF(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">Fไถล = μs·mg</div>
          <div className="lab-readout-v" style={{ color: fMax < fTip ? 'var(--warning)' : 'var(--text)' }}>
            {fmt(fMax, 1)} N
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">Fล้ม = mg·b/(2h)</div>
          <div className="lab-readout-v" style={{ color: fTip < fMax ? 'var(--danger)' : 'var(--text)' }}>
            {fmt(fTip, 1)} N
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เทียบ μs vs b/(2h)</div>
          <div className="lab-readout-v">
            {fmt(mu, 2)} {mu > bOver2h + 0.005 ? '>' : mu < bOver2h - 0.005 ? '<' : '='} {fmt(bOver2h, 2)}
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ทำนายเมื่อเพิ่มแรง</div>
          <div className="lab-readout-v" style={{ color: eventType === 'tip' ? 'var(--danger)' : eventType === 'slide' ? 'var(--warning)' : '#A855F7' }}>
            {eventType === 'tip' ? 'ล้มก่อน' : eventType === 'slide' ? 'ไถลก่อน' : 'พร้อมกัน'}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กับดักข้อสอบ:</strong> เมื่อกล่องยังอยู่นิ่ง แรงเสียดทานสถิต <code>fs = F ผลัก ({fmt(fsActual, 1)} N)</code> ไม่ใช่ <code>f_max ({fmt(fMax, 1)} N)</code>! ส่วนโจทย์บันไดพาดผนังลื่นให้ตั้งจุดหมุนที่โคนบันไดเพื่อตัดแรงพื้น
      </div>
    </div>
  );
}

// =========================================================
// 5. pw-1: งาน W = Fs cosθ & พื้นที่ใต้กราฟ F-s
// =========================================================
function Pw1Lab() {
  const [force, setForce] = useState(50);
  const [s, setS] = useState(6);
  const [theta, setTheta] = useState(37);

  const rad = theta * DEG;
  const cosT = Math.cos(rad);
  const sinT = Math.sin(rad);
  const fx = force * cosT;
  const work = fx * s;

  const isZero = Math.abs(cosT) < 0.01;
  const wColor = isZero ? 'var(--text-muted)' : work > 0 ? 'var(--success)' : 'var(--danger)';

  // รูปกล่องและแรงด้านซ้าย
  const bx = 94;
  const by = 112;
  const fLen = 28 + (force / 100) * 38;
  const fendX = bx + cosT * fLen;
  const fendY = by - sinT * fLen;

  // กราฟ F-s ด้านขวา (x: 228..342, zero y: 92)
  const gx0 = 230;
  const gy0 = 92;
  const gW = (s / 10) * 104;
  const gH = (Math.abs(fx) / 100) * 56;
  const rectY = fx >= 0 ? gy0 - gH : gy0;

  return (
    <div>
      <h4 className="lab-title">งานของแรงเฉียง (W = Fs cosθ) & พื้นที่ใต้กราฟ F–s</h4>
      <p className="lab-desc">ปรับมุม θ ดูเงาแรง F·cosθ และเครื่องหมายพื้นที่ใต้กราฟ (เหนือแกน +, ใต้แกน −)</p>

      <div className="lab-pill-group">
        {[0, 37, 60, 90, 120, 180].map((a) => (
          <button
            key={a}
            className={`lab-pill ${theta === a ? 'active' : ''}`}
            onClick={() => setTheta(a)}
          >
            {a}°
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pw1"
            items={[
              ['f', '#8B5CF6'],
              ['fx', isZero ? '#94A3B8' : work > 0 ? '#10B981' : '#EF4444'],
              ['s', '#3B82F6'],
            ]}
          />
          {/* แผงซ้าย: กล่อง & การแตกแรง */}
          <line x1={18} y1={134} x2={204} y2={134} stroke="var(--text-muted)" strokeWidth="2.2" />
          <rect x={bx - 22} y={by - 20} width={44} height={42} rx={8} fill="#8B5CF6" opacity="0.9" />
          <text x={bx} y={by + 5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">m</text>

          {/* เวกเตอร์ s */}
          <line x1={bx + 24} y1={146} x2={bx + 24 + (s / 10) * 68} y2={146} stroke="#3B82F6" strokeWidth="2.4" markerEnd="url(#pw1-s)" />
          <text x={bx + 54} y={160} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#3B82F6">s = {s} m</text>

          {/* เส้นประตั้งฉากจากปลาย F ลงแนวราบ */}
          <line x1={fendX} y1={fendY} x2={fendX} y2={by} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* เวกเตอร์ F·cosθ */}
          {!isZero && (
            <line
              x1={bx}
              y1={by}
              x2={fendX}
              y2={by}
              stroke={work > 0 ? '#10B981' : '#EF4444'}
              strokeWidth="3.2"
              markerEnd="url(#pw1-fx)"
            />
          )}
          {/* เวกเตอร์ F */}
          <line x1={bx} y1={by} x2={fendX} y2={fendY} stroke="#8B5CF6" strokeWidth="2.6" markerEnd="url(#pw1-f)" />
          <text x={clamp(fendX + 4, 16, 178)} y={clamp(fendY - 6, 22, 92)} fontSize="9.5" fontWeight="700" fill="#8B5CF6">
            F={force}N
          </text>
          <text x={bx} y={24} textAnchor="middle" fontSize="11" fontWeight="700" fill={wColor}>
            {isZero ? 'W = 0 (ตั้งฉาก 90°)' : work > 0 ? 'งานบวก (+)' : 'งานลบ (−)'}
          </text>

          {/* เส้นคั่นกลาง */}
          <line x1={212} y1={20} x2={212} y2={156} stroke="var(--border)" strokeWidth="1.2" />

          {/* แผงขวา: กราฟ F·cosθ vs s */}
          <text x={286} y={22} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            พื้นที่ใต้กราฟ F–s
          </text>
          <line x1={gx0} y1={34} x2={gx0} y2={150} stroke="var(--text-muted)" strokeWidth="1.5" />
          <line x1={gx0 - 4} y1={gy0} x2={346} y2={gy0} stroke="var(--text-muted)" strokeWidth="1.5" />
          <text x={225} y={40} fontSize="8.5" fill="var(--text-muted)" textAnchor="end">+F</text>
          <text x={225} y={148} fontSize="8.5" fill="var(--text-muted)" textAnchor="end">−F</text>
          <text x={346} y={gy0 - 4} fontSize="8.5" fill="var(--text-muted)" textAnchor="end">s</text>

          {!isZero ? (
            <rect
              x={gx0}
              y={rectY}
              width={Math.max(2, gW)}
              height={Math.max(2, gH)}
              rx={3}
              fill={work > 0 ? 'rgba(16, 185, 129, 0.34)' : 'rgba(239, 68, 68, 0.34)'}
              stroke={work > 0 ? '#10B981' : '#EF4444'}
              strokeWidth="1.8"
              className="svg-bar"
            />
          ) : (
            <line x1={gx0} y1={gy0} x2={gx0 + gW} y2={gy0} stroke="var(--text-muted)" strokeWidth="3.5" />
          )}
          <text x={gx0 + gW / 2} y={fx >= 0 ? Math.max(46, rectY - 5) : Math.min(158, rectY + gH + 12)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={wColor}>
            {work > 0 ? '+' : ''}{fmt(work, 0)} J
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>F</span><span>{force} N</span></div>
          <input type="range" min="10" max="100" step="5" value={force} onChange={(e) => setForce(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>s</span><span>{s} m</span></div>
          <input type="range" min="1" max="10" step="1" value={s} onChange={(e) => setS(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>θ</span><span>{theta}°</span></div>
          <input type="range" min="0" max="180" step="1" value={theta} onChange={(e) => setTheta(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">แรงแนวเคลื่อนที่ F·cosθ</div>
          <div className="lab-readout-v" style={{ color: wColor }}>{fmt(fx, 1)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">งาน W = F·s·cosθ</div>
          <div className="lab-readout-v" style={{ color: wColor }}>
            {isZero ? '0 J' : `${work > 0 ? '+' : ''}${fmt(work, 1)} J`}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>จำแม่น:</strong> แบกของเดินแนวราบ <code>θ = 90° → W = 0 J</code>! งานของแรงเสียดทานมี <code>θ = 180° → W = −fs</code> และแรงไม่คงตัวให้หาจาก<strong>พื้นที่ใต้กราฟ F–s</strong>
      </div>
    </div>
  );
}

// =========================================================
// 6. pw-2: กำลัง P = W/t = Fv & ประสิทธิภาพ
// =========================================================
function Pw2Lab() {
  const [mass, setMass] = useState(200);
  const [h, setH] = useState(12);
  const [time, setTime] = useState(8);
  const [pIn, setPIn] = useState(4000);
  const [prog, setProg] = useState(0.65);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setProg((p) => {
        const next = p + dt / Math.max(1.2, time * 0.25);
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, time]);

  const w = mass * G * h;
  const v = h / Math.max(0.1, time);
  const pOut = w / Math.max(0.1, time);
  const rawEff = (pOut / Math.max(1, pIn)) * 100;
  const impossible = pOut > pIn + 0.1;

  const crateTravel = 88;
  const crateBaseY = 148;
  const curCrateY = crateBaseY - 26 - prog * crateTravel * (h / 20);
  const barMax = 112;
  const pOutBar = clamp((pOut / Math.max(pIn, pOut, 1)) * barMax, 4, barMax);
  const pInBar = clamp((pIn / Math.max(pIn, pOut, 1)) * barMax, 4, barMax);

  return (
    <div>
      <h4 className="lab-title">ปั้นจั่นยกของ: กำลัง (P = W/t = Fv) & ประสิทธิภาพ</h4>
      <p className="lab-desc">ปรับมวล ความสูง เวลา และกำลังขาเข้า P_in เพื่อดูกำลังใช้งานจริงและ %Eff</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* พื้น & หอปั้นจั่น */}
          <line x1={16} y1={148} x2={198} y2={148} stroke="var(--text-muted)" strokeWidth="2.5" />
          <rect x={32} y={24} width={12} height={124} rx={3} fill="#8B5CF6" opacity="0.75" />
          <rect x={28} y={20} width={132} height={10} rx={4} fill="#8B5CF6" />
          <circle cx={142} cy={30} r={6} fill="var(--bg-elev)" stroke="#8B5CF6" strokeWidth="2.2" />

          {/* เส้นสลิง & กล่อง */}
          <line x1={142} y1={36} x2={142} y2={curCrateY} stroke="var(--text-sub)" strokeWidth="2" />
          <rect x={118} y={curCrateY} width={48} height={26} rx={6} fill="#10B981" />
          <text x={142} y={curCrateY + 17} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            {mass}kg
          </text>

          {/* ไม้บรรทัดความสูง h */}
          <line x1={182} y1={crateBaseY} x2={182} y2={crateBaseY - 26 - crateTravel * (h / 20) + 26} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x={186} y={98} fontSize="9" fill="var(--text-sub)">h={h}m</text>

          {/* กล่องเปรียบเทียบกำลังด้านขวา */}
          <rect x={212} y={20} width={134} height={128} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x={279} y={38} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">เปรียบเทียบกำลัง</text>

          <text x={222} y={58} fontSize="9" fontWeight="700" fill="#3B82F6">P_in = {pIn} W</text>
          <rect x={222} y={63} width={pInBar} height={11} rx={5.5} fill="#3B82F6" className="svg-bar" />

          <text x={222} y={92} fontSize="9" fontWeight="700" fill={impossible ? 'var(--danger)' : '#10B981'}>
            P_out = {fmt(pOut, 0)} W
          </text>
          <rect x={222} y={97} width={pOutBar} height={11} rx={5.5} fill={impossible ? '#EF4444' : '#10B981'} className="svg-bar" />

          <text x={279} y={132} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={impossible ? 'var(--danger)' : 'var(--success)'}>
            {impossible ? `เกิน 100%! (${fmt(rawEff, 0)}%)` : `Eff = ${fmt(rawEff, 1)}%`}
          </text>
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => {
            setProg(0);
            setPlaying(true);
          }}
        >
          ▶ ยกของขึ้น
        </button>
        <button className="btn btn-soft btn-sm" onClick={() => { setPlaying(false); setProg(0); }}>
          รีเซ็ต
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>มวล m</span><span>{mass} kg</span></div>
          <input type="range" min="50" max="500" step="10" value={mass} onChange={(e) => setMass(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความสูง h</span><span>{h} m</span></div>
          <input type="range" min="2" max="20" step="1" value={h} onChange={(e) => setH(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>เวลา t</span><span>{time} s</span></div>
          <input type="range" min="2" max="20" step="1" value={time} onChange={(e) => setTime(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>กำลังเข้า P_in</span><span>{pIn} W</span></div>
          <input type="range" min="500" max="10000" step="250" value={pIn} onChange={(e) => setPIn(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">งาน W = mgh</div>
          <div className="lab-readout-v">{w.toLocaleString()} J</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">กำลังได้ P_out = W/t = Fv</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(pOut, 0)} W</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความเร็ว v = h/t</div>
          <div className="lab-readout-v">{fmt(v, 2)} m/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ประสิทธิภาพ %Eff</div>
          <div className="lab-readout-v" style={{ color: impossible ? 'var(--danger)' : 'var(--success)' }}>
            {impossible ? `>100% (เป็นไปไม่ได้!)` : `${fmt(rawEff, 1)}%`}
          </div>
        </div>
      </div>

      <div className="lesson-lab-note">
        {impossible ? (
          <><strong>⚠️ เป็นไปไม่ได้ในเครื่องกลจริง!</strong> กำลังขาออก (<code>{fmt(pOut, 0)} W</code>) มากกว่าขาเข้า (<code>{pIn} W</code>) — เครื่องจักรจริงต้องมี <code>Eff &lt; 100%</code> เสมอ!</>
        ) : (
          <><strong>เช็กหน่วยก่อนสอบ:</strong> <code>1 kW = 1,000 W</code>, <code>1 hp = 746 W</code> และอย่าลืมเปลี่ยนนาทีเป็นวินาทีก่อนหาร <code>P = W/t</code>!</>
        )}
      </div>
    </div>
  );
}

// =========================================================
// 7. pw-3: ศักย์สปริง Es = ½kx² → พลังงานจลน์ Ek = ½mv²
// =========================================================
function Pw3Lab() {
  const [k, setK] = useState(400);
  const [x, setX] = useState(0.25);
  const [m, setM] = useState(2.0);
  const [prog, setProg] = useState(0); // 0 = compressed, 0..0.42 = releasing, 0.42..1 = gliding
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    if (!launching) return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setProg((p) => {
        const next = p + dt * 0.72;
        if (next >= 1) {
          setLaunching(false);
          return 1;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [launching]);

  const esMax = 0.5 * k * x * x;
  const vMax = Math.sqrt((2 * esMax) / Math.max(0.1, m));
  const fSpring = k * x;

  // คำนวณสถานะขณะปล่อยสปริง
  const releaseEnd = 0.42;
  let curComp = x;
  let blockOffset = 0;
  if (prog <= releaseEnd) {
    const u = prog / releaseEnd;
    curComp = x * Math.cos(u * Math.PI * 0.5);
    blockOffset = (x - curComp) * 140;
  } else {
    curComp = 0;
    const u = (prog - releaseEnd) / (1 - releaseEnd);
    blockOffset = x * 140 + u * 110;
  }
  const curEs = 0.5 * k * curComp * curComp;
  const curEk = Math.max(0, esMax - curEs);
  const curV = Math.sqrt((2 * curEk) / Math.max(0.1, m));

  // สร้าง path ขดสปริงแบบหยัก
  const wallX = 28;
  const eqX = 148;
  const springEndX = eqX - curComp * 140;
  const blockX = eqX - x * 140 + blockOffset;
  const coils = 8;
  const seg = Math.max(5, (springEndX - wallX) / (coils * 2));
  let springD = `M ${wallX} 122`;
  for (let i = 1; i < coils * 2; i++) {
    const sx = wallX + i * seg;
    const sy = i % 2 === 1 ? 110 : 134;
    springD += ` L ${sx.toFixed(1)} ${sy}`;
  }
  springD += ` L ${springEndX.toFixed(1)} 122`;

  return (
    <div>
      <h4 className="lab-title">เครื่องยิงสปริง: พลังงานศักย์ Es = ½kx² → จลน์ Ek = ½mv²</h4>
      <p className="lab-desc">ปรับค่านิจ k ระยะหด x และมวล m แล้วกดปล่อยสปริงดูการถ่ายโอนพลังงาน</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs idPrefix="pw3" items={[['v', '#10B981']]} />
          {/* กำแพง & พื้นลื่น */}
          <rect x={16} y={76} width={12} height={70} rx={3} fill="var(--text-muted)" opacity="0.55" />
          <line x1={16} y1={146} x2={344} y2={146} stroke="var(--text-muted)" strokeWidth="2.5" />

          {/* เส้นตำแหน่งสมดุล x = 0 */}
          <line x1={eqX} y1={82} x2={eqX} y2={150} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x={eqX} y={162} textAnchor="middle" fontSize="9" fill="var(--text-muted)">สมดุล x=0</text>

          {/* ขดสปริง */}
          <path d={springD} fill="none" stroke="#EC4899" strokeWidth="2.8" strokeLinejoin="round" />

          {/* ระยะอัด x */}
          {curComp > 0.01 && (
            <line x1={springEndX} y1={154} x2={eqX} y2={154} stroke="#EC4899" strokeWidth="2" />
          )}

          {/* ก้อนมวล */}
          <rect x={Math.min(298, blockX)} y={102} width={36} height={44} rx={8} fill="#8B5CF6" />
          <text x={Math.min(298, blockX) + 18} y={128} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            {fmt(m, 1)}kg
          </text>

          {/* ลูกศรความเร็ว v */}
          {curV > 0.1 && (
            <line
              x1={Math.min(298, blockX) + 38}
              y1={124}
              x2={Math.min(344, Math.min(298, blockX) + 38 + curV * 5)}
              y2={124}
              stroke="#10B981"
              strokeWidth="2.8"
              markerEnd="url(#pw3-v)"
            />
          )}

          {/* กราฟแท่งพลังงานด้านบน */}
          <rect x={212} y={14} width={132} height={66} rx={12} fill="var(--glass-soft-bg)" stroke="var(--border)" />
          <text x={222} y={32} fontSize="9.5" fontWeight="700" fill="#EC4899">Es</text>
          <rect x={242} y={24} width={Math.max(2, (curEs / Math.max(0.01, esMax)) * 78)} height={9} rx={4.5} fill="#EC4899" className="svg-bar" />
          <text x={222} y={50} fontSize="9.5" fontWeight="700" fill="#10B981">Ek</text>
          <rect x={242} y={42} width={Math.max(2, (curEk / Math.max(0.01, esMax)) * 78)} height={9} rx={4.5} fill="#10B981" className="svg-bar" />
          <text x={222} y={68} fontSize="9.5" fontWeight="700" fill="#8B5CF6">รวม</text>
          <rect x={242} y={60} width={78} height={9} rx={4.5} fill="#8B5CF6" />

          <text x={110} y={28} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            {prog === 0 ? `อัดสปริง x = ${Math.round(x * 100)} cm` : `v ขณะนี้ = ${fmt(curV, 2)} m/s`}
          </text>
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => {
            setProg(0);
            setLaunching(true);
          }}
        >
          🚀 ปล่อยสปริง!
        </button>
        <button className="btn btn-soft btn-sm" onClick={() => { setLaunching(false); setProg(0); }}>
          รีเซ็ต
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>k</span><span>{k} N/m</span></div>
          <input type="range" min="100" max="1000" step="50" value={k} onChange={(e) => { setK(+e.target.value); setLaunching(false); setProg(0); }} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>x</span><span>{fmt(x, 2)} m</span></div>
          <input type="range" min="0.05" max="0.5" step="0.05" value={x} onChange={(e) => { setX(+e.target.value); setLaunching(false); setProg(0); }} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>m</span><span>{fmt(m, 1)} kg</span></div>
          <input type="range" min="0.5" max="5" step="0.5" value={m} onChange={(e) => { setM(+e.target.value); setLaunching(false); setProg(0); }} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">Es = ½kx²</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>{fmt(esMax, 2)} J</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความเร็วดีดออก v = √(k/m)·x</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(vMax, 2)} m/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">แรงสปริงเริ่มต้น F = kx</div>
          <div className="lab-readout-v">{fmt(fSpring, 0)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">Ek สูงสุดหลังพ้นสปริง</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(esMax, 2)} J</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กับดักสปริง:</strong> ต้องเปลี่ยน <code>x</code> จาก <strong>cm เป็น m</strong> ก่อนยกกำลังสองเสมอ และงานดึงจาก x₁→x₂ คือ <code>½k(x₂² − x₁²)</code> ไม่ใช่ <code>½k(x₂ − x₁)²</code>!
      </div>
    </div>
  );
}

// =========================================================
// 8. pw-4: เครื่องกลอย่างง่าย (พื้นเอียง รอกพวง คาน)
// =========================================================
function Pw4Lab() {
  const [machine, setMachine] = useState('incline'); // incline | pulley | lever
  const [loadW, setLoadW] = useState(120);
  const [L, setL] = useState(6);
  const [h, setH] = useState(2);
  const [nRopes, setNRopes] = useState(3);
  const [l1, setL1] = useState(3);
  const [l2, setL2] = useState(1);

  let ma = 1;
  let effort = loadW;
  let sE = 1;
  let sW = 1;

  if (machine === 'incline') {
    const safeL = Math.max(L, h + 0.5);
    ma = safeL / h;
    effort = loadW / ma;
    sE = safeL;
    sW = h;
  } else if (machine === 'pulley') {
    ma = nRopes;
    effort = loadW / nRopes;
    sW = 2;
    sE = 2 * nRopes;
  } else {
    ma = l1 / Math.max(0.2, l2);
    effort = loadW / ma;
    sW = 0.5;
    sE = sW * ma;
  }

  const workOut = loadW * sW;
  const workIn = effort * sE;

  return (
    <div>
      <h4 className="lab-title">เครื่องกลอย่างง่าย: ผ่อนแรง แต่ไม่ผ่อนงาน!</h4>
      <p className="lab-desc">สลับดูพื้นเอียง รอกพวง และคาน — เทียบ Ideal M.A. และงาน E·s_E = W·s_W</p>

      <div className="lab-pill-group">
        {[
          ['incline', 'พื้นเอียง (L/h)'],
          ['pulley', 'รอกพวง (n เส้น)'],
          ['lever', 'คาน (l₁/l₂)'],
        ].map(([k, label]) => (
          <button key={k} className={`lab-pill ${machine === k ? 'active' : ''}`} onClick={() => setMachine(k)}>
            {label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pw4"
            items={[
              ['e', '#10B981'],
              ['w', '#EC4899'],
            ]}
          />
          {machine === 'incline' && (() => {
            const safeL = Math.max(L, h + 0.5);
            const run = Math.sqrt(Math.max(0.1, safeL * safeL - h * h));
            const maxW = 230;
            const maxH = 98;
            const sc = Math.min(maxW / run, maxH / h);
            const x0 = 64;
            const y0 = 144;
            const x1 = x0 + run * sc;
            const yTop = y0 - h * sc;
            const midX = (x0 + x1) / 2;
            const midY = (y0 + yTop) / 2;
            const ang = Math.atan2(y0 - yTop, x1 - x0);
            const ux = Math.cos(ang);
            const uy = -Math.sin(ang);
            return (
              <>
                <polygon points={`${x0},${y0} ${x1},${y0} ${x1},${yTop}`} fill="rgba(139, 92, 246, 0.16)" stroke="#8B5CF6" strokeWidth="2.4" />
                <g transform={`translate(${midX}, ${midY}) rotate(${-ang * RAD})`}>
                  <rect x={-18} y={-28} width={36} height={28} rx={6} fill="#EC4899" />
                  <text x={0} y={-10} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">{loadW}N</text>
                </g>
                <line x1={midX} y1={midY - 12} x2={midX + ux * 58} y2={midY - 12 + uy * 58} stroke="#10B981" strokeWidth="3" markerEnd="url(#pw4-e)" />
                <text x={midX + ux * 62 - 6} y={midY - 18 + uy * 58} fontSize="10" fontWeight="700" fill="#10B981">E={fmt(effort, 0)}N</text>
                <text x={x1 + 8} y={(y0 + yTop) / 2 + 4} fontSize="10" fill="var(--text-sub)">h={fmt(h, 1)}m</text>
                <text x={(x0 + x1) / 2 - 22} y={(y0 + yTop) / 2 + 16} fontSize="10" fill="#8B5CF6">L={fmt(safeL, 1)}m</text>
                <text x={180} y={20} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                  M.A. = L / h = {fmt(ma, 2)} เท่า
                </text>
              </>
            );
          })()}

          {machine === 'pulley' && (() => {
            const topY = 30;
            const botY = 104;
            const span = (nRopes - 1) * 20;
            const startX = 180 - span / 2;
            const strands = Array.from({ length: nRopes }, (_, i) => startX + i * 20);
            const isFixedOnly = nRopes === 1;
            const pullX = strands[strands.length - 1] + 20;
            return (
              <>
                <line x1={96} y1={topY} x2={264} y2={topY} stroke="var(--text-muted)" strokeWidth="3" />
                <circle cx={180} cy={topY + 14} r={12} fill="var(--bg-elev)" stroke="#8B5CF6" strokeWidth="2.5" />
                {!isFixedOnly && (
                  <circle cx={180} cy={botY} r={12} fill="var(--bg-elev)" stroke="#8B5CF6" strokeWidth="2.5" />
                )}
                {strands.map((sx, idx) => (
                  <line
                    key={idx}
                    x1={sx}
                    y1={topY + (idx % 2 === 0 ? 14 : 0)}
                    x2={sx}
                    y2={isFixedOnly ? botY + 14 : botY}
                    stroke="#10B981"
                    strokeWidth="2.2"
                  />
                ))}
                {/* แรงดึง E (รอกเดี่ยวตายตัวดึงลง, รอกพวงดึงขึ้น) */}
                {isFixedOnly ? (
                  <>
                    <line x1={180} y1={topY + 2} x2={pullX} y2={topY + 14} stroke="#10B981" strokeWidth="2.2" />
                    <line x1={pullX} y1={topY + 14} x2={pullX} y2={botY - 4} stroke="#10B981" strokeWidth="3" markerEnd="url(#pw4-e)" />
                  </>
                ) : (
                  <line x1={pullX} y1={botY - 8} x2={pullX} y2={topY + 18} stroke="#10B981" strokeWidth="3" markerEnd="url(#pw4-e)" />
                )}
                <text x={pullX + 8} y={70} fontSize="10" fontWeight="700" fill="#10B981">E={fmt(effort, 0)}N</text>
                {/* น้ำหนัก W */}
                <rect x={152} y={botY + 16} width={56} height={32} rx={8} fill="#EC4899" />
                <text x={180} y={botY + 36} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">W={loadW}N</text>
                <text x={180} y={18} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                  {isFixedOnly ? 'รอกเดี่ยวตายตัว (เปลี่ยนทิศ) → M.A. = 1' : `เชือกช่วยดึง ${nRopes} เส้น → M.A. = ${nRopes} เท่า`}
                </text>
              </>
            );
          })()}

          {machine === 'lever' && (() => {
            const total = l1 + l2;
            const beamL = 44;
            const beamR = 316;
            const beamW = beamR - beamL;
            const pivotX = beamL + (l2 / total) * beamW;
            const beamY = 92;
            return (
              <>
                <line x1={26} y1={142} x2={334} y2={142} stroke="var(--text-muted)" strokeWidth="2" />
                <polygon points={`${pivotX},${beamY + 4} ${pivotX - 15},142 ${pivotX + 15},142`} fill="#8B5CF6" opacity="0.8" />
                <rect x={beamL} y={beamY - 5} width={beamW} height={10} rx={5} fill="#8B5CF6" />
                {/* ภาระ W ทางซ้าย */}
                <rect x={beamL - 16} y={beamY - 38} width={44} height={32} rx={7} fill="#EC4899" />
                <text x={beamL + 6} y={beamY - 18} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">{loadW}N</text>
                {/* แรงพยายาม E ทางขวา */}
                <line x1={beamR - 6} y1={beamY - 52} x2={beamR - 6} y2={beamY - 7} stroke="#10B981" strokeWidth="3.2" markerEnd="url(#pw4-e)" />
                <text x={beamR - 6} y={beamY - 58} textAnchor="middle" fontSize="10" fontWeight="700" fill="#10B981">E={fmt(effort, 0)}N</text>
                {/* ป้ายแขน */}
                <text x={(beamL + pivotX) / 2} y={beamY + 22} textAnchor="middle" fontSize="9.5" fill="#EC4899">l₂={fmt(l2, 1)}m</text>
                <text x={(pivotX + beamR) / 2} y={beamY + 22} textAnchor="middle" fontSize="9.5" fill="#10B981">l₁={fmt(l1, 1)}m</text>
                <text x={180} y={20} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
                  M.A. = l₁ / l₂ = {fmt(ma, 2)} เท่า
                </text>
              </>
            );
          })()}
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: machine === 'pulley' ? '1fr 1fr' : '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>น้ำหนัก W</span><span>{loadW} N</span></div>
          <input type="range" min="40" max="200" step="20" value={loadW} onChange={(e) => setLoadW(+e.target.value)} className="range-input" />
        </div>
        {machine === 'incline' && (
          <>
            <div className="slider-group">
              <div className="slider-label-row"><span>L</span><span>{fmt(Math.max(L, h + 0.5), 1)} m</span></div>
              <input type="range" min="2" max="10" step="0.5" value={L} onChange={(e) => setL(+e.target.value)} className="range-input" />
            </div>
            <div className="slider-group">
              <div className="slider-label-row"><span>h</span><span>{fmt(h, 1)} m</span></div>
              <input type="range" min="1" max="4" step="0.5" value={h} onChange={(e) => setH(+e.target.value)} className="range-input" />
            </div>
          </>
        )}
        {machine === 'pulley' && (
          <div className="slider-group">
            <div className="slider-label-row"><span>เชือก n เส้น</span><span>{nRopes} เส้น</span></div>
            <input type="range" min="1" max="6" step="1" value={nRopes} onChange={(e) => setNRopes(+e.target.value)} className="range-input" />
          </div>
        )}
        {machine === 'lever' && (
          <>
            <div className="slider-group">
              <div className="slider-label-row"><span>l₁ (พยายาม)</span><span>{fmt(l1, 1)} m</span></div>
              <input type="range" min="1" max="5" step="0.5" value={l1} onChange={(e) => setL1(+e.target.value)} className="range-input" />
            </div>
            <div className="slider-group">
              <div className="slider-label-row"><span>l₂ (ต้าน)</span><span>{fmt(l2, 1)} m</span></div>
              <input type="range" min="0.5" max="3" step="0.5" value={l2} onChange={(e) => setL2(+e.target.value)} className="range-input" />
            </div>
          </>
        )}
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">การได้เปรียบเชิงกล (Ideal M.A.)</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(ma, 2)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">แรงพยายามที่ต้องออก (E)</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(effort, 1)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">งานให้ E·s_E (s_E={fmt(sE, 1)}m)</div>
          <div className="lab-readout-v">{fmt(workIn, 0)} J</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">งานได้ W·s_W (s_W={fmt(sW, 1)}m)</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)' }}>{fmt(workOut, 0)} J (เท่ากัน!)</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กฎทองเครื่องกล:</strong> ผ่อนแรงลงกี่เท่า ก็ต้องดึงระยะทางไกลขึ้นเท่านั้นเท่า เพื่อให้งานอุดมคติ <code>E·s_E = W·s_W</code> เท่ากันเสมอ!
      </div>
    </div>
  );
}

// =========================================================
// 9. pm-1: โมเมนตัมเวกเตอร์ p = mv & pรวม
// =========================================================
function Pm1Lab() {
  const [m1, setM1] = useState(4);
  const [v1, setV1] = useState(5);
  const [m2, setM2] = useState(3);
  const [v2, setV2] = useState(-4);

  const p1 = m1 * v1;
  const p2 = m2 * v2;
  const pTot = p1 + p2;
  const ekTot = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;

  const cx = 180;
  const pScale = 136 / 100; // max |p| = 100 -> 136 px
  const mapX = (p) => clamp(cx + p * pScale, 24, 336);

  return (
    <div>
      <h4 className="lab-title">เปรียบเทียบเวกเตอร์โมเมนตัม (p = mv)</h4>
      <p className="lab-desc">ปรับมวลและความเร็ว (+ขวา / −ซ้าย) ดูลูกศรโมเมนตัมและผลรวมเวกเตอร์เทียบพลังงานจลน์</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pm1"
            items={[
              ['a', '#3B82F6'],
              ['b', '#EC4899'],
              ['t', '#10B981'],
            ]}
          />
          {/* เส้นแกนศูนย์ */}
          <line x1={cx} y1={24} x2={cx} y2={154} stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x={32} y={20} fontSize="9.5" fill="var(--text-muted)">← ซ้าย (−)</text>
          <text x={cx} y={20} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">0</text>
          <text x={328} y={20} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">ขวา (+) →</text>

          {/* วัตถุ A */}
          <circle cx={cx} cy={52} r={8 + m1 * 0.9} fill="#3B82F6" opacity="0.25" />
          {p1 !== 0 && (
            <line x1={cx} y1={52} x2={mapX(p1)} y2={52} stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" markerEnd="url(#pm1-a)" />
          )}
          <text x={p1 >= 0 ? cx - 10 : cx + 10} y={55} textAnchor={p1 >= 0 ? 'end' : 'start'} fontSize="10" fontWeight="700" fill="#3B82F6">
            A: {p1 > 0 ? '+' : ''}{p1}
          </text>

          {/* วัตถุ B */}
          <circle cx={cx} cy={92} r={8 + m2 * 0.9} fill="#EC4899" opacity="0.25" />
          {p2 !== 0 && (
            <line x1={cx} y1={92} x2={mapX(p2)} y2={92} stroke="#EC4899" strokeWidth="6" strokeLinecap="round" markerEnd="url(#pm1-b)" />
          )}
          <text x={p2 >= 0 ? cx - 10 : cx + 10} y={95} textAnchor={p2 >= 0 ? 'end' : 'start'} fontSize="10" fontWeight="700" fill="#EC4899">
            B: {p2 > 0 ? '+' : ''}{p2}
          </text>

          {/* ผลรวมเวกเตอร์ p_total */}
          <line x1={24} y1={116} x2={336} y2={116} stroke="var(--border)" strokeWidth="1.2" />
          {pTot !== 0 ? (
            <line x1={cx} y1={138} x2={mapX(pTot)} y2={138} stroke="#10B981" strokeWidth="7.5" strokeLinecap="round" markerEnd="url(#pm1-t)" />
          ) : (
            <circle cx={cx} cy={138} r={7} fill="#10B981" />
          )}
          <text x={180} y={162} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#10B981">
            {pTot === 0 ? 'pรวม = 0 (หักล้างหมด!)' : `pรวม = ${pTot > 0 ? '+' : ''}${pTot} kg·m/s (${pTot > 0 ? 'ไปขวา' : 'ไปซ้าย'})`}
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>มวล A (m₁)</span><span>{m1} kg</span></div>
          <input type="range" min="1" max="10" value={m1} onChange={(e) => setM1(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความเร็ว A (v₁)</span><span>{v1 > 0 ? `+${v1}` : v1} m/s</span></div>
          <input type="range" min="-10" max="10" value={v1} onChange={(e) => setV1(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>มวล B (m₂)</span><span>{m2} kg</span></div>
          <input type="range" min="1" max="10" value={m2} onChange={(e) => setM2(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความเร็ว B (v₂)</span><span>{v2 > 0 ? `+${v2}` : v2} m/s</span></div>
          <input type="range" min="-10" max="10" value={v2} onChange={(e) => setV2(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">p_A / p_B (kg·m/s)</div>
          <div className="lab-readout-v">{p1 > 0 ? `+${p1}` : p1} / {p2 > 0 ? `+${p2}` : p2}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ผลรวมเวกเตอร์ Σp</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{pTot > 0 ? `+${pTot}` : pTot} kg·m/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">พลังงานจลน์รวม (สเกลาร์)</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(ekTot, 1)} J</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความสัมพันธ์ p กับ Ek</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>Ek = p²/(2m)</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ข้อควรระวัง:</strong> โมเมนตัมเป็น<strong>เวกเตอร์</strong> (สวนทางกันหักล้างเป็น 0 ได้!) แต่พลังงานจลน์เป็น<strong>สเกลาร์</strong> (บวกกันเสมอ ≥ 0) และอย่าลืมคูณ <code>5/18</code> แปลง km/h เป็น m/s!
      </div>
    </div>
  );
}

// =========================================================
// 10. pm-2: การดล I = Δp, แรงดล & กราฟ F-t
// =========================================================
function Pm2Lab() {
  const [m, setM] = useState(0.5);
  const [v, setV] = useState(12);
  const [dt, setDt] = useState(0.10);
  const [bounce, setBounce] = useState(true);

  // ขนาดการดล I = m|vf - u|
  const impulse = bounce ? 2 * m * v : m * v;
  const fAvg = impulse / Math.max(0.01, dt);
  const fPeak = 2 * fAvg; // กราฟสามเหลี่ยม: พื้นที่ ½·Δt·F_peak = I

  // กราฟ F-t (สเกลคงที่ต่อค่า m, v ปัจจุบันเพื่อให้เห็นพื้นที่เท่าเดิมแต่ฐานกว้าง-ยอดเตี้ย!)
  const gx0 = 122;
  const gy0 = 142;
  const gW = 216;
  const gH = 104;
  const refPeak = (2 * (2 * m * v)) / 0.08; // อ้างอิง Δt = 0.08s
  const tW = clamp((dt / 0.40) * gW, 8, gW);
  const clipped = fPeak > refPeak * 1.15;
  const pH = clamp((fPeak / refPeak) * gH, 6, gH);
  const peakX = gx0 + tW / 2;
  const peakY = gy0 - pH;
  const cushionW = clamp(6 + (dt / 0.40) * 32, 6, 38);

  return (
    <div>
      <h4 className="lab-title">ถุงลมนิรภัย/เบาะรอง: การดล (I = Δp) & กราฟ F–t</h4>
      <p className="lab-desc">ยืดเวลากระทบ Δt เพื่อลดแรงกระแทกสูงสุด F_peak ขณะพื้นที่ใต้กราฟ I = Δp ยังคงเท่าเดิม!</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${bounce ? 'active' : ''}`} onClick={() => setBounce(true)}>
          เด้งกลับ (v_f = −v)
        </button>
        <button className={`lab-pill ${!bounce ? 'active' : ''}`} onClick={() => setBounce(false)}>
          หยุดนิ่ง (v_f = 0)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* แผงซ้าย: กำแพง + เบาะ/ถุงลมหนาตาม Δt */}
          <rect x={18} y={32} width={14} height={110} rx={3} fill="var(--text-muted)" opacity="0.65" />
          <rect x={32} y={48} width={cushionW} height={78} rx={8} fill="rgba(16, 185, 129, 0.28)" stroke="#10B981" strokeWidth="2" className="svg-bar" />
          <circle cx={32 + cushionW + 16} cy={87} r={14} fill="#8B5CF6" />
          <text x={32 + cushionW + 16} y={91} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">{fmt(m, 1)}kg</text>
          <text x={54} y={160} textAnchor="middle" fontSize="9.5" fill="var(--text-sub)">เบาะรอง (Δt={fmt(dt, 2)}s)</text>

          {/* กราฟ F-t สามเหลี่ยม */}
          <line x1={gx0} y1={28} x2={gx0} y2={gy0} stroke="var(--text-muted)" strokeWidth="1.6" />
          <line x1={gx0} y1={gy0} x2={gx0 + gW + 8} y2={gy0} stroke="var(--text-muted)" strokeWidth="1.6" />
          <text x={gx0 - 4} y={36} textAnchor="end" fontSize="9" fill="var(--text-sub)">F</text>
          <text x={gx0 + gW + 8} y={gy0 + 14} textAnchor="end" fontSize="9" fill="var(--text-sub)">t (0–0.40s)</text>

          {/* พื้นที่สามเหลี่ยม = I */}
          <polygon
            points={`${gx0},${gy0} ${peakX},${peakY} ${gx0 + tW},${gy0}`}
            fill={clipped ? 'rgba(239, 68, 68, 0.30)' : 'rgba(139, 92, 246, 0.28)'}
            stroke={clipped ? '#EF4444' : '#8B5CF6'}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* เส้นประ Fเฉลี่ย */}
          <line
            x1={gx0}
            y1={gy0 - pH / 2}
            x2={gx0 + tW}
            y2={gy0 - pH / 2}
            stroke="#EC4899"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text x={Math.min(324, Math.max(gx0 + 36, peakX))} y={Math.max(20, peakY - 5)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={clipped ? 'var(--danger)' : '#8B5CF6'}>
            Fmax={fmt(fPeak, 0)}N{clipped ? ' ↑' : ''}
          </text>
          <text x={gx0 + gW / 2} y={162} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#10B981">
            พื้นที่ใต้กราฟ = I = {fmt(impulse, 1)} N·s (คงที่เมื่อเปลี่ยน Δt!)
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>m</span><span>{fmt(m, 1)} kg</span></div>
          <input type="range" min="0.2" max="2.0" step="0.1" value={m} onChange={(e) => setM(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>v</span><span>{v} m/s</span></div>
          <input type="range" min="5" max="30" step="1" value={v} onChange={(e) => setV(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>Δt</span><span>{fmt(dt, 2)} s</span></div>
          <input type="range" min="0.02" max="0.40" step="0.02" value={dt} onChange={(e) => setDt(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">การดล I = |Δp|</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(impulse, 2)} N·s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">แรงเฉลี่ย Fเฉลี่ย = I/Δt</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>{fmt(fAvg, 0)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">แรงยอดสามเหลี่ยม F_peak</div>
          <div className="lab-readout-v" style={{ color: clipped ? 'var(--danger)' : '#8B5CF6' }}>{fmt(fPeak, 0)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เทียบเด้ง vs หยุดนิ่ง</div>
          <div className="lab-readout-v" style={{ fontSize: '0.84rem' }}>{bounce ? 'แรง 2 เท่า!' : 'แรง 1 เท่า'}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>อย่าจำสลับ!</strong> พื้นที่ใต้กราฟ <strong>F–t</strong> คือ<strong>การดล (I = Δp)</strong> ส่วน <strong>F–s</strong> คืองาน! และเมื่อวัตถุเด้งสวนกลับ ต้องบวกขนาด <code>|Δp| = m(|v|+|u|)</code>
      </div>
    </div>
  );
}

// =========================================================
// 11. pm-3: อนุรักษ์โมเมนตัม & ปืนถอยหลัง/ระเบิด
// =========================================================
function Pm3Lab() {
  const [m1, setM1] = useState(10);
  const [m2, setM2] = useState(2);
  const [v2, setV2] = useState(10);
  const [fired, setFired] = useState(true);

  const v1 = -((m2 / Math.max(0.5, m1)) * v2);
  const p1 = m1 * v1;
  const p2 = m2 * v2;
  const ek1 = 0.5 * m1 * v1 * v1;
  const ek2 = 0.5 * m2 * v2 * v2;
  const ekSum = Math.max(0.01, ek1 + ek2);

  const sep1 = fired ? clamp(Math.abs(v1) * 7.5, 16, 108) : 0;
  const sep2 = fired ? clamp(v2 * 6.2, 22, 118) : 0;
  const x1 = 152 - sep1;
  const x2 = 188 + sep2;
  const w1 = 26 + m1 * 1.4;
  const w2 = 22 + m2 * 1.6;

  return (
    <div>
      <h4 className="lab-title">ปืนถอยหลัง / ดีดตัวบนสเก็ต (Σpก่อน = Σpหลัง = 0)</h4>
      <p className="lab-desc">ปรับมวลทั้งสองก้อนและความเร็วดีดออก ดูแรงถอยหลัง v₁ = −(m₂/m₁)v₂ และส่วนแบ่งพลังงานจลน์</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${!fired ? 'active' : ''}`} onClick={() => setFired(false)}>
          ก่อนดีดตัว (u = 0)
        </button>
        <button className={`lab-pill ${fired ? 'active' : ''}`} onClick={() => setFired(true)}>
          หลังดีดตัว!
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pm3"
            items={[
              ['v1', '#8B5CF6'],
              ['v2', '#EC4899'],
            ]}
          />
          <line x1={18} y1={108} x2={342} y2={108} stroke="var(--text-muted)" strokeWidth="2.2" />
          <line x1={180} y1={34} x2={180} y2={112} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />

          {/* ก้อนที่ 1 (ซ้าย/ปืน) */}
          <g style={{ transform: `translate(${x1}px, 108px)`, transition: 'transform 0.55s cubic-bezier(0.34, 1.35, 0.64, 1)' }}>
            <rect x={-w1 / 2} y={-36} width={w1} height={36} rx={8} fill="#8B5CF6" />
            <text x={0} y={-14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">{m1}kg</text>
            {fired && (
              <>
                <line x1={-w1 / 2 - 2} y1={-18} x2={-w1 / 2 - clamp(Math.abs(v1) * 4, 12, 42)} y2={-18} stroke="#8B5CF6" strokeWidth="2.6" markerEnd="url(#pm3-v1)" />
                <text x={0} y={-44} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8B5CF6">{fmt(v1, 1)} m/s</text>
              </>
            )}
          </g>

          {/* ก้อนที่ 2 (ขวา/กระสุน) */}
          <g style={{ transform: `translate(${x2}px, 108px)`, transition: 'transform 0.55s cubic-bezier(0.34, 1.35, 0.64, 1)' }}>
            <rect x={-w2 / 2} y={-32} width={w2} height={32} rx={8} fill="#EC4899" />
            <text x={0} y={-12} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">{m2}kg</text>
            {fired && (
              <>
                <line x1={w2 / 2 + 2} y1={-16} x2={w2 / 2 + clamp(v2 * 2.5, 12, 42)} y2={-16} stroke="#EC4899" strokeWidth="2.6" markerEnd="url(#pm3-v2)" />
                <text x={0} y={-40} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#EC4899">+{v2} m/s</text>
              </>
            )}
          </g>

          {fired && <circle cx={180} cy={88} r={7} fill="#F59E0B" opacity="0.85" />}

          {/* แถบเทียบสัดส่วน Ek1 vs Ek2 */}
          <text x={180} y={132} textAnchor="middle" fontSize="9.5" fill="var(--text-sub)">
            สัดส่วนพลังงานจลน์หลังดีดตัว (มวลน้อยได้ Ek มากกว่า!)
          </text>
          <rect x={36} y={139} width={288} height={14} rx={7} fill="var(--border)" />
          <rect x={36} y={139} width={Math.max(4, (ek1 / ekSum) * 288)} height={14} rx={7} fill="#8B5CF6" className="svg-bar" />
          <rect x={36 + (ek1 / ekSum) * 288} y={139} width={Math.max(4, (ek2 / ekSum) * 288)} height={14} rx={7} fill="#EC4899" className="svg-bar" />
          <text x={42} y={166} fontSize="9" fontWeight="700" fill="#8B5CF6">Ek₁ = {fmt((ek1 / ekSum) * 100, 0)}%</text>
          <text x={318} y={166} textAnchor="end" fontSize="9" fontWeight="700" fill="#EC4899">Ek₂ = {fmt((ek2 / ekSum) * 100, 0)}%</text>

          <text x={180} y={22} textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--success)">
            Σpก่อน (0) = Σpหลัง ({fmt(p1 + p2, 1)}) ✓
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>m₁</span><span>{m1} kg</span></div>
          <input type="range" min="1" max="20" step="1" value={m1} onChange={(e) => setM1(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>m₂</span><span>{m2} kg</span></div>
          <input type="range" min="1" max="10" step="1" value={m2} onChange={(e) => setM2(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>v₂</span><span>{v2} m/s</span></div>
          <input type="range" min="2" max="20" step="1" value={v2} onChange={(e) => setV2(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ความเร็วถอยหลัง v₁</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(v1, 2)} m/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">p₁ / p₂ (หักล้างเป็น 0)</div>
          <div className="lab-readout-v">{fmt(p1, 0)} / +{fmt(p2, 0)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">Ek₁ / Ek₂ (จูล)</div>
          <div className="lab-readout-v">{fmt(ek1, 1)} / {fmt(ek2, 1)}</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราส่วน Ek₁ : Ek₂ = m₂ : m₁</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>{m2} : {m1}</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ออกสอบบ่อย:</strong> การดีดตัว/ระเบิด <strong>ไม่อนุรักษ์พลังงานจลน์</strong> (Ek เพิ่มขึ้นจากแรงดีด) แต่อนุรักษ์โมเมนตัมเสมอ! และหากเริ่มจากนิ่ง ก้อนมวลน้อยจะได้ทั้ง <code>v</code> และ <code>Ek</code> มากกว่า
      </div>
    </div>
  );
}

// =========================================================
// 12. pm-4: ชนยืดหยุ่น vs ไม่ยืดหยุ่น & ชน 2 มิติ
// =========================================================
function Pm4Lab() {
  const [dim, setDim] = useState('1d'); // 1d | 2d
  const [e, setE] = useState(0.5);
  const [m1, setM1] = useState(2);
  const [m2, setM2] = useState(4);
  const [u1, setU1] = useState(6);
  const [theta1, setTheta1] = useState(35);

  // 1D math (u2 = 0)
  const v1 = ((m1 - e * m2) / (m1 + m2)) * u1;
  const v2 = ((m1 * (1 + e)) / (m1 + m2)) * u1;
  const ek0 = 0.5 * m1 * u1 * u1;
  const ek1 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const lossPct = ek0 > 0 ? clamp(((ek0 - ek1) / ek0) * 100, 0, 100) : 0;

  // 2D equal-mass elastic math (m1 = m2, u2 = 0, e = 1)
  const theta2 = 90 - theta1;
  const v1_2d = u1 * Math.cos(theta1 * DEG);
  const v2_2d = u1 * Math.sin(theta1 * DEG);

  return (
    <div>
      <h4 className="lab-title">สัมประสิทธิ์ความยืดหยุ่น (e) & ชนบิลเลียด 2 มิติ</h4>
      <p className="lab-desc">
        {dim === '1d'
          ? 'ปรับค่า e (0 = ติดกัน, 1 = ยืดหยุ่น) ดูเปอร์เซ็นต์พลังงานจลน์ที่สูญเสีย %ΔEk'
          : 'ลูกบิลเลียดมวลเท่ากันชนยืดหยุ่น (u₂ = 0) → แนวแยกหลังชนตั้งฉาก 90° เสมอ!'}
      </p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${dim === '1d' ? 'active' : ''}`} onClick={() => setDim('1d')}>
          1 มิติ (ปรับค่า e)
        </button>
        <button className={`lab-pill ${dim === '2d' ? 'active' : ''}`} onClick={() => setDim('2d')}>
          2 มิติ (บิลเลียด 90°)
        </button>
      </div>

      {dim === '1d' && (
        <div className="lab-pill-group">
          {[
            [0, 'e=0 ติดกัน'],
            [0.5, 'e=0.5'],
            [1, 'e=1 ยืดหยุ่น'],
          ].map(([val, label]) => (
            <button key={val} className={`lab-pill ${Math.abs(e - val) < 0.01 ? 'active' : ''}`} onClick={() => setE(val)}>
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pm4"
            items={[
              ['b1', '#3B82F6'],
              ['b2', '#EC4899'],
              ['u', '#8B5CF6'],
            ]}
          />
          {dim === '1d' ? (
            <>
              <text x={180} y={20} textAnchor="middle" fontSize="11" fontWeight="700" fill={lossPct < 0.5 ? 'var(--success)' : 'var(--warning)'}>
                {e === 1 ? 'ชนยืดหยุ่นสมบูรณ์ (อนุรักษ์ Ek!)' : e === 0 ? 'ชนติดกัน (เสีย Ek มากสุด!)' : `ไม่ยืดหยุ่น (เสีย Ek ${fmt(lossPct, 1)}%)`}
              </text>
              {/* แถวบน: ก่อนชน */}
              <text x={24} y={54} fontSize="9.5" fill="var(--text-muted)">ก่อน:</text>
              <circle cx={96} cy={50} r={14} fill="#3B82F6" opacity="0.85" />
              <text x={96} y={54} textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">{m1}kg</text>
              <line x1={112} y1={50} x2={112 + u1 * 6.5} y2={50} stroke="#3B82F6" strokeWidth="2.6" markerEnd="url(#pm4-b1)" />
              <circle cx={220} cy={50} r={16} fill="#EC4899" opacity="0.85" />
              <text x={220} y={54} textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">{m2}kg</text>

              {/* แถวล่าง: หลังชน */}
              <line x1={20} y1={76} x2={340} y2={76} stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 4" />
              <text x={24} y={108} fontSize="9.5" fill="var(--text-muted)">หลัง:</text>
              <circle cx={142} cy={104} r={14} fill="#3B82F6" />
              <text x={142} y={108} textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">{m1}kg</text>
              {Math.abs(v1) > 0.1 && (
                <line x1={142 + (v1 > 0 ? 16 : -16)} y1={104} x2={142 + (v1 > 0 ? 16 : -16) + v1 * 7.5} y2={104} stroke="#3B82F6" strokeWidth="2.6" markerEnd="url(#pm4-b1)" />
              )}
              <circle cx={206} cy={104} r={16} fill="#EC4899" />
              <text x={206} y={108} textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">{m2}kg</text>
              <line x1={224} y1={104} x2={224 + v2 * 7.5} y2={104} stroke="#EC4899" strokeWidth="2.6" markerEnd="url(#pm4-b2)" />

              {/* แถบเทียบพลังงานจลน์ */}
              <text x={32} y={142} fontSize="9.5" fontWeight="700" fill="var(--text-sub)">Ek ก่อน</text>
              <rect x={84} y={134} width={220} height={9} rx={4.5} fill="#8B5CF6" />
              <text x={32} y={158} fontSize="9.5" fontWeight="700" fill="#10B981">Ek หลัง</text>
              <rect x={84} y={150} width={Math.max(4, (ek1 / Math.max(0.01, ek0)) * 220)} height={9} rx={4.5} fill="#10B981" className="svg-bar" />
            </>
          ) : (() => {
            const cx = 148;
            const cy = 88;
            const r1 = theta1 * DEG;
            const r2 = theta2 * DEG;
            const len1 = clamp(v1_2d * 7.2, 22, 54);
            const len2 = clamp(v2_2d * 7.2, 22, 54);
            const x1e = cx + Math.cos(r1) * len1;
            const y1e = cy - Math.sin(r1) * len1;
            const x2e = cx + Math.cos(r2) * len2;
            const y2e = cy + Math.sin(r2) * len2;
            const sq = 11;
            const sq1x = cx + Math.cos(r1) * sq;
            const sq1y = cy - Math.sin(r1) * sq;
            const sq2x = cx + Math.cos(r2) * sq;
            const sq2y = cy + Math.sin(r2) * sq;
            const sqMx = sq1x + Math.cos(r2) * sq;
            const sqMy = sq1y + Math.sin(r2) * sq;
            return (
              <>
                <rect x={16} y={16} width={328} height={144} rx={12} fill="rgba(16, 185, 129, 0.09)" stroke="#10B981" strokeWidth="1.6" />
                <line x1={cx} y1={cy} x2={314} y2={cy} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="4 4" />
                {/* แนวเข้า u1 */}
                <line x1={42} y1={cy} x2={cx - 14} y2={cy} stroke="#8B5CF6" strokeWidth="3" markerEnd="url(#pm4-u)" />
                <circle cx={42} cy={cy} r={10} fill="#3B82F6" />
                <text x={82} y={cy - 9} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8B5CF6">u₁={u1} m/s</text>

                {/* จุดชน & สัญลักษณ์มุมฉากเรขาคณิต 90° */}
                <polyline points={`${sq1x},${sq1y} ${sqMx},${sqMy} ${sq2x},${sq2y}`} fill="none" stroke="var(--success)" strokeWidth="1.8" />
                <circle cx={cx} cy={cy} r={10} fill="var(--bg-elev)" stroke="var(--text-muted)" strokeDasharray="3 2" strokeWidth="1.5" />

                {/* แนวแยกหลังชน */}
                <line x1={cx} y1={cy} x2={x1e} y2={y1e} stroke="#3B82F6" strokeWidth="3" markerEnd="url(#pm4-b1)" />
                <circle cx={x1e} cy={y1e} r={8.5} fill="#3B82F6" />
                <text x={clamp(x1e + 12, 30, 266)} y={clamp(y1e + 3, 30, 74)} fontSize="9.5" fontWeight="700" fill="#3B82F6">
                  θ₁={theta1}° ({fmt(v1_2d, 1)})
                </text>

                <line x1={cx} y1={cy} x2={x2e} y2={y2e} stroke="#EC4899" strokeWidth="3" markerEnd="url(#pm4-b2)" />
                <circle cx={x2e} cy={y2e} r={8.5} fill="#EC4899" />
                <text x={clamp(x2e + 12, 30, 266)} y={clamp(y2e + 4, 106, 148)} fontSize="9.5" fontWeight="700" fill="#EC4899">
                  θ₂={theta2}° ({fmt(v2_2d, 1)})
                </text>

                <text x={332} y={32} textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--success)">θ₁ + θ₂ = 90°</text>
              </>
            );
          })()}
        </svg>
      </div>

      {dim === '1d' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div className="slider-group">
            <div className="slider-label-row"><span>ความยืดหยุ่น e</span><span>{fmt(e, 2)}</span></div>
            <input type="range" min="0" max="1" step="0.05" value={e} onChange={(e2) => setE(+e2.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>ความเร็ว u₁</span><span>{u1} m/s</span></div>
            <input type="range" min="2" max="10" value={u1} onChange={(e2) => setU1(+e2.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>มวล m₁</span><span>{m1} kg</span></div>
            <input type="range" min="1" max="6" value={m1} onChange={(e2) => setM1(+e2.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>มวล m₂</span><span>{m2} kg</span></div>
            <input type="range" min="1" max="6" value={m2} onChange={(e2) => setM2(+e2.target.value)} className="range-input" />
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div className="slider-group">
            <div className="slider-label-row"><span>มุมแยก θ₁</span><span>{theta1}°</span></div>
            <input type="range" min="10" max="80" step="1" value={theta1} onChange={(e2) => setTheta1(+e2.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>ความเร็ว u₁</span><span>{u1} m/s</span></div>
            <input type="range" min="4" max="10" value={u1} onChange={(e2) => setU1(+e2.target.value)} className="range-input" />
          </div>
        </div>
      )}

      <div className="lab-readout-grid">
        {dim === '1d' ? (
          <>
            <div className="lab-readout">
              <div className="lab-readout-k">หลังชน v₁ / v₂ (m/s)</div>
              <div className="lab-readout-v">{fmt(v1, 2)} / {fmt(v2, 2)}</div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">%ΔEk ที่สูญเสีย</div>
              <div className="lab-readout-v" style={{ color: lossPct < 0.5 ? 'var(--success)' : 'var(--danger)' }}>
                {fmt(lossPct, 1)}%
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="lab-readout">
              <div className="lab-readout-k">มุมรวมหลังชน θ₁ + θ₂</div>
              <div className="lab-readout-v" style={{ color: 'var(--success)' }}>{theta1}° + {theta2}° = 90°</div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">หลังชน v₁ / v₂ (m/s)</div>
              <div className="lab-readout-v">{fmt(v1_2d, 2)} / {fmt(v2_2d, 2)}</div>
            </div>
          </>
        )}
      </div>

      <div className="lesson-lab-note">
        <strong>ลูกตุ้มขีปนาวุธ:</strong> แยกคิด 2 ช่วงเสมอ! ช่วงฝังตัวใช้ <strong>อนุรักษ์โมเมนตัม</strong> → ช่วงแกว่งขึ้นค่อยใช้ <strong>อนุรักษ์พลังงานกล</strong>
      </div>
    </div>
  );
}

// =========================================================
// 13. pp-1: แยกแกน X–Y ของโพรเจกไทล์
// =========================================================
function Pp1Lab() {
  const [u, setU] = useState(20);
  const [angle, setAngle] = useState(45);
  const [frac, setFrac] = useState(0.5); // เริ่มกลางจุดสูงสุดให้เห็น vy = 0 แต่ vx ≠ 0!

  const rad = angle * DEG;
  const ux = u * Math.cos(rad);
  const uy = u * Math.sin(rad);
  const totalT = (2 * uy) / G;
  const maxH = (uy * uy) / (2 * G);
  const rangeR = ux * totalT;

  const t = frac * totalT;
  const x = ux * t;
  const y = Math.max(0, uy * t - 0.5 * G * t * t);
  const vx = ux;
  const vy = uy - G * t;
  const speed = Math.sqrt(vx * vx + vy * vy);
  const isApex = Math.abs(frac - 0.5) < 0.03;

  // สเกลกราฟให้พอดี viewBox 360x175 พร้อมเผื่อพื้นที่ลูกศร v_y ขาลง
  const padL = 32;
  const groundY = 122;
  const availW = 280;
  const availH = 74;
  const scaleX = availW / Math.max(10, rangeR);
  const scaleY = availH / Math.max(5, maxH);
  const sc = Math.min(scaleX, scaleY);
  const toX = (m) => padL + m * sc;
  const toY = (m) => groundY - m * sc;

  let arcD = '';
  for (let i = 0; i <= 32; i++) {
    const ti = (i / 32) * totalT;
    const xi = ux * ti;
    const yi = Math.max(0, uy * ti - 0.5 * G * ti * ti);
    arcD += `${i === 0 ? 'M' : 'L'} ${toX(xi).toFixed(1)} ${toY(yi).toFixed(1)} `;
  }

  const bx = toX(x);
  const by = toY(y);
  const vScale = 1.05;

  return (
    <div>
      <h4 className="lab-title">แยกแกน X–Y โพรเจกไทล์: ดูเวกเตอร์ vₓ และ vᵧ</h4>
      <p className="lab-desc">เลื่อนเวลา t/T เพื่อเห็น vₓ คงที่ตลอดทาง ส่วน vᵧ = 0 ที่จุดสูงสุด (แต่ |v| ≠ 0!)</p>

      <div className="lab-pill-group">
        {[
          [0, 'จุดยิง (0)'],
          [0.5, 'จุดสูงสุด (0.5)'],
          [1, 'ตกพื้น (1.0)'],
        ].map(([val, label]) => (
          <button key={val} className={`lab-pill ${Math.abs(frac - val) < 0.02 ? 'active' : ''}`} onClick={() => setFrac(val)}>
            {label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pp1"
            items={[
              ['vx', '#10B981'],
              ['vy', '#EC4899'],
              ['v', '#8B5CF6'],
              ['g', '#F59E0B'],
            ]}
          />
          <line x1={18} y1={groundY} x2={342} y2={groundY} stroke="var(--text-muted)" strokeWidth="2.2" />
          <path d={arcD} fill="none" stroke="var(--text-muted)" strokeWidth="1.8" strokeDasharray="5 4" />

          {/* เส้นประลงแกน X, Y */}
          <line x1={bx} y1={by} x2={bx} y2={groundY} stroke="var(--border)" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* เวกเตอร์ vx (คงที่) */}
          <line x1={bx} y1={by} x2={bx + vx * vScale} y2={by} stroke="#10B981" strokeWidth="2.8" markerEnd="url(#pp1-vx)" />
          {/* เวกเตอร์ vy */}
          {Math.abs(vy) > 0.3 && (
            <line x1={bx} y1={by} x2={bx} y2={by - vy * vScale} stroke="#EC4899" strokeWidth="2.8" markerEnd="url(#pp1-vy)" />
          )}
          {/* เวกเตอร์ความเร็วลัพธ์ v */}
          <line x1={bx} y1={by} x2={bx + vx * vScale} y2={by - vy * vScale} stroke="#8B5CF6" strokeWidth="2" opacity="0.8" markerEnd="url(#pp1-v)" />
          {/* ความเร่ง g ชี้ลงตลอดเวลา */}
          <line x1={bx - 16} y1={by - 10} x2={bx - 16} y2={by + 18} stroke="#F59E0B" strokeWidth="1.8" markerEnd="url(#pp1-g)" />
          <text x={bx - 21} y={by + 8} textAnchor="end" fontSize="9" fontWeight="700" fill="#F59E0B">g</text>

          <circle cx={bx} cy={by} r={7} fill="#8B5CF6" stroke="var(--bg-elev)" strokeWidth="1.6" />
          <text x={180} y={19} textAnchor="middle" fontSize="11" fontWeight="700" fill={isApex ? 'var(--success)' : 'var(--text)'}>
            {isApex ? 'จุดสูงสุด: vᵧ = 0, แต่ v = vₓ ≠ 0 และ a = g!' : `t = ${fmt(t, 2)} s | x = ${fmt(x, 1)} m, y = ${fmt(y, 1)} m`}
          </text>
          <text x={padL + 10} y={164} fontSize="9.5" fill="#10B981" fontWeight="700">เขียว = vₓ (คงที่)</text>
          <text x={180} y={164} textAnchor="middle" fontSize="9.5" fill="#EC4899" fontWeight="700">ชมพู = vᵧ</text>
          <text x={334} y={164} textAnchor="end" fontSize="9.5" fill="#8B5CF6" fontWeight="700">ม่วง = v ลัพธ์</text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>u</span><span>{u} m/s</span></div>
          <input type="range" min="10" max="30" value={u} onChange={(e) => setU(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>θ</span><span>{angle}°</span></div>
          <input type="range" min="15" max="75" value={angle} onChange={(e) => setAngle(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>t/T</span><span>{fmt(frac, 2)}</span></div>
          <input type="range" min="0" max="1" step="0.01" value={frac} onChange={(e) => setFrac(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">vₓ = u·cosθ (คงที่ตลอด)</div>
          <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(vx, 2)} m/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">vᵧ = u·sinθ − gt</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>{fmt(vy, 2)} m/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราเร็วลัพธ์ |v| = √(vₓ²+vᵧ²)</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(speed, 2)} m/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">เวลาลอย T / พิสัย R</div>
          <div className="lab-readout-v">{fmt(totalT, 2)} s / {fmt(rangeR, 1)} m</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>กับดักยอดฮิต:</strong> ณ จุดสูงสุด <code>vᵧ = 0</code> เท่านั้น! ความเร็วรวมยังเหลือ <code>v = u·cosθ</code> และความเร่งยังคงเป็น <code>g = 10 m/s²</code> ทิศลงเสมอ
      </div>
    </div>
  );
}

// =========================================================
// 14. pp-2: โพรเจกไทล์ยิงแนวระดับจากหน้าผา
// =========================================================
function Pp2Lab() {
  const [H, setH] = useState(20);
  const [ux, setUx] = useState(15);
  const [frac, setFrac] = useState(0.75);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setFrac((p) => {
        const next = p + dt * 0.65;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const tFall = Math.sqrt((2 * H) / G);
  const rangeX = ux * tFall;
  const vyEnd = G * tFall;
  const vEnd = Math.sqrt(ux * ux + vyEnd * vyEnd);

  const curT = frac * tFall;
  const dropM = 0.5 * G * curT * curT;
  const curX = ux * curT;

  const groundY = 144;
  const cliffW = 54;
  const topY = clamp(groundY - (H / 80) * 102 - 14, 28, 120);
  const scaleY = (groundY - topY) / H;
  const scaleX = Math.min(260 / Math.max(20, rangeX), 3.6);
  const toX = (m) => cliffW + m * scaleX;
  const toY = (d) => topY + d * scaleY;

  let arcD = '';
  for (let i = 0; i <= 28; i++) {
    const ti = (i / 28) * tFall;
    arcD += `${i === 0 ? 'M' : 'L'} ${toX(ux * ti).toFixed(1)} ${toY(0.5 * G * ti * ti).toFixed(1)} `;
  }

  return (
    <div>
      <h4 className="lab-title">ยิงจากหน้าผา vs ปล่อยตกตรงๆ (ตกพร้อมกัน!)</h4>
      <p className="lab-desc">ปรับความสูง H และความเร็ว uₓ พิสูจน์ว่าทั้งสองลูกตกถึงพื้นด้วยเวลา t = √(2H/g) เท่ากัน</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          {/* หน้าผาและพื้น */}
          <rect x={14} y={topY} width={cliffW - 14} height={groundY - topY} fill="rgba(139, 92, 246, 0.22)" stroke="#8B5CF6" strokeWidth="1.8" />
          <line x1={14} y1={groundY} x2={346} y2={groundY} stroke="var(--text-muted)" strokeWidth="2.4" />
          <path d={arcD} fill="none" stroke="#EC4899" strokeWidth="1.8" strokeDasharray="4 4" />

          {/* เส้นประแนวนอนเทียบความสูงของลูก A กับ B */}
          <line x1={cliffW + 10} y1={toY(dropM)} x2={toX(curX)} y2={toY(dropM)} stroke="var(--success)" strokeWidth="1.4" strokeDasharray="3 3" />

          {/* จุดแฟลชที่ t/4, t/2, 3t/4 */}
          {[0.25, 0.5, 0.75].map((r) => {
            const tr = r * tFall;
            const dr = 0.5 * G * tr * tr;
            return (
              <g key={r} opacity="0.35">
                <circle cx={cliffW + 10} cy={toY(dr)} r={3.5} fill="#3B82F6" />
                <circle cx={toX(ux * tr)} cy={toY(dr)} r={3.5} fill="#EC4899" />
              </g>
            );
          })}

          {/* ลูก A (ปล่อยตกตรงๆ) */}
          <circle cx={cliffW + 10} cy={toY(dropM)} r={7} fill="#3B82F6" stroke="var(--bg-elev)" strokeWidth="1.4" />
          {/* ลูก B (ยิงแนวราบ) */}
          <circle cx={toX(curX)} cy={toY(dropM)} r={7} fill="#EC4899" stroke="var(--bg-elev)" strokeWidth="1.4" />

          <text x={cliffW + 10} y={topY - 8} textAnchor="middle" fontSize="9" fontWeight="700" fill="#3B82F6">A (uₓ=0)</text>
          <text x={32} y={(topY + groundY) / 2 + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8B5CF6">{H}m</text>
          <text x={toX(rangeX / 2)} y={groundY + 16} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#EC4899">
            Sₓ = {fmt(rangeX, 1)} m
          </text>
          <text x={198} y={20} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--success)">
            {frac >= 0.99 ? `ตกถึงพื้นพร้อมกัน! t = ${fmt(tFall, 2)} s` : `ระดับสูงเท่ากันตลอดเวลา (t = ${fmt(curT, 2)} s)`}
          </text>
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <button className="btn btn-primary btn-sm" onClick={() => { setFrac(0); setPlaying(true); }}>
          ▶ ปล่อยพร้อมกัน!
        </button>
        <button className="btn btn-soft btn-sm" onClick={() => { setPlaying(false); setFrac(0); }}>
          รีเซ็ต
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>สูง H</span><span>{H} m</span></div>
          <input type="range" min="5" max="80" step="5" value={H} onChange={(e) => { setH(+e.target.value); setPlaying(false); }} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>uₓ</span><span>{ux} m/s</span></div>
          <input type="range" min="5" max="30" step="1" value={ux} onChange={(e) => { setUx(+e.target.value); setPlaying(false); }} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>t/tตก</span><span>{fmt(frac, 2)}</span></div>
          <input type="range" min="0" max="1" step="0.02" value={frac} onChange={(e) => { setPlaying(false); setFrac(+e.target.value); }} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">เวลาตกเท่ากัน t = √(2H/g)</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)' }}>{fmt(tFall, 2)} s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะห่างฐานผา Sₓ = uₓ·t</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>{fmt(rangeX, 1)} m</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">ความเร็วตกกระทบ v = √(uₓ²+vᵧ²)</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(vEnd, 2)} m/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">vᵧ ตอนกระทบพื้น (gt)</div>
          <div className="lab-readout-v">{fmt(vyEnd, 1)} m/s</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>ห้ามพลาด!</strong> ยิงจากหน้าผา <strong>ห้ามใช้</strong> <code>R = u²sin2θ/g</code> — ต้องหา <code>t</code> จากแกน Y (<code>H = ½gt²</code>) แล้วนำไปคูณแกน X (<code>Sₓ = uₓ·t</code>)!
      </div>
    </div>
  );
}

// =========================================================
// 15. pp-3: วงกลมสม่ำเสมอ & แรงสู่ศูนย์กลาง
// =========================================================
function Pp3Lab() {
  const [m, setM] = useState(2);
  const [v, setV] = useState(5);
  const [r, setR] = useState(1.0);
  const [cut, setCut] = useState(false);
  const [theta, setTheta] = useState(0.5);
  const [freeDist, setFreeDist] = useState(0);
  const releaseRef = useRef({ theta: 0.5 });

  const omega = v / Math.max(0.2, r);
  const ac = (v * v) / Math.max(0.2, r);
  const fc = m * ac;
  const period = (2 * Math.PI * r) / Math.max(0.2, v);

  useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!cut) {
        setTheta((th) => th + clamp(omega * 0.45, 0.8, 4.2) * dt);
      } else {
        setFreeDist((d) => (d > 130 ? 0 : d + dt * (28 + v * 6)));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cut, omega, v]);

  const cx = 180;
  const cy = 88;
  const rPx = 28 + (r / 4) * 32;
  const activeTh = cut ? releaseRef.current.theta : theta;
  const px0 = cx + Math.cos(activeTh) * rPx;
  const py0 = cy + Math.sin(activeTh) * rPx;
  // ทิศสัมผัส (ทวนเข็มนาฬิกา)
  const tx = -Math.sin(activeTh);
  const ty = Math.cos(activeTh);
  const bx = cut ? px0 + tx * freeDist : px0;
  const by = cut ? py0 + ty * freeDist : py0;
  // ทิศเข้าศูนย์กลาง
  const nx = -Math.cos(activeTh);
  const ny = -Math.sin(activeTh);
  const vLen = clamp(24 + v * 2.5, 24, 54);
  const acLen = clamp(16 + Math.sqrt(ac) * 4, 16, 42);

  return (
    <div>
      <h4 className="lab-title">วงกลมสม่ำเสมอ: เวกเตอร์ v, a_c และลอง "ตัดเชือก!"</h4>
      <p className="lab-desc">สังเกต a_c และ F_c พุ่งเข้าศูนย์กลางตั้งฉากกับ v ตลอดเวลา — กดตัดเชือกเพื่อดูวิถีตามกฎนิวตันข้อที่ 1</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pp3"
            items={[
              ['v', '#10B981'],
              ['fc', '#EC4899'],
            ]}
          />
          <circle cx={cx} cy={cy} r={rPx} fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx={cx} cy={cy} r={4} fill="#8B5CF6" />
          <text x={cx} y={cy + 14} textAnchor="middle" fontSize="9" fill="var(--text-muted)">O</text>

          {/* เส้นเชือก / แนวเส้นตรงหลังตัดเชือก */}
          {!cut ? (
            <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#8B5CF6" strokeWidth="2.2" />
          ) : (
            <line x1={px0} y1={py0} x2={px0 + tx * 115} y2={py0 + ty * 115} stroke="#10B981" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.7" />
          )}

          {/* เวกเตอร์ความเร็วสัมผัส v */}
          <line x1={bx} y1={by} x2={bx + tx * vLen} y2={by + ty * vLen} stroke="#10B981" strokeWidth="2.8" markerEnd="url(#pp3-v)" />
          {/* เวกเตอร์แรงสู่ศูนย์กลาง Fc */}
          {!cut && (
            <line x1={bx} y1={by} x2={bx + nx * acLen} y2={by + ny * acLen} stroke="#EC4899" strokeWidth="2.8" markerEnd="url(#pp3-fc)" />
          )}

          <circle cx={bx} cy={by} r={8.5} fill="#8B5CF6" stroke="var(--bg-elev)" strokeWidth="1.8" />
          <text x={180} y={18} textAnchor="middle" fontSize="11" fontWeight="700" fill={cut ? 'var(--warning)' : 'var(--text)'}>
            {cut ? '✂️ ตัดเชือกแล้ว! F_c = 0 → พุ่งตรงตามเส้นสัมผัส!' : 'v ตั้งฉากกับ F_c (90°) → งานของ F_c = 0 J!'}
          </text>
          <text x={24} y={164} fontSize="9.5" fontWeight="700" fill="#10B981">เขียว = v (สัมผัส)</text>
          <text x={336} y={164} textAnchor="end" fontSize="9.5" fontWeight="700" fill="#EC4899">ชมพู = a_c / F_c (เข้าศูนย์)</text>
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <button
          className={`btn btn-sm ${cut ? 'btn-soft' : 'btn-primary'}`}
          onClick={() => {
            if (!cut) {
              releaseRef.current.theta = theta;
              setFreeDist(0);
              setCut(true);
            } else {
              setCut(false);
              setFreeDist(0);
            }
          }}
        >
          {cut ? '🔄 ผูกเชือกใหม่' : '✂️ ตัดเชือก!'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>m</span><span>{fmt(m, 1)} kg</span></div>
          <input type="range" min="0.5" max="5" step="0.5" value={m} onChange={(e) => setM(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>v</span><span>{v} m/s</span></div>
          <input type="range" min="2" max="12" step="1" value={v} onChange={(e) => setV(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>r</span><span>{fmt(r, 1)} m</span></div>
          <input type="range" min="0.5" max="4" step="0.5" value={r} onChange={(e) => setR(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ความเร่ง a_c = v²/r</div>
          <div className="lab-readout-v" style={{ color: '#EC4899' }}>{fmt(ac, 2)} m/s²</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">แรงสู่ศูนย์กลาง F_c = mv²/r</div>
          <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(fc, 1)} N</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราเร็วเชิงมุม ω = v/r</div>
          <div className="lab-readout-v">{fmt(omega, 2)} rad/s</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">คาบ T = 2πr/v</div>
          <div className="lab-readout-v">{fmt(period, 2)} s</div>
        </div>
      </div>

      <div className="lesson-lab-note">
        <strong>สำคัญมาก:</strong> วงกลมสม่ำเสมอมี <code>a_c ≠ 0</code> จึง <strong>ไม่ใช่สมดุลกล</strong> และอย่าลืมหาร 60 แปลงรอบต่อนาที (rpm) เป็น Hz!
      </div>
    </div>
  );
}

// =========================================================
// 16. pp-4: ประยุกต์วงกลม (โค้งเอียง / ลูกตุ้มกรวย / วงกลมแนวดิ่ง)
// =========================================================
function Pp4Lab() {
  const [mode, setMode] = useState('banked'); // banked | conical | vertical
  // banked
  const [vb, setVb] = useState(15);
  const [rb, setRb] = useState(25);
  // conical
  const [L, setL] = useState(1.5);
  const [tc, setTc] = useState(37);
  const [mc, setMc] = useState(1.0);
  // vertical
  const [rv, setRv] = useState(1.0);
  const [mv, setMv] = useState(1.0);
  const [vTop, setVTop] = useState(4.0);

  // Calculations: Banked Curve
  const tanBank = (vb * vb) / (Math.max(1, rb) * G);
  const thetaBank = Math.atan(tanBank) * RAD;
  const drawAng = clamp(thetaBank, 5, 58);

  // Calculations: Conical Pendulum
  const rCon = L * Math.sin(tc * DEG);
  const tCon = (mc * G) / Math.max(0.1, Math.cos(tc * DEG));
  const fcCon = tCon * Math.sin(tc * DEG);
  const vCon = Math.sqrt(rCon * G * Math.tan(tc * DEG));

  // Calculations: Vertical Loop
  const vMin = Math.sqrt(G * rv);
  const tTop = (mv * vTop * vTop) / rv - mv * G;
  const vBot = Math.sqrt(vTop * vTop + 4 * G * rv);
  const tBot = (mv * vBot * vBot) / rv + mv * G;
  const loopUnsafe = vTop < vMin - 0.01;

  return (
    <div>
      <h4 className="lab-title">3 รูปแบบวงกลมออกสอบ: โค้งเอียง • ลูกตุ้มกรวย • แนวดิ่ง</h4>
      <p className="lab-desc">เลือกสถานการณ์แล้วปรับตัวแปรเพื่อตรวจสูตรแรงเข้าศูนย์กลางแต่ละจุด</p>

      <div className="lab-pill-group">
        {[
          ['banked', 'โค้งยกเอียง'],
          ['conical', 'ลูกตุ้มกรวย'],
          ['vertical', 'วงกลมแนวดิ่ง'],
        ].map(([k, label]) => (
          <button key={k} className={`lab-pill ${mode === k ? 'active' : ''}`} onClick={() => setMode(k)}>
            {label}
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 360 175" className="lab-svg">
          <ArrowDefs
            idPrefix="pp4"
            items={[
              ['n', '#8B5CF6'],
              ['fc', '#10B981'],
              ['mg', '#EC4899'],
            ]}
          />
          {mode === 'banked' && (() => {
            const rad = drawAng * DEG;
            const bx = 92;
            const by = 142;
            const len = Math.min(186, 102 / Math.max(0.25, Math.sin(rad)));
            const tx = bx + Math.cos(rad) * len;
            const ty = by - Math.sin(rad) * len;
            const midD = len * 0.52;
            const cx = bx + Math.cos(rad) * midD;
            const cy = by - Math.sin(rad) * midD;
            const nLen = Math.min(50, Math.max(30, (cy - 34) / Math.max(0.35, Math.cos(rad))));
            return (
              <>
                <line x1={52} y1={by} x2={316} y2={by} stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="4 4" />
                <polygon points={`${bx},${by} ${tx},${by} ${tx},${ty}`} fill="rgba(139, 92, 246, 0.16)" stroke="#8B5CF6" strokeWidth="2.2" />
                <g transform={`translate(${cx}, ${cy}) rotate(${-drawAng})`}>
                  <rect x={-18} y={-20} width={36} height={20} rx={5} fill="#3B82F6" />
                  <text x={0} y={-6} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">รถ</text>
                </g>
                {/* แรง N, N sinθ (เข้าซ้ายสู่จุดศูนย์กลาง), mg */}
                <line x1={cx} y1={cy - 10} x2={cx - Math.sin(rad) * nLen} y2={cy - 10 - Math.cos(rad) * nLen} stroke="#8B5CF6" strokeWidth="2.6" markerEnd="url(#pp4-n)" />
                <line x1={cx} y1={cy - 10} x2={cx - 44} y2={cy - 10} stroke="#10B981" strokeWidth="2.6" markerEnd="url(#pp4-fc)" />
                <line x1={cx} y1={cy - 10} x2={cx} y2={Math.min(162, cy + 28)} stroke="#EC4899" strokeWidth="2.4" markerEnd="url(#pp4-mg)" />
                <text x={cx - 50} y={cy - 14} textAnchor="end" fontSize="9" fontWeight="700" fill="#10B981">N sinθ</text>
                <text x={cx + 6} y={Math.min(162, cy + 26)} fontSize="9" fontWeight="700" fill="#EC4899">mg</text>
                <text x={bx + 36} y={by - 6} fontSize="9.5" fontWeight="700" fill="#8B5CF6">θ={fmt(thetaBank, 1)}°</text>
                <text x={180} y={19} textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
                  tan θ = v² / (rg) = {fmt(tanBank, 2)} → θ ≈ {fmt(thetaBank, 1)}°
                </text>
              </>
            );
          })()}

          {mode === 'conical' && (() => {
            const topX = 180;
            const topY = 26;
            const lPx = 60 + L * 14;
            const rPx = Math.sin(tc * DEG) * lPx;
            const hPx = Math.cos(tc * DEG) * lPx;
            const bobX = topX + rPx;
            const bobY = topY + hPx;
            return (
              <>
                <line x1={120} y1={topY} x2={240} y2={topY} stroke="var(--text-muted)" strokeWidth="2.6" />
                <line x1={topX} y1={topY} x2={topX} y2={bobY} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="4 4" />
                <ellipse cx={topX} cy={bobY} rx={rPx} ry={12} fill="none" stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 3" />
                <line x1={topX} y1={topY} x2={bobX} y2={bobY} stroke="#8B5CF6" strokeWidth="2.4" />
                {/* เวกเตอร์ T sinθ เข้าศูนย์กลาง & mg ลง */}
                <line x1={bobX} y1={bobY} x2={bobX - Math.min(48, rPx * 0.72)} y2={bobY} stroke="#10B981" strokeWidth="2.6" markerEnd="url(#pp4-fc)" />
                <line x1={bobX} y1={bobY} x2={bobX} y2={Math.min(162, bobY + 34)} stroke="#EC4899" strokeWidth="2.4" markerEnd="url(#pp4-mg)" />
                <circle cx={bobX} cy={bobY} r={8.5} fill="#8B5CF6" />
                <text x={topX + 10} y={topY + 28} fontSize="9.5" fontWeight="700" fill="#8B5CF6">θ={tc}°</text>
                <text x={topX + rPx / 2} y={bobY + 14} textAnchor="middle" fontSize="9" fill="#10B981">r = L sinθ = {fmt(rCon, 2)}m</text>
                <text x={bobX + 10} y={Math.min(162, bobY + 30)} fontSize="9" fontWeight="700" fill="#EC4899">mg</text>
                <text x={180} y={16} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                  T sinθ = mv²/r | T cosθ = mg
                </text>
              </>
            );
          })()}

          {mode === 'vertical' && (() => {
            const cx = 128;
            const cy = 90;
            const radPx = 56;
            const topY = cy - radPx;
            const botY = cy + radPx;
            return (
              <>
                <circle cx={cx} cy={cy} r={radPx} fill="none" stroke={loopUnsafe ? '#EF4444' : '#8B5CF6'} strokeWidth="2.4" strokeDasharray={loopUnsafe ? '5 4' : undefined} />
                <circle cx={cx} cy={cy} r={3.5} fill="var(--text-muted)" />

                {/* จุดบนสุด: T + mg = mv²/r */}
                <circle cx={cx} cy={topY} r={7.5} fill={loopUnsafe ? '#EF4444' : '#3B82F6'} />
                <line x1={cx - 4} y1={topY + 6} x2={cx - 4} y2={topY + 28} stroke="#EC4899" strokeWidth="2.2" markerEnd="url(#pp4-mg)" />
                {!loopUnsafe && tTop > 0.2 && (
                  <line x1={cx + 5} y1={topY + 6} x2={cx + 5} y2={topY + 6 + clamp(tTop * 0.8, 12, 34)} stroke="#10B981" strokeWidth="2.4" markerEnd="url(#pp4-fc)" />
                )}

                {/* จุดล่างสุด: T - mg = mv²/r */}
                <circle cx={cx} cy={botY} r={7.5} fill="#8B5CF6" />
                <line x1={cx} y1={botY - 6} x2={cx} y2={botY - 40} stroke="#10B981" strokeWidth="2.8" markerEnd="url(#pp4-fc)" />
                <line x1={cx} y1={botY + 6} x2={cx} y2={botY + 24} stroke="#EC4899" strokeWidth="2.2" markerEnd="url(#pp4-mg)" />

                {/* กล่องสรุปสมการขวา */}
                <rect x={202} y={28} width={144} height={54} rx={10} fill="var(--glass-soft-bg)" stroke={loopUnsafe ? '#EF4444' : 'var(--border)'} />
                <text x={212} y={46} fontSize="9.5" fontWeight="700" fill={loopUnsafe ? 'var(--danger)' : '#3B82F6'}>
                  จุดบน: T + mg = mv²/r
                </text>
                <text x={212} y={62} fontSize="9.5" fill="var(--text-sub)">
                  Tบน = {loopUnsafe ? 'หย่อน/ร่วง!' : `${fmt(tTop, 1)} N`}
                </text>
                <text x={212} y={76} fontSize="8.8" fill="var(--text-muted)">
                  v_min = √(gr) = {fmt(vMin, 2)} m/s
                </text>

                <rect x={202} y={92} width={144} height={54} rx={10} fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <text x={212} y={110} fontSize="9.5" fontWeight="700" fill="#10B981">
                  จุดล่าง: T − mg = mv²/r
                </text>
                <text x={212} y={126} fontSize="9.5" fill="var(--text-sub)">
                  Tล่าง = {fmt(tBot, 1)} N (ตึงสุด!)
                </text>
                <text x={212} y={140} fontSize="8.8" fill="var(--text-muted)">
                  vล่าง ≈ {fmt(vBot, 2)} m/s
                </text>

                <text x={180} y={18} textAnchor="middle" fontSize="11" fontWeight="700" fill={loopUnsafe ? 'var(--danger)' : 'var(--success)'}>
                  {loopUnsafe ? `⚠️ vบน (${fmt(vTop, 1)}) < √(gr) (${fmt(vMin, 2)}) — เชือกหย่อน/ร่วง!` : 'ผ่านจุดบนได้ครบรอบ! เชือกตึงสุดที่จุดล่าง'}
                </text>
              </>
            );
          })()}
        </svg>
      </div>

      {mode === 'banked' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div className="slider-group">
            <div className="slider-label-row"><span>อัตราเร็ว v</span><span>{vb} m/s</span></div>
            <input type="range" min="5" max="30" value={vb} onChange={(e) => setVb(+e.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>รัศมีโค้ง r</span><span>{rb} m</span></div>
            <input type="range" min="10" max="80" step="5" value={rb} onChange={(e) => setRb(+e.target.value)} className="range-input" />
          </div>
        </div>
      )}

      {mode === 'conical' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          <div className="slider-group">
            <div className="slider-label-row"><span>เชือก L</span><span>{fmt(L, 1)} m</span></div>
            <input type="range" min="0.5" max="3" step="0.1" value={L} onChange={(e) => setL(+e.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>มุม θ</span><span>{tc}°</span></div>
            <input type="range" min="15" max="65" value={tc} onChange={(e) => setTc(+e.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>m</span><span>{fmt(mc, 1)} kg</span></div>
            <input type="range" min="0.5" max="4" step="0.5" value={mc} onChange={(e) => setMc(+e.target.value)} className="range-input" />
          </div>
        </div>
      )}

      {mode === 'vertical' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          <div className="slider-group">
            <div className="slider-label-row"><span>r</span><span>{fmt(rv, 1)} m</span></div>
            <input type="range" min="0.5" max="4" step="0.5" value={rv} onChange={(e) => setRv(+e.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>m</span><span>{fmt(mv, 1)} kg</span></div>
            <input type="range" min="0.5" max="4" step="0.5" value={mv} onChange={(e) => setMv(+e.target.value)} className="range-input" />
          </div>
          <div className="slider-group">
            <div className="slider-label-row"><span>v จุดบน</span><span>{fmt(vTop, 1)} m/s</span></div>
            <input type="range" min="1" max="10" step="0.2" value={vTop} onChange={(e) => setVTop(+e.target.value)} className="range-input" />
          </div>
        </div>
      )}

      <div className="lab-readout-grid">
        {mode === 'banked' && (
          <>
            <div className="lab-readout">
              <div className="lab-readout-k">มุมเอียงถนน tanθ = v²/(rg)</div>
              <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(thetaBank, 1)}°</div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">เทียบโค้งราบ (v = √μs·gr)</div>
              <div className="lab-readout-v" style={{ color: '#10B981' }}>μs ≈ {fmt(tanBank, 2)}</div>
            </div>
          </>
        )}
        {mode === 'conical' && (
          <>
            <div className="lab-readout">
              <div className="lab-readout-k">แรงตึงเชือก T = mg/cosθ</div>
              <div className="lab-readout-v" style={{ color: '#8B5CF6' }}>{fmt(tCon, 1)} N</div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">F_c = T sinθ / อัตราเร็ว v</div>
              <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(fcCon, 1)} N / {fmt(vCon, 2)} m/s</div>
            </div>
          </>
        )}
        {mode === 'vertical' && (
          <>
            <div className="lab-readout">
              <div className="lab-readout-k">จุดบน: Tบน = mv²/r − mg</div>
              <div className="lab-readout-v" style={{ color: loopUnsafe ? 'var(--danger)' : '#3B82F6' }}>
                {loopUnsafe ? `หย่อน! (< √gr)` : `${fmt(tTop, 1)} N`}
              </div>
            </div>
            <div className="lab-readout">
              <div className="lab-readout-k">จุดล่าง: Tล่าง = mv²/r + mg</div>
              <div className="lab-readout-v" style={{ color: '#10B981' }}>{fmt(tBot, 1)} N</div>
            </div>
          </>
        )}
      </div>

      <div className="lesson-lab-note">
        {mode === 'vertical' ? (
          <><strong>จุดบน vs จุดล่าง:</strong> จุดบน <code>T + mg = mv²/r</code> (ความเร็วต่ำสุดครบรอบ <code>v_min = √(gr) = {fmt(vMin, 2)} m/s</code>) ส่วนจุดล่าง <code>T − mg = mv²/r</code> (เชือกตึงสุดเสมอ!)</>
        ) : (
          <><strong>สูตรคู่แฝด:</strong> โค้งยกเอียงลื่นและลูกตุ้มกรวยใช้ <code>tan θ = v²/(rg)</code> เหมือนกันเป๊ะ! (ระวังลูกตุ้มกรวยใช้ <code>r = L sinθ</code> ไม่ใช่ L)</>
        )}
      </div>
    </div>
  );
}

export const PHYSICS_LESSON_LABS = {
  'pe-1': Pe1Lab,
  'pe-2': Pe2Lab,
  'pe-3': Pe3Lab,
  'pe-4': Pe4Lab,
  'pw-1': Pw1Lab,
  'pw-2': Pw2Lab,
  'pw-3': Pw3Lab,
  'pw-4': Pw4Lab,
  'pm-1': Pm1Lab,
  'pm-2': Pm2Lab,
  'pm-3': Pm3Lab,
  'pm-4': Pm4Lab,
  'pp-1': Pp1Lab,
  'pp-2': Pp2Lab,
  'pp-3': Pp3Lab,
  'pp-4': Pp4Lab,
};

export default function PhysicsLessonLabSwitch({ lessonId, accent }) {
  const LabComp = PHYSICS_LESSON_LABS[lessonId];
  if (!LabComp) return null;
  return <LabComp accent={accent} />;
}
