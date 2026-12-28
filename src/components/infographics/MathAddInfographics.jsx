import React, { useState } from 'react';

const FONT_THAI = "'IBM Plex Sans Thai', 'Plus Jakarta Sans', sans-serif";
const FONT_DISP = "'Kanit', 'IBM Plex Sans Thai', 'Plus Jakarta Sans', sans-serif";

function buildSmoothPath(pts) {
  if (!pts.length) return '';
  return pts
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');
}

function InfographicHeader({ title, subtitle }) {
  return (
    <div className="infographic-head">
      <div>
        <h3 className="infographic-title">{title}</h3>
        <p className="infographic-sub">{subtitle}</p>
      </div>
    </div>
  );
}

function InfographicTabs({ tabs, active, onSelect }) {
  return (
    <div className="infographic-tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          className={`infographic-tab${active === tab.id ? ' active' : ''}`}
          onClick={() => onSelect(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

function InfographicCallouts({ chips }) {
  return (
    <div className="infographic-callout">
      {chips.map((chip, idx) => (
        <span key={idx} className="infographic-callout-chip">
          <span
            aria-hidden="true"
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: chip.color || 'var(--primary)',
              flexShrink: 0,
            }}
          />
          {chip.text}
        </span>
      ))}
    </div>
  );
}

/* =====================================================================
 * 1. MATH-FUNC: ความสัมพันธ์และฟังก์ชัน
 * ===================================================================== */
const FUNC_TABS = [
  { id: 'dr', label: 'โดเมน-เรนจ์ & ตรวจฟังก์ชัน' },
  { id: 'graphs', label: 'กราฟหลัก & เส้นตัด' },
  { id: 'comp', label: 'f∘g & f⁻¹' },
];

const FUNC_CHIPS = [
  { color: 'var(--primary)', text: 'ส่วน ≠ 0 • ใต้รากคู่ ≥ 0' },
  { color: 'var(--success)', text: 'ตั้งเช็กฟังก์ชัน • นอนเช็ก 1-1' },
  { color: '#8B5CF6', text: '(f∘g)⁻¹ = g⁻¹∘f⁻¹' },
];

function MathFuncInfographic({ accent = '#4F6EF7' }) {
  const [tab, setTab] = useState('dr');

  // Coordinate helper for Tab 3 mirror across y = x
  const mOx = 398;
  const mOy = 238;
  const mUnit = 32; // x in [-1, 5], y in [-1, 5]
  const mPt = (x, y) => [mOx + x * mUnit, mOy - y * mUnit];

  const fHalfPts = [];
  const fInvPts = [];
  for (let i = 0; i <= 40; i += 1) {
    const t = (i / 40) * 2.18;
    fHalfPts.push(mPt(t, t * t));
    fInvPts.push(mPt(t * t, t));
  }

  return (
    <div style={{ '--card-accent': accent }}>
      <InfographicHeader
        title="แผนภาพความสัมพันธ์และฟังก์ชัน (ค31202)"
        subtitle="โดเมน-เรนจ์ • ฟังก์ชัน 1-1 • ฟังก์ชันประกอบ (f∘g) และผกผัน (f⁻¹)"
      />
      <InfographicTabs tabs={FUNC_TABS} active={tab} onSelect={setTab} />

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพสรุปความสัมพันธ์และฟังก์ชัน โดเมน เรนจ์ เส้นตัดกราฟ ฟังก์ชันประกอบ และฟังก์ชันผกผัน"
        >
          <defs>
            <linearGradient id="math-func-hero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4361EE" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
            <linearGradient id="math-func-em-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <linearGradient id="math-func-rose-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <marker id="math-func-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="var(--primary)" />
            </marker>
            <marker id="math-func-arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="var(--success)" />
            </marker>
            <marker id="math-func-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="var(--danger)" />
            </marker>
          </defs>

          {tab === 'dr' && (
            <g>
              {/* Top container: Function Machine */}
              <rect x="14" y="12" width="572" height="122" rx="18" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="34" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="var(--text)">
                เครื่องจักรฟังก์ชัน (Function Machine)
              </text>
              {/* Relation count badges top-right */}
              <rect x="336" y="20" width="236" height="24" rx="12" fill="rgba(79,110,247,0.14)" stroke="rgba(79,110,247,0.38)" />
              <text x="454" y="36" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--primary)">
                n(A×B) = n(A)·n(B) | จำนวน r = 2
                <tspan dy="-4" fontSize="8.5">n(A)·n(B)</tspan>
              </text>

              {/* Input Pill */}
              <rect x="34" y="60" width="118" height="52" rx="14" fill="rgba(14,165,233,0.14)" stroke="#0EA5E9" strokeWidth="1.5" />
              <text x="93" y="82" textAnchor="middle" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="var(--text)">
                ค่าเข้า x ∈ D
                <tspan dy="3" fontSize="9">f</tspan>
              </text>
              <text x="93" y="101" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fill="var(--text-sub)">
                จัด y ในเทอม x
              </text>

              {/* Arrow In */}
              <line x1="154" y1="86" x2="196" y2="86" stroke="var(--primary)" strokeWidth="2.5" markerEnd="url(#math-func-arr)" />

              {/* Center Machine */}
              <rect x="202" y="48" width="194" height="78" rx="16" fill="url(#math-func-hero-grad)" />
              <text x="299" y="72" textAnchor="middle" fontFamily={FONT_DISP} fontSize="14" fontWeight="700" fill="#ffffff">
                เครื่องแปลงกฎ y = f(x)
              </text>
              <text x="299" y="92" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fill="rgba(255,255,255,0.92)">
                x 1 ค่า → ให้ y เพียง 1 ค่าเท่านั้น
              </text>
              <rect x="216" y="100" width="166" height="19" rx="9.5" fill="rgba(255,255,255,0.22)" />
              <text x="299" y="113" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fontWeight="600" fill="#ffffff">
                f(ax+b)=... → แก้ ax+b=k ก่อน!
              </text>

              {/* Arrow Out */}
              <line x1="398" y1="86" x2="440" y2="86" stroke="var(--success)" strokeWidth="2.5" markerEnd="url(#math-func-arr-em)" />

              {/* Output Pill */}
              <rect x="446" y="60" width="122" height="52" rx="14" fill="rgba(16,185,129,0.14)" stroke="#10B981" strokeWidth="1.5" />
              <text x="507" y="82" textAnchor="middle" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="var(--text)">
                ผลลัพธ์ y ∈ R
                <tspan dy="3" fontSize="9">f</tspan>
              </text>
              <text x="507" y="101" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fill="var(--text-sub)">
                จัด x ในเทอม y
              </text>

              {/* Bottom Left: 4 Iron Rules + Rational Shortcut */}
              <rect x="14" y="146" width="292" height="152" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="168" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                4 เงื่อนไขเหล็กหาโดเมน &amp; เรนจ์
              </text>

              {[
                { x: 26, y: 179, badge: 'เศษส่วน', rule: 'A / B → B ≠ 0', c: 'rgba(244,63,94,0.14)', s: '#F43F5E' },
                { x: 164, y: 179, badge: 'รากคู่', rule: '√A ≥ 0, A ≥ 0', c: 'rgba(245,158,11,0.15)', s: '#F59E0B' },
                { x: 26, y: 215, badge: 'สัมบูรณ์', rule: '|A| ≥ 0 เสมอ', c: 'rgba(139,92,246,0.14)', s: '#8B5CF6' },
                { x: 164, y: 215, badge: 'กำลังสอง', rule: 'A² ≥ 0 เสมอ', c: 'rgba(14,165,233,0.14)', s: '#0EA5E9' },
              ].map((item) => (
                <g key={item.badge}>
                  <rect x={item.x} y={item.y} width="130" height="29" rx="9" fill={item.c} stroke={item.s} strokeOpacity="0.55" />
                  <text x={item.x + 65} y={item.y + 18.5} textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--text)">
                    {item.rule}
                  </text>
                </g>
              ))}

              {/* Rational shortcut card */}
              <rect x="26" y="252" width="268" height="38" rx="11" fill="rgba(79,110,247,0.14)" stroke="var(--primary)" strokeWidth="1.2" />
              <text x="160" y="268" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--primary)">
                y = (ax+b)/(cx+d)   (c ≠ 0, ad ≠ bc)
              </text>
              <text x="160" y="284" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--text)">
                D = ℝ − {'{'}−d/c{'}'}   |   R = ℝ − {'{'}a/c{'}'}
              </text>

              {/* Bottom Right: Mapping Types */}
              <rect x="318" y="146" width="268" height="152" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="334" y="168" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                ตรวจฟังก์ชันจากแผนภาพจับคู่
              </text>

              {/* Mini Box 1: Not a function */}
              <g transform="translate(328,180)">
                <rect width="78" height="106" rx="11" fill="rgba(244,63,94,0.10)" stroke="rgba(244,63,94,0.45)" />
                <text x="39" y="18" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--danger)">
                  ✗ ไม่ใช่ f
                </text>
                <ellipse cx="20" cy="54" rx="11" ry="26" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <ellipse cx="58" cy="54" rx="11" ry="26" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <circle cx="20" cy="50" r="3" fill="var(--danger)" />
                <circle cx="58" cy="40" r="3" fill="var(--text-sub)" />
                <circle cx="58" cy="64" r="3" fill="var(--text-sub)" />
                <line x1="23" y1="49" x2="54" y2="41" stroke="var(--danger)" strokeWidth="1.6" />
                <line x1="23" y1="51" x2="54" y2="63" stroke="var(--danger)" strokeWidth="1.6" />
                <text x="39" y="96" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                  x แตก 2 ค่า
                </text>
              </g>

              {/* Mini Box 2: Function (y repeats OK) */}
              <g transform="translate(413,180)">
                <rect width="78" height="106" rx="11" fill="rgba(14,165,233,0.10)" stroke="rgba(14,165,233,0.45)" />
                <text x="39" y="18" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="#0EA5E9">
                  ✓ ฟังก์ชัน
                </text>
                <ellipse cx="20" cy="54" rx="11" ry="26" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <ellipse cx="58" cy="54" rx="11" ry="26" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <circle cx="20" cy="41" r="3" fill="#0EA5E9" />
                <circle cx="20" cy="65" r="3" fill="#0EA5E9" />
                <circle cx="58" cy="53" r="3" fill="#0EA5E9" />
                <line x1="23" y1="42" x2="54" y2="52" stroke="#0EA5E9" strokeWidth="1.6" />
                <line x1="23" y1="64" x2="54" y2="54" stroke="#0EA5E9" strokeWidth="1.6" />
                <text x="39" y="96" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                  y ซ้ำได้
                </text>
              </g>

              {/* Mini Box 3: 1-1 & Onto */}
              <g transform="translate(498,180)">
                <rect width="78" height="106" rx="11" fill="rgba(16,185,129,0.11)" stroke="rgba(16,185,129,0.5)" />
                <text x="39" y="18" textAnchor="middle" fontFamily={FONT_DISP} fontSize="9.8" fontWeight="700" fill="var(--success)">
                  ✓ 1-1 &amp; ทั่วถึง
                </text>
                <ellipse cx="20" cy="54" rx="11" ry="26" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <ellipse cx="58" cy="54" rx="11" ry="26" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                <circle cx="20" cy="41" r="3" fill="var(--success)" />
                <circle cx="20" cy="65" r="3" fill="var(--success)" />
                <circle cx="58" cy="41" r="3" fill="var(--success)" />
                <circle cx="58" cy="65" r="3" fill="var(--success)" />
                <line x1="23" y1="41" x2="54" y2="41" stroke="var(--success)" strokeWidth="1.6" />
                <line x1="23" y1="65" x2="54" y2="65" stroke="var(--success)" strokeWidth="1.6" />
                <text x="39" y="96" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                  R<tspan dy="2" fontSize="8">f</tspan><tspan dy="-2"> = B</tspan>
                </text>
              </g>
            </g>
          )}

          {tab === 'graphs' && (
            <g>
              {/* Card 1: Vertical Line Test */}
              <rect x="14" y="12" width="184" height="186" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <rect x="26" y="22" width="160" height="22" rx="11" fill="rgba(244,63,94,0.14)" />
              <text x="106" y="37" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--danger)">
                Vertical Line Test (เส้นตั้ง)
              </text>
              {/* Axes */}
              <line x1="36" y1="108" x2="176" y2="108" stroke="var(--text-muted)" strokeWidth="1.1" />
              <line x1="106" y1="54" x2="106" y2="160" stroke="var(--text-muted)" strokeWidth="1.1" />
              <circle cx="106" cy="108" r="32" fill="rgba(79,110,247,0.10)" stroke="var(--primary)" strokeWidth="2.2" />
              {/* Vertical cutting line */}
              <line x1="124" y1="52" x2="124" y2="162" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="124" cy="81.5" r="4.5" fill="var(--danger)" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx="124" cy="134.5" r="4.5" fill="var(--danger)" stroke="#ffffff" strokeWidth="1.4" />
              <text x="146" y="79" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="var(--danger)">จุด 1</text>
              <text x="146" y="139" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="var(--danger)">จุด 2</text>
              <text x="106" y="176" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--text)">
                ตัด 2 จุด → ไม่ใช่ฟังก์ชัน
              </text>
              <text x="106" y="191" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                (ตัด ≤ 1 จุด จึงเป็นฟังก์ชัน)
              </text>

              {/* Card 2: Horizontal Line Test */}
              <rect x="208" y="12" width="184" height="186" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <rect x="220" y="22" width="160" height="22" rx="11" fill="rgba(245,158,11,0.16)" />
              <text x="300" y="37" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--warning)">
                Horizontal Line Test (นอน)
              </text>
              <line x1="230" y1="142" x2="370" y2="142" stroke="var(--text-muted)" strokeWidth="1.1" />
              <line x1="300" y1="54" x2="300" y2="158" stroke="var(--text-muted)" strokeWidth="1.1" />
              {/* Parabola y = x^2 */}
              <path d="M256,64 Q300,218 344,64" fill="none" stroke="var(--primary)" strokeWidth="2.4" strokeLinecap="round" />
              {/* Horizontal line */}
              <line x1="234" y1="98" x2="366" y2="98" stroke="var(--warning)" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="267.1" cy="98" r="4.5" fill="var(--warning)" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx="332.9" cy="98" r="4.5" fill="var(--warning)" stroke="#ffffff" strokeWidth="1.4" />
              <text x="243" y="92" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="var(--warning)">x₁</text>
              <text x="344" y="92" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="var(--warning)">x₂</text>
              <text x="300" y="176" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--text)">
                ตัด 2 จุด → ไม่เป็น 1-1
              </text>
              <text x="300" y="191" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                1-1: f(x₁)=f(x₂) ⇒ x₁=x₂
              </text>

              {/* Card 3: Vertex Parabola a>0 vs a<0 */}
              <rect x="402" y="12" width="184" height="186" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <rect x="414" y="22" width="160" height="22" rx="11" fill="rgba(16,185,129,0.14)" />
              <text x="494" y="37" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--success)">
                จุดยอดพาราโบลา V(h, k)
              </text>
              {/* Axis of symmetry */}
              <line x1="494" y1="54" x2="494" y2="146" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />
              {/* Upward (a>0) */}
              <path d="M446,66 Q494,158 542,66" fill="none" stroke="var(--success)" strokeWidth="2.3" strokeLinecap="round" />
              <circle cx="494" cy="112" r="4" fill="var(--success)" stroke="#ffffff" strokeWidth="1.2" />
              <text x="444" y="61" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="var(--success)">a&gt;0</text>
              {/* Downward (a<0) */}
              <path d="M446,136 Q494,48 542,136" fill="none" stroke="#8B5CF6" strokeWidth="2.1" strokeLinecap="round" strokeDasharray="4 2" />
              <circle cx="494" cy="92" r="4" fill="#8B5CF6" stroke="#ffffff" strokeWidth="1.2" />
              <text x="530" y="142" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="#8B5CF6">a&lt;0</text>
              <text x="494" y="162" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="var(--primary)">
                h = −b/(2a),  k = f(h)
              </text>
              <text x="494" y="177" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fill="var(--text)">
                a&gt;0 ต่ำสุด = k  •  a&lt;0 สูงสุด = k
              </text>
              <text x="494" y="191" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">
                f(x) = a(x−h)² + k
              </text>

              {/* Bottom Strip: 5 Basic Functions */}
              <text x="18" y="216" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--text)">
                กราฟฟังก์ชันพื้นฐาน 5 ชนิดที่ออกสอบบ่อย
              </text>
              {[
                { x: 14, name: 'คงตัว y=c', sub: 'ไม่ 1-1', range: 'R={c}', p: 'M14,22 L92,22', c: '#64748B' },
                { x: 130, name: 'เชิงเส้น', sub: 'เป็น 1-1', range: 'D=R=ℝ', p: 'M18,34 L88,10', c: 'var(--primary)' },
                { x: 246, name: 'กำลังสอง', sub: 'ไม่ 1-1', range: 'R=[k,∞)', p: 'M20,10 Q53,54 86,10', c: '#8B5CF6' },
                { x: 362, name: 'ค่าสัมบูรณ์', sub: 'ไม่ 1-1', range: 'R=[k,∞)', p: 'M20,12 L53,34 L86,12', c: 'var(--warning)' },
                { x: 478, name: 'รากที่สอง', sub: 'เป็น 1-1', range: 'D=[h,∞)', p: 'M18,34 Q36,12 88,10', c: 'var(--success)' },
              ].map((g) => (
                <g key={g.name} transform={`translate(${g.x}, 224)`}>
                  <rect width="108" height="74" rx="12" fill="var(--glass-soft-bg)" stroke="var(--border)" />
                  <line x1="12" y1="36" x2="96" y2="36" stroke="var(--border)" strokeWidth="1" />
                  <line x1="53" y1="6" x2="53" y2="40" stroke="var(--border)" strokeWidth="1" />
                  <path d={g.p} fill="none" stroke={g.c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="54" y="54" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="var(--text)">
                    {g.name}
                  </text>
                  <text x="54" y="68" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">
                    {g.range} • {g.sub}
                  </text>
                </g>
              ))}
            </g>
          )}

          {tab === 'comp' && (
            <g>
              {/* Left Column: Pipeline f∘g and inverse reversal */}
              <rect x="14" y="12" width="302" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="34" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                ฟังก์ชันประกอบ (f ∘ g)(x) = f(g(x))
              </text>
              <text x="30" y="50" fontFamily={FONT_THAI} fontSize="10.8" fill="var(--text-sub)">
                ทำตัวหลัง (g) ก่อน → ส่งผลลัพธ์เข้าตัวหน้า (f)
              </text>

              {/* Forward pipeline */}
              <rect x="26" y="66" width="44" height="36" rx="10" fill="rgba(14,165,233,0.14)" stroke="#0EA5E9" />
              <text x="48" y="89" textAnchor="middle" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="var(--text)">x</text>

              <line x1="72" y1="84" x2="90" y2="84" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#math-func-arr)" />

              <rect x="94" y="62" width="66" height="44" rx="12" fill="url(#math-func-em-grad)" />
              <text x="127" y="81" textAnchor="middle" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="#ffffff">g(x)</text>
              <text x="127" y="97" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="rgba(255,255,255,0.92)">ทำก่อน!</text>

              <line x1="162" y1="84" x2="180" y2="84" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#math-func-arr)" />

              <rect x="184" y="62" width="66" height="44" rx="12" fill="url(#math-func-hero-grad)" />
              <text x="217" y="81" textAnchor="middle" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="#ffffff">f(u)</text>
              <text x="217" y="97" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="rgba(255,255,255,0.92)">ทำหลัง</text>

              <line x1="252" y1="84" x2="266" y2="84" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#math-func-arr)" />
              <rect x="268" y="66" width="38" height="36" rx="10" fill="rgba(139,92,246,0.16)" stroke="#8B5CF6" />
              <text x="287" y="88" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--text)">f∘g</text>

              {/* Domain conditions */}
              <rect x="26" y="118" width="278" height="38" rx="10" fill="rgba(79,110,247,0.10)" stroke="rgba(79,110,247,0.32)" />
              <text x="165" y="134" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.8" fontWeight="600" fill="var(--text)">
                เกิดได้เมื่อ R<tspan dy="2" fontSize="8">g</tspan><tspan dy="-2"> ∩ D</tspan><tspan dy="2" fontSize="8">f</tspan><tspan dy="-2"> ≠ ∅  •  ทั่วไป f∘g ≠ g∘f</tspan>
              </text>
              <text x="165" y="149" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fill="var(--text-sub)">
                โดเมน f/g: (D<tspan dy="2" fontSize="8">f</tspan><tspan dy="-2">∩D</tspan><tspan dy="2" fontSize="8">g</tspan><tspan dy="-2">) − {'{'}x | g(x)=0{'}'}</tspan>
              </text>

              {/* Inverse Reversal Card */}
              <rect x="26" y="168" width="278" height="72" rx="13" fill="rgba(244,63,94,0.10)" stroke="rgba(244,63,94,0.45)" />
              <text x="165" y="187" textAnchor="middle" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--danger)">
                สลับลำดับ!  (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹
              </text>
              <text x="51" y="212" textAnchor="middle" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--text)">y</text>
              <line x1="60" y1="208" x2="80" y2="208" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#math-func-arr-rose)" />
              <rect x="85" y="196" width="56" height="24" rx="8" fill="url(#math-func-hero-grad)" />
              <text x="113" y="212" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="#ffffff">f⁻¹</text>
              <line x1="145" y1="208" x2="171" y2="208" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#math-func-arr-rose)" />
              <rect x="176" y="196" width="56" height="24" rx="8" fill="url(#math-func-em-grad)" />
              <text x="204" y="212" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="#ffffff">g⁻¹</text>
              <line x1="236" y1="208" x2="262" y2="208" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#math-func-arr-rose)" />
              <text x="275" y="212" textAnchor="middle" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--text)">x</text>
              <text x="165" y="233" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                ถอดรองเท้าก่อน (f⁻¹) แล้วค่อยถอดถุงเท้า (g⁻¹)
              </text>

              {/* Golden Inverse Trick */}
              <rect x="26" y="250" width="278" height="36" rx="11" fill="url(#math-func-rose-grad)" />
              <text x="165" y="272" textAnchor="middle" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="#ffffff">
                ทริคไว: f⁻¹(k) = a  ⇔  f(a) = k
              </text>

              {/* Right Column: Mirror across y = x */}
              <rect x="328" y="12" width="258" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="344" y="34" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                กราฟ f และ f⁻¹ สมมาตรข้าม y = x
              </text>

              {/* Grid */}
              {[0, 1, 2, 3, 4].map((n) => {
                const [gx] = mPt(n, 0);
                const [, gy] = mPt(0, n);
                return (
                  <g key={n}>
                    <line x1={gx} y1={mOy - 4.7 * mUnit} x2={gx} y2={mOy + 0.6 * mUnit} stroke="var(--border)" strokeWidth="1" />
                    <line x1={mOx - 0.8 * mUnit} y1={gy} x2={mOx + 4.9 * mUnit} y2={gy} stroke="var(--border)" strokeWidth="1" />
                  </g>
                );
              })}
              {/* Axes */}
              <line x1={mOx - 26} y1={mOy} x2={mOx + 162} y2={mOy} stroke="var(--text-muted)" strokeWidth="1.4" />
              <line x1={mOx} y1={mOy + 20} x2={mOx} y2={mOy - 166} stroke="var(--text-muted)" strokeWidth="1.4" />
              <text x={mOx + 164} y={mOy + 4} fontFamily={FONT_DISP} fontSize="11" fill="var(--text-sub)">X</text>
              <text x={mOx - 10} y={mOy - 164} fontFamily={FONT_DISP} fontSize="11" fill="var(--text-sub)">Y</text>

              {/* Mirror line y = x */}
              <line
                x1={mPt(-0.6, -0.6)[0]}
                y1={mPt(-0.6, -0.6)[1]}
                x2={mPt(4.8, 4.8)[0]}
                y2={mPt(4.8, 4.8)[1]}
                stroke="#8B5CF6"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />
              <text x={mPt(3.8, 4.3)[0]} y={mPt(3.8, 4.3)[1]} fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="#8B5CF6">
                y = x
              </text>

              {/* Perpendicular mirror connector between (2,4) and (4,2) */}
              <line
                x1={mPt(2, 4)[0]}
                y1={mPt(2, 4)[1]}
                x2={mPt(4, 2)[0]}
                y2={mPt(4, 2)[1]}
                stroke="var(--text-muted)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />

              {/* Curve f(x) = x^2 (x>=0) */}
              <path d={buildSmoothPath(fHalfPts)} fill="none" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
              {/* Curve f^-1(x) = sqrt(x) */}
              <path d={buildSmoothPath(fInvPts)} fill="none" stroke="var(--success)" strokeWidth="2.8" strokeLinecap="round" />

              {/* Points */}
              <circle cx={mPt(1, 1)[0]} cy={mPt(1, 1)[1]} r="4" fill="#8B5CF6" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={mPt(2, 4)[0]} cy={mPt(2, 4)[1]} r="4.5" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={mPt(4, 2)[0]} cy={mPt(4, 2)[1]} r="4.5" fill="var(--success)" stroke="#ffffff" strokeWidth="1.4" />

              <text x={mPt(2, 4)[0] - 28} y={mPt(2, 4)[1] - 8} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--primary)">
                (2,4) f(x)=x²
              </text>
              <text x={mPt(4, 2)[0] - 26} y={mPt(4, 2)[1] + 18} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--success)">
                (4,2) f⁻¹=√x
              </text>
              <text x={mPt(1, 1)[0] + 6} y={mPt(1, 1)[1] + 12} fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">
                (1,1)
              </text>

              {/* Swap pills bottom-right */}
              <rect x="342" y="262" width="230" height="26" rx="13" fill="rgba(16,185,129,0.14)" stroke="rgba(16,185,129,0.42)" />
              <text x="457" y="279" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--text)">
                D<tspan dy="2" fontSize="8">f⁻¹</tspan><tspan dy="-2"> = R</tspan><tspan dy="2" fontSize="8">f</tspan><tspan dy="-2">   •   R</tspan><tspan dy="2" fontSize="8">f⁻¹</tspan><tspan dy="-2"> = D</tspan><tspan dy="2" fontSize="8">f</tspan>
              </text>
            </g>
          )}
        </svg>
      </div>

      <InfographicCallouts chips={FUNC_CHIPS} />
    </div>
  );
}

