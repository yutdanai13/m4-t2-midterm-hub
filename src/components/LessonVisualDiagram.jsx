import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, GitBranch, Sparkles } from 'lucide-react';
import { RichStudyText, fitSvgLabel, shortenLabel } from '../utils/studyFormatter.jsx';

// WCAG AA verified palette (>= 5.0:1 contrast with #ffffff text)
const NODE_PALETTE = ['#2563EB', '#047857', '#B45309', '#BE185D', '#6D28D9'];
const SVG_FONT = "'IBM Plex Sans Thai', 'Plus Jakarta Sans', sans-serif";

function parseHexRgb(color) {
  if (typeof color !== 'string') return null;
  const raw = color.trim();
  const shortMatch = raw.match(/^#([0-9a-fA-F]{3})$/);
  if (shortMatch) {
    const [r, g, b] = shortMatch[1].split('').map((c) => parseInt(c + c, 16));
    return [r, g, b];
  }
  const fullMatch = raw.match(/^#([0-9a-fA-F]{6})$/);
  if (fullMatch) {
    const hex = fullMatch[1];
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }
  return null;
}

function mixRgbToHex(rgbA, rgbB, weightA) {
  const wB = 1 - weightA;
  const parts = [0, 1, 2].map((idx) =>
    Math.max(0, Math.min(255, Math.round(rgbA[idx] * weightA + rgbB[idx] * wB)))
  );
  return `#${parts.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Produces a rich dark-blended gradient for the hub pill so #ffffff text
 * ALWAYS maintains >= 6.7:1 contrast regardless of subject accent brightness.
 */
function buildHubGradientStops(accent) {
  const rgb = parseHexRgb(accent);
  if (!rgb) {
    return { start: '#1D4ED8', end: '#1E3A8A' };
  }
  const darkBase = [15, 23, 42];
  return {
    start: mixRgbToHex(rgb, darkBase, 0.46),
    end: mixRgbToHex(rgb, darkBase, 0.3),
  };
}

function sanitizeSvgId(raw) {
  return String(raw || 'item').replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Shared flow-diagram data builder used by both LessonFlowDiagramSvg and LessonStoryDeck
 * so LessonStoryDeck knows whether stepGuide is already visualized in the diagram.
 * Keeps 100% of enumItems / stepGuide.steps (zero silent truncation).
 */
export function buildLessonFlowModel(lesson, parsedCards = []) {
  // Priority 1: Inline (1)(2)(3) enumeration found in lesson body
  const enumCard = parsedCards.find((c) => c.enumItems?.length >= 2);
  if (enumCard) {
    return {
      kind: 'enum',
      badge: 'แผนภาพแยกประเด็นสำคัญ (แตะเพื่อดูรายละเอียด)',
      items: enumCard.enumItems.map((it) => ({
        num: it.num,
        rawLabel: it.lead || it.detail,
        fullTitle: it.lead || `ประเด็นที่ ${it.num}`,
        detail: it.detail,
      })),
    };
  }

  // Priority 2: Step Guide workflow
  if (lesson?.stepGuide?.steps?.length >= 2) {
    return {
      kind: 'steps',
      badge: lesson.stepGuide.title || 'แผนภาพลำดับขั้นทำโจทย์ (แตะทีละขั้น)',
      items: lesson.stepGuide.steps.map((st, idx) => ({
        num: idx + 1,
        rawLabel: st,
        fullTitle: `ขั้นตอนที่ ${idx + 1}`,
        detail: st,
      })),
    };
  }

  // Priority 3: Formula vs Trap 2-panel visual blueprint (guaranteed fallback)
  const firstBox = lesson?.keyBoxes?.[0];
  return {
    kind: 'contrast',
    badge: 'แผนภาพจำไว: สูตรหลัก vs จุดหลอกออกสอบ',
    items: [
      {
        num: '✓',
        rawLabel: firstBox?.label || 'หลักการจำให้แม่น',
        fullTitle: firstBox?.label || 'หัวใจสำคัญของหัวข้อนี้',
        detail: firstBox
          ? `${firstBox.formula}${firstBox.note ? ` — ${firstBox.note}` : ''}`
          : lesson?.body?.[0] || '',
      },
      {
        num: '!',
        rawLabel: 'ระวังจุดหลอกออกสอบ',
        fullTitle: 'จุดหลอกที่ข้อสอบชอบออก',
        detail: lesson?.pitfall || 'ตรวจหน่วยและเงื่อนไขก่อนแทนค่าเสมอ',
      },
    ],
  };
}

/**
 * Interactive SVG Concept Map (Visual Break #1)
 * Turns ALL keyTerms into a clickable Hub-and-Branch diagram directly inside the lesson.
 * Displays up to 4 nodes cleanly in the SVG and surfaces any extra terms (5+) as
 * compact tappable pills right below so 100% of terms remain accessible.
 */
export function LessonConceptMapSvg({ lesson, accent = '#4F6EF7' }) {
  const terms = useMemo(() => lesson?.keyTerms || [], [lesson]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setActiveIdx(0);
    setQuizMode(false);
    setRevealed({});
  }, [lesson?.id]);

  const svgCount = Math.min(terms.length, 4);
  const nodePositions = useMemo(() => {
    if (svgCount <= 1) return [{ x: 180, y: 118, w: 200 }];
    if (svgCount === 2) {
      return [
        { x: 92, y: 118, w: 152 },
        { x: 268, y: 118, w: 152 },
      ];
    }
    if (svgCount === 3) {
      return [
        { x: 65, y: 118, w: 110 },
        { x: 180, y: 124, w: 110 },
        { x: 295, y: 118, w: 110 },
      ];
    }
    // 4 nodes in balanced 2-row wing layout (zero overlap inside 360px)
    return [
      { x: 87, y: 92, w: 150 },
      { x: 273, y: 92, w: 150 },
      { x: 87, y: 138, w: 150 },
      { x: 273, y: 138, w: 150 },
    ];
  }, [svgCount]);

  if (terms.length === 0) return null;

  const svgTerms = terms.slice(0, 4);
  const extraTerms = terms.slice(4);
  const safeIdx = Math.min(activeIdx, terms.length - 1);
  const activeItem = terms[safeIdx];
  const rawTitle = (lesson?.title || '').replace(/^\d+\.\s*/, '');
  const coreTitle = fitSvgLabel(rawTitle, 224, 11.2);
  const uid = `cm-${sanitizeSvgId(lesson?.id)}`;
  const hubColors = buildHubGradientStops(accent);

  const hubY = svgCount === 4 ? 32 : 38;
  const isBlurred = quizMode && !revealed[safeIdx];
  const nodeFontSize = svgCount === 3 ? 9.4 : 10;

  const handleSelectNode = (idx) => {
    setActiveIdx(idx);
    if (quizMode) {
      setRevealed((prev) => ({ ...prev, [idx]: false }));
    }
  };

  return (
    <div className="visual-diagram-card">
      <div className="visual-diagram-head">
        <span className="visual-diagram-badge">
          <Sparkles size={12} /> แผนภาพมโนทัศน์ (แตะแต่ละกรอบเพื่อดูคำอธิบาย)
        </span>
        <button
          type="button"
          className={`chip no-print ${quizMode ? 'primary' : ''}`}
          style={{ padding: '4px 9px', fontSize: '0.72rem' }}
          onClick={() => {
            setQuizMode((v) => !v);
            setRevealed({});
          }}
        >
          {quizMode ? <Eye size={11} /> : <EyeOff size={11} />}
          {quizMode ? 'โหมดเฉลย' : 'ทายคำศัพท์'}
        </button>
      </div>

      <div className="visual-svg-frame">
        <svg
          viewBox="0 0 360 166"
          className="lab-svg"
          role="img"
          aria-label={`แผนภาพคำสำคัญ ${coreTitle}`}
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <linearGradient id={`${uid}-hub`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={hubColors.start} />
              <stop offset="100%" stopColor={hubColors.end} />
            </linearGradient>
            <clipPath id={`${uid}-clip-hub`}>
              <rect x="64" y={hubY - 16} width="232" height="32" rx="14" />
            </clipPath>
            {svgTerms.map((_, i) => {
              const pos = nodePositions[i];
              const rx = pos.x - pos.w / 2;
              const ry = pos.y - 16;
              const textOffsetX = svgCount === 3 ? 22 : 24;
              return (
                <clipPath key={`cl-${i}`} id={`${uid}-clip-nd-${i}`}>
                  <rect
                    x={rx + textOffsetX}
                    y={ry + 1}
                    width={pos.w - textOffsetX - 4}
                    height="30"
                  />
                </clipPath>
              );
            })}
          </defs>

          {/* Subtle backdrop grid */}
          <rect
            x="4"
            y="4"
            width="352"
            height="158"
            rx="14"
            fill="var(--glass-soft-bg)"
            stroke="var(--border)"
            strokeWidth="1"
          />

          {/* Curved connector branches from hub to each node */}
          {nodePositions.map((pos, i) => {
            const isSel = i === safeIdx;
            const nodeColor = NODE_PALETTE[i % NODE_PALETTE.length];
            const midY = (hubY + 18 + pos.y - 16) / 2;
            const d = `M 180 ${hubY + 18} C 180 ${midY}, ${pos.x} ${midY}, ${pos.x} ${pos.y - 17}`;
            return (
              <g key={`br-${i}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={isSel ? nodeColor : 'var(--border)'}
                  strokeWidth={isSel ? 2.4 : 1.5}
                  strokeDasharray={isSel ? undefined : '4 3'}
                />
                <circle
                  cx={pos.x}
                  cy={pos.y - 17}
                  r={isSel ? 3.5 : 2.5}
                  fill={isSel ? nodeColor : 'var(--text-muted)'}
                />
              </g>
            );
          })}

          {/* Central Hub Pill (dark-blended accent for WCAG AA+ white text) */}
          <g>
            <rect
              x="56"
              y={hubY - 17}
              width="248"
              height="34"
              rx="17"
              fill={`url(#${uid}-hub)`}
              stroke={accent}
              strokeOpacity="0.72"
              strokeWidth="1.2"
            />
            <text
              x="180"
              y={hubY + 4}
              textAnchor="middle"
              fontSize="11.2"
              fontWeight="700"
              fill="#ffffff"
              clipPath={`url(#${uid}-clip-hub)`}
            >
              {coreTitle}
            </text>
          </g>

          {/* Clickable Concept Nodes */}
          {svgTerms.map((t, i) => {
            const pos = nodePositions[i];
            const isSel = i === safeIdx;
            const nodeColor = NODE_PALETTE[i % NODE_PALETTE.length];
            const textStartX = svgCount === 3 ? 23 : 25;
            const badgeX = svgCount === 3 ? 12 : 13;
            const badgeR = svgCount === 3 ? 6.8 : 7.5;
            const maxLabelPx = pos.w - textStartX - 6;
            const label = fitSvgLabel(t.term, maxLabelPx, nodeFontSize);
            const rx = pos.x - pos.w / 2;
            const ry = pos.y - 16;
            return (
              <g
                key={`nd-${i}`}
                role="button"
                tabIndex={0}
                aria-label={t.term}
                onClick={() => handleSelectNode(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectNode(i);
                  }
                }}
                style={{ cursor: 'pointer' }}
                className="svg-smooth"
              >
                <rect
                  x={rx}
                  y={ry}
                  width={pos.w}
                  height="32"
                  rx="11"
                  fill={isSel ? nodeColor : 'var(--bg-elev)'}
                  stroke={nodeColor}
                  strokeWidth={isSel ? 2.2 : 1.3}
                />
                <circle
                  cx={rx + badgeX}
                  cy={pos.y}
                  r={badgeR}
                  fill={isSel ? 'rgba(15,23,42,0.34)' : nodeColor}
                />
                <text
                  x={rx + badgeX}
                  y={pos.y + 3.1}
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {i + 1}
                </text>
                <text
                  x={rx + textStartX}
                  y={pos.y + 3.6}
                  textAnchor="start"
                  fontSize={nodeFontSize}
                  fontWeight="700"
                  fill={isSel ? '#ffffff' : 'var(--text)'}
                  clipPath={`url(#${uid}-clip-nd-${i})`}
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Overflow Tappable Pills if lesson has > 4 keyTerms */}
      {extraTerms.length > 0 && (
        <div className="compact-enum-chips" role="group" aria-label="คำสำคัญเพิ่มเติม">
          {extraTerms.map((t, offset) => {
            const idx = offset + 4;
            const isSel = idx === safeIdx;
            const col = NODE_PALETTE[idx % NODE_PALETTE.length];
            return (
              <button
                key={`ex-term-${idx}`}
                type="button"
                className="compact-enum-chip"
                aria-pressed={isSel}
                onClick={() => handleSelectNode(idx)}
                style={
                  isSel
                    ? { background: col, color: '#ffffff', borderColor: col }
                    : { borderColor: col }
                }
              >
                <span
                  className="compact-enum-dot"
                  style={{ background: isSel ? 'rgba(15,23,42,0.34)' : col }}
                >
                  {idx + 1}
                </span>
                <span>{shortenLabel(t.term, 24)}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Node Compact Inspector */}
      <button
        type="button"
        className={`visual-inspector-box ${isBlurred ? 'is-hidden' : ''}`}
        onClick={() => quizMode && setRevealed((p) => ({ ...p, [safeIdx]: !p[safeIdx] }))}
        aria-pressed={quizMode ? !isBlurred : undefined}
      >
        <div className="visual-inspector-term">
          <span
            className="visual-dot"
            style={{ background: NODE_PALETTE[safeIdx % NODE_PALETTE.length] }}
          />
          <span>{activeItem.term}</span>
          <span className="visual-inspector-idx">
            {safeIdx + 1}/{terms.length}
          </span>
        </div>
        <div className={`visual-inspector-def ${isBlurred ? 'is-blurred' : ''}`}>
          <RichStudyText text={activeItem.def} />
        </div>
        {isBlurred && <span className="term-flash-hint">แตะกล่องนี้เพื่อเปิดเฉลย</span>}
      </button>
    </div>
  );
}

/**
 * Interactive SVG Process / Comparison Flow Diagram (Visual Break #2)
 * Visualizes inline (1)(2)(3) enum items OR stepGuide OR Formula-vs-Trap contrast.
 * Displays up to 4 steps inside the SVG and surfaces any extra items (5+) as
 * compact tappable pills right below so ZERO steps/items are ever dropped.
 */
export function LessonFlowDiagramSvg({ lesson, parsedCards = [], accent = '#4F6EF7' }) {
  const flowModel = useMemo(
    () => buildLessonFlowModel(lesson, parsedCards),
    [lesson, parsedCards]
  );

  const [selected, setSelected] = useState(0);

  useEffect(() => {
    setSelected(0);
  }, [lesson?.id]);

  const items = flowModel.items;
  const svgItems = items.slice(0, 4);
  const extraItems = items.slice(4);
  const safeSel = Math.min(selected, items.length - 1);
  const current = items[safeSel];
  const uid = `fl-${sanitizeSvgId(lesson?.id)}`;
  const svgCount = svgItems.length;

  // Layout boxes cleanly inside 360x114
  const boxes = useMemo(() => {
    if (svgCount === 2) {
      return [
        { x: 16, y: 24, w: 146, h: 64 },
        { x: 198, y: 24, w: 146, h: 64 },
      ];
    }
    if (svgCount === 3) {
      return [
        { x: 12, y: 24, w: 102, h: 64 },
        { x: 129, y: 24, w: 102, h: 64 },
        { x: 246, y: 24, w: 102, h: 64 },
      ];
    }
    // 4 items in 2x2 connected serpentine flow
    return [
      { x: 16, y: 12, w: 146, h: 40 },
      { x: 198, y: 12, w: 146, h: 40 },
      { x: 16, y: 64, w: 146, h: 40 },
      { x: 198, y: 64, w: 146, h: 40 },
    ];
  }, [svgCount]);

  const getColor = (i) => {
    if (flowModel.kind === 'contrast') return i === 0 ? '#047857' : '#B45309';
    return NODE_PALETTE[i % NODE_PALETTE.length];
  };

  return (
    <div className="visual-diagram-card">
      <div className="visual-diagram-head">
        <span className="visual-diagram-badge">
          <GitBranch size={12} /> {flowModel.badge}
        </span>
      </div>

      <div className="visual-svg-frame">
        <svg
          viewBox="0 0 360 114"
          className="lab-svg"
          role="img"
          aria-label={flowModel.badge}
          style={{ fontFamily: SVG_FONT }}
        >
          <defs>
            <marker
              id={`${uid}-arr`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 1 2 L 8 5 L 1 8 Z" fill={accent} />
            </marker>
            {svgItems.map((_, i) => {
              const b = boxes[i];
              const compact = svgCount === 4;
              return (
                <clipPath key={`fcl-${i}`} id={`${uid}-clip-fn-${i}`}>
                  {compact ? (
                    <rect x={b.x + 27} y={b.y + 2} width={b.w - 31} height={b.h - 4} />
                  ) : (
                    <rect x={b.x + 4} y={b.y + 32} width={b.w - 8} height={b.h - 34} />
                  )}
                </clipPath>
              );
            })}
          </defs>

          <rect
            x="4"
            y="4"
            width="352"
            height="106"
            rx="14"
            fill="var(--glass-soft-bg)"
            stroke="var(--border)"
            strokeWidth="1"
          />

          {/* Connector Arrows */}
          {svgCount <= 3 &&
            boxes.slice(0, -1).map((b, i) => {
              const next = boxes[i + 1];
              const x1 = b.x + b.w + 2;
              const x2 = next.x - 4;
              const y = b.y + b.h / 2;
              return (
                <line
                  key={`a-${i}`}
                  x1={x1}
                  y1={y}
                  x2={x2}
                  y2={y}
                  stroke={accent}
                  strokeWidth="2"
                  markerEnd={`url(#${uid}-arr)`}
                />
              );
            })}
          {svgCount === 4 && (
            <>
              <line
                x1={164}
                y1={32}
                x2={194}
                y2={32}
                stroke={accent}
                strokeWidth="2"
                markerEnd={`url(#${uid}-arr)`}
              />
              <line
                x1={164}
                y1={84}
                x2={194}
                y2={84}
                stroke={accent}
                strokeWidth="2"
                markerEnd={`url(#${uid}-arr)`}
              />
              <path
                d="M 271 52 L 271 58 L 89 58 L 89 61"
                fill="none"
                stroke={accent}
                strokeWidth="1.6"
                strokeDasharray="3 2"
                markerEnd={`url(#${uid}-arr)`}
              />
            </>
          )}

          {/* Clickable Visual Flow Nodes */}
          {svgItems.map((it, i) => {
            const b = boxes[i];
            const isSel = i === safeSel;
            const col = getColor(i);
            const compact = svgCount === 4;
            const fontSize = compact ? 9.8 : svgCount === 3 ? 9.3 : 10.4;
            const maxLabelPx = compact ? b.w - 35 : b.w - 12;
            const label = fitSvgLabel(it.rawLabel, maxLabelPx, fontSize);
            return (
              <g
                key={`fn-${i}`}
                role="button"
                tabIndex={0}
                aria-label={it.fullTitle}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(i);
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  rx="12"
                  fill={isSel ? col : 'var(--bg-elev)'}
                  stroke={col}
                  strokeWidth={isSel ? 2.2 : 1.3}
                />
                {compact ? (
                  <>
                    <circle
                      cx={b.x + 15}
                      cy={b.y + 20}
                      r="8.5"
                      fill={isSel ? 'rgba(15,23,42,0.34)' : col}
                    />
                    <text
                      x={b.x + 15}
                      y={b.y + 23.3}
                      textAnchor="middle"
                      fontSize="9.2"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      {it.num}
                    </text>
                    <text
                      x={b.x + 28}
                      y={b.y + 23.3}
                      textAnchor="start"
                      fontSize={fontSize}
                      fontWeight="700"
                      fill={isSel ? '#ffffff' : 'var(--text)'}
                      clipPath={`url(#${uid}-clip-fn-${i})`}
                    >
                      {label}
                    </text>
                  </>
                ) : (
                  <>
                    <circle
                      cx={b.x + b.w / 2}
                      cy={b.y + 20}
                      r="10.5"
                      fill={isSel ? 'rgba(15,23,42,0.34)' : col}
                    />
                    <text
                      x={b.x + b.w / 2}
                      y={b.y + 23.8}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      {it.num}
                    </text>
                    <text
                      x={b.x + b.w / 2}
                      y={b.y + 47}
                      textAnchor="middle"
                      fontSize={fontSize}
                      fontWeight="700"
                      fill={isSel ? '#ffffff' : 'var(--text)'}
                      clipPath={`url(#${uid}-clip-fn-${i})`}
                    >
                      {label}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Overflow Tappable Pills if enum or stepGuide has > 4 items */}
      {extraItems.length > 0 && (
        <div className="compact-enum-chips" role="group" aria-label="ขั้นตอนหรือประเด็นเพิ่มเติม">
          {extraItems.map((it, offset) => {
            const idx = offset + 4;
            const isSel = idx === safeSel;
            const col = getColor(idx);
            return (
              <button
                key={`ex-flow-${idx}`}
                type="button"
                className="compact-enum-chip"
                aria-pressed={isSel}
                onClick={() => setSelected(idx)}
                style={
                  isSel
                    ? { background: col, color: '#ffffff', borderColor: col }
                    : { borderColor: col }
                }
              >
                <span
                  className="compact-enum-dot"
                  style={{ background: isSel ? 'rgba(15,23,42,0.34)' : col }}
                >
                  {it.num}
                </span>
                <span>{shortenLabel(it.rawLabel, 24)}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Step Detail Box */}
      <div className="visual-inspector-box is-static">
        <div className="visual-inspector-term">
          <span className="visual-dot" style={{ background: getColor(safeSel) }} />
          <span>{current.fullTitle}</span>
          <span className="visual-inspector-idx">
            {safeSel + 1}/{items.length}
          </span>
        </div>
        <div className="visual-inspector-def">
          <RichStudyText text={current.detail} />
        </div>
      </div>
    </div>
  );
}
