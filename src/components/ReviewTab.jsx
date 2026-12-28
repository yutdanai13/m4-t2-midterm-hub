import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  ChevronDown,
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Sliders,
  BookMarked,
  ListChecks,
  Table2,
  Volume2,
  Square,
  Gauge,
  Sparkles,
} from 'lucide-react';
import {
  extractEnglishSentences,
  isSpeechSupported,
  speakSegments,
  stopSpeech,
} from '../utils/speech.js';

const LabRenderer = lazy(() => import('./labs/LabRenderer.jsx'));
const InfographicRenderer = lazy(() => import('./infographics/InfographicRenderer.jsx'));
import LessonLabRenderer from './labs/lessonLabs/LessonLabRenderer.jsx';
const SPEEDS = [0.85, 1, 1.25];

class ChunkErrorBoundary extends React.Component {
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
        <div style={{ padding: '18px 0', textAlign: 'center', color: 'var(--text-sub)', fontSize: '0.86rem' }}>
          {this.props.fallbackText ||
            'โหลดส่วนนี้ไม่สำเร็จชั่วคราว — ลองแตะรีเฟรชหน้าเพื่อโหลดใหม่ (ยังอ่านเนื้อหาด้านล่างได้ปกติ)'}
        </div>
      );
    }
    return this.props.children;
  }
}

const LEVEL_CHIP_CLASS = {
  พื้นฐาน: 'primary',
  ประยุกต์: 'warning',
  แนวข้อสอบ: 'danger',
};