/* =====================================================================
 * 2. MATH-EXPLOG: ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม
 * ===================================================================== */
const EXPLOG_TABS = [
  { id: 'exp', label: 'เอกซ์โพเนนเชียล' },
  { id: 'log', label: 'ลอการิทึม & y=x' },
  { id: 'gate', label: 'เงื่อนไขโดเมน' },
];

const EXPLOG_CHIPS = [
  { color: 'var(--success)', text: 'Exp ผ่าน (0,1) • Log ผ่าน (1,0)' },
  { color: 'var(--danger)', text: '0 < a < 1 ปลดฐานกลับเครื่องหมาย!' },
  { color: 'var(--primary)', text: 'หลัง log > 0 และฐาน > 0, ≠ 1' },
];

function MathExplogInfographic({ accent = '#4F6EF7' }) {
  const [tab, setTab] = useState('exp');

  // Tab 1: Exp graph (x in [-2.6, 2.6], y in [-0.7, 5.2])
  const eOx = 182;
  const eOy = 248;
  const eSx = 52;
  const eSy = 39;
  const ePt = (x, y) => [eOx + x * eSx, eOy - y * eSy];

  const expInc = [];
  const expDec = [];
  for (let i = 0; i <= 50; i += 1) {
    const x = -2.6 + (i / 50) * 4.95;
    const yInc = Math.pow(2, x);
    const yDec = Math.pow(0.5, x);
    if (yInc <= 5.1) expInc.push(ePt(x, yInc));
    if (yDec <= 5.1) expDec.push(ePt(x, yDec));
  }

  // Tab 2: Mirror Exp & Log across y = x (equal scale so 45 deg exact!)
  const lOx = 112;
  const lOy = 200;
  const lU = 33; // x in [-2.6, 6.2], y in [-2.5, 4.8]
  const lPt = (x, y) => [lOx + x * lU, lOy - y * lU];

  const mirrorExpPts = [];
  const mirrorLogIncPts = [];
  const mirrorLogDecPts = [];
  for (let i = 0; i <= 50; i += 1) {
    const x = -2.4 + (i / 50) * 4.65;
    const ye = Math.pow(2, x);
    if (ye <= 4.7) mirrorExpPts.push(lPt(x, ye));

    const xl = 0.16 + (i / 50) * 5.9;
    const yl = Math.log2(xl);
    if (yl >= -2.5 && yl <= 4.6) mirrorLogIncPts.push(lPt(xl, yl));
    const yld = -Math.log2(xl);
    if (yld >= -2.5 && yld <= 4.6) mirrorLogDecPts.push(lPt(xl, yld));
  }

  return (
    <div style={{ '--card-accent': accent }}>
      <InfographicHeader
        title="แผนภาพเอกซ์โพเนนเชียล & ลอการิทึม (ค31202)"
        subtitle="กราฟเพิ่ม-ลด a>1 vs 0<a<1 • สมมาตร y=x • เงื่อนไขโดเมน & สมบัติล็อก"
      />
      <InfographicTabs tabs={EXPLOG_TABS} active={tab} onSelect={setTab} />

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพกราฟเอกซ์โพเนนเชียล ลอการิทึม สมมาตรข้ามเส้น y=x และเงื่อนไขโดเมนหลัง log"
        >
          <defs>
            <linearGradient id="math-explog-grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4361EE" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <linearGradient id="math-explog-grad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="math-explog-grad3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F43F5E" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
            <marker id="math-explog-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="var(--text-muted)" />
            </marker>
            <marker id="math-explog-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="var(--primary)" />
            </marker>
          </defs>

          {tab === 'exp' && (
            <g>
              {/* Left Coordinate Card */}
              <rect x="14" y="12" width="336" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="34" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                กราฟฟังก์ชันเอกซ์โพเนนเชียล y = aˣ
              </text>

              {/* Grid */}
              {[-2, -1, 0, 1, 2].map((gx) => (
                <line key={`gx${gx}`} x1={ePt(gx, 0)[0]} y1="48" x2={ePt(gx, 0)[0]} y2="274" stroke="var(--border)" strokeWidth="1" />
              ))}
              {[1, 2, 3, 4].map((gy) => (
                <line key={`gy${gy}`} x1="34" y1={ePt(0, gy)[1]} x2="332" y2={ePt(0, gy)[1]} stroke="var(--border)" strokeWidth="1" />
              ))}

              {/* Asymptote y = 0 */}
              <line x1="30" y1={eOy} x2="334" y2={eOy} stroke="#F59E0B" strokeWidth="2.4" strokeDasharray="6 4" />
              <text x="330" y={eOy + 16} textAnchor="end" fontFamily={FONT_THAI} fontSize="10.5" fontWeight="600" fill="var(--warning)">
                เส้นกำกับ: แกน X (y = 0) • y &gt; 0 เสมอ
              </text>

              {/* Y axis */}
              <line x1={eOx} y1="274" x2={eOx} y2="46" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#math-explog-arr)" />
              <text x={eOx - 12} y="54" fontFamily={FONT_DISP} fontSize="11" fill="var(--text-sub)">Y</text>

              {/* Tick labels */}
              {[-2, -1, 1, 2].map((gx) => (
                <text key={`tx${gx}`} x={ePt(gx, 0)[0]} y={eOy + 14} textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-muted)">
                  {gx}
                </text>
              ))}
              {[2, 4].map((gy) => (
                <text key={`ty${gy}`} x={eOx - 10} y={ePt(0, gy)[1] + 4} textAnchor="end" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-muted)">
                  {gy}
                </text>
              ))}

              {/* Curves */}
              <path d={buildSmoothPath(expInc)} fill="none" stroke="var(--success)" strokeWidth="3" strokeLinecap="round" />
              <path d={buildSmoothPath(expDec)} fill="none" stroke="var(--danger)" strokeWidth="3" strokeLinecap="round" />

              {/* Anchor & sample points */}
              <circle cx={ePt(1, 2)[0]} cy={ePt(1, 2)[1]} r="4" fill="var(--success)" stroke="#ffffff" strokeWidth="1.3" />
              <circle cx={ePt(-1, 2)[0]} cy={ePt(-1, 2)[1]} r="4" fill="var(--danger)" stroke="#ffffff" strokeWidth="1.3" />
              <circle cx={ePt(0, 1)[0]} cy={ePt(0, 1)[1]} r="5.5" fill="var(--primary)" stroke="#ffffff" strokeWidth="2" />

              {/* Point labels */}
              <rect x={ePt(0, 1)[0] + 10} y={ePt(0, 1)[1] - 6} width="54" height="20" rx="10" fill="var(--primary)" />
              <text x={ePt(0, 1)[0] + 37} y={ePt(0, 1)[1] + 8} textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.8" fontWeight="700" fill="#ffffff">
                (0, 1)
              </text>

              <text x={ePt(1.3, 4.1)[0]} y={ePt(1.3, 4.1)[1]} fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--success)">
                a &gt; 1 (เพิ่ม)
              </text>
              <text x={ePt(1.3, 3.65)[0]} y={ePt(1.3, 3.65)[1]} fontFamily={FONT_THAI} fontSize="10.2" fill="var(--text-sub)">
                เช่น y = 2ˣ
              </text>

              <text x={ePt(-2.45, 4.1)[0]} y={ePt(-2.45, 4.1)[1]} fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--danger)">
                0 &lt; a &lt; 1 (ลด)
              </text>
              <text x={ePt(-2.45, 3.65)[0]} y={ePt(-2.45, 3.65)[1]} fontFamily={FONT_THAI} fontSize="10.2" fill="var(--text-sub)">
                เช่น y = (½)ˣ
              </text>

              <text x="182" y="288" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--text)">
                D = ℝ   •   R = (0, ∞)   •   เป็นฟังก์ชัน 1-1
              </text>

              {/* Right Panel */}
              <rect x="362" y="12" width="224" height="134" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="378" y="34" fontFamily={FONT_DISP} fontSize="12.2" fontWeight="700" fill="var(--text)">
                กฎปลดฐานสมการ-อสมการ
              </text>
              <rect x="374" y="44" width="200" height="26" rx="8" fill="rgba(79,110,247,0.12)" />
              <text x="474" y="61" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="var(--primary)">
                aᵐ = aⁿ  ⇔  m = n
              </text>
              <rect x="374" y="76" width="200" height="28" rx="8" fill="rgba(16,185,129,0.14)" stroke="rgba(16,185,129,0.4)" />
              <text x="474" y="94" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--text)">
                a &gt; 1:  aᵐ &gt; aⁿ ⇔ m &gt; n (เดิม)
              </text>
              <rect x="374" y="110" width="200" height="28" rx="8" fill="rgba(244,63,94,0.14)" stroke="rgba(244,63,94,0.45)" />
              <text x="474" y="128" textAnchor="middle" fontFamily={FONT_THAI} fontSize="11" fontWeight="600" fill="var(--danger)">
                0&lt;a&lt;1: aᵐ&gt;aⁿ ⇔ m&lt;n (กลับ!)
              </text>

              <rect x="362" y="156" width="224" height="142" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="378" y="178" fontFamily={FONT_DISP} fontSize="12.2" fontWeight="700" fill="var(--text)">
                สมบัติเลขยกกำลัง &amp; รากที่ n
              </text>
              {[
                'aᵐ · aⁿ = aᵐ⁺ⁿ   |   aᵐ / aⁿ = aᵐ⁻ⁿ',
                '(aᵐ)ⁿ = aᵐⁿ   |   a⁻ⁿ = 1/aⁿ   |   a⁰ = 1',
                'a^(m/n) = (ⁿ√a)ᵐ',
                'ⁿ√(xⁿ) = |x|  (เมื่อ n คู่)',
                'ⁿ√(xⁿ) = x   (เมื่อ n คี่)',
              ].map((line, idx) => (
                <text
                  key={line}
                  x="378"
                  y={202 + idx * 20}
                  fontFamily={FONT_THAI}
                  fontSize="11"
                  fontWeight={idx >= 3 ? '600' : '500'}
                  fill={idx === 3 ? 'var(--warning)' : 'var(--text)'}
                >
                  {line}
                </text>
              ))}
            </g>
          )}

          {tab === 'log' && (
            <g>
              {/* Left Mirror Graph */}
              <rect x="14" y="12" width="336" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="34" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                สมมาตร y = aˣ กับ y = logₐx ข้ามเส้น y = x
              </text>

              {/* Grid */}
              {[-2, -1, 0, 1, 2, 3, 4, 5].map((gx) => (
                <line key={`lgx${gx}`} x1={lPt(gx, 0)[0]} y1="48" x2={lPt(gx, 0)[0]} y2="278" stroke="var(--border)" strokeWidth="1" />
              ))}
              {[-2, -1, 0, 1, 2, 3, 4].map((gy) => (
                <line key={`lgy${gy}`} x1="26" y1={lPt(0, gy)[1]} x2="334" y2={lPt(0, gy)[1]} stroke="var(--border)" strokeWidth="1" />
              ))}

              {/* Asymptotes */}
              <line x1="26" y1={lOy} x2="334" y2={lOy} stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.65" />
              <line x1={lOx} y1="48" x2={lOx} y2="278" stroke="var(--success)" strokeWidth="1.8" strokeDasharray="5 4" />
              <text x={lOx + 5} y="274" fontFamily={FONT_THAI} fontSize="9.8" fontWeight="600" fill="var(--success)">
                เส้นกำกับ Log: x = 0
              </text>

              {/* Mirror line y = x */}
              <line
                x1={lPt(-2.2, -2.2)[0]}
                y1={lPt(-2.2, -2.2)[1]}
                x2={lPt(4.5, 4.5)[0]}
                y2={lPt(4.5, 4.5)[1]}
                stroke="#8B5CF6"
                strokeWidth="1.8"
                strokeDasharray="6 4"
              />
              <text x={lPt(3.8, 4.35)[0]} y={lPt(3.8, 4.35)[1]} fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="#8B5CF6">
                y = x
              </text>

              {/* Connector (0,1) <-> (1,0) */}
              <line
                x1={lPt(0, 1)[0]}
                y1={lPt(0, 1)[1]}
                x2={lPt(1, 0)[0]}
                y2={lPt(1, 0)[1]}
                stroke="var(--text-muted)"
                strokeWidth="1.3"
                strokeDasharray="2 2"
              />

              {/* Curves */}
              <path d={buildSmoothPath(mirrorExpPts)} fill="none" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
              <path d={buildSmoothPath(mirrorLogIncPts)} fill="none" stroke="var(--success)" strokeWidth="2.8" strokeLinecap="round" />
              <path d={buildSmoothPath(mirrorLogDecPts)} fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" strokeLinecap="round" />

              {/* Dots */}
              <circle cx={lPt(0, 1)[0]} cy={lPt(0, 1)[1]} r="4.8" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx={lPt(1, 0)[0]} cy={lPt(1, 0)[1]} r="4.8" fill="var(--success)" stroke="#ffffff" strokeWidth="1.5" />
              <text x={lPt(0, 1)[0] - 38} y={lPt(0, 1)[1] - 4} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--primary)">
                (0, 1)
              </text>
              <text x={lPt(1, 0)[0] + 6} y={lPt(1, 0)[1] - 8} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--success)">
                (1, 0)
              </text>

              {/* Labels for curves */}
              <text x={lPt(0.75, 4.15)[0]} y={lPt(0.75, 4.15)[1]} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--primary)">
                y = 2ˣ
              </text>
              <text x={lPt(3.8, 2.35)[0]} y={lPt(3.8, 2.35)[1]} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--success)">
                log₂x (a&gt;1)
              </text>
              <text x={lPt(4.15, -1.6)[0]} y={lPt(4.15, -1.6)[1]} fontFamily={FONT_DISP} fontSize="10.2" fontWeight="700" fill="var(--danger)">
                log_(½)x (ลด)
              </text>

              {/* Right Panel: Conversion + Compare + Laws */}
              <rect x="362" y="12" width="224" height="72" rx="16" fill="url(#math-explog-grad1)" />
              <text x="474" y="34" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.5" fontWeight="600" fill="rgba(255,255,255,0.9)">
                หัวใจการแปลงรูป (ฐาน a ดันข้ามฝั่ง)
              </text>
              <text x="474" y="60" textAnchor="middle" fontFamily={FONT_DISP} fontSize="15" fontWeight="700" fill="#ffffff">
                logₐ(x) = y  ⇔  x = aʸ
              </text>
              <text x="474" y="76" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="rgba(255,255,255,0.9)">
                x &gt; 0  •  a &gt; 0  •  a ≠ 1
              </text>

              {/* Compare mini-table */}
              <rect x="362" y="94" width="224" height="84" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              {[
                ['', 'y = aˣ', 'y = logₐx'],
                ['โดเมน', 'ℝ', '(0, ∞)'],
                ['เรนจ์', '(0, ∞)', 'ℝ'],
                ['จุดคงที่', '(0, 1)', '(1, 0)'],
              ].map((row, rIdx) => (
                <g key={rIdx} transform={`translate(370, ${102 + rIdx * 18})`}>
                  {rIdx === 0 && <rect width="208" height="17" rx="5" fill="rgba(79,110,247,0.12)" />}
                  <text x="8" y="12" fontFamily={FONT_THAI} fontSize="10.5" fontWeight={rIdx === 0 ? '700' : '600'} fill="var(--text-sub)">
                    {row[0]}
                  </text>
                  <text x="104" y="12" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill={rIdx === 0 ? 'var(--primary)' : 'var(--text)'}>
                    {row[1]}
                  </text>
                  <text x="172" y="12" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill={rIdx === 0 ? 'var(--success)' : 'var(--text)'}>
                    {row[2]}
                  </text>
                </g>
              ))}

              {/* Key log laws */}
              <rect x="362" y="188" width="224" height="110" rx="14" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="376" y="208" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--text)">
                สมบัติล็อกออกสอบบ่อย
              </text>
              {[
                'logₐ(MN) = logₐM + logₐN',
                'logₐ(M/N) = logₐM − logₐN',
                'log_(aⁿ)(Mᵏ) = (k/n)·logₐM',
                'a^(logₐM) = M  •  logₐb = 1/log_b(a)',
                'logₐb·log_b(c) = logₐc (ตัดโซ่)',
              ].map((law, i) => (
                <text key={law} x="376" y={226 + i * 16} fontFamily={FONT_THAI} fontSize="10.5" fontWeight="500" fill="var(--text)">
                  {law}
                </text>
              ))}
            </g>
          )}

          {tab === 'gate' && (
            <g>
              {/* Top title */}
              <text x="300" y="30" textAnchor="middle" fontFamily={FONT_DISP} fontSize="13.2" fontWeight="700" fill="var(--text)">
                ด่านคัดกรองเงื่อนไขโดเมนลอการิทึม (3 ขั้นห้ามพลาด!)
              </text>

              {/* Gate 1 */}
              <rect x="16" y="46" width="174" height="128" rx="16" fill="var(--glass-soft-bg)" stroke="var(--danger)" strokeWidth="1.5" />
              <rect x="28" y="56" width="150" height="24" rx="12" fill="url(#math-explog-grad3)" />
              <text x="103" y="72" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="#ffffff">
                ด่าน 1: หลัง log &gt; 0
              </text>
              <text x="103" y="102" textAnchor="middle" fontFamily={FONT_DISP} fontSize="16" fontWeight="700" fill="var(--danger)">
                x &gt; 0
              </text>
              <text x="103" y="122" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.8" fill="var(--text)">
                เช็กทุกพจน์ในโจทย์เดิม
              </text>
              <rect x="30" y="136" width="146" height="26" rx="8" fill="rgba(244,63,94,0.12)" />
              <text x="103" y="153" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fontWeight="600" fill="var(--danger)">
                ✗ ห้าม 0 และห้ามติดลบ!
              </text>

              <line x1="192" y1="110" x2="208" y2="110" stroke="var(--primary)" strokeWidth="2.2" markerEnd="url(#math-explog-arr-p)" />

              {/* Gate 2 */}
              <rect x="213" y="46" width="174" height="128" rx="16" fill="var(--glass-soft-bg)" stroke="var(--primary)" strokeWidth="1.5" />
              <rect x="225" y="56" width="150" height="24" rx="12" fill="url(#math-explog-grad1)" />
              <text x="300" y="72" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="#ffffff">
                ด่าน 2: ฐาน a &gt; 0, ≠ 1
              </text>
              <text x="300" y="102" textAnchor="middle" fontFamily={FONT_DISP} fontSize="15" fontWeight="700" fill="var(--primary)">
                a ∈ (0,1) ∪ (1,∞)
              </text>
              <text x="300" y="122" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.8" fill="var(--text)">
                ดูช่วงฐานก่อนปลดล็อก
              </text>
              <rect x="227" y="136" width="146" height="26" rx="8" fill="rgba(79,110,247,0.12)" />
              <text x="300" y="153" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fontWeight="600" fill="var(--primary)">
                รวมพจน์ → ปลดฐาน/ล็อก
              </text>

              <line x1="389" y1="110" x2="405" y2="110" stroke="var(--primary)" strokeWidth="2.2" markerEnd="url(#math-explog-arr-p)" />

              {/* Gate 3 */}
              <rect x="410" y="46" width="174" height="128" rx="16" fill="var(--glass-soft-bg)" stroke="var(--success)" strokeWidth="1.5" />
              <rect x="422" y="56" width="150" height="24" rx="12" fill="url(#math-explog-grad2)" />
              <text x="497" y="72" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="#ffffff">
                ด่าน 3: นำมา ∩ กัน!
              </text>
              <text x="497" y="102" textAnchor="middle" fontFamily={FONT_DISP} fontSize="14.5" fontWeight="700" fill="var(--success)">
                (คำตอบ) ∩ (ด่าน 1)
              </text>
              <text x="497" y="122" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.8" fill="var(--text)">
                คัดเฉพาะคำตอบที่ผ่านจริง
              </text>
              <rect x="424" y="136" width="146" height="26" rx="8" fill="rgba(16,185,129,0.12)" />
              <text x="497" y="153" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fontWeight="600" fill="var(--success)">
                ✓ ได้เซตคำตอบสุดท้าย
              </text>

              {/* Bottom Left: Base Number Line */}
              <rect x="16" y="188" width="308" height="110" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="32" y="210" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--text)">
                เส้นจำนวนแบ่งโซนฐาน a (อสมการล็อก)
              </text>
              {/* Number line */}
              <line x1="36" y1="242" x2="306" y2="242" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#math-explog-arr)" />
              {/* Blocked zone <=0 */}
              <line x1="36" y1="242" x2="100" y2="242" stroke="var(--text-muted)" strokeWidth="5" strokeOpacity="0.35" />
              {/* Zone (0,1) */}
              <line x1="100" y1="242" x2="194" y2="242" stroke="var(--danger)" strokeWidth="5" />
              {/* Zone (1,inf) */}
              <line x1="194" y1="242" x2="296" y2="242" stroke="var(--success)" strokeWidth="5" />
              {/* Open circles at 0 and 1 */}
              <circle cx="100" cy="242" r="5.5" fill="var(--bg-elev)" stroke="var(--danger)" strokeWidth="2.2" />
              <circle cx="194" cy="242" r="5.5" fill="var(--bg-elev)" stroke="var(--primary)" strokeWidth="2.2" />
              <text x="100" y="261" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="var(--text)">0</text>
              <text x="194" y="261" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="var(--text)">1</text>
              <text x="68" y="231" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-muted)">ห้ามใช้</text>
              <text x="147" y="231" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fontWeight="700" fill="var(--danger)">กลับเครื่องหมาย!</text>
              <text x="247" y="231" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fontWeight="700" fill="var(--success)">เครื่องหมายเดิม</text>
              <text x="147" y="280" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">0 &lt; M &lt; N</text>
              <text x="247" y="280" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">M &gt; N &gt; 0</text>

              {/* Bottom Right: Common Log */}
              <rect x="336" y="188" width="248" height="110" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="352" y="210" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--text)">
                ลอการิทึมสามัญ (ฐาน 10)
              </text>
              <rect x="348" y="220" width="224" height="24" rx="8" fill="rgba(139,92,246,0.14)" />
              <text x="460" y="236" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="#8B5CF6">
                N = M×10ⁿ ⇒ log N = n + log M
              </text>
              <text x="352" y="261" fontFamily={FONT_THAI} fontSize="10.5" fill="var(--text)">
                • 1 ≤ M &lt; 10  (แมนทิสซา ∈ [0, 1))
              </text>
              <text x="352" y="277" fontFamily={FONT_THAI} fontSize="10.5" fontWeight="600" fill="var(--success)">
                • จำนวนหลักของ N = n + 1
              </text>
              <text x="352" y="292" fontFamily={FONT_THAI} fontSize="9.6" fill="var(--text-sub)">
                log2≈0.3010 • log3≈0.4771 • log5≈0.6990
              </text>
            </g>
          )}
        </svg>
      </div>

      <InfographicCallouts chips={EXPLOG_CHIPS} />
    </div>
  );
}

