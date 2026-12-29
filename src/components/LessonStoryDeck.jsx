import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Gauge,
  Layers,
  ListChecks,
  PenTool,
  Sliders,
  Sparkles,
  Square,
  Table2,
  Volume2,
} from 'lucide-react';
import LessonLabRenderer from './labs/lessonLabs/LessonLabRenderer.jsx';
import {
  LessonConceptMapSvg,
  LessonFlowDiagramSvg,
  buildLessonFlowModel,
} from './LessonVisualDiagram.jsx';
import {
  RichStudyText,
  buildLessonSlides,
  parseConceptCard,
  shortenLabel,
} from '../utils/studyFormatter.jsx';
import { extractEnglishSentences } from '../utils/speech.js';

export class ChunkErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: '18px 0',
            textAlign: 'center',
            color: 'var(--text-sub)',
            fontSize: '0.86rem',
          }}
        >
          {this.props.fallbackText ||
            'โหลดส่วนนี้ไม่สำเร็จชั่วคราว — ลองแตะรีเฟรชหน้าเพื่อโหลดใหม่ (ยังอ่านเนื้อหาด้านล่างได้ปกติ)'}
        </div>
      );
    }
    return this.props.children;
  }
}

const SLIDE_ICONS = {
  sparkles: Sparkles,
  sliders: Sliders,
  layers: Layers,
  pen: PenTool,
};

const LEVEL_CHIP_CLASS = {
  พื้นฐาน: 'primary',
  ประยุกต์: 'warning',
  แนวข้อสอบ: 'danger',
};

/**
 * Ultra-short bite-sized text snippet card.
 * Shows ONLY a 1–2 line punchy takeaway by default so text NEVER overwhelms visuals;
 * full academic explanation stays 1 tap away via "อ่านเพิ่ม ↓".
 */
