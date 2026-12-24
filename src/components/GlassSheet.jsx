import React from 'react';
import { Droplets, X, Sparkles, Zap } from 'lucide-react';

const PRESETS = [
  { label: 'ทึบ', val: 0 },
  { label: 'นุ่มนวล', val: 40 },
  { label: 'Liquid', val: 70 },
  { label: 'คริสตัล', val: 100 },
];

const BACKDROPS = [
  {
    id: 'aurora',
    label: 'Aurora',
    grad: 'linear-gradient(135deg, #6384ff, #c072ff, #38cef5)',
  },
  {
    id: 'rose',
    label: 'Rose',
    grad: 'linear-gradient(135deg, #f472b6, #c084fc, #fb923c)',
  },
  {
    id: 'mint',
    label: 'Mint',
    grad: 'linear-gradient(135deg, #10b981, #0ea5e9, #6366f1)',
  },
  {
    id: 'royal',
    label: 'Royal',
    grad: 'linear-gradient(135deg, #6366f1, #eab308, #8b5cf6)',
  },
];

export function applyGlassVariables(
  glassLevel = 70,
  theme = 'light',
  backdropTheme = 'aurora',
  liteMode = false
) {
  const root = document.documentElement;
  const clamped = Math.max(0, Math.min(100, Number(glassLevel) || 0));
  const t = clamped / 100;
  const isDark = theme === 'dark';

  // Cap floating-bar blur at 16px max for silky 60-120fps mobile GPU scrolling
  const barBlurPx = liteMode || t === 0 ? 0 : Math.round(8 + t * 8);
  const satPct = liteMode ? 100 : Math.round(100 + t * 115);

  if (!isDark) {
    const hi = (0.98 - t * 0.72).toFixed(3);
    const mid = (0.96 - t * 0.84).toFixed(3);
    const lo = (0.96 - t * 0.89).toFixed(3);
    const barA = liteMode ? (0.95 - t * 0.14).toFixed(3) : (0.94 - t * 0.48).toFixed(3);
    const soft = (0.90 - t * 0.76).toFixed(3);
    const borderA = (0.12 + t * 0.76).toFixed(3);
    const rimTop = (0.30 + t * 0.68).toFixed(3);
    const heroAlpha = (1.0 - t * 0.44).toFixed(3);

    root.style.setProperty('--glass-bg-hi', `rgba(255, 255, 255, ${hi})`);
    root.style.setProperty('--glass-bg-mid', `rgba(255, 255, 255, ${mid})`);
    root.style.setProperty('--glass-bg-lo', `rgba(255, 255, 255, ${lo})`);
    root.style.setProperty('--glass-bar-bg', `rgba(255, 255, 255, ${barA})`);
    root.style.setProperty('--glass-soft-bg', `rgba(255, 255, 255, ${soft})`);
    root.style.setProperty(
      '--glass-border',
      t < 0.08 ? 'rgba(27, 34, 52, 0.09)' : `rgba(255, 255, 255, ${borderA})`
    );
    root.style.setProperty('--glass-rim-top', `rgba(255, 255, 255, ${rimTop})`);
    root.style.setProperty('--glass-rim-bot', `rgba(115, 145, 225, ${(0.08 + t * 0.22).toFixed(3)})`);
    root.style.setProperty('--hero-glass-a', heroAlpha);
  } else {
    const isSolid = t < 0.06;
    const hi = (0.34 - t * 0.20).toFixed(3);
    const mid = (0.18 - t * 0.14).toFixed(3);
    const lo = (0.22 - t * 0.15).toFixed(3);
    const barA = liteMode ? (0.94 - t * 0.12).toFixed(3) : (0.90 - t * 0.46).toFixed(3);
    const soft = isSolid ? 0.24 : (0.16 - t * 0.10).toFixed(3);
    const borderA = (0.10 + t * 0.26).toFixed(3);
    const rimTop = (0.12 + t * 0.38).toFixed(3);
    const heroAlpha = (1.0 - t * 0.56).toFixed(3);

    if (isSolid) {
      root.style.setProperty('--glass-bg-hi', 'rgba(26, 32, 48, 0.98)');
      root.style.setProperty('--glass-bg-mid', 'rgba(24, 30, 46, 0.97)');
      root.style.setProperty('--glass-bg-lo', 'rgba(22, 28, 44, 0.96)');
      root.style.setProperty('--glass-bar-bg', 'rgba(19, 25, 40, 0.96)');
    } else {
      root.style.setProperty('--glass-bg-hi', `rgba(255, 255, 255, ${hi})`);
      root.style.setProperty('--glass-bg-mid', `rgba(255, 255, 255, ${mid})`);
      root.style.setProperty('--glass-bg-lo', `rgba(190, 215, 255, ${lo})`);
      root.style.setProperty('--glass-bar-bg', `rgba(20, 28, 48, ${barA})`);
    }
    root.style.setProperty('--glass-soft-bg', `rgba(255, 255, 255, ${soft})`);
    root.style.setProperty('--glass-border', `rgba(255, 255, 255, ${borderA})`);
    root.style.setProperty('--glass-rim-top', `rgba(255, 255, 255, ${rimTop})`);
    root.style.setProperty('--glass-rim-bot', `rgba(255, 255, 255, ${(0.04 + t * 0.10).toFixed(3)})`);
    root.style.setProperty('--hero-glass-a', heroAlpha);
  }

  root.style.setProperty('--glass-bar-blur', `${barBlurPx}px`);
  root.style.setProperty('--glass-sat', `${satPct}%`);
  root.setAttribute('data-backdrop', backdropTheme || 'aurora');
  root.setAttribute('data-lite', liteMode ? 'true' : 'false');
}

