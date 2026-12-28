import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  CheckCircle2,
  Sliders,
  Sparkles,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import LessonStoryDeck, { ChunkErrorBoundary } from './LessonStoryDeck.jsx';
import { buildLessonSlides } from '../utils/studyFormatter.jsx';
import {
  isSpeechSupported,
  speakSegments,
  stopSpeech,
} from '../utils/speech.js';

const LabRenderer = lazy(() => import('./labs/LabRenderer.jsx'));
const InfographicRenderer = lazy(() => import('./infographics/InfographicRenderer.jsx'));
const SPEEDS = [0.85, 1, 1.25];
const VIEW_MODE_KEY = 'm4hub_review_view_mode';

function readInitialViewMode() {
  try {
    const saved = window.localStorage.getItem(VIEW_MODE_KEY);
    return saved === 'all' ? 'all' : 'story';
  } catch {
    return 'story';
  }
}

export default function ReviewTab({ topic, subject, isReviewed, onToggleReviewed, onGoNext }) {
  const [openLessons, setOpenLessons] = useState(() =>
    topic.lessons.reduce((acc, l, i) => ({ ...acc, [l.id]: i === 0 }), {})
  );
  const [mountedLessons, setMountedLessons] = useState(() =>
    topic.lessons[0] ? { [topic.lessons[0].id]: true } : {}
  );
  const [doneLessons, setDoneLessons] = useState({});
  const [viewMode, setViewMode] = useState(readInitialViewMode);
  const [speakingKey, setSpeakingKey] = useState(null);
  const [rateIdx, setRateIdx] = useState(1);
  const scrollCleanupRef = useRef(null);
  const speechRate = SPEEDS[rateIdx];
  const speechReady = isSpeechSupported();
  const isEnglishSubject = subject?.id === 'english';
  const accentColor = subject?.accent || 'var(--primary)';

  useEffect(() => {
    setOpenLessons(topic.lessons.reduce((acc, l, i) => ({ ...acc, [l.id]: i === 0 }), {}));
    setMountedLessons(topic.lessons[0] ? { [topic.lessons[0].id]: true } : {});
    setDoneLessons({});
    stopSpeech();
    setSpeakingKey(null);
    return () => {
      if (scrollCleanupRef.current) {
        scrollCleanupRef.current();
        scrollCleanupRef.current = null;
      }
      stopSpeech();
    };
  }, [topic.id, topic.lessons]);

  const handleChangeViewMode = (nextMode) => {
    setViewMode(nextMode);
    try {
      window.localStorage.setItem(VIEW_MODE_KEY, nextMode);
    } catch {
      // Ignore storage quota/privacy failures
    }
  };

  const toggleSpeak = (key, segments, overrideRate) => {
    if (speakingKey === key) {
      stopSpeech();
      setSpeakingKey(null);
      return;
    }
    setSpeakingKey(key);
    speakSegments(segments, {
      rate: overrideRate ?? speechRate,
      onEnd: () => setSpeakingKey(null),
      onError: () => setSpeakingKey(null),
    });
  };

  const cycleSpeed = () => {
    setRateIdx((i) => (i + 1) % SPEEDS.length);
    if (speakingKey) {
      stopSpeech();
      setSpeakingKey(null);
    }
  };

  const toggleLesson = (id) => {
    const nextOpen = !openLessons[id];
    setOpenLessons((prev) => ({ ...prev, [id]: nextOpen }));
    if (nextOpen) {
      setMountedLessons((m) => (m[id] ? m : { ...m, [id]: true }));
    }
  };

  const jumpToLesson = (id) => {
    setOpenLessons((prev) => ({ ...prev, [id]: true }));
    setMountedLessons((m) => (m[id] ? m : { ...m, [id]: true }));
    requestAnimationFrame(() => {
      const el = document.getElementById(`lesson-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleCompleteLesson = (idx) => {
    const lesson = topic.lessons[idx];
    if (!lesson) return;
    setDoneLessons((prev) => ({ ...prev, [lesson.id]: true }));
    stopSpeech();
    setSpeakingKey(null);
    const nextLesson = topic.lessons[idx + 1];
    if (nextLesson) {
      if (scrollCleanupRef.current) {
        scrollCleanupRef.current();
        scrollCleanupRef.current = null;
      }
      setOpenLessons((prev) => ({ ...prev, [lesson.id]: false, [nextLesson.id]: true }));
      setMountedLessons((m) => (m[nextLesson.id] ? m : { ...m, [nextLesson.id]: true }));
      requestAnimationFrame(() => {
        const nextEl = document.getElementById(`lesson-${nextLesson.id}`);
        if (!nextEl) return;
        const prevWrap = document.querySelector(`#lesson-${lesson.id} .accordion-wrap`);
        const dur = prevWrap ? parseFloat(window.getComputedStyle(prevWrap).transitionDuration || '0') : 0;
        if (!prevWrap || !(dur > 0)) {
          nextEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        let scrolled = false;
        let timerId = null;
        const doScroll = () => {
          if (scrolled) return;
          scrolled = true;
          cleanup();
          const target = document.getElementById(`lesson-${nextLesson.id}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        const onEnd = (e) => {
          if (e.target === prevWrap && e.propertyName === 'grid-template-rows') {
            doScroll();
          }
        };
        const cleanup = () => {
          prevWrap.removeEventListener('transitionend', onEnd);
          if (timerId !== null) {
            clearTimeout(timerId);
            timerId = null;
          }
          if (scrollCleanupRef.current === cleanup) {
            scrollCleanupRef.current = null;
          }
        };
        prevWrap.addEventListener('transitionend', onEnd);
        timerId = setTimeout(doScroll, Math.min(600, Math.round(dur * 1000) + 40));
        scrollCleanupRef.current = cleanup;
      });
    }
  };

  const expandAll = () => {
    const allOpen = topic.lessons.every((l) => openLessons[l.id]);
    const next = {};
    topic.lessons.forEach((l) => {
      next[l.id] = !allOpen;
    });
    setOpenLessons(next);
    if (!allOpen) {
      const allMounted = {};
      topic.lessons.forEach((l) => {
        allMounted[l.id] = true;
      });
      setMountedLessons(allMounted);
    }
  };

  const totalExamples = topic.lessons.reduce(
    (sum, l) => sum + (l.workedExamples?.length || 0),
    0
  );
  const doneCount = topic.lessons.filter((l) => doneLessons[l.id]).length;

  return (
    <div className="review-split-layout" style={{ '--card-accent': accentColor }}>
      {/* Interactive Lab Column (sticky on desktop >= 1160px) */}
      <aside className="review-lab-col">
        <div className="lab-shell accent-top-card">
          <div className="lab-badge-row">
            <span className="chip primary">
              <Sliders size={13} /> Interactive Lab หลักประจำบท
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              ลองปรับค่าได้เลย
            </span>
          </div>
          <ChunkErrorBoundary
            resetKey={topic.labId}
            fallbackText="โหลด Interactive Lab ไม่สำเร็จชั่วคราว — ลองแตะรีเฟรชหน้าเพื่อโหลดใหม่ (ยังอ่านเนื้อหาด้านล่างได้ปกติ)"
          >
            <Suspense
              fallback={
                <div style={{ padding: '24px 0', textAlign: 'center', color: 'var(--text-sub)', fontSize: '0.86rem' }}>
                  กำลังโหลด Interactive Lab...
                </div>
              }
            >
              <LabRenderer labId={topic.labId} />
            </Suspense>
          </ChunkErrorBoundary>
        </div>
      </aside>

      {/* Lessons Column */}
      <section className="review-lessons-col">
        {/* Bespoke Visual Infographic Concept Map */}
        <div className="infographic-shell accent-top-card">
          <div className="lab-badge-row" style={{ marginBottom: 10 }}>
            <span className="chip infographic-badge-chip">
              <Sparkles size={13} /> แผนภาพสรุปหัวใจบทนี้ (Visual Infographic)
            </span>
            <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              สลับแท็บเพื่อดูภาพรวม
            </span>
          </div>
          <ChunkErrorBoundary
            resetKey={topic.id}
            fallbackText="โหลดแผนภาพ Infographic ไม่สำเร็จชั่วคราว — ยังอ่านเนื้อหาด้านล่างได้ปกติ"
          >
            <Suspense
              fallback={
                <div style={{ padding: '24px 0', textAlign: 'center', color: 'var(--text-sub)', fontSize: '0.84rem' }}>
                  กำลังโหลดแผนภาพ Infographic...
                </div>
              }
            >
              <InfographicRenderer topicId={topic.id} accent={accentColor} />
            </Suspense>
          </ChunkErrorBoundary>
        </div>

        {/* Lesson Controls */}
        <div className="section-head review-section-head" style={{ marginTop: 12 }}>
          <div style={{ minWidth: 0 }}>
            <h2 className="section-title">เนื้อหาแบบการ์ด ({topic.lessons.length} หัวข้อ)</h2>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 2 }}>
              {totalExamples} ตัวอย่าง • {topic.lessons.length} Lab ย่อย • เก็บแล้ว {doneCount}/{topic.lessons.length} หัวข้อ • ~{topic.readMinutes} นาที
            </div>
          </div>

          <div className="review-head-actions no-print">
            <div className="view-mode-switch" role="group" aria-label="เลือกรูปแบบการอ่าน">
              <button
                type="button"
                className={`view-mode-btn ${viewMode === 'story' ? 'active' : ''}`}
                aria-pressed={viewMode === 'story'}
                onClick={() => handleChangeViewMode('story')}
              >
                <Layers size={12} /> สไลด์การ์ด
              </button>
              <button
                type="button"
                className={`view-mode-btn ${viewMode === 'all' ? 'active' : ''}`}
                aria-pressed={viewMode === 'all'}
                onClick={() => handleChangeViewMode('all')}
              >
                <LayoutGrid size={12} /> ดูรวม
              </button>
            </div>
            <button type="button" className="chip primary" onClick={expandAll}>
              {topic.lessons.every((l) => openLessons[l.id]) ? 'ย่อทั้งหมด' : 'เปิดทั้งหมด'}
            </button>
          </div>
        </div>

        {/* Quick Jump TOC */}
        {topic.lessons.length > 2 && (
          <div className="lesson-toc no-print" role="navigation" aria-label="สารบัญหัวข้อย่อย">
            {topic.lessons.map((lesson, idx) => {
              const isDone = !!doneLessons[lesson.id];
              return (
                <button
                  key={lesson.id}
                  type="button"
                  className={`lesson-toc-pill ${openLessons[lesson.id] ? 'active' : ''} ${
                    isDone ? 'is-done' : ''
                  }`}
                  onClick={() => jumpToLesson(lesson.id)}
                >
                  <span className="lesson-toc-num">{isDone ? '✓' : idx + 1}</span>
                  <span className="lesson-toc-text">
                    {lesson.title.replace(/^\d+\.\s*/, '')}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {topic.lessons.map((lesson, idx) => {
          const isOpen = !!openLessons[lesson.id];
          const isDone = !!doneLessons[lesson.id];
          const slideCount = buildLessonSlides(lesson).length;
          const metaTags = [`${slideCount} การ์ดสั้น`, 'Interactive Lab'];
          if (lesson.workedExamples?.length) metaTags.push(`${lesson.workedExamples.length} ตัวอย่าง`);
          if (lesson.miniTable) metaTags.push('ตารางเทียบ');
          const cleanTitle = lesson.title.replace(/^\d+\.\s*/, '');

          return (
            <article key={lesson.id} id={`lesson-${lesson.id}`} className="lesson-card accent-top-card">
              <button
                type="button"
                className="lesson-header"
                aria-expanded={isOpen}
                onClick={() => toggleLesson(lesson.id)}
              >
                <div className="lesson-header-lead">
                  <span className={`lesson-num-badge ${isDone ? 'is-done' : ''}`}>
                    {isDone ? <CheckCircle2 size={16} /> : String(idx + 1).padStart(2, '0')}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="lesson-header-title">{cleanTitle}</div>
                    <div className="lesson-meta-sub">{metaTags.join(' • ')}</div>
                  </div>
                </div>
                <ChevronDown
                  size={20}
                  color="var(--text-muted)"
                  style={{ flexShrink: 0 }}
                  className={`lesson-chevron ${isOpen ? 'open' : ''}`}
                />
              </button>

              <div className={`accordion-wrap ${isOpen ? 'open' : ''}`}>
                <div className="accordion-inner">
                  <div className="lesson-body">
                    {mountedLessons[lesson.id] && (
                      <LessonStoryDeck
                        lesson={lesson}
                        subject={subject}
                        accentColor={accentColor}
                        viewMode={viewMode}
                        onChangeViewMode={handleChangeViewMode}
                        isDone={isDone}
                        onCompleteLesson={() => handleCompleteLesson(idx)}
                        hasNextLesson={idx + 1 < topic.lessons.length}
                        isEnglishSubject={isEnglishSubject}
                        speechReady={speechReady}
                        speakingKey={speakingKey}
                        speechRate={speechRate}
                        onToggleSpeak={toggleSpeak}
                        onCycleSpeed={cycleSpeed}
                      />
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {/* Mark complete & Jump to summary */}
        <div className="soft-card" style={{ display: 'grid', gap: 10, marginTop: 18 }}>
          <button
            type="button"
            className={`btn btn-full ${isReviewed ? 'btn-success' : 'btn-primary'}`}
            onClick={onToggleReviewed}
          >
            <CheckCircle2 size={18} />
            {isReviewed ? 'ทบทวนบทนี้ครบแล้ว ✓ (แตะเพื่อยกเลิก)' : 'ติ๊กว่าทบทวนบทนี้จบแล้ว'}
          </button>
          <button
            type="button"
            className="btn btn-soft btn-full"
            onClick={() => onGoNext('summary')}
          >
            ไปต่อ: อ่านสรุป &amp; โพยจดเข้าห้องสอบ →
          </button>
        </div>
      </section>
    </div>
  );
}
