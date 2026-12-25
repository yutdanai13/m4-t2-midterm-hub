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
} from 'lucide-react';

const LabRenderer = lazy(() => import('./labs/LabRenderer.jsx'));

class LabErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidUpdate(prevProps) {
    if (prevProps.labId !== this.props.labId && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '18px 0', textAlign: 'center', color: 'var(--text-sub)', fontSize: '0.86rem' }}>
          โหลด Interactive Lab ไม่สำเร็จชั่วคราว — ลองแตะรีเฟรชหน้าเพื่อโหลดใหม่ (ยังอ่านเนื้อหาด้านล่างได้ปกติ)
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

export default function ReviewTab({ topic, isReviewed, onToggleReviewed, onGoNext }) {
  const [openLessons, setOpenLessons] = useState(() =>
    topic.lessons.reduce((acc, l, i) => ({ ...acc, [l.id]: i === 0 }), {})
  );
  const [revealedExamples, setRevealedExamples] = useState({});

  useEffect(() => {
    setOpenLessons(topic.lessons.reduce((acc, l, i) => ({ ...acc, [l.id]: i === 0 }), {}));
    setRevealedExamples({});
  }, [topic.id, topic.lessons]);

  const toggleLesson = (id) => {
    setOpenLessons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const jumpToLesson = (id) => {
    setOpenLessons((prev) => ({ ...prev, [id]: true }));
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
  };

  const totalExamples = topic.lessons.reduce(
    (sum, l) => sum + (l.workedExamples?.length || 0),
    0
  );

  return (
    <div>
      {/* Interactive Lab Section */}
      <div className="lab-shell">
        <div className="lab-badge-row">
          <span className="chip primary">
            <Sliders size={13} /> Interactive Lab เล่นให้เห็นภาพจริง
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            ลองปรับค่าได้เลย
          </span>
        </div>
        <LabErrorBoundary labId={topic.labId}>
          <Suspense
            fallback={
              <div style={{ padding: '24px 0', textAlign: 'center', color: 'var(--text-sub)', fontSize: '0.86rem' }}>
                กำลังโหลด Interactive Lab...
              </div>
            }
          >
            <LabRenderer labId={topic.labId} />
          </Suspense>
        </LabErrorBoundary>
      </div>

      {/* Lesson Controls */}
      <div className="section-head" style={{ marginTop: 8 }}>
        <div>
          <h2 className="section-title">เนื้อหาละเอียด ({topic.lessons.length} หัวข้อ)</h2>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 2 }}>
            {totalExamples} ตัวอย่างโจทย์พร้อมวิธีทำ • ใช้เวลาอ่านประมาณ {topic.readMinutes} นาที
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

      {topic.lessons.map((lesson) => {
        const isOpen = !!openLessons[lesson.id];
        const metaTags = [];
        if (lesson.keyTerms?.length) metaTags.push(`${lesson.keyTerms.length} คำสำคัญ`);
        if (lesson.miniTable) metaTags.push('ตารางเทียบ');
        if (lesson.stepGuide) metaTags.push('วิธีคิดเป็นขั้น');
        if (lesson.workedExamples?.length) metaTags.push(`${lesson.workedExamples.length} ตัวอย่าง`);

        return (
          <article key={lesson.id} id={`lesson-${lesson.id}`} className="lesson-card">
            <button className="lesson-header" onClick={() => toggleLesson(lesson.id)}>
              <div style={{ minWidth: 0 }}>
                <div>{lesson.title}</div>
                {metaTags.length > 0 && (
                  <div className="lesson-meta-sub">{metaTags.join(' • ')}</div>
                )}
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
                  {lesson.body.map((p, i) => (
                    <p key={i} className="lesson-p">
                      {p}
                    </p>
                  ))}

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

                  {lesson.workedExamples?.map((ex, i) => {
                    const exKey = `${lesson.id}-${i}`;
                    const shown = !!revealedExamples[exKey];
                    const levelCls = LEVEL_CHIP_CLASS[ex.level] || 'primary';
                    return (
                      <div key={exKey} className="example-box">
                        <div className="example-head-row">
                          <span className="chip primary">ตัวอย่างโจทย์ที่ {i + 1}</span>
                          {ex.level && (
                            <span className={`chip ${levelCls}`}>{ex.level}</span>
                          )}
                        </div>
                        <div className="example-q">{ex.question}</div>
                        <button
                          className="btn btn-outline btn-sm"
                          style={{ borderRadius: 12 }}
                          onClick={() => toggleExample(exKey)}
                        >
                          {shown ? <EyeOff size={15} /> : <Eye size={15} />}
                          {shown ? 'ซ่อนวิธีทำ' : 'ดูวิธีทำทีละขั้น'}
                        </button>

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
                      <AlertTriangle size={18} color="var(--warning)" style={{ flexShrink: 0, marginTop: 2 }} />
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
    </div>
  );
}