export default function GlassSheet({
  glassLevel,
  backdropTheme,
  liteMode,
  onChangeGlass,
  onChangeBackdrop,
  onToggleLite,
  onClose,
}) {
  const levelLabel =
    glassLevel === 0
      ? 'โหมดทึบ (ปิดกระจก)'
      : glassLevel < 50
      ? 'กระจกฝ้านุ่มนวล'
      : glassLevel < 85
      ? 'Liquid Glass (แนะนำ)'
      : 'ใสคริสตัลจัดเต็ม';

  return (
    <div className="glass-sheet-backdrop no-print" onClick={onClose}>
      <div className="glass-sheet" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 14,
                background: 'linear-gradient(135deg, #4f6ef7, #a855f7)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 16px rgba(79, 110, 247, 0.3)',
              }}
            >
              <Droplets size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
                ปรับแต่ง Liquid Glass
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-sub)' }}>
                เลือกความใสและโทนแสงแบบเรียลไทม์
              </div>
            </div>
          </div>
          <button className="icon-btn" style={{ width: 36, height: 36 }} onClick={onClose} aria-label="ปิด">
            <X size={18} />
          </button>
        </div>

        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-sub)' }}>
          ระดับความใสแบบด่วน
        </div>
        <div className="glass-preset-grid">
          {PRESETS.map((p) => {
            const active = Math.abs(glassLevel - p.val) <= 5;
            return (
              <button
                key={p.label}
                className={`glass-preset-btn ${active ? 'active' : ''}`}
                onClick={() => onChangeGlass(p.val)}
              >
                <div>{p.label}</div>
                <div style={{ fontSize: '0.68rem', opacity: 0.82 }}>{p.val}%</div>
              </button>
            );
          })}
        </div>

        <div className="slider-group" style={{ marginBottom: 16 }}>
          <div className="slider-label-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Sparkles size={14} color="var(--primary)" /> {levelLabel}
            </span>
            <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{glassLevel}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={glassLevel}
            onChange={(e) => onChangeGlass(+e.target.value)}
            className="range-input"
            aria-label="ระดับความใส Liquid Glass"
          />
        </div>

        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-sub)' }}>
          โทนแสงพื้นหลังสะท้อนกระจก
        </div>
        <div className="backdrop-swatch-row">
          {BACKDROPS.map((b) => (
            <button
              key={b.id}
              className={`backdrop-swatch ${backdropTheme === b.id ? 'active' : ''}`}
              onClick={() => onChangeBackdrop(b.id)}
            >
              <span className="swatch-dot" style={{ background: b.grad }} />
              <span>{b.label}</span>
            </button>
          ))}
        </div>

        <div className="lite-toggle-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <Zap size={18} color="var(--success)" />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>โหมดลื่นพิเศษ (Lite Glass)</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-sub)' }}>
                ปิดเบลอบนแถบลอยสำหรับมือถือรุ่นเก่า
              </div>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={liteMode}
            className={`toggle-pill ${liteMode ? 'on' : ''}`}
            onClick={onToggleLite}
            aria-label="เปิด-ปิดโหมดลื่นพิเศษ"
          >
            <span className="toggle-knob" />
          </button>
        </div>
      </div>
    </div>
  );
}