/* =====================================================================
 * 3. MATH-GEO: เรขาคณิตวิเคราะห์และเส้นตรง
 * ===================================================================== */
const GEO_TABS = [
  { id: 'dist', label: 'ระยะทาง & จุดแบ่ง' },
  { id: 'slope', label: 'ความชัน m 4 แบบ' },
  { id: 'perp', label: 'ขนาน-ตั้งฉาก & d⊥' },
];

const GEO_CHIPS = [
  { color: 'var(--primary)', text: 'm = (y₂−y₁)/(x₂−x₁) = −A/B' },
  { color: 'var(--success)', text: 'ขนาน m₁=m₂ • ตั้งฉาก m₁m₂=−1' },
  { color: '#8B5CF6', text: 'd⊥ = |Ax₁+By₁+C| / √(A²+B²)' },
];

function MathGeoInfographic({ accent = '#4F6EF7' }) {
  const [tab, setTab] = useState('dist');

  // Tab 1 coordinate helper: A(1,1) -> B(5,4), 3-4-5 triangle!
  const gOx = 52;
  const gOy = 252;
  const gS = 42;
  const gPt = (x, y) => [gOx + x * gS, gOy - y * gS];
  const pA = gPt(1, 1);
  const pB = gPt(5, 4);
  const pC = gPt(5, 1);
  const pM = gPt(3, 2.5);
  const pP = gPt(7 / 3, 2); // 1:2 division

  return (
    <div style={{ '--card-accent': accent }}>
      <InfographicHeader
        title="แผนภาพเรขาคณิตวิเคราะห์ & เส้นตรง (ค31202)"
        subtitle="ระยะทาง-จุดแบ่ง m:n • ความชัน m 4 แบบ • เส้นขนาน-ตั้งฉาก & ระยะ d⊥"
      />
      <InfographicTabs tabs={GEO_TABS} active={tab} onSelect={setTab} />

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพเรขาคณิตวิเคราะห์ ระยะทาง จุดแบ่งอัตราส่วน ความชัน 4 แบบ เส้นขนาน เส้นตั้งฉาก และระยะห่างจุดถึงเส้นตรง"
        >
          <defs>
            <linearGradient id="math-geo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4361EE" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <marker id="math-geo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="var(--text-muted)" />
            </marker>
            <marker id="math-geo-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="var(--primary)" />
            </marker>
          </defs>

          {tab === 'dist' && (
            <g>
              {/* Left Coordinate Plane */}
              <rect x="14" y="12" width="314" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="34" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                สามเหลี่ยมระยะทาง 3-4-5 &amp; จุดแบ่ง P
              </text>

              {/* Grid */}
              {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                <line key={`vx${n}`} x1={gPt(n, 0)[0]} y1="48" x2={gPt(n, 0)[0]} y2="262" stroke="var(--border)" strokeWidth="1" />
              ))}
              {[0, 1, 2, 3, 4].map((n) => (
                <line key={`hy${n}`} x1="40" y1={gPt(0, n)[1]} x2="312" y2={gPt(0, n)[1]} stroke="var(--border)" strokeWidth="1" />
              ))}

              {/* Axes */}
              <line x1="36" y1={gOy} x2="312" y2={gOy} stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#math-geo-arr)" />
              <line x1={gOx} y1="268" x2={gOx} y2="48" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#math-geo-arr)" />
              <text x="314" y={gOy + 4} fontFamily={FONT_DISP} fontSize="11" fill="var(--text-sub)">X</text>
              <text x={gOx - 12} y="54" fontFamily={FONT_DISP} fontSize="11" fill="var(--text-sub)">Y</text>

              {/* Right Triangle Shading */}
              <polygon points={`${pA[0]},${pA[1]} ${pC[0]},${pC[1]} ${pB[0]},${pB[1]}`} fill="rgba(79,110,247,0.10)" />
              {/* Legs */}
              <line x1={pA[0]} y1={pA[1]} x2={pC[0]} y2={pC[1]} stroke="#0EA5E9" strokeWidth="2.2" strokeDasharray="5 3" />
              <line x1={pC[0]} y1={pC[1]} x2={pB[0]} y2={pB[1]} stroke="#8B5CF6" strokeWidth="2.2" strokeDasharray="5 3" />
              {/* Right angle mark */}
              <rect x={pC[0] - 11} y={pC[1] - 11} width="11" height="11" fill="none" stroke="var(--text-sub)" strokeWidth="1.3" />

              {/* Hypotenuse */}
              <line x1={pA[0]} y1={pA[1]} x2={pB[0]} y2={pB[1]} stroke="var(--primary)" strokeWidth="3.2" strokeLinecap="round" />

              {/* Segment labels */}
              <text x={(pA[0] + pC[0]) / 2} y={pC[1] + 18} textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="#0EA5E9">
                Δx = x₂ − x₁ = 4
              </text>
              <text x={pC[0] + 6} y={(pC[1] + pB[1]) / 2 + 4} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="#8B5CF6">
                Δy=3
              </text>

              {/* Distance Pill */}
              <rect x="132" y="100" width="76" height="22" rx="11" fill="var(--primary)" />
              <text x="170" y="115" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="#ffffff">
                d = 5
              </text>

              {/* Ratio tags m : n */}
              <text x={(pA[0] + pP[0]) / 2 - 12} y={(pA[1] + pP[1]) / 2 - 4} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--warning)">
                m=1
              </text>
              <text x={(pP[0] + pB[0]) / 2 + 4} y={(pP[1] + pB[1]) / 2 + 16} fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--success)">
                n=2
              </text>

              {/* Points */}
              <circle cx={pA[0]} cy={pA[1]} r="5" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.6" />
              <circle cx={pB[0]} cy={pB[1]} r="5" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.6" />
              <circle cx={pP[0]} cy={pP[1]} r="4.8" fill="var(--warning)" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={pM[0]} cy={pM[1]} r="4.5" fill="var(--success)" stroke="#ffffff" strokeWidth="1.4" />

              <text x={pA[0] - 4} y={pA[1] + 20} textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--text)">
                A(x₁,y₁)
              </text>
              <text x={pB[0]} y={pB[1] - 11} textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--text)">
                B(x₂,y₂)
              </text>
              <text x={pP[0] - 14} y={pP[1] - 10} fontFamily={FONT_DISP} fontSize="10" fontWeight="700" fill="var(--warning)">
                P
              </text>
              <text x={pM[0] - 14} y={pM[1] - 10} fontFamily={FONT_DISP} fontSize="10" fontWeight="700" fill="var(--success)">
                M
              </text>

              <text x="171" y="286" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.5" fill="var(--text-sub)">
                เลขพีทาโกรัสฮิต: 3-4-5 • 5-12-13 • 8-15-17 • 7-24-25
              </text>

              {/* Right Column Formula Cards */}
              <g transform="translate(340, 12)">
                <rect width="246" height="62" rx="14" fill="var(--glass-soft-bg)" stroke="var(--primary)" strokeOpacity="0.45" />
                <text x="14" y="22" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--primary)">
                  1. ระยะห่างระหว่าง 2 จุด
                </text>
                <text x="14" y="45" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                  d = √((x₂ − x₁)² + (y₂ − y₁)²)
                </text>
              </g>

              <g transform="translate(340, 84)">
                <rect width="246" height="62" rx="14" fill="var(--glass-soft-bg)" stroke="var(--success)" strokeOpacity="0.45" />
                <text x="14" y="22" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--success)">
                  2. จุดกึ่งกลาง (Midpoint M)
                </text>
                <text x="14" y="45" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                  M = ((x₁+x₂)/2, (y₁+y₂)/2)
                </text>
              </g>

              <g transform="translate(340, 156)">
                <rect width="246" height="72" rx="14" fill="rgba(245,158,11,0.12)" stroke="var(--warning)" strokeOpacity="0.55" />
                <text x="14" y="22" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--warning)">
                  3. จุดแบ่งอัตราส่วน m : n (คูณไขว้!)
                </text>
                <text x="14" y="44" fontFamily={FONT_DISP} fontSize="11.8" fontWeight="700" fill="var(--text)">
                  ((nx₁ + mx₂)/(m+n), (ny₁ + my₂)/(m+n))
                </text>
                <text x="14" y="61" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                  n คูณจุดแรก (x₁,y₁) • m คูณจุดหลัง (x₂,y₂)
                </text>
              </g>

              <g transform="translate(340, 238)">
                <rect width="246" height="60" rx="14" fill="var(--glass-soft-bg)" stroke="#8B5CF6" strokeOpacity="0.45" />
                <text x="14" y="22" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="#8B5CF6">
                  4. สี่เหลี่ยมด้านขนาน ABCD (เรียงรอบรูป)
                </text>
                <text x="14" y="45" fontFamily={FONT_DISP} fontSize="13.5" fontWeight="700" fill="var(--text)">
                  A + C = B + D
                </text>
                <polygon points="184,48 202,24 232,24 214,48" fill="rgba(139,92,246,0.15)" stroke="#8B5CF6" strokeWidth="1.6" />
                <circle cx="184" cy="48" r="2.5" fill="#8B5CF6" />
                <circle cx="232" cy="24" r="2.5" fill="#8B5CF6" />
                <line x1="184" y1="48" x2="232" y2="24" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="2 2" />
              </g>
            </g>
          )}

          {tab === 'slope' && (
            <g>
              {/* 2x2 Grid of 4 Slope Types */}
              {[
                {
                  x: 14, y: 12, title: 'm > 0  (เอียงขึ้น)', sub: '0° < θ < 90°  •  Δy/Δx > 0',
                  c: 'var(--success)', bg: 'rgba(16,185,129,0.10)',
                  l: [42, 82, 224, 24], angle: true, type: 'pos',
                },
                {
                  x: 306, y: 12, title: 'm < 0  (เอียงลง)', sub: '90° < θ < 180°  •  Δy/Δx < 0',
                  c: 'var(--danger)', bg: 'rgba(244,63,94,0.10)',
                  l: [42, 24, 224, 82], angle: false, type: 'neg',
                },
                {
                  x: 14, y: 118, title: 'm = 0  (แนวนอน)', sub: 'ขนานแกน X  •  y = k  (A = 0)',
                  c: '#0EA5E9', bg: 'rgba(14,165,233,0.10)',
                  l: [36, 52, 244, 52], angle: false, type: 'zero',
                },
                {
                  x: 306, y: 118, title: 'm หาค่าไม่ได้ (แนวตั้ง)', sub: 'ขนานแกน Y  •  x = h  (Δx = 0)',
                  c: 'var(--warning)', bg: 'rgba(245,158,11,0.10)',
                  l: [140, 22, 140, 76], angle: false, type: 'undef',
                },
              ].map((card) => (
                <g key={card.type} transform={`translate(${card.x}, ${card.y})`}>
                  <rect width="280" height="98" rx="15" fill="var(--glass-soft-bg)" stroke={card.c} strokeOpacity="0.48" />
                  {/* Mini axes */}
                  <line x1="24" y1="68" x2="256" y2="68" stroke="var(--text-muted)" strokeWidth="1" />
                  <line x1="140" y1="16" x2="140" y2="88" stroke="var(--text-muted)" strokeWidth="1" />
                  <line x1={card.l[0]} y1={card.l[1]} x2={card.l[2]} y2={card.l[3]} stroke={card.c} strokeWidth="3.2" strokeLinecap="round" />
                  {card.type === 'pos' && (
                    <path d="M105.9,68 A20,20 0 0,0 104.9,61.9" fill="none" stroke="var(--success)" strokeWidth="1.6" />
                  )}
                  <rect x="14" y="10" width="142" height="22" rx="11" fill={card.bg} />
                  <text x="24" y="25" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill={card.c}>
                    {card.title}
                  </text>
                  <text x="140" y="90" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fontWeight="600" fill="var(--text-sub)">
                    {card.sub}
                  </text>
                </g>
              ))}

              {/* Bottom Strip: 4 Equation Forms */}
              <rect x="14" y="226" width="572" height="72" rx="15" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="247" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--text)">
                สมการเส้นตรงครบ 4 รูปแบบ  •  A, B, C ร่วมเส้นตรง: m_AB = m_BC
              </text>
              {[
                { x: 24, w: 132, tag: 'จุด-ความชัน', f: 'y − y₁ = m(x − x₁)' },
                { x: 164, w: 120, tag: 'ชัน-ตัด Y', f: 'y = mx + c' },
                { x: 292, w: 124, tag: 'ตัดแกน X, Y', f: 'x/a + y/b = 1' },
                { x: 424, w: 152, tag: 'รูปทั่วไป (B≠0)', f: 'Ax+By+C=0 → m=−A/B' },
              ].map((eq) => (
                <g key={eq.tag} transform={`translate(${eq.x}, 256)`}>
                  <rect width={eq.w} height="34" rx="10" fill="rgba(79,110,247,0.11)" stroke="rgba(79,110,247,0.32)" />
                  <text x={eq.w / 2} y="14" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.6" fontWeight="600" fill="var(--text-sub)">
                    {eq.tag}
                  </text>
                  <text x={eq.w / 2} y="27.5" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.2" fontWeight="700" fill="var(--primary)">
                    {eq.f}
                  </text>
                </g>
              ))}
            </g>
          )}

          {tab === 'perp' && (
            <g>
              {/* Left Top: Parallel */}
              <rect x="14" y="12" width="276" height="98" rx="16" fill="var(--glass-soft-bg)" stroke="var(--primary)" strokeOpacity="0.45" />
              <text x="30" y="34" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--primary)">
                เส้นขนานกัน (L₁ ∥ L₂)
              </text>
              <line x1="34" y1="74" x2="132" y2="42" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="34" y1="92" x2="132" y2="60" stroke="#0EA5E9" strokeWidth="2.8" strokeLinecap="round" />
              <text x="150" y="54" fontFamily={FONT_DISP} fontSize="14" fontWeight="700" fill="var(--text)">
                m₁ = m₂
              </text>
              <text x="150" y="74" fontFamily={FONT_THAI} fontSize="10.5" fontWeight="600" fill="var(--primary)">
                Ax + By + C′ = 0
              </text>
              <text x="150" y="90" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                (คงหน้าเดิม เปลี่ยนแค่ C′)
              </text>

              {/* Left Bottom: Perpendicular */}
              <rect x="14" y="120" width="276" height="102" rx="16" fill="var(--glass-soft-bg)" stroke="var(--success)" strokeOpacity="0.48" />
              <text x="30" y="142" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--success)">
                เส้นตั้งฉากกัน (L₁ ⊥ L₂)
              </text>
              <line x1="40" y1="204" x2="122" y2="152" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="56" y1="152" x2="108" y2="208" stroke="var(--success)" strokeWidth="2.8" strokeLinecap="round" />
              {/* right angle indicator rotated approx */}
              <path d="M84,170 L90,176 L83,183" fill="none" stroke="var(--text)" strokeWidth="1.5" />
              <text x="146" y="164" fontFamily={FONT_DISP} fontSize="14" fontWeight="700" fill="var(--text)">
                m₁ · m₂ = −1
              </text>
              <text x="146" y="184" fontFamily={FONT_THAI} fontSize="10.5" fontWeight="600" fill="var(--success)">
                Bx − Ay + C′ = 0
              </text>
              <text x="146" y="200" fontFamily={FONT_THAI} fontSize="10" fill="var(--text-sub)">
                (สลับ A, B + เปลี่ยนกลาง!)
              </text>

              {/* Right: Distance point-to-line & parallel lines */}
              <rect x="302" y="12" width="284" height="210" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="318" y="34" fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--text)">
                ระยะห่าง d⊥ จุดถึงเส้นตรง &amp; เส้นขนาน
              </text>

              {/* Line 1: Ax+By+C=0 */}
              <line x1="322" y1="114" x2="558" y2="67" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
              {/* Parallel Line 2 */}
              <line x1="327" y1="141" x2="563" y2="94" stroke="#0EA5E9" strokeWidth="2.2" strokeDasharray="6 4" strokeLinecap="round" />
              {/* Point P */}
              <circle cx="396" cy="52" r="5" fill="#8B5CF6" stroke="#ffffff" strokeWidth="1.6" />
              <text x="407" y="55" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="#8B5CF6">
                P(x₁, y₁)
              </text>
              {/* Perpendicular d drop */}
              <line x1="396" y1="52" x2="405" y2="97.5" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="4 2" />
              <path d="M403.4,89.6 L411.3,88.1 L412.9,95.9" fill="none" stroke="var(--danger)" strokeWidth="1.5" />
              <text x="374" y="80" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--danger)">
                d⊥
              </text>
              {/* Parallel distance */}
              <line x1="496.2" y1="79.4" x2="501.7" y2="106.9" stroke="var(--success)" strokeWidth="2.2" markerStart="url(#math-geo-arr)" markerEnd="url(#math-geo-arr)" />
              <text x="510" y="96" fontFamily={FONT_DISP} fontSize="10.5" fontWeight="700" fill="var(--success)">
                d∥
              </text>

              {/* Formulas */}
              <rect x="316" y="148" width="256" height="30" rx="9" fill="rgba(244,63,94,0.12)" />
              <text x="444" y="167" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--text)">
                d⊥ = |Ax₁ + By₁ + C| / √(A² + B²)
              </text>
              <rect x="316" y="184" width="256" height="30" rx="9" fill="rgba(16,185,129,0.12)" />
              <text x="444" y="203" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--text)">
                d∥ = |C₁ − C₂| / √(A² + B²)
              </text>

              {/* Bottom Strip: Applications */}
              <rect x="14" y="232" width="572" height="66" rx="15" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="253" fontFamily={FONT_DISP} fontSize="11.8" fontWeight="700" fill="var(--text)">
                เช็กก่อนแทนสูตร d &amp; การประยุกต์ออกสอบบ่อย
              </text>
              {[
                { x: 24, w: 184, t: 'จัดฝั่งขวา = 0 และปรับ A, B เท่ากันก่อน!' },
                { x: 216, w: 174, t: 'วงกลมสัมผัสเส้น: r = d(C, เส้น)' },
                { x: 398, w: 176, t: 'พื้นที่ △ABC = ½ · AB · d(C, AB)' },
              ].map((tip) => (
                <g key={tip.t} transform={`translate(${tip.x}, 262)`}>
                  <rect width={tip.w} height="26" rx="13" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.34)" />
                  <text x={tip.w / 2} y="17" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fontWeight="600" fill="var(--text)">
                    {tip.t}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>

      <InfographicCallouts chips={GEO_CHIPS} />
    </div>
  );
}