export default function ReviewTab({ topic, subject, isReviewed, onToggleReviewed, onGoNext }) {
  const [openLessons, setOpenLessons] = useState(() =>
    topic.lessons.reduce((acc, l, i) => ({ ...acc, [l.id]: i === 0 }), {})
  );
  const [mountedLessons, setMountedLessons] = useState(() =>
    topic.lessons[0] ? { [topic.lessons[0].id]: true } : {}
  );
  const [revealedExamples, setRevealedExamples] = useState({});
  const [speakingKey, setSpeakingKey] = useState(null);
  const [rateIdx, setRateIdx] = useState(1);
  const speechRate = SPEEDS[rateIdx];
  const speechReady = isSpeechSupported();
  const isEnglishSubject = subject?.id === 'english';
  const accentColor = subject?.accent || 'var(--primary)';

  useEffect(() => {
    setOpenLessons(topic.lessons.reduce((acc, l, i) => ({ ...acc, [l.id]: i === 0 }), {}));
    setMountedLessons(topic.lessons[0] ? { [topic.lessons[0].id]: true } : {});
    setRevealedExamples({});
    stopSpeech();
    setSpeakingKey(null);
    return () => stopSpeech();
  }, [topic.id, topic.lessons]);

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

  const toggleExample = (key) => {
    setRevealedExamples((prev) => ({ ...prev, [key]: !prev[key] }));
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
        <div className="section-head" style={{ marginTop: 12 }}>
        <div>
          <h2 className="section-title">เนื้อหาละเอียด ({topic.lessons.length} หัวข้อ)</h2>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 2 }}>
            {totalExamples} ตัวอย่างโจทย์ • {topic.lessons.length} Lab ย่อยในหัวข้อ • ใช้เวลาอ่านประมาณ {topic.readMinutes} นาที
          </div>
        </div>
        <button className="chip primary" onClick={expandAll}>
          {topic.lessons.every((l) => openLessons[l.id]) ? 'ย่อทั้งหมด' : 'เปิดอ่านทั้งหมด'}
        </button>
      </div>

      {/* Quick Jump TOC */}
      {topic.lessons.length > 2 && (
        <div className="lesson-toc no-print" role="navigation" aria-label="สารบัญหัวข้อย่อย">
          {topic.lessons.map((lesson, idx) => (
            <button
              key={lesson.id}
              type="button"
              className={`lesson-toc-pill ${openLessons[lesson.id] ? 'active' : ''}`}
              onClick={() => jumpToLesson(lesson.id)}
            >
              <span className="lesson-toc-num">{idx + 1}</span>
              <span className="lesson-toc-text">
                {lesson.title.replace(/^\d+\.\s*/, '')}
              </span>
            </button>
          ))}
        </div>
      )}

      {topic.lessons.map((lesson, idx) => {
        const isOpen = !!openLessons[lesson.id];
        const metaTags = [];
        if (lesson.keyTerms?.length) metaTags.push(`${lesson.keyTerms.length} คำสำคัญ`);
        if (lesson.miniTable) metaTags.push('ตารางเทียบ');
        if (lesson.stepGuide) metaTags.push('วิธีคิดเป็นขั้น');
        metaTags.push('Interactive Lab');
        if (lesson.workedExamples?.length) metaTags.push(`${lesson.workedExamples.length} ตัวอย่าง`);

        const lessonAudioKey = `lesson-${lesson.id}`;
        const isLessonPlaying = speakingKey === lessonAudioKey;
        const lessonEnSamples = isEnglishSubject
          ? extractEnglishSentences(lesson.body.join('\n'))
          : [];
        const cleanTitle = lesson.title.replace(/^\d+\.\s*/, '');

        return (
          <article key={lesson.id} id={`lesson-${lesson.id}`} className="lesson-card accent-top-card">
            <button className="lesson-header" onClick={() => toggleLesson(lesson.id)}>
              <div className="lesson-header-lead">
                <span className="lesson-num-badge">{String(idx + 1).padStart(2, '0')}</span>
                <div style={{ minWidth: 0 }}>
                  <div className="lesson-header-title">{cleanTitle}</div>
                  {metaTags.length > 0 && (
                    <div className="lesson-meta-sub">{metaTags.join(' • ')}</div>
                  )}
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
                  {speechReady && (
                    <div className="lesson-audio-row no-print">
                      <button
                        type="button"
                        className={`chip ${isLessonPlaying ? 'primary' : ''}`}
                        onClick={() =>
                          toggleSpeak(lessonAudioKey, [
                            { text: lesson.title, lang: 'th-TH' },
                            ...lesson.body.map((p) => ({ text: p })),
                            ...(lesson.pitfall
                              ? [{ text: `ระวังจุดหลอกออกสอบ ${lesson.pitfall}`, lang: 'th-TH' }]
                              : []),
                          ])
                        }
                      >
                        {isLessonPlaying ? <Square size={12} /> : <Volume2 size={13} />}
                        {isLessonPlaying ? 'หยุดฟังหัวข้อนี้' : 'ฟังหัวข้อนี้'}
                      </button>
                      <button
                        type="button"
                        className="chip"
                        onClick={() => {
                          setRateIdx((i) => (i + 1) % SPEEDS.length);
                          if (speakingKey) {
                            stopSpeech();
                            setSpeakingKey(null);
                          }
                        }}
                        title="ปรับความเร็วเสียง"
                      >
                        <Gauge size={12} /> {speechRate}×
                      </button>
                    </div>
                  )}

                  {lesson.body.map((p, i) => (
                    <p key={i} className="lesson-p">
                      {p}
                    </p>
                  ))}

                  {speechReady && lessonEnSamples.length > 0 && (
                    <div className="en-audio-box no-print">
                      <div className="lesson-subblock-head" style={{ marginBottom: 6 }}>
                        <Volume2 size={14} color="var(--primary)" />
                        <span>กดฟังออกเสียงประโยคตัวอย่าง (EN)</span>
                      </div>
                      <div className="en-audio-row" style={{ marginTop: 0 }}>
                        {lessonEnSamples.map((sent, si) => {
                          const enKey = `les-en-${lesson.id}-${si}`;
                          const playingEn = speakingKey === enKey;
                          return (
                            <button
                              key={enKey}
                              type="button"
                              className={`en-audio-pill ${playingEn ? 'playing' : ''}`}
                              onClick={() =>
                                toggleSpeak(enKey, [{ text: sent, lang: 'en-US' }], 0.92)
                              }
                            >
                              {playingEn ? <Square size={11} /> : <Volume2 size={12} />}
                              <span>{sent}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {lesson.keyTerms?.length > 0 && (
                    <div className="key-terms-box">
                      <div className="lesson-subblock-head">
                        <BookMarked size={15} color="var(--primary)" />
                        <span>นิยาม &amp; คำสำคัญที่ต้องแม่น</span>
                      </div>
                      <dl className="key-terms-list">
                        {lesson.keyTerms.map((item, i) => (
                          <div key={i} className="key-term-row">
                            <dt className="key-term-name">{item.term}</dt>
                            <dd className="key-term-def">{item.def}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {lesson.keyBoxes?.map((box, i) => (
                    <div key={i} className="formula-box">
                      <div className="formula-label">{box.label}</div>
                      <div className="formula-text">{box.formula}</div>
                      {box.note && <div className="formula-note">{box.note}</div>}
                    </div>
                  ))}

                  {lesson.miniTable && (
                    <div className="mini-table-box">
                      {lesson.miniTable.title && (
                        <div className="lesson-subblock-head">
                          <Table2 size={15} color="var(--primary)" />
                          <span>{lesson.miniTable.title}</span>
                        </div>
                      )}
                      <div className="compare-table-wrap" style={{ margin: '6px 0 0' }}>
                        <table className="compare-table">
                          <thead>
                            <tr>
                              {lesson.miniTable.headers.map((h, hi) => (
                                <th key={hi}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {lesson.miniTable.rows.map((row, ri) => (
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

                  {lesson.stepGuide && (
                    <div className="step-guide-box">
                      <div className="lesson-subblock-head">
                        <ListChecks size={15} color="var(--success)" />
                        <span>{lesson.stepGuide.title || 'ขั้นตอนวิธีคิดทำโจทย์'}</span>
                      </div>
                      <ol className="step-guide-list">
                        {lesson.stepGuide.steps.map((s, si) => (
                          <li key={si}>{s}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {mountedLessons[lesson.id] && (
                    <div className="lesson-lab-box no-print">
                      <div className="lab-badge-row lesson-lab-badge-row">
                        <span className="chip lesson-lab-chip">
                          <Sliders size={12} /> Interactive Lab ประจำหัวข้อนี้
                        </span>
                        <span className="lesson-lab-hint">ลองปรับค่า / กดทดสอบ</span>
                      </div>
                      <ChunkErrorBoundary
                        resetKey={lesson.id}
                        fallbackText="โหลด Lab ประจำหัวข้อนี้ไม่สำเร็จชั่วคราว — ลองรีเฟรชหน้า (ยังอ่านเนื้อหาและตัวอย่างด้านล่างได้ปกติ)"
                      >
                        <Suspense
                          fallback={
                            <div className="lesson-lab-loading">กำลังโหลด Interactive Lab...</div>
                          }
                        >
                          <LessonLabRenderer
                            subjectId={subject?.id}
                            lessonId={lesson.id}
                            accent={accentColor}
                          />
                        </Suspense>
                      </ChunkErrorBoundary>
                    </div>
                  )}

                  {lesson.workedExamples?.map((ex, i) => {
                    const exKey = `${lesson.id}-${i}`;
                    const shown = !!revealedExamples[exKey];
                    const levelCls = LEVEL_CHIP_CLASS[ex.level] || 'primary';
                    const exEnSamples = isEnglishSubject
                      ? extractEnglishSentences(`${ex.question}\n${ex.answer}`)
                      : [];
                    return (
                      <div key={exKey} className="example-box">
                        <div className="example-head-row">
                          <span className="chip primary">ตัวอย่างโจทย์ที่ {i + 1}</span>
                          {ex.level && (
                            <span className={`chip ${levelCls}`}>{ex.level}</span>
                          )}
                        </div>
                        <div className="example-q">{ex.question}</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, alignItems: 'center' }}>
                          <button
                            className="btn btn-outline btn-sm"
                            style={{ borderRadius: 12 }}
                            onClick={() => toggleExample(exKey)}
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
                                toggleSpeak(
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
                                <li key={si}>{st}</li>
                              ))}
                            </ol>
                            <div className="example-ans">คำตอบ: {ex.answer}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {lesson.pitfall && (
                    <div className="pitfall-box">
                      <AlertTriangle size={18} className="pitfall-icon" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <b>ระวังจุดหลอกออกสอบ: </b>
                        {lesson.pitfall}
                      </div>
                    </div>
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
          className={`btn btn-full ${isReviewed ? 'btn-success' : 'btn-primary'}`}
          onClick={onToggleReviewed}
        >
          <CheckCircle2 size={18} />
          {isReviewed ? 'ทบทวนบทนี้ครบแล้ว ✓ (แตะเพื่อยกเลิก)' : 'ติ๊กว่าทบทวนบทนี้จบแล้ว'}
        </button>
        <button className="btn btn-soft btn-full" onClick={() => onGoNext('summary')}>
          ไปต่อ: อ่านสรุป &amp; โพยจดเข้าห้องสอบ →
        </button>
      </div>
      </section>
    </div>
  );
}


