import React from 'react';

const SHORT_LABELS = {
  'math-basic': 'คณิตพฐ.',
  'math-add': 'คณิตเพิ่ม',
  'bio-basic': 'วิทย์ชีวฯ',
  physics: 'ฟิสิกส์',
  chemistry: 'เคมี',
  biology: 'ชีวะ',
  english: 'ENG',
  thai: 'ไทย',
  social: 'สังคม',
};

// Evenly distributed positions around the outer elliptical orbit (percentages inside .hero-orbit-stage)
const ORBIT_SLOTS = [
  { left: '50%', top: '10%', rot: '-3deg', delay: '0s' },
  { left: '81%', top: '26%', rot: '4deg', delay: '0.5s' },
  { left: '83%', top: '49%', rot: '-3deg', delay: '1.0s' },
  { left: '80%', top: '72%', rot: '4deg', delay: '1.5s' },
  { left: '64%', top: '90%', rot: '-2deg', delay: '2.0s' },
  { left: '36%', top: '90%', rot: '2deg', delay: '0.8s' },
  { left: '18%', top: '72%', rot: '-4deg', delay: '1.3s' },
  { left: '16%', top: '49%', rot: '3deg', delay: '1.8s' },
  { left: '19%', top: '26%', rot: '-4deg', delay: '0.3s' },
];

export default function HeroOrbitSvg({ subjects = [], onSelectSubject }) {
  const totalTopics = subjects.reduce((sum, s) => sum + (s.topics?.length || 0), 0);

  return (
    <div className="hero-orbit-stage" aria-label="แผนผังวงโคจร 9 วิชาหลัก">
      <svg
        className="hero-orbit-rings"
        viewBox="0 0 360 280"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="heroOrbitGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.42)" />
            <stop offset="55%" stopColor="rgba(167,139,250,0.18)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        <ellipse cx="180" cy="140" rx="145" ry="112" fill="url(#heroOrbitGlow)" />
        <ellipse
          cx="180"
          cy="140"
          rx="138"
          ry="104"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="1.4"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="180"
          cy="140"
          rx="86"
          ry="64"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <circle cx="180" cy="140" r="54" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.46)" strokeWidth="1.4" />
        {/* Tiny orbit nodes */}
        <circle cx="42" cy="140" r="3" fill="rgba(255,255,255,0.65)" />
        <circle cx="318" cy="140" r="3" fill="rgba(255,255,255,0.65)" />
        <circle cx="180" cy="36" r="2.5" fill="rgba(253,224,71,0.85)" />
        <circle cx="180" cy="244" r="2.5" fill="rgba(110,231,183,0.85)" />
      </svg>

      {/* Center Frosted Core Emblem */}
      <div className="hero-orbit-core" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path
            d="M5 9.5C5 8.1 6.1 7 7.5 7H14c1.1 0 2 .9 2 2v16c-.6-.7-1.4-1-2.5-1H7.5C6.1 24 5 22.9 5 21.5V9.5Z"
            fill="rgba(255,255,255,0.88)"
          />
          <path
            d="M27 9.5C27 8.1 25.9 7 24.5 7H18c-1.1 0-2 .9-2 2v16c.6-.7 1.4-1 2.5-1h6c1.4 0 2.5-1.1 2.5-2.5V9.5Z"
            fill="rgba(255,255,255,0.68)"
          />
          <path
            d="M16 3l1.1 2.6L20 6.7l-2.9 1.1L16 10.4l-1.1-2.6L12 6.7l2.9-1.1L16 3Z"
            fill="#FDE047"
          />
        </svg>
        <div className="hero-orbit-core-title">ม.4 เทอม 2</div>
        <div className="hero-orbit-core-sub">{subjects.length} วิชา • {totalTopics} บท</div>
      </div>

      {/* 9 Floating Clickable Subject Orbit Tiles */}
      {subjects.slice(0, 9).map((subj, idx) => {
        const slot = ORBIT_SLOTS[idx % ORBIT_SLOTS.length];
        return (
          <button
            key={subj.id}
            type="button"
            className="orbit-tile"
            style={{
              left: slot.left,
              top: slot.top,
              '--tile-rot': slot.rot,
              '--tile-accent': subj.accent,
              animationDelay: slot.delay,
            }}
            onClick={() => onSelectSubject?.(subj.id)}
            title={`เข้าสู่วิชา ${subj.name}`}
            aria-label={`เปิดวิชา ${subj.name}`}
          >
            <span className="orbit-tile-emoji" aria-hidden="true">
              {subj.emoji}
            </span>
            <span className="orbit-tile-label">
              {SHORT_LABELS[subj.id] || subj.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
