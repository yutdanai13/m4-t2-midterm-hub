import React, { Suspense, lazy, useState } from 'react';
import {
  ChevronDown,
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Sliders,
} from 'lucide-react';

const LabRenderer = lazy(() => import('./labs/LabRenderer.jsx'));

export default function ReviewTab({ topic, isReviewed, onToggleReviewed, onGoNext }) {
  const [openLessons, setOpenLessons] = useState(() =>
    topic.lessons.reduce((acc, l, i) => ({ ...acc, [l.id]: i === 0 }), {})
  );
  const [revealedExamples, setRevealedExamples] = useState({});

  const toggleLesson = (id) => {
    setOpenLessons((prev) => ({ ...prev, [id]: !prev[id] }));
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
        <Suspense
          fallback={
            <div style={{ padding: '24px 0', textAlign: 'center', color: 'var(--text-sub)', fontSize: '0.86rem' }}>
              กำลังโหลด Interactive Lab...
            </div>
          }
        >
          <LabRenderer labId={topic.labId} />
        </Suspense>
      </div>

      {/* Lesson Controls */}
      <div className="section-head" style={{ marginTop: 8 }}>
        <h2 className="section-title">เนื้อหาละเอียด ({topic.lessons.length} หัวข้อ)</h2>
        <button className="chip primary" onClick={expandAll}>
          {topic.lessons.every((l) => openLessons[l.id]) ? 'ย่อทั้งหมด' : 'เปิดอ่านทั้งหมด'}
        </button>
      </div>

      {topic.lessons.map((lesson) => {
        const isOpen = !!openLessons[lesson.id];
        return (
          <article key={lesson.id} className="lesson-card">
            <button className="lesson-header" onClick={() => toggleLesson(lesson.id)}>
              <span>{lesson.title}</span>
              <ChevronDown
                size={20}
                color="var(--text-muted)"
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

                  {lesson.keyBoxes?.map((box, i) => (
                    <div key={i} className="formula-box">
                      <div className="formula-label">{box.label}</div>
                      <div className="formula-text">{box.formula}</div>
                      {box.note && <div className="formula-note">{box.note}</div>}
                    </div>
                  ))}

                  {lesson.workedExamples?.map((ex, i) => {
                    const exKey = `${lesson.id}-${i}`;
                    const shown = !!revealedExamples[exKey];
                    return (
                      <div key={exKey} className="example-box">
                        <div className="chip primary" style={{ marginBottom: 7 }}>
                          ตัวอย่างโจทย์ที่ {i + 1}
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
          ไปต่อ: อ่านสรุป & โพยจดเข้าห้องสอบ →
        </button>
      </div>
    </div>
  );
}
