import React, { useEffect, useState } from 'react';

// 1. Equilibrium Seesaw Torque Lab (Smooth Spring Tilt + Swelling Mass Blocks!)
export function PhyEqLab() {
  const [fLeft, setFLeft] = useState(20);
  const [dLeft, setDLeft] = useState(2);
  const [fRight, setFRight] = useState(20);
  const [dRight, setDRight] = useState(2);

  const mCCW = fLeft * dLeft;
  const mCW = fRight * dRight;
  const diff = mCW - mCCW;
  const isBalanced = Math.abs(diff) < 0.01;
  const tiltDeg = Math.max(-18, Math.min(18, diff * 0.25));

  const scaleLeft = 0.78 + ((fLeft - 10) / 40) * 0.44;
  const scaleRight = 0.78 + ((fRight - 10) / 40) * 0.44;
  const posLeft = 160 - dLeft * 28;
  const posRight = 160 + dRight * 28;

  return (
    <div>
      <h3 className="lab-title">กระดานหกสมดุลโมเมนต์ (ΣMทวน = ΣMตาม)</h3>
      <p className="lab-desc">ปรับน้ำหนักและระยะห่าง ดูคานเอียงและก้อนมวลขยายตัวแบบลื่นๆ</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 320 162" className="lab-svg">
          {/* Ground */}
          <line x1={20} y1={144} x2={300} y2={144} stroke="var(--text-muted)" strokeWidth="2" />
          {/* Pivot triangle */}
          <polygon points="160,98 142,144 178,144" fill="var(--text-muted)" opacity="0.55" />

          {/* Smooth spring rotating beam */}
          <g
            style={{
              transform: `rotate(${tiltDeg}deg)`,
              transformOrigin: '160px 98px',
              transition: 'transform 0.52s cubic-bezier(0.34, 1.45, 0.64, 1)',
            }}
          >
            <rect x={30} y={92} width={260} height={10} rx={5} fill="var(--primary)" />

            {/* Left mass block: smooth slide + springy swell */}
            <g
              style={{
                transform: `translate(${posLeft}px, 92px) scale(${scaleLeft})`,
                transition: 'transform 0.44s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              <rect x={-18} y={-36} width={36} height={36} rx={10} fill="#ec4899" />
              <text x={0} y={-14} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
                {fLeft}N
              </text>
            </g>

            {/* Right mass block: smooth slide + springy swell */}
            <g
              style={{
                transform: `translate(${posRight}px, 92px) scale(${scaleRight})`,
                transition: 'transform 0.44s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              <rect x={-18} y={-36} width={36} height={36} rx={10} fill="#10b981" />
              <text x={0} y={-14} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
                {fRight}N
              </text>
            </g>
          </g>

          <text
            x={160}
            y={22}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill={isBalanced ? 'var(--success)' : 'var(--warning)'}
          >
            {isBalanced
              ? 'สมดุลสมบูรณ์! ΣMทวน = ΣMตาม ✓'
              : diff > 0
              ? 'เอียงขวา (โมเมนต์ตามเข็มมากกว่า)'
              : 'เอียงซ้าย (โมเมนต์ทวนเข็มมากกว่า)'}
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>น้ำหนักซ้าย</span><span>{fLeft} N</span></div>
          <input type="range" min="10" max="50" step="5" value={fLeft} onChange={(e) => setFLeft(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>น้ำหนักขวา</span><span>{fRight} N</span></div>
          <input type="range" min="10" max="50" step="5" value={fRight} onChange={(e) => setFRight(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ระยะซ้าย</span><span>{dLeft} m</span></div>
          <input type="range" min="1" max="4" step="0.5" value={dLeft} onChange={(e) => setDLeft(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ระยะขวา</span><span>{dRight} m</span></div>
          <input type="range" min="1" max="4" step="0.5" value={dRight} onChange={(e) => setDRight(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">Mทวนเข็ม (ซ้าย)</div>
          <div className="lab-readout-v" style={{ color: '#ec4899' }}>{mCCW} N·m</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">Mตามเข็ม (ขวา)</div>
          <div className="lab-readout-v" style={{ color: '#10b981' }}>{mCW} N·m</div>
        </div>
      </div>
    </div>
  );
}

// 2. Work & Energy Conservation Ramp Lab (Smooth Mass Swell + Gliding Bars)
export function PhyWorkLab() {
  const [mass, setMass] = useState(2);
  const [hMax, setHMax] = useState(10);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((p) => {
        const next = p + dt * 0.7;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const g = 10;
  const totalE = mass * g * hMax;
  const curH = hMax * (1 - progress);
  const ep = mass * g * curH;
  const ek = totalE - ep;
  const v = Math.sqrt((2 * ek) / mass);

  const ballX = 48 + progress * 220;
  const ballY = 34 + progress * 102;
  const ballScale = 0.78 + (mass - 1) * 0.14;

  return (
    <div>
      <h3 className="lab-title">จำลองกฎอนุรักษ์พลังงานกล (Ep → Ek)</h3>
      <p className="lab-desc">กดปล่อยวัตถุไถลลงพื้นเอียงลื่น ดูพลังงานศักย์เปลี่ยนเป็นพลังงานจลน์แบบลื่นไหล</p>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 320 160" className="lab-svg">
          <polygon points="35,144 35,34 278,144" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="2" />
          {/* Sliding mass ball with smooth scale */}
          <g
            style={{
              transform: `translate(${ballX}px, ${ballY - 10}px) scale(${ballScale})`,
              transition: playing
                ? 'none'
                : 'transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <circle cx={0} cy={0} r="11" fill="#8b5cf6" />
            <text x={0} y={3.5} textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700">
              {mass}kg
            </text>
          </g>

          {/* Energy bars */}
          <rect x={208} y={14} width={98} height={58} rx={12} fill="var(--bg-elev)" stroke="var(--border)" />
          <text x={216} y={30} fontSize="10" fontWeight="700" fill="#ec4899">Ep</text>
          <rect x={238} y={22} width={Math.max(2, (ep / Math.max(1, totalE)) * 60)} height={8} rx={4} fill="#ec4899" className="svg-bar" />
          <text x={216} y={46} fontSize="10" fontWeight="700" fill="#10b981">Ek</text>
          <rect x={238} y={38} width={Math.max(2, (ek / Math.max(1, totalE)) * 60)} height={8} rx={4} fill="#10b981" className="svg-bar" />
          <text x={216} y={62} fontSize="10" fontWeight="700" fill="#4f6ef7">รวม</text>
          <rect x={238} y={54} width={60} height={8} rx={4} fill="#4f6ef7" />
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => {
            if (progress >= 0.99) setProgress(0);
            setPlaying(true);
          }}
        >
          ▶ ปล่อยวัตถุไถล
        </button>
        <button className="btn btn-soft btn-sm" onClick={() => { setPlaying(false); setProgress(0); }}>
          รีเซ็ต
        </button>
      </div>

      <div className="slider-group">
        <div className="slider-label-row"><span>ตำแหน่งบนทางลาด (ความสูงปัจจุบัน)</span><span>h = {curH.toFixed(1)} m</span></div>
        <input type="range" min="0" max="1" step="0.02" value={progress} onChange={(e) => { setPlaying(false); setProgress(+e.target.value); }} className="range-input" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>มวล m</span><span>{mass} kg</span></div>
          <input type="range" min="1" max="5" value={mass} onChange={(e) => setMass(+e.target.value)} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความสูงเริ่มต้น</span><span>{hMax} m</span></div>
          <input type="range" min="2" max="20" step="2" value={hMax} onChange={(e) => setHMax(+e.target.value)} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">Ep / Ek (จูล)</div>
          <div className="lab-readout-v">{ep.toFixed(0)} J / {ek.toFixed(0)} J</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">อัตราเร็ว v = √(2gΔh)</div>
          <div className="lab-readout-v" style={{ color: 'var(--primary)' }}>{v.toFixed(2)} m/s</div>
        </div>
      </div>
    </div>
  );
}

// 3. Momentum & 1D Collision Simulator (Springy Swelling Mass Spheres!)
export function PhyMomLab() {
  const [m1, setM1] = useState(2);
  const [u1, setU1] = useState(6);
  const [m2, setM2] = useState(4);
  const [u2, setU2] = useState(0);
  const [mode, setMode] = useState('inelastic');
  const [phase, setPhase] = useState(0);

  const pBefore = m1 * u1 + m2 * u2;
  const ekBefore = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;

  let v1 = 0;
  let v2 = 0;
  if (mode === 'inelastic') {
    v1 = v2 = pBefore / (m1 + m2);
  } else {
    v1 = ((m1 - m2) * u1 + 2 * m2 * u2) / (m1 + m2);
    v2 = ((m2 - m1) * u2 + 2 * m1 * u1) / (m1 + m2);
  }

  const pAfter = m1 * v1 + m2 * v2;
  const ekAfter = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const ekLoss = Math.max(0, ekBefore - ekAfter);

  const scale1 = 0.78 + (m1 - 1) * 0.13;
  const scale2 = 0.78 + (m2 - 1) * 0.13;
  const touchGap = 18 * (scale1 + scale2);
  const x1 = phase === 0 ? 74 : phase === 1 ? 160 - touchGap / 2 : Math.max(32, Math.min(260, 160 - touchGap / 2 + v1 * 13));
  const x2 = phase === 0 ? 228 : phase === 1 ? 160 + touchGap / 2 : Math.max(58, Math.min(288, 160 + touchGap / 2 + v2 * 13));

  return (
    <div>
      <h3 className="lab-title">ห้องแล็บการชน 1 มิติ (โมเมนตัม vs พลังงานจลน์)</h3>
      <p className="lab-desc">ปรับมวลดูลูกบอลขยายตัวแบบสปริง แล้วกดจำลองการชนเพื่อดูผลก่อน-หลังชน</p>

      <div className="lab-pill-group">
        <button className={`lab-pill ${mode === 'inelastic' ? 'active' : ''}`} onClick={() => { setMode('inelastic'); setPhase(0); }}>
          ไม่ยืดหยุ่น (ชนติดกันไป)
        </button>
        <button className={`lab-pill ${mode === 'elastic' ? 'active' : ''}`} onClick={() => { setMode('elastic'); setPhase(0); }}>
          ยืดหยุ่นสมบูรณ์ (เด้งแยก)
        </button>
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 320 112" className="lab-svg">
          <line x1={15} y1={90} x2={305} y2={90} stroke="var(--text-muted)" strokeWidth="2" />

          {/* Mass 1 sphere with smooth spring scale + slide */}
          <g
            style={{
              transform: `translate(${x1}px, ${90 - 18 * scale1}px) scale(${scale1})`,
              transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <circle cx={0} cy={0} r={18} fill="#4f6ef7" />
            <text x={0} y={4} textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">
              {m1}kg
            </text>
          </g>

          {/* Mass 2 sphere with smooth spring scale + slide */}
          <g
            style={{
              transform: `translate(${x2}px, ${90 - 18 * scale2}px) scale(${scale2})`,
              transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <circle cx={0} cy={0} r={18} fill="#ec4899" />
            <text x={0} y={4} textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">
              {m2}kg
            </text>
          </g>

          <text x={160} y={20} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
            {phase === 0 ? `ก่อนชน: u₁ = ${u1}, u₂ = ${u2} m/s` : `หลังชน: v₁ = ${v1.toFixed(1)}, v₂ = ${v2.toFixed(1)} m/s`}
          </text>
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => {
            setPhase(1);
            setTimeout(() => setPhase(2), 420);
          }}
        >
          ▶ จำลองการชน
        </button>
        <button className="btn btn-soft btn-sm" onClick={() => setPhase(0)}>ก่อนชน</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>มวล m₁</span><span>{m1} kg</span></div>
          <input type="range" min="1" max="5" value={m1} onChange={(e) => { setM1(+e.target.value); setPhase(0); }} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>มวล m₂</span><span>{m2} kg</span></div>
          <input type="range" min="1" max="5" value={m2} onChange={(e) => { setM2(+e.target.value); setPhase(0); }} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความเร็ว u₁</span><span>{u1} m/s</span></div>
          <input type="range" min="1" max="10" value={u1} onChange={(e) => { setU1(+e.target.value); setPhase(0); }} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความเร็ว u₂</span><span>{u2} m/s</span></div>
          <input type="range" min="-6" max="4" value={u2} onChange={(e) => { setU2(+e.target.value); setPhase(0); }} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">Σp ก่อน → หลัง</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)' }}>
            {pBefore.toFixed(1)} → {pAfter.toFixed(1)} (เท่าเดิม!)
          </div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">พลังงานจลน์ที่หายไป (ΔEk)</div>
          <div className="lab-readout-v" style={{ color: ekLoss < 0.01 ? 'var(--success)' : 'var(--warning)' }}>
            {ekLoss < 0.01 ? '0 J (อนุรักษ์ Ek)' : `เสียไป ${ekLoss.toFixed(1)} J`}
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. Projectile Motion Launcher Lab (NEW!)
export function PhyProjLab() {
  const [angle, setAngle] = useState(45);
  const [speed, setSpeed] = useState(20);
  const [tRatio, setTRatio] = useState(0);
  const [firing, setFiring] = useState(false);

  const g = 10;
  const rad = (angle * Math.PI) / 180;
  const ux = speed * Math.cos(rad);
  const uy = speed * Math.sin(rad);
  const totalT = (2 * uy) / g;
  const maxH = (uy * uy) / (2 * g);
  const rangeR = (speed * speed * Math.sin(2 * rad)) / g;

  useEffect(() => {
    if (!firing) return;
    let raf;
    let last = performance.now();
    const step = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setTRatio((p) => {
        const next = p + dt * 0.85;
        if (next >= 1) {
          setFiring(false);
          return 1;
        }
        return next;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [firing]);

  const toX = (m) => 28 + (m / 95) * 268;
  const toY = (m) => 145 - (m / 48) * 124;

  let pathD = '';
  for (let i = 0; i <= 32; i++) {
    const t = (i / 32) * totalT;
    const x = ux * t;
    const y = uy * t - 0.5 * g * t * t;
    pathD += `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
  }

  const curT = tRatio * totalT;
  const curX = ux * curT;
  const curY = Math.max(0, uy * curT - 0.5 * g * curT * curT);

  return (
    <div>
      <h3 className="lab-title">เครื่องยิงโพรเจกไทล์ (ลองเทียบมุม 30°, 45°, 60°!)</h3>
      <p className="lab-desc">ปรับมุมยิงและความเร็วต้น แล้วกดยิงดูวิถีโค้งพาราโบลาและระยะตกจริง</p>

      <div className="lab-pill-group">
        {[30, 45, 60].map((a) => (
          <button
            key={a}
            className={`lab-pill ${angle === a ? 'active' : ''}`}
            onClick={() => { setAngle(a); setFiring(false); setTRatio(0); }}
          >
            มุม {a}°
          </button>
        ))}
      </div>

      <div className="lab-canvas-box">
        <svg viewBox="0 0 315 162" className="lab-svg">
          <line x1={20} y1={145} x2={300} y2={145} stroke="var(--text-muted)" strokeWidth="2" />
          {/* Trajectory arc */}
          <path d={pathD} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeDasharray="5 4" />
          {/* Peak marker */}
          <circle cx={toX(rangeR / 2)} cy={toY(maxH)} r="4" fill="#ec4899" />
          {/* Landing marker */}
          <circle cx={toX(rangeR)} cy={145} r="4.5" fill="#10b981" />
          {/* Cannon barrel */}
          <line
            x1={28}
            y1={145}
            x2={28 + Math.cos(rad) * 24}
            y2={145 - Math.sin(rad) * 24}
            stroke="var(--text)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Projectile ball */}
          <circle cx={toX(curX)} cy={toY(curY)} r="8" fill="#8b5cf6" />
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => {
            setTRatio(0);
            setFiring(true);
          }}
        >
          🚀 ยิงลูกบอล!
        </button>
        <button className="btn btn-soft btn-sm" onClick={() => { setFiring(false); setTRatio(0); }}>
          รีเซ็ต
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="slider-group">
          <div className="slider-label-row"><span>มุมยิง θ</span><span>{angle}°</span></div>
          <input type="range" min="15" max="75" step="5" value={angle} onChange={(e) => { setAngle(+e.target.value); setFiring(false); setTRatio(0); }} className="range-input" />
        </div>
        <div className="slider-group">
          <div className="slider-label-row"><span>ความเร็วต้น u</span><span>{speed} m/s</span></div>
          <input type="range" min="10" max="30" step="2" value={speed} onChange={(e) => { setSpeed(+e.target.value); setFiring(false); setTRatio(0); }} className="range-input" />
        </div>
      </div>

      <div className="lab-readout-grid">
        <div className="lab-readout">
          <div className="lab-readout-k">ระยะตกไกล (R)</div>
          <div className="lab-readout-v" style={{ color: 'var(--success)' }}>{rangeR.toFixed(1)} m</div>
        </div>
        <div className="lab-readout">
          <div className="lab-readout-k">สูงสุด (H) / เวลา (T)</div>
          <div className="lab-readout-v">{maxH.toFixed(1)} m / {totalT.toFixed(2)} s</div>
        </div>
      </div>
    </div>
  );
}