/* =====================================================================
 * 4. MATH-CONIC: ภาคตัดกรวย (Conic Sections)
 * ===================================================================== */
const CONIC_TABS = [
  { id: 'cp', label: 'วงกลม & พาราโบลา' },
  { id: 'ellipse', label: 'วงรี (a²=b²+c²)' },
  { id: 'hyp', label: 'ไฮเพอร์โบลา & จำแนก' },
];

const CONIC_CHIPS = [
  { color: '#0EA5E9', text: 'วงรี: a ใหญ่สุด (c²=a²−b²)' },
  { color: 'var(--danger)', text: 'ไฮเพอร์: c ใหญ่สุด (c²=a²+b²)' },
  { color: 'var(--warning)', text: 'A=0 หรือ C=0 เพียงตัวเดียว = พาราโบลา' },
];

function MathConicInfographic({ accent = '#4F6EF7' }) {
  const [tab, setTab] = useState('cp');

  // Exact Ellipse geometry (Tab 2)
  const elCx = 198;
  const elCy = 152;
  const elA = 126;
  const elB = 78;
  const elC = Math.sqrt(elA * elA - elB * elB); // ~98.95

  // Sample point P on ellipse (angle = 52 deg)
  const pAng = -0.92;
  const elPx = elCx + elA * Math.cos(pAng);
  const elPy = elCy + elB * Math.sin(pAng);

  // Exact Hyperbola geometry (Tab 3)
  const hyCx = 180;
  const hyCy = 122;
  const hyA = 54;
  const hyB = 42;
  const hyC = Math.sqrt(hyA * hyA + hyB * hyB); // ~68.41

  const hyRightPts = [];
  const hyLeftPts = [];
  for (let i = -24; i <= 24; i += 1) {
    const t = (i / 24) * 1.48;
    const dx = hyA * Math.cosh(t);
    const dy = hyB * Math.sinh(t);
    if (dy >= -92 && dy <= 92 && dx <= 152) {
      hyRightPts.push([hyCx + dx, hyCy - dy]);
      hyLeftPts.push([hyCx - dx, hyCy - dy]);
    }
  }

  // Parabola curve (Tab 1) vertex (442, 148), c=34 => x^2 = 4*34*y
  const pbVx = 442;
  const pbVy = 150;
  const pbC = 32;
  const pbPts = [];
  for (let i = -30; i <= 30; i += 1) {
    const dx = (i / 30) * 96;
    const dy = (dx * dx) / (4 * pbC);
    if (dy <= 86) pbPts.push([pbVx + dx, pbVy - dy]);
  }

  return (
    <div style={{ '--card-accent': accent }}>
      <InfographicHeader
        title="แผนภาพภาคตัดกรวย 4 ชนิด (ค31202)"
        subtitle="วงกลม • พาราโบลา • วงรี (a²=b²+c²) • ไฮเพอร์โบลา & เกณฑ์จำแนก A, C"
      />
      <InfographicTabs tabs={CONIC_TABS} active={tab} onSelect={setTab} />

      <div className="infographic-canvas">
        <svg
          className="infographic-svg"
          viewBox="0 0 600 310"
          role="img"
          aria-label="แผนภาพภาคตัดกรวยทั้ง 4 ชนิด วงกลม พาราโบลา วงรี ไฮเพอร์โบลา เส้นกำกับ และการจำแนกด้วย A และ C"
        >
          <defs>
            <linearGradient id="math-conic-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4361EE" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="math-conic-em" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <marker id="math-conic-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {tab === 'cp' && (
            <g>
              {/* Left: Circle */}
              <rect x="14" y="12" width="276" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="34" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="var(--primary)">
                วงกลม (Circle)  •  e = 0
              </text>

              {/* Axes */}
              <line x1="36" y1="126" x2="262" y2="126" stroke="var(--text-muted)" strokeWidth="1.1" />
              <line x1="146" y1="48" x2="146" y2="196" stroke="var(--text-muted)" strokeWidth="1.1" />

              {/* Circle */}
              <circle cx="146" cy="122" r="56" fill="rgba(79,110,247,0.12)" stroke="var(--primary)" strokeWidth="2.8" />
              {/* Tangent line touching top-right at (185.6, 82.4) */}
              <line x1="148" y1="44.8" x2="234" y2="130.8" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
              {/* Radius to tangent point (angle -45 deg) */}
              <line x1="146" y1="122" x2={146 + 56 * Math.cos(-Math.PI / 4)} y2={122 + 56 * Math.sin(-Math.PI / 4)} stroke="var(--success)" strokeWidth="2.4" />
              <path d="M180.6,87.3 L185.6,92.3 L190.5,87.3" fill="none" stroke="var(--success)" strokeWidth="1.4" />
              <circle cx={146 + 56 * Math.cos(-Math.PI / 4)} cy={122 + 56 * Math.sin(-Math.PI / 4)} r="4" fill="var(--danger)" stroke="#ffffff" strokeWidth="1.2" />
              <circle cx="146" cy="122" r="4.5" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.4" />

              <text x="116" y="138" fontFamily={FONT_DISP} fontSize="10.8" fontWeight="700" fill="var(--primary)">C(h,k)</text>
              <text x="160" y="99" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--success)">r</text>
              <text x="220" y="94" fontFamily={FONT_THAI} fontSize="10" fontWeight="600" fill="var(--danger)">เส้นสัมผัส</text>

              {/* Circle Formulas */}
              <rect x="26" y="198" width="252" height="88" rx="12" fill="rgba(79,110,247,0.09)" stroke="rgba(79,110,247,0.28)" />
              <text x="152" y="217" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.5" fontWeight="700" fill="var(--primary)">
                (x − h)² + (y − k)² = r²
              </text>
              <text x="152" y="235" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.5" fill="var(--text)">
                รูปทั่วไป: x² + y² + Dx + Ey + F = 0
              </text>
              <text x="152" y="252" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.5" fontWeight="600" fill="var(--text)">
                C(−D/2, −E/2)  •  r = ½√(D²+E²−4F)
              </text>
              <text x="152" y="271" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">
                สัมผัสเส้น: r = d(C,เส้น) • แตะ X: r=|k|, แตะ Y: r=|h|
              </text>

              {/* Right: Parabola */}
              <rect x="302" y="12" width="284" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="318" y="34" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="var(--success)">
                พาราโบลา (Parabola)  •  e = 1
              </text>

              {/* Axis of symmetry */}
              <line x1={pbVx} y1="54" x2={pbVx} y2="196" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
              {/* Directrix y = k - c */}
              <line x1="330" y1={pbVy + pbC} x2="554" y2={pbVy + pbC} stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="6 4" />
              <text x="556" y={pbVy + pbC - 5} textAnchor="end" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="var(--danger)">
                ไดเรกตริกซ์ y = k − c
              </text>

              {/* Latus Rectum chord at focus y = k - c (upward in SVG is minus!) */}
              <line x1={pbVx - 2 * pbC} y1={pbVy - pbC} x2={pbVx + 2 * pbC} y2={pbVy - pbC} stroke="var(--warning)" strokeWidth="2.6" />
              <text x={pbVx + 2 * pbC + 5} y={pbVy - pbC + 4} fontFamily={FONT_DISP} fontSize="10.2" fontWeight="700" fill="var(--warning)">
                LR=|4c|
              </text>

              {/* Parabola Curve */}
              <path d={buildSmoothPath(pbPts)} fill="none" stroke="var(--success)" strokeWidth="3" strokeLinecap="round" />

              {/* Vertex & Focus */}
              <circle cx={pbVx} cy={pbVy} r="4.8" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={pbVx} cy={pbVy - pbC} r="4.8" fill="var(--warning)" stroke="#ffffff" strokeWidth="1.4" />
              <text x={pbVx + 8} y={pbVy + 14} fontFamily={FONT_DISP} fontSize="10.2" fontWeight="700" fill="var(--primary)">V(h,k)</text>
              <text x={pbVx + 7} y={pbVy - pbC - 6} fontFamily={FONT_DISP} fontSize="10.2" fontWeight="700" fill="var(--warning)">F(h,k+c)</text>

              {/* |c| brace text */}
              <text x={pbVx - 10} y={pbVy - pbC / 2 + 4} textAnchor="end" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="var(--text-sub)">|c|</text>
              <text x={pbVx - 10} y={pbVy + pbC / 2 + 4} textAnchor="end" fontFamily={FONT_THAI} fontSize="10" fontWeight="700" fill="var(--text-sub)">|c|</text>

              {/* Parabola Formulas */}
              <rect x="314" y="198" width="260" height="88" rx="12" fill="rgba(16,185,129,0.10)" stroke="rgba(16,185,129,0.32)" />
              <text x="444" y="217" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--success)">
                (x−h)² = 4c(y−k)  →  หงาย(c&gt;0) / คว่ำ(c&lt;0)
              </text>
              <text x="444" y="236" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--text)">
                (y−k)² = 4c(x−h)  →  ขวา(c&gt;0) / ซ้าย(c&lt;0)
              </text>
              <text x="444" y="256" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.4" fontWeight="600" fill="var(--text)">
                เลตัสเรกตัม = |4c|  •  V อยู่กลาง F กับไดเรกตริกซ์
              </text>
              <text x="444" y="273" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">
                ทริค: ดูตัวแปรกำลังหนึ่งเป็นตัวชี้แกนเปิด!
              </text>
            </g>
          )}

          {tab === 'ellipse' && (
            <g>
              {/* Left Main Ellipse Atlas */}
              <rect x="14" y="12" width="376" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="30" y="34" fontFamily={FONT_DISP} fontSize="13" fontWeight="700" fill="var(--text)">
                วงรีแนวนอน (a² ใต้ x)  •  a² = b² + c²
              </text>

              {/* Axes */}
              <line x1="36" y1={elCy} x2="366" y2={elCy} stroke="var(--text-muted)" strokeWidth="1.2" />
              <line x1={elCx} y1="50" x2={elCx} y2="254" stroke="var(--text-muted)" strokeWidth="1.2" />

              {/* Ellipse shape */}
              <ellipse cx={elCx} cy={elCy} rx={elA} ry={elB} fill="rgba(14,165,233,0.12)" stroke="#0EA5E9" strokeWidth="3" />

              {/* PF1 + PF2 = 2a lines */}
              <line x1={elCx - elC} y1={elCy} x2={elPx} y2={elPy} stroke="#8B5CF6" strokeWidth="1.6" strokeDasharray="4 3" />
              <line x1={elCx + elC} y1={elCy} x2={elPx} y2={elPy} stroke="#8B5CF6" strokeWidth="1.6" strokeDasharray="4 3" />
              <circle cx={elPx} cy={elPy} r="4.5" fill="#8B5CF6" stroke="#ffffff" strokeWidth="1.3" />
              <text x={elPx + 8} y={elPy - 6} fontFamily={FONT_DISP} fontSize="10.2" fontWeight="700" fill="#8B5CF6">
                P (PF₁+PF₂=2a)
              </text>

              {/* Highlighted Pythagorean Triangle: C -> F2 -> B_top */}
              <polygon
                points={`${elCx},${elCy} ${elCx + elC},${elCy} ${elCx},${elCy - elB}`}
                fill="rgba(245,158,11,0.16)"
                stroke="none"
              />
              <line x1={elCx} y1={elCy} x2={elCx} y2={elCy - elB} stroke="var(--success)" strokeWidth="2.5" />
              <line x1={elCx} y1={elCy} x2={elCx + elC} y2={elCy} stroke="var(--danger)" strokeWidth="2.5" />
              <line x1={elCx} y1={elCy - elB} x2={elCx + elC} y2={elCy} stroke="var(--warning)" strokeWidth="2.6" />
              <rect x={elCx} y={elCy - 10} width="10" height="10" fill="none" stroke="var(--text)" strokeWidth="1.2" />

              {/* Labels on triangle */}
              <text x={elCx - 12} y={elCy - elB / 2 + 4} textAnchor="end" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--success)">b</text>
              <text x={elCx + elC / 2} y={elCy + 16} textAnchor="middle" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--danger)">c</text>
              <text x={elCx + elC / 2 + 6} y={elCy - elB / 2 - 4} fontFamily={FONT_DISP} fontSize="12.5" fontWeight="700" fill="var(--warning)">a</text>

              {/* Major/Minor axis braces */}
              <line x1={elCx - elA} y1="256" x2={elCx + elA} y2="256" stroke="#0EA5E9" strokeWidth="1.8" markerStart="url(#math-conic-arr)" markerEnd="url(#math-conic-arr)" />
              <text x={elCx} y="274" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="#0EA5E9">
                แกนเอก = 2a   |   ระยะโฟกัส = 2c
              </text>

              {/* Vertices & Foci Dots */}
              <circle cx={elCx - elA} cy={elCy} r="4.5" fill="#0EA5E9" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={elCx + elA} cy={elCy} r="4.5" fill="#0EA5E9" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={elCx - elC} cy={elCy} r="4.5" fill="var(--danger)" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={elCx + elC} cy={elCy} r="4.5" fill="var(--danger)" stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={elCx} cy={elCy - elB} r="4" fill="var(--success)" stroke="#ffffff" strokeWidth="1.3" />
              <circle cx={elCx} cy={elCy} r="3.5" fill="var(--text)" />

              <text x={elCx - elA - 2} y={elCy - 9} textAnchor="middle" fontFamily={FONT_DISP} fontSize="10" fontWeight="700" fill="#0EA5E9">V₁</text>
              <text x={elCx + elA + 2} y={elCy - 9} textAnchor="middle" fontFamily={FONT_DISP} fontSize="10" fontWeight="700" fill="#0EA5E9">V₂</text>
              <text x={elCx - elC} y={elCy + 17} textAnchor="middle" fontFamily={FONT_DISP} fontSize="10" fontWeight="700" fill="var(--danger)">F₁</text>
              <text x={elCx + elC} y={elCy + 17} textAnchor="middle" fontFamily={FONT_DISP} fontSize="10" fontWeight="700" fill="var(--danger)">F₂</text>
              <text x={elCx - 12} y={elCy + 15} textAnchor="end" fontFamily={FONT_DISP} fontSize="10" fontWeight="700" fill="var(--text-sub)">C</text>

              {/* Right Panel Formulas */}
              <rect x="402" y="12" width="184" height="286" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <rect x="414" y="24" width="160" height="44" rx="12" fill="url(#math-conic-em)" />
              <text x="494" y="42" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fontWeight="600" fill="rgba(255,255,255,0.92)">
                จำคู่ตรงข้าม (a &gt; b &gt; 0)
              </text>
              <text x="494" y="59" textAnchor="middle" fontFamily={FONT_DISP} fontSize="13.5" fontWeight="700" fill="#ffffff">
                c² = a² − b²
              </text>

              <g transform="translate(414, 78)">
                <rect width="160" height="44" rx="10" fill="rgba(14,165,233,0.12)" stroke="rgba(14,165,233,0.35)" />
                <text x="80" y="16" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fontWeight="600" fill="#0EA5E9">แนวนอน (a² ใต้ x)</text>
                <text x="80" y="34" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.4" fontWeight="700" fill="var(--text)">
                  (x−h)²/a² + (y−k)²/b² = 1
                </text>
              </g>
              <g transform="translate(414, 130)">
                <rect width="160" height="44" rx="10" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.35)" />
                <text x="80" y="16" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fontWeight="600" fill="var(--success)">แนวตั้ง (a² ใต้ y)</text>
                <text x="80" y="34" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.4" fontWeight="700" fill="var(--text)">
                  (x−h)²/b² + (y−k)²/a² = 1
                </text>
              </g>

              {[
                { label: 'แกนเอก / แกนโท', val: '2a  /  2b' },
                { label: 'ระยะโฟกัส', val: '2c  (a ใหญ่สุด!)' },
                { label: 'เลตัสเรกตัม (LR)', val: '2b² / a' },
                { label: 'ความเยื้องศูนย์กลาง', val: 'e = c/a  (0 < e < 1)' },
              ].map((row, idx) => (
                <g key={row.label} transform={`translate(414, ${186 + idx * 26})`}>
                  <text x="4" y="10" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">{row.label}</text>
                  <text x="4" y="22" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="var(--text)">{row.val}</text>
                </g>
              ))}
            </g>
          )}

          {tab === 'hyp' && (
            <g>
              {/* Top Left: Hyperbola Visual */}
              <rect x="14" y="12" width="332" height="214" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="28" y="32" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="var(--text)">
                ไฮเพอร์โบลาแนวนอน &amp; เส้นกำกับ (c² = a²+b²)
              </text>

              {/* Axes */}
              <line x1="28" y1={hyCy} x2="332" y2={hyCy} stroke="var(--text-muted)" strokeWidth="1.1" />
              <line x1={hyCx} y1="40" x2={hyCx} y2="210" stroke="var(--text-muted)" strokeWidth="1.1" />

              {/* Asymptotes y - k = +/-(b/a)(x - h) */}
              <line
                x1={hyCx - 120}
                y1={hyCy + 120 * (hyB / hyA)}
                x2={hyCx + 120}
                y2={hyCy - 120 * (hyB / hyA)}
                stroke="var(--warning)"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />
              <line
                x1={hyCx - 120}
                y1={hyCy - 120 * (hyB / hyA)}
                x2={hyCx + 120}
                y2={hyCy + 120 * (hyB / hyA)}
                stroke="var(--warning)"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />

              {/* Central Auxiliary Box 2a x 2b */}
              <rect
                x={hyCx - hyA}
                y={hyCy - hyB}
                width={2 * hyA}
                height={2 * hyB}
                fill="rgba(245,158,11,0.08)"
                stroke="var(--text-muted)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />

              {/* Hyperbola Branches */}
              <path d={buildSmoothPath(hyRightPts)} fill="none" stroke="var(--danger)" strokeWidth="3" strokeLinecap="round" />
              <path d={buildSmoothPath(hyLeftPts)} fill="none" stroke="var(--danger)" strokeWidth="3" strokeLinecap="round" />

              {/* Pythagorean triangle C -> V2 -> corner */}
              <line x1={hyCx} y1={hyCy} x2={hyCx + hyA} y2={hyCy} stroke="var(--primary)" strokeWidth="2.4" />
              <line x1={hyCx + hyA} y1={hyCy} x2={hyCx + hyA} y2={hyCy - hyB} stroke="var(--success)" strokeWidth="2.4" />
              <line x1={hyCx} y1={hyCy} x2={hyCx + hyA} y2={hyCy - hyB} stroke="#8B5CF6" strokeWidth="2.2" />

              <text x={hyCx + hyA / 2} y={hyCy + 14} textAnchor="middle" fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="var(--primary)">a</text>
              <text x={hyCx + hyA + 8} y={hyCy - hyB / 2 + 4} fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="var(--success)">b</text>
              <text x={hyCx + 24} y={hyCy - 24} fontFamily={FONT_DISP} fontSize="11" fontWeight="700" fill="#8B5CF6">c</text>

              {/* Vertices & Foci */}
              <circle cx={hyCx - hyA} cy={hyCy} r="4" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.3" />
              <circle cx={hyCx + hyA} cy={hyCy} r="4" fill="var(--primary)" stroke="#ffffff" strokeWidth="1.3" />
              <circle cx={hyCx - hyC} cy={hyCy} r="4.5" fill="var(--danger)" stroke="#ffffff" strokeWidth="1.3" />
              <circle cx={hyCx + hyC} cy={hyCy} r="4.5" fill="var(--danger)" stroke="#ffffff" strokeWidth="1.3" />
              <text x={hyCx - hyA + 2} y={hyCy + 15} fontFamily={FONT_DISP} fontSize="9.8" fontWeight="700" fill="var(--primary)">V₁</text>
              <text x={hyCx + hyC + 6} y={hyCy + 16} fontFamily={FONT_DISP} fontSize="9.8" fontWeight="700" fill="var(--danger)">F₂</text>
              <text x={hyCx - hyC - 16} y={hyCy + 16} fontFamily={FONT_DISP} fontSize="9.8" fontWeight="700" fill="var(--danger)">F₁</text>

              {/* Top Right: Hyperbola Rules */}
              <rect x="356" y="12" width="230" height="214" rx="16" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <rect x="368" y="22" width="206" height="36" rx="11" fill="url(#math-conic-grad)" />
              <text x="471" y="38" textAnchor="middle" fontFamily={FONT_DISP} fontSize="12" fontWeight="700" fill="#ffffff">
                c² = a² + b²  (c ใหญ่สุด!)
              </text>
              <text x="471" y="52" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.6" fill="rgba(255,255,255,0.92)">
                e = c/a &gt; 1  •  LR = 2b² / a
              </text>

              <rect x="368" y="66" width="206" height="44" rx="10" fill="rgba(244,63,94,0.10)" stroke="rgba(244,63,94,0.32)" />
              <text x="471" y="83" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.4" fontWeight="700" fill="var(--danger)">
                (x−h)²/a² − (y−k)²/b² = 1  (ซ้าย-ขวา)
              </text>
              <text x="471" y="101" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text)">
                เส้นกำกับ: y − k = ±(b/a)(x − h)
              </text>

              <rect x="368" y="116" width="206" height="44" rx="10" fill="rgba(139,92,246,0.10)" stroke="rgba(139,92,246,0.32)" />
              <text x="471" y="133" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.4" fontWeight="700" fill="#8B5CF6">
                (y−k)²/a² − (x−h)²/b² = 1  (บน-ล่าง)
              </text>
              <text x="471" y="151" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10" fill="var(--text)">
                เส้นกำกับ: y − k = ±(a/b)(x − h)
              </text>

              <rect x="368" y="168" width="206" height="46" rx="10" fill="rgba(245,158,11,0.14)" stroke="rgba(245,158,11,0.45)" />
              <text x="471" y="186" textAnchor="middle" fontFamily={FONT_THAI} fontSize="10.2" fontWeight="700" fill="var(--warning)">
                ระวัง! a² = ส่วนพจน์ "บวก" เสมอ
              </text>
              <text x="471" y="203" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.8" fill="var(--text-sub)">
                ทริคเส้นกำกับ: เปลี่ยน "= 1" เป็น "= 0"
              </text>

              {/* Bottom Strip: Classify Ax^2 + Cy^2 + Dx + Ey + F = 0 */}
              <rect x="14" y="236" width="572" height="62" rx="15" fill="var(--glass-soft-bg)" stroke="var(--border)" />
              <text x="300" y="253" textAnchor="middle" fontFamily={FONT_DISP} fontSize="11.2" fontWeight="700" fill="var(--text)">
                จำแนกภาคตัดกรวยใน 3 วิ:  Ax² + Cy² + Dx + Ey + F = 0
              </text>
              {[
                { x: 24, w: 114, name: 'วงกลม', cond: 'A = C (≠ 0)', e: 'e = 0', c: 'var(--primary)', bg: 'rgba(79,110,247,0.13)' },
                { x: 146, w: 176, name: 'พาราโบลา', cond: 'A = 0 หรือ C = 0 เพียงตัวเดียว', e: 'e = 1', c: 'var(--success)', bg: 'rgba(16,185,129,0.13)' },
                { x: 330, w: 126, name: 'วงรี', cond: 'A·C > 0, A ≠ C', e: '0 < e < 1', c: '#0EA5E9', bg: 'rgba(14,165,233,0.13)' },
                { x: 464, w: 112, name: 'ไฮเพอร์โบลา', cond: 'A·C < 0', e: 'e > 1', c: 'var(--danger)', bg: 'rgba(244,63,94,0.13)' },
              ].map((b) => (
                <g key={b.name} transform={`translate(${b.x}, 259)`}>
                  <rect width={b.w} height="32" rx="9" fill={b.bg} stroke={b.c} strokeOpacity="0.48" />
                  <text x={b.w / 2} y="13.5" textAnchor="middle" fontFamily={FONT_DISP} fontSize="10.2" fontWeight="700" fill={b.c}>
                    {b.name} ({b.e})
                  </text>
                  <text x={b.w / 2} y="26.5" textAnchor="middle" fontFamily={FONT_THAI} fontSize="9.5" fontWeight="600" fill="var(--text)">
                    {b.cond}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>

      <InfographicCallouts chips={CONIC_CHIPS} />
    </div>
  );
}

export const MATH_ADD_INFOGRAPHICS = {
  'math-func': MathFuncInfographic,
  'math-explog': MathExplogInfographic,
  'math-geo': MathGeoInfographic,
  'math-conic': MathConicInfographic,
};
