import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Eye,
  EyeOff,
  Gauge,
  LayoutGrid,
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
  RichStudyText,
  buildLessonSlides,
  parseConceptCard,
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
  layers: Layers,
  book: BookMarked,
  sliders: Sliders,
  pen: PenTool,
  alert: AlertTriangle,
};

const LEVEL_CHIP_CLASS = {
  พื้นฐาน: 'primary',
  ประยุกต์: 'warning',
  แนวข้อสอบ: 'danger',
};

function ConceptCardsBlock({ paragraphs, startIdx = 0, keyBoxes = [], enSamples = [], speakingKey, lessonId, speechReady, onToggleSpeak }) {
  const parsedCards = useMemo(
    () => paragraphs.map((p, i) => parseConceptCard(p, startIdx + i)),
    [paragraphs, startIdx]
  );

  return (
    <div className="story-section-stack">
      {keyBoxes?.length > 0 && (
        <div className="story-formula-strip">
          {keyBoxes.map((box, i) => (
            <div key={i} className="story-formula-banner">
              <div className="formula-label">{box.label}</div>
              <div className="formula-text">{box.formula}</div>
              {box.note && <div className="formula-note">{box.note}</div>}
            </div>
          ))}
        </div>
      )}

      {parsedCards.length > 0 && (
        <div
          className={`concept-cards-grid ${parsedCards.length === 1 ? 'is-single' : ''}`}
        >
          {parsedCards.map((card, ci) => (
            <div
              key={`${lessonId}-c-${startIdx + ci}`}
              className={`concept-card ${card.enumItems.length > 0 ? 'is-wide' : ''}`}
            >
              <div className="concept-card-head">
                <span className="concept-kicker">{card.kicker}</span>
                {card.title && <h4 className="concept-card-title">{card.title}</h4>}
              </div>

              {card.enumItems.length > 0 ? (
                <>
                  {card.intro && (
                    <p className="concept-lead">
                      <RichStudyText text={card.intro} />
                    </p>
                  )}
                  <div className="story-enum-grid">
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
                </>
              ) : (
                <>
                  {card.lead && (
                    <p className="concept-lead">
                      <RichStudyText text={card.lead} />
                    </p>
                  )}
                  {card.bullets.length > 0 && (
                    <ul className="concept-bullets">
                      {card.bullets.map((b, bi) => (
                        <li key={bi} className="concept-bullet-item">
                          <RichStudyText text={b} />
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {speechReady && enSamples.length > 0 && (
        <div className="en-audio-box no-print">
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
      )}
    </div>
  );
}

function TermsAndTableBlock({ keyTerms = [], miniTable = null, hideTermDefs, onToggleHideDefs, flippedTerms, onFlipTerm }) {
  return (
    <div className="story-section-stack">
      {keyTerms.length > 0 && (
        <div className="terms-panel">
          <div className="terms-panel-head">
            <div className="lesson-subblock-head" style={{ marginBottom: 0 }}>
              <BookMarked size={15} color="var(--primary)" />
              <span>นิยาม &amp; คำสำคัญ ({keyTerms.length} คำ)</span>
            </div>
            <button
              type="button"
              className={`chip no-print ${hideTermDefs ? 'primary' : ''}`}
              onClick={onToggleHideDefs}
            >
              {hideTermDefs ? <Eye size={12} /> : <EyeOff size={12} />}
              {hideTermDefs ? 'เฉลยทั้งหมด' : 'ทายความหมาย'}
            </button>
          </div>
          <div className="term-card-grid">
            {keyTerms.map((item, i) => {
              const isHidden = hideTermDefs && !flippedTerms[i];
              return (
                <button
                  key={i}
                  type="button"
                  className={`term-flash-card ${isHidden ? 'is-hidden' : ''}`}
                  aria-pressed={hideTermDefs ? !isHidden : undefined}
                  onClick={() => hideTermDefs && onFlipTerm(i)}
                >
                  <div className="term-flash-name">{item.term}</div>
                  <div className={`term-flash-def ${isHidden ? 'is-blurred' : ''}`}>
                    <RichStudyText text={item.def} />
                  </div>
                  {isHidden && (
                    <span className="term-flash-hint">แตะเพื่อดูคำอธิบาย</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {miniTable && (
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
      )}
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

function ExamplesBlock({
  lessonId,
  stepGuide,
  workedExamples = [],
  revealedExamples,
  onToggleExample,
  isEnglishSubject,
  speechReady,
  speakingKey,
  onToggleSpeak,
}) {
  return (
    <div className="story-section-stack">
      {stepGuide && (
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
    </div>
  );
}

function PitfallSpotlightBlock({ pitfall, isDone, hasNextLesson, onCompleteLesson }) {
  return (
    <div className="story-section-stack">
      <div className="story-pitfall-spotlight">
        <div className="story-pitfall-badge">
          <AlertTriangle size={16} /> ระวังจุดหลอกออกสอบ
        </div>
        <div className="story-pitfall-text">
          <RichStudyText text={pitfall} />
        </div>
      </div>

      <div className="story-complete-box no-print">
        <div className="story-complete-copy">
          <CheckCircle2
            size={20}
            style={{ color: isDone ? 'var(--success)' : 'var(--text-muted)', flexShrink: 0 }}
          />
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
              {isDone ? 'เก็บหัวข้อนี้เรียบร้อยแล้ว!' : 'อ่านครบทุกการ์ดของหัวข้อนี้แล้ว'}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-sub)' }}>
              {hasNextLesson
                ? 'กดปุ่มด้านข้างเพื่อไปเปิดหัวข้อถัดไปได้เลย'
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
            <>
              เข้าใจแล้ว → หัวข้อถัดไป
            </>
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
  const [slideIdx, setSlideIdx] = useState(0);
  const [revealedExamples, setRevealedExamples] = useState({});
  const [hideTermDefs, setHideTermDefs] = useState(false);
  const [flippedTerms, setFlippedTerms] = useState({});
  const [labEverVisited, setLabEverVisited] = useState(false);

  const touchStartRef = useRef({ x: 0, y: 0, blocked: true });

  useEffect(() => {
    setSlideIdx(0);
    setRevealedExamples({});
    setHideTermDefs(false);
    setFlippedTerms({});
    setLabEverVisited(false);
  }, [lesson.id]);

  const currentSlide = slides[slideIdx] || slides[0];
  const isLabSlide = currentSlide?.id === 'lab';

  useEffect(() => {
    if ((isLabSlide || viewMode === 'all') && !labEverVisited) {
      setLabEverVisited(true);
    }
  }, [isLabSlide, viewMode, labEverVisited]);

  const toggleExample = (key) => {
    setRevealedExamples((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleHideDefs = () => {
    setHideTermDefs((v) => !v);
    setFlippedTerms({});
  };

  const flipTerm = (idx) => {
    setFlippedTerms((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const lessonAudioKey = `lesson-${lesson.id}`;
  const isLessonPlaying = speakingKey === lessonAudioKey;

  const enSamplesForSlide = (paragraphs = []) =>
    isEnglishSubject ? extractEnglishSentences(paragraphs.join('\n')) : [];

  const goSlide = (next) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, next));
    setSlideIdx(clamped);
    if (slides[clamped]?.id === 'lab') {
      setLabEverVisited(true);
    }
  };

  const handleTouchStart = (e) => {
    if (viewMode !== 'story') return;
    if (e.touches && e.touches.length > 1) {
      touchStartRef.current = { x: 0, y: 0, blocked: true };
      return;
    }
    const t = e.touches?.[0];
    if (!t) return;
    const rawTarget = e.target;
    const targetEl = rawTarget?.nodeType === 1 ? rawTarget : rawTarget?.parentElement;
    const blocked = Boolean(
      targetEl?.closest?.(
        'input, button, select, textarea, a, label, canvas, [role="slider"], [contenteditable="true"], .lab-canvas-box, .compare-table-wrap, .lesson-lab-box, .range-input'
      )
    );
    touchStartRef.current = { x: t.clientX, y: t.clientY, blocked };
  };

  const handleTouchCancel = () => {
    touchStartRef.current = { x: 0, y: 0, blocked: true };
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

  if (!currentSlide) return null;

  const isAll = viewMode === 'all';
  const firstSlide = slides.find((s) => s.id === 'concept-1');
  const secondSlide = slides.find((s) => s.id === 'concept-2');
  const hasTermsOrTable = lesson.keyTerms?.length > 0 || Boolean(lesson.miniTable);
  const hasStepsOrExamples = Boolean(lesson.stepGuide) || lesson.workedExamples?.length > 0;
  const showLab = isAll || isLabSlide;
  const nextSlide = slideIdx + 1 < slides.length ? slides[slideIdx + 1] : null;
  const SlideIcon = SLIDE_ICONS[currentSlide.icon] || Sparkles;

  return (
    <div className={isAll ? 'story-deck story-deck-all' : 'story-deck'}>
      {/* Slot 0: Header controls (single fixed slot so LabCardBlock below never shifts index or unmounts) */}
      {isAll ? (
        <div className="story-all-topbar no-print">
          <div className="story-all-label">
            <LayoutGrid size={14} /> กำลังดูแบบการ์ดรวมทั้งหมด
          </div>
          <div className="story-nav-tools">
            {audioButton}
            <button
              type="button"
              className="chip primary"
              onClick={() => onChangeViewMode('story')}
            >
              สลับเป็นสไลด์การ์ด
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 12, minWidth: 0 }}>
          {/* Progress Bars */}
          <div className="story-progress-bars no-print" role="group" aria-label="ความคืบหน้าการ์ด">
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

          {/* Jump Pills + Controls */}
          <div className="story-nav-strip no-print">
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
                onClick={() => onChangeViewMode('all')}
                title="ดูการ์ดทั้งหมดในหน้าเดียว"
              >
                <LayoutGrid size={12} /> ดูรวม
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slot 1: Active Card Stage / All Sections Stack */}
      <div
        className={isAll ? undefined : 'story-stage'}
        onTouchStart={isAll ? undefined : handleTouchStart}
        onTouchEnd={isAll ? undefined : handleTouchEnd}
        onTouchCancel={isAll ? undefined : handleTouchCancel}
      >
        {/* Slot 1.0: Slide heading (story mode only) */}
        {!isAll && (
          <div
            key={`${lesson.id}-${currentSlide.id}-head`}
            className="story-card-enter"
            style={{ marginBottom: 12 }}
          >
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
          </div>
        )}

        {/* Slot 1.1: Section Stack with fixed slot positions */}
        <div className="story-section-stack">
          {/* 1.1.0: Concepts */}
          {isAll ? (
            <ConceptCardsBlock
              key={`${lesson.id}-concepts-all`}
              paragraphs={lesson.body}
              startIdx={0}
              keyBoxes={firstSlide?.keyBoxes || lesson.keyBoxes || []}
              enSamples={enSamplesForSlide([
                ...(firstSlide?.paragraphs || []),
                ...(secondSlide?.paragraphs || []),
              ])}
              speakingKey={speakingKey}
              lessonId={lesson.id}
              speechReady={speechReady}
              onToggleSpeak={onToggleSpeak}
            />
          ) : currentSlide.id === 'concept-1' ? (
            <div key={`${lesson.id}-concept-1`} className="story-card-enter">
              <ConceptCardsBlock
                paragraphs={currentSlide.paragraphs}
                startIdx={currentSlide.startIdx}
                keyBoxes={currentSlide.keyBoxes}
                enSamples={enSamplesForSlide(currentSlide.paragraphs)}
                speakingKey={speakingKey}
                lessonId={lesson.id}
                speechReady={speechReady}
                onToggleSpeak={onToggleSpeak}
              />
            </div>
          ) : currentSlide.id === 'concept-2' ? (
            <div key={`${lesson.id}-concept-2`} className="story-card-enter">
              <ConceptCardsBlock
                paragraphs={currentSlide.paragraphs}
                startIdx={currentSlide.startIdx}
                enSamples={enSamplesForSlide(currentSlide.paragraphs)}
                speakingKey={speakingKey}
                lessonId={lesson.id}
                speechReady={speechReady}
                onToggleSpeak={onToggleSpeak}
              />
            </div>
          ) : null}

          {/* 1.1.1: Terms & Table */}
          {(isAll ? hasTermsOrTable : currentSlide.id === 'terms') && (
            <div
              key={isAll ? `${lesson.id}-terms-all` : `${lesson.id}-terms`}
              className={isAll ? undefined : 'story-card-enter'}
            >
              <TermsAndTableBlock
                keyTerms={isAll ? lesson.keyTerms || [] : currentSlide.keyTerms}
                miniTable={isAll ? lesson.miniTable || null : currentSlide.miniTable}
                hideTermDefs={hideTermDefs}
                onToggleHideDefs={toggleHideDefs}
                flippedTerms={flippedTerms}
                onFlipTerm={flipTerm}
              />
            </div>
          )}

          {/* 1.1.2: Persistent Lab slot (mounted on first visit, stays alive across slides and story <-> all) */}
          {labEverVisited && (
            <div
              key={`${lesson.id}-lab`}
              className={!isAll && isLabSlide ? 'story-card-enter' : undefined}
              style={showLab ? undefined : { display: 'none' }}
              aria-hidden={!showLab || undefined}
            >
              <LabCardBlock
                subjectId={subject?.id}
                lessonId={lesson.id}
                accentColor={accentColor}
              />
            </div>
          )}

          {/* 1.1.3: Examples */}
          {(isAll ? hasStepsOrExamples : currentSlide.id === 'examples') && (
            <div
              key={isAll ? `${lesson.id}-examples-all` : `${lesson.id}-examples`}
              className={isAll ? undefined : 'story-card-enter'}
            >
              <ExamplesBlock
                lessonId={lesson.id}
                stepGuide={isAll ? lesson.stepGuide || null : currentSlide.stepGuide}
                workedExamples={isAll ? lesson.workedExamples || [] : currentSlide.workedExamples}
                revealedExamples={revealedExamples}
                onToggleExample={toggleExample}
                isEnglishSubject={isEnglishSubject}
                speechReady={speechReady}
                speakingKey={speakingKey}
                onToggleSpeak={onToggleSpeak}
              />
            </div>
          )}

          {/* 1.1.4: Pitfall */}
          {(isAll ? Boolean(lesson.pitfall) : currentSlide.id === 'pitfall') && (
            <div
              key={isAll ? `${lesson.id}-pitfall-all` : `${lesson.id}-pitfall`}
              className={isAll ? undefined : 'story-card-enter'}
            >
              <PitfallSpotlightBlock
                pitfall={isAll ? lesson.pitfall : currentSlide.pitfall}
                isDone={isDone}
                hasNextLesson={hasNextLesson}
                onCompleteLesson={onCompleteLesson}
              />
            </div>
          )}
        </div>
      </div>

      {/* Slot 2: Bottom Deck Footer (story mode only) */}
      {!isAll && (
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