function CompactConceptSnippet({
  card,
  cardKey,
  expanded,
  onToggleExpand,
}) {
  if (!card) return null;
  const hasEnum = card.enumItems?.length > 0;
  const hasMore = hasEnum ? card.enumItems.length > 0 : card.bullets?.length > 0;
  const leadText = hasEnum ? card.intro : card.shortLead || card.lead;

  return (
    <div className={`compact-text-block ${expanded ? 'is-expanded' : ''}`}>
      <div className="compact-text-top">
        <span className="concept-kicker">{card.kicker}</span>
        {hasMore && (
          <button
            type="button"
            className="compact-expand-btn no-print"
            onClick={() => onToggleExpand(cardKey)}
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                ย่อให้สั้น <ChevronUp size={13} />
              </>
            ) : (
              <>
                {hasEnum
                  ? `ดูครบ ${card.enumItems.length} ข้อย่อย`
                  : `อ่านเพิ่ม (+${card.bullets.length})`}
                <ChevronDown size={13} />
              </>
            )}
          </button>
        )}
      </div>

      {card.title && <h4 className="concept-card-title">{card.title}</h4>}

      {leadText && (
        <p className="compact-lead-text">
          <RichStudyText text={leadText} />
        </p>
      )}

      {hasEnum && !expanded && (
        <div className="compact-enum-chips">
          {card.enumItems.map((it) => (
            <button
              key={it.num}
              type="button"
              className="compact-enum-chip"
              onClick={() => onToggleExpand(cardKey)}
            >
              <span className="compact-enum-dot">{it.num}</span>
              <span>{it.lead || shortenLabel(it.detail, 26)}</span>
            </button>
          ))}
        </div>
      )}

      {expanded && hasEnum && (
        <div className="story-enum-grid" style={{ marginTop: 4 }}>
          {card.enumItems.map((item) => (
            <div key={item.num} className="story-enum-tile">
              <span className="story-enum-num">{item.num}</span>
              <div className="story-enum-body">
                {item.lead && (
                  <div className="story-enum-lead">
                    <RichStudyText text={item.lead} />
                  </div>
                )}
                {item.detail && (
                  <div className="story-enum-detail">
                    <RichStudyText text={item.detail} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {expanded && !hasEnum && card.bullets?.length > 0 && (
        <ul className="concept-bullets" style={{ marginTop: 4 }}>
          {card.bullets.map((b, bi) => (
            <li key={bi} className="concept-bullet-item">
              <RichStudyText text={b} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FormulaStripBlock({ keyBoxes = [] }) {
  if (!keyBoxes?.length) return null;
  return (
    <div className="story-formula-strip">
      {keyBoxes.map((box, i) => (
        <div key={i} className="story-formula-banner">
          <div className="formula-label">{box.label}</div>
          <div className="formula-text">{box.formula}</div>
          {box.note && <div className="formula-note">{box.note}</div>}
        </div>
      ))}
    </div>
  );
}

function EnAudioBlock({ paragraphs = [], startIdx = 0, lessonId, isEnglishSubject, speechReady, speakingKey, onToggleSpeak }) {
  if (!speechReady || !isEnglishSubject) return null;
  const enSamples = extractEnglishSentences(paragraphs.join('\n'));
  if (!enSamples.length) return null;
  return (
    <div className="en-audio-box no-print" style={{ margin: 0 }}>
      <div className="lesson-subblock-head" style={{ marginBottom: 6 }}>
        <Volume2 size={14} color="var(--primary)" />
        <span>กดฟังออกเสียงประโยคตัวอย่าง (EN)</span>
      </div>
      <div className="en-audio-row" style={{ marginTop: 0 }}>
        {enSamples.map((sent, si) => {
          const enKey = `les-en-${lessonId}-${startIdx}-${si}`;
          const playingEn = speakingKey === enKey;
          return (
            <button
              key={enKey}
              type="button"
              className={`en-audio-pill ${playingEn ? 'playing' : ''}`}
              onClick={() => onToggleSpeak(enKey, [{ text: sent, lang: 'en-US' }], 0.92)}
            >
              {playingEn ? <Square size={11} /> : <Volume2 size={12} />}
              <span>{sent}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MiniTableBlock({ miniTable }) {
  if (!miniTable) return null;
  return (
    <div className="mini-table-box" style={{ margin: 0 }}>
      {miniTable.title && (
        <div className="lesson-subblock-head">
          <Table2 size={15} color="var(--primary)" />
          <span>{miniTable.title}</span>
        </div>
      )}
      <div className="compare-table-wrap" style={{ margin: '6px 0 0' }}>
        <table className="compare-table">
          <thead>
            <tr>
              {miniTable.headers.map((h, hi) => (
                <th key={hi}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {miniTable.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci} style={ci === 0 ? { fontWeight: 700 } : undefined}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LabCardBlock({ subjectId, lessonId, accentColor }) {
  return (
    <div className="lesson-lab-box no-print" style={{ margin: 0 }}>
      <div className="lab-badge-row lesson-lab-badge-row">
        <span className="chip lesson-lab-chip">
          <Sliders size={12} /> Interactive Lab ประจำหัวข้อนี้
        </span>
        <span className="lesson-lab-hint">ลองปรับค่า / กดทดสอบ</span>
      </div>
      <ChunkErrorBoundary
        resetKey={lessonId}
        fallbackText="โหลด Lab ประจำหัวข้อนี้ไม่สำเร็จชั่วคราว — ลองรีเฟรชหน้า (ยังอ่านเนื้อหาและตัวอย่างด้านล่างได้ปกติ)"
      >
        <Suspense
          fallback={<div className="lesson-lab-loading">กำลังโหลด Interactive Lab...</div>}
        >
          <LessonLabRenderer
            subjectId={subjectId}
            lessonId={lessonId}
            accent={accentColor}
          />
        </Suspense>
      </ChunkErrorBoundary>
    </div>
  );
}

function PracticeAndTrapBlock({
  lessonId,
  stepGuide,
  workedExamples = [],
  pitfall,
  revealedExamples,
  onToggleExample,
  isDone,
  hasNextLesson,
  onCompleteLesson,
  isEnglishSubject,
  speechReady,
  speakingKey,
  onToggleSpeak,
  showStepGuide = false,
}) {
  return (
    <div className="story-section-stack">
      {showStepGuide && stepGuide && (
        <div className="step-guide-box" style={{ margin: 0 }}>
          <div className="lesson-subblock-head">
            <ListChecks size={15} color="var(--success)" />
            <span>{stepGuide.title || 'ขั้นตอนวิธีคิดทำโจทย์'}</span>
          </div>
          <ol className="step-guide-list">
            {stepGuide.steps.map((s, si) => (
              <li key={si}>
                <RichStudyText text={s} />
              </li>
            ))}
          </ol>
        </div>
      )}

      {workedExamples.map((ex, i) => {
        const exKey = `${lessonId}-${i}`;
        const shown = !!revealedExamples[exKey];
        const levelCls = LEVEL_CHIP_CLASS[ex.level] || 'primary';
        const exEnSamples = isEnglishSubject
          ? extractEnglishSentences(`${ex.question}\n${ex.answer}`)
          : [];
        return (
          <div key={exKey} className="example-box" style={{ margin: 0 }}>
            <div className="example-head-row">
              <span className="chip primary">ตัวอย่างโจทย์ที่ {i + 1}</span>
              {ex.level && <span className={`chip ${levelCls}`}>{ex.level}</span>}
            </div>
            <div className="example-q">
              <RichStudyText text={ex.question} />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ borderRadius: 12 }}
                onClick={() => onToggleExample(exKey)}
              >
                {shown ? <EyeOff size={15} /> : <Eye size={15} />}
                {shown ? 'ซ่อนวิธีทำ' : 'ดูวิธีทำทีละขั้น'}
              </button>
              {speechReady && exEnSamples.length > 0 && (
                <button
                  type="button"
                  className={`en-audio-pill no-print ${
                    speakingKey === `ex-en-${exKey}` ? 'playing' : ''
                  }`}
                  onClick={() =>
                    onToggleSpeak(
                      `ex-en-${exKey}`,
                      exEnSamples.map((s) => ({ text: s, lang: 'en-US' })),
                      0.92
                    )
                  }
                >
                  {speakingKey === `ex-en-${exKey}` ? (
                    <Square size={11} />
                  ) : (
                    <Volume2 size={12} />
                  )}
                  <span>ฟังประโยค EN</span>
                </button>
              )}
            </div>

            <div className={`accordion-wrap ${shown ? 'open' : ''}`}>
              <div className="accordion-inner">
                <ol className="example-steps">
                  {ex.steps.map((st, si) => (
                    <li key={si}>
                      <RichStudyText text={st} />
                    </li>
                  ))}
                </ol>
                <div className="example-ans">
                  คำตอบ: <RichStudyText text={ex.answer} />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {pitfall && (
        <div className="story-pitfall-spotlight">
          <div className="story-pitfall-badge">
            <AlertTriangle size={15} /> ระวังจุดหลอกออกสอบ
          </div>
          <div className="story-pitfall-text">
            <RichStudyText text={pitfall} />
          </div>
        </div>
      )}

      <div className="story-complete-box no-print">
        <div className="story-complete-copy">
          <CheckCircle2
            size={20}
            style={{ color: isDone ? 'var(--success)' : 'var(--text-muted)', flexShrink: 0 }}
          />
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.89rem' }}>
              {isDone ? 'เก็บหัวข้อนี้เรียบร้อยแล้ว!' : 'จบหัวข้อนี้แล้ว — ไปต่อได้เลย'}
            </div>
            <div style={{ fontSize: '0.77rem', color: 'var(--text-sub)' }}>
              {hasNextLesson
                ? 'กดปุ่มเพื่อไปเปิดหัวข้อถัดไปพร้อมแผนภาพและ Lab ใหม่'
                : 'ครบทุกหัวข้อในบทนี้แล้ว ลองไปอ่านสรุปหรือทำข้อสอบต่อได้'}
            </div>
          </div>
        </div>
        <button
          type="button"
          className={`btn btn-sm ${isDone ? 'btn-success' : 'btn-primary'}`}
          style={{ borderRadius: 14, flexShrink: 0 }}
          onClick={onCompleteLesson}
        >
          {hasNextLesson ? (
            <>เข้าใจแล้ว → หัวข้อถัดไป</>
          ) : (
            <>
              <CheckCircle2 size={15} /> {isDone ? 'ทบทวนแล้ว ✓' : 'เข้าใจหัวข้อนี้แล้ว ✓'}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function LessonStoryDeck({
  lesson,
  subject,
  accentColor,
  viewMode,
  onChangeViewMode,
  isDone,
  onCompleteLesson,
  hasNextLesson,
  isEnglishSubject,
  speechReady,
  speakingKey,
  speechRate,
  onToggleSpeak,
  onCycleSpeed,
}) {
  const slides = useMemo(() => buildLessonSlides(lesson), [lesson]);
  const parsedBody = useMemo(
    () => (lesson.body || []).map((p, i) => parseConceptCard(p, i)),
    [lesson.body]
  );
  const flowKind = useMemo(
    () => buildLessonFlowModel(lesson, parsedBody).kind,
    [lesson, parsedBody]
  );

  const [slideIdx, setSlideIdx] = useState(0);
  const [revealedExamples, setRevealedExamples] = useState({});
  const [expandedSnippets, setExpandedSnippets] = useState({});
  const [labEverVisited, setLabEverVisited] = useState(() => viewMode === 'flow');

  const touchStartRef = useRef({ x: 0, y: 0, blocked: true });
  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;

  useEffect(() => {
    setSlideIdx(0);
    setRevealedExamples({});
    setExpandedSnippets({});
    setLabEverVisited(viewModeRef.current === 'flow');
  }, [lesson.id]);

  const currentSlide = slides[slideIdx] || slides[0];
  const isLabSlide = currentSlide?.id === 'lab';

  useEffect(() => {
    if ((isLabSlide || viewMode === 'flow') && !labEverVisited) {
      setLabEverVisited(true);
    }
  }, [isLabSlide, viewMode, labEverVisited]);

  if (!currentSlide) return null;

  const toggleExample = (key) => {
    setRevealedExamples((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSnippet = (key) => {
    setExpandedSnippets((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAllText = () => {
    const anyCollapsed = parsedBody.some((_, i) => !expandedSnippets[`p-${i}`]);
    const next = {};
    parsedBody.forEach((_, i) => {
      next[`p-${i}`] = anyCollapsed;
    });
    setExpandedSnippets(next);
  };

  const lessonAudioKey = `lesson-${lesson.id}`;
  const isLessonPlaying = speakingKey === lessonAudioKey;

  const goSlide = (next) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, next));
    setSlideIdx(clamped);
    if (slides[clamped]?.id === 'lab') {
      setLabEverVisited(true);
    }
  };

  const handleTouchStart = (e) => {
    if (viewMode !== 'story') return;
    if (e.touches?.length !== 1) {
      touchStartRef.current = { x: 0, y: 0, blocked: true };
      return;
    }
    const t = e.touches[0];
    const rawTarget = e.target;
    const targetEl = rawTarget?.nodeType === 1 ? rawTarget : rawTarget?.parentElement;
    const blocked = Boolean(
      targetEl?.closest?.(
        'input, button, select, textarea, a, label, canvas, svg, [role="slider"], [contenteditable="true"], .lab-canvas-box, .compare-table-wrap, .lesson-lab-box, .visual-svg-frame, .range-input'
      )
    );
    touchStartRef.current = { x: t.clientX, y: t.clientY, blocked };
  };

  const handleTouchEnd = (e) => {
    if (viewMode !== 'story') return;
    const start = touchStartRef.current;
    touchStartRef.current = { x: 0, y: 0, blocked: true };
    if (start.blocked) return;
    const t = e.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.8) {
      if (dx < 0 && slideIdx < slides.length - 1) goSlide(slideIdx + 1);
      else if (dx > 0 && slideIdx > 0) goSlide(slideIdx - 1);
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = { x: 0, y: 0, blocked: true };
  };

  const audioButton = speechReady && (
    <div className="story-audio-tools no-print">
      <button
        type="button"
        className={`chip ${isLessonPlaying ? 'primary' : ''}`}
        onClick={() =>
          onToggleSpeak(lessonAudioKey, [
            { text: lesson.title, lang: 'th-TH' },
            ...lesson.body.map((p) => ({ text: p })),
            ...(lesson.pitfall
              ? [{ text: `ระวังจุดหลอกออกสอบ ${lesson.pitfall}`, lang: 'th-TH' }]
              : []),
          ])
        }
      >
        {isLessonPlaying ? <Square size={11} /> : <Volume2 size={12} />}
        {isLessonPlaying ? 'หยุดฟัง' : 'ฟัง'}
      </button>
      <button
        type="button"
        className="chip"
        onClick={onCycleSpeed}
        title="ปรับความเร็วเสียง"
      >
        <Gauge size={11} /> {speechRate}×
      </button>
    </div>
  );

  const isFlowMode = viewMode === 'flow';
  const showLabSlot = isFlowMode || isLabSlide;
  const nextSlide = slideIdx + 1 < slides.length ? slides[slideIdx + 1] : null;
  const SlideIcon = SLIDE_ICONS[currentSlide.icon] || Sparkles;
  const anyExpanded = parsedBody.some((_, i) => expandedSnippets[`p-${i}`]);

  // Persistent Lab node kept at a stable tree position so state survives mode/slide switches
  const persistentLabNode = labEverVisited ? (
    <div
      key={`${lesson.id}-lab`}
      style={showLabSlot ? undefined : { display: 'none' }}
      aria-hidden={!showLabSlot || undefined}
    >
      <LabCardBlock
        subjectId={subject?.id}
        lessonId={lesson.id}
        accentColor={accentColor}
      />
    </div>
  ) : null;

  return (
    <div className={`story-deck ${isFlowMode ? 'story-deck-flow' : ''}`}>
      {/* Header Slot */}
      {isFlowMode ? (
        <div className="story-all-topbar no-print">
          <div className="story-all-label">
            <Sparkles size={13} /> อ่านสั้นๆ สลับภาพ &amp; เล่น Lab ทีละช่วง
          </div>
          <div className="story-nav-tools">
            <button
              type="button"
              className="chip"
              onClick={expandAllText}
              title="เปิดหรือย่อคำอธิบายละเอียดทั้งหมดในหัวข้อนี้"
            >
              <BookOpen size={11} /> {anyExpanded ? 'ย่อข้อความทั้งหมด' : 'ขยายคำอธิบายเต็ม'}
            </button>
            {audioButton}
            <button
              type="button"
              className="chip primary"
              onClick={() => onChangeViewMode('story')}
            >
              <Layers size={11} /> สไลด์ 4 การ์ด
            </button>
          </div>
        </div>
      ) : (
        <div className="story-header-group no-print">
          <div className="story-progress-bars" role="group" aria-label="ความคืบหน้าการ์ด">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`story-prog-seg ${idx < slideIdx ? 'is-passed' : ''} ${
                  idx === slideIdx ? 'is-active' : ''
                }`}
                aria-current={idx === slideIdx ? 'step' : undefined}
                onClick={() => goSlide(idx)}
                aria-label={`ไปการ์ดที่ ${idx + 1}: ${s.title}`}
                title={`${idx + 1}. ${s.title}`}
              />
            ))}
          </div>

          <div className="story-nav-strip">
            <div className="story-jump-row" role="tablist" aria-label="เลือกการ์ดเนื้อหา">
              {slides.map((s, idx) => {
                const Icon = SLIDE_ICONS[s.icon] || Sparkles;
                const active = idx === slideIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`story-jump-pill ${active ? 'active' : ''} ${
                      s.id === 'lab' ? 'is-lab' : ''
                    }`}
                    onClick={() => goSlide(idx)}
                  >
                    <Icon size={12} />
                    <span>
                      {idx + 1}. {s.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="story-nav-tools">
              {audioButton}
              <button
                type="button"
                className="chip"
                onClick={() => onChangeViewMode('flow')}
                title="อ่านแบบสลับข้อความ-ภาพ-Lab ต่อเนื่อง"
              >
                <Sparkles size={11} /> สลับภาพ+Lab
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stage Slot (unified tree: Top -> Persistent Lab -> Bottom) */}
      <div
        className="story-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        <div
          key={isFlowMode ? `${lesson.id}-flow` : `${lesson.id}-${currentSlide.id}`}
          className={isFlowMode ? 'story-section-stack' : 'story-card-enter'}
        >
          {!isFlowMode && (
            <div className="story-slide-head">
              <span className="story-slide-icon">
                <SlideIcon size={15} />
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="story-slide-kicker">
                  การ์ดที่ {slideIdx + 1} จาก {slides.length}
                </div>
                <h3 className="story-slide-title">{currentSlide.title}</h3>
              </div>
            </div>
          )}

          {/* BEFORE-LAB SECTION: Short Text 1 -> Formula -> Concept Map SVG -> Short Text 2 */}
          {isFlowMode && (
            <div className="story-section-stack">
              {parsedBody[0] && (
                <CompactConceptSnippet
                  card={parsedBody[0]}
                  cardKey="p-0"
                  expanded={!!expandedSnippets['p-0']}
                  onToggleExpand={toggleSnippet}
                />
              )}
              <FormulaStripBlock keyBoxes={lesson.keyBoxes} />
              <LessonConceptMapSvg lesson={lesson} accent={accentColor} />
              {parsedBody[1] && (
                <CompactConceptSnippet
                  card={parsedBody[1]}
                  cardKey="p-1"
                  expanded={!!expandedSnippets['p-1']}
                  onToggleExpand={toggleSnippet}
                />
              )}
              <EnAudioBlock
                paragraphs={lesson.body.slice(0, 2)}
                startIdx={0}
                lessonId={lesson.id}
                isEnglishSubject={isEnglishSubject}
                speechReady={speechReady}
                speakingKey={speakingKey}
                onToggleSpeak={onToggleSpeak}
              />
            </div>
          )}

          {!isFlowMode && currentSlide.id === 'visual-intro' && (
            <div className="story-section-stack">
              {parsedBody[0] && (
                <CompactConceptSnippet
                  card={parsedBody[0]}
                  cardKey="p-0"
                  expanded={!!expandedSnippets['p-0']}
                  onToggleExpand={toggleSnippet}
                />
              )}
              <FormulaStripBlock keyBoxes={lesson.keyBoxes} />
              <LessonConceptMapSvg lesson={lesson} accent={accentColor} />
              <EnAudioBlock
                paragraphs={lesson.body.slice(0, 1)}
                startIdx={0}
                lessonId={lesson.id}
                isEnglishSubject={isEnglishSubject}
                speechReady={speechReady}
                speakingKey={speakingKey}
                onToggleSpeak={onToggleSpeak}
              />
            </div>
          )}

          {!isFlowMode && currentSlide.id === 'lab' && parsedBody[1] && (
            <CompactConceptSnippet
              card={parsedBody[1]}
              cardKey="p-1"
              expanded={!!expandedSnippets['p-1']}
              onToggleExpand={toggleSnippet}
            />
          )}

          {/* PERSISTENT INTERACTIVE LAB SLOT (Interleaved RIGHT in the middle!) */}
          {persistentLabNode}

          {/* AFTER-LAB SECTION: Flow Diagram SVG -> Short Text 3 -> Table -> Practice & Trap */}
          {isFlowMode && (
            <div className="story-section-stack">
              <LessonFlowDiagramSvg
                lesson={lesson}
                parsedCards={parsedBody}
                accent={accentColor}
              />

              {parsedBody.slice(2).map((card, i) => {
                const idx = i + 2;
                return (
                  <CompactConceptSnippet
                    key={`p-${idx}`}
                    card={card}
                    cardKey={`p-${idx}`}
                    expanded={!!expandedSnippets[`p-${idx}`]}
                    onToggleExpand={toggleSnippet}
                  />
                );
              })}

              <EnAudioBlock
                paragraphs={lesson.body.slice(2)}
                startIdx={2}
                lessonId={lesson.id}
                isEnglishSubject={isEnglishSubject}
                speechReady={speechReady}
                speakingKey={speakingKey}
                onToggleSpeak={onToggleSpeak}
              />

              <MiniTableBlock miniTable={lesson.miniTable} />

              <PracticeAndTrapBlock
                lessonId={lesson.id}
                stepGuide={lesson.stepGuide}
                workedExamples={lesson.workedExamples}
                pitfall={lesson.pitfall}
                revealedExamples={revealedExamples}
                onToggleExample={toggleExample}
                isDone={isDone}
                hasNextLesson={hasNextLesson}
                onCompleteLesson={onCompleteLesson}
                isEnglishSubject={isEnglishSubject}
                speechReady={speechReady}
                speakingKey={speakingKey}
                onToggleSpeak={onToggleSpeak}
                showStepGuide={Boolean(lesson.stepGuide?.steps?.length) && flowKind !== 'steps'}
              />
            </div>
          )}

          {!isFlowMode && currentSlide.id === 'visual-deep' && (
            <div className="story-section-stack">
              <LessonFlowDiagramSvg
                lesson={lesson}
                parsedCards={parsedBody}
                accent={accentColor}
              />
              {parsedBody.slice(2).map((card, i) => {
                const idx = i + 2;
                return (
                  <CompactConceptSnippet
                    key={`p-${idx}`}
                    card={card}
                    cardKey={`p-${idx}`}
                    expanded={!!expandedSnippets[`p-${idx}`]}
                    onToggleExpand={toggleSnippet}
                  />
                );
              })}
              <EnAudioBlock
                paragraphs={lesson.body.slice(2)}
                startIdx={2}
                lessonId={lesson.id}
                isEnglishSubject={isEnglishSubject}
                speechReady={speechReady}
                speakingKey={speakingKey}
                onToggleSpeak={onToggleSpeak}
              />
              <MiniTableBlock miniTable={lesson.miniTable} />
            </div>
          )}

          {!isFlowMode && currentSlide.id === 'practice' && (
            <PracticeAndTrapBlock
              lessonId={lesson.id}
              stepGuide={lesson.stepGuide}
              workedExamples={lesson.workedExamples}
              pitfall={lesson.pitfall}
              revealedExamples={revealedExamples}
              onToggleExample={toggleExample}
              isDone={isDone}
              hasNextLesson={hasNextLesson}
              onCompleteLesson={onCompleteLesson}
              isEnglishSubject={isEnglishSubject}
              speechReady={speechReady}
              speakingKey={speakingKey}
              onToggleSpeak={onToggleSpeak}
              showStepGuide={Boolean(lesson.stepGuide?.steps?.length)}
            />
          )}
        </div>
      </div>

      {/* Footer Slot (Story mode only) */}
      {!isFlowMode && (
        <div className="story-footer no-print">
          <button
            type="button"
            className="btn btn-soft btn-sm story-footer-btn"
            disabled={slideIdx === 0}
            onClick={() => goSlide(slideIdx - 1)}
          >
            <ArrowLeft size={14} /> ย้อนกลับ
          </button>

          <span className="story-footer-count">
            {slideIdx + 1} / {slides.length}
          </span>

          {nextSlide ? (
            <button
              type="button"
              className="btn btn-sm story-footer-btn story-footer-next"
              onClick={() => goSlide(slideIdx + 1)}
            >
              <span>ถัดไป: {nextSlide.shortLabel}</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-sm story-footer-btn story-footer-done"
              onClick={onCompleteLesson}
            >
              <CheckCircle2 size={14} />
              <span>{hasNextLesson ? 'หัวข้อถัดไป' : isDone ? 'ครบแล้ว ✓' : 'เข้าใจแล้ว ✓'}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
