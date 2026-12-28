import React from 'react';
import {
  BookOpen,
  FileText,
  ClipboardCheck,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Sliders,
  Zap,
} from 'lucide-react';

export default function SubjectView({
  subject,
  progress,
  onSelectTopic,
  onStartSubjectMock,
  onOpenGame,
}) {
  const totalQ = subject.topics.reduce(
    (sum, t) => sum + t.quizSets.reduce((a, b) => a + b.questions.length, 0),
    0
  );

  return (
    <div className="page-pad">
      <section
        className="hero-card"
        style={{
          background: `linear-gradient(135deg, color-mix(in srgb, color-mix(in srgb, ${subject.accent} 66%, #0f172a) 84%, transparent), color-mix(in srgb, color-mix(in srgb, ${subject.accent} 58%, #0f172a) 72%, transparent))`,
          marginBottom: 16,
        }}
      >
        <div className="hero-badge">
          <span>{subject.emoji}</span> วิชาหลัก ม.4 เทอม 2
        </div>
        <h1 className="hero-title">{subject.name}</h1>
        <p className="hero-desc" style={{ marginBottom: 14 }}>
          {subject.description}
        </p>
        <div className="subject-hero-actions">
          <button
            className="btn"
            style={{
              background: 'rgba(255,255,255,0.22)',
              color: '#fff',
              width: '100%',
              borderRadius: 18,
            }}
            onClick={() => onStartSubjectMock(subject.id)}
          >
            <Sparkles size={17} /> สอบรวมทั้งวิชา (สุ่มจากคลัง {totalQ} ข้อ)
          </button>
          {onOpenGame && (
            <button
              className="btn btn-sm"
              style={{
                background: 'rgba(255,255,255,0.14)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.28)',
                width: '100%',
                borderRadius: 16,
              }}
              onClick={() => onOpenGame(subject.id, null, 'match')}
            >
              <Zap size={15} /> มินิเกมจำไววิชานี้ (จับคู่ไว / Blitz 60 วิ)
            </button>
          )}
        </div>
      </section>

      <div className="section-head">
        <h2 className="section-title">เลือกเนื้อหาที่ต้องการติว ({subject.topics.length} บท)</h2>
      </div>

      <div className="topic-grid">
      {subject.topics.map((topic, idx) => {
        const isReviewed = progress.reviewedTopics.includes(topic.id);
        const isSummaryRead = progress.summaryRead.includes(topic.id);
        const topicQCount = topic.quizSets.reduce((a, b) => a + b.questions.length, 0);
        const setsDone = topic.quizSets.filter(
          (set) => progress.quizScores[`${topic.id}::${set.id}`]
        ).length;

        return (
          <div
            key={topic.id}
            className="topic-card accent-top-card"
            style={{ cursor: 'default', '--card-accent': subject.accent }}
          >
            <div
              className="topic-card-top"
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectTopic(subject.id, topic.id, 'review')}
            >
              <div>
                <div className="pill-row" style={{ marginBottom: 6 }}>
                  <span
                    className="chip"
                    style={{
                      background: subject.softColor,
                      color: subject.accent,
                      fontWeight: 800,
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="chip warning">{topic.examWeight}</span>
                  {isReviewed && (
                    <span className="chip success">
                      <CheckCircle2 size={12} /> ทบทวนแล้ว
                    </span>
                  )}
                </div>
                <h3 className="topic-card-title">{topic.title}</h3>
                <p className="topic-card-sub">{topic.subtitle}</p>
              </div>
              <ChevronRight size={20} color="var(--text-muted)" />
            </div>

            <div className="pill-row" style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>
              <span className="chip">
                <Sliders size={12} /> {1 + topic.lessons.length} Interactive Labs
              </span>
              <span className="chip">
                {topic.quizSets.length} ชุด ({topicQCount} ข้อ)
              </span>
              {setsDone > 0 && (
                <span className="chip primary">
                  ทำแล้ว {setsDone}/{topic.quizSets.length} ชุด
                </span>
              )}
              {isSummaryRead && <span className="chip success">อ่านสรุปแล้ว</span>}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 8,
                marginTop: 'auto',
              }}
            >
              <button
                className="btn btn-soft btn-sm"
                style={{ borderRadius: 15, padding: '10px 6px' }}
                onClick={() => onSelectTopic(subject.id, topic.id, 'review')}
              >
                <BookOpen size={15} /> ทบทวน
              </button>
              <button
                className="btn btn-soft btn-sm"
                style={{ borderRadius: 15, padding: '10px 6px' }}
                onClick={() => onSelectTopic(subject.id, topic.id, 'summary')}
              >
                <FileText size={15} /> สรุป/โพย
              </button>
              <button
                className="btn btn-primary btn-sm"
                style={{ borderRadius: 15, padding: '10px 6px', boxShadow: 'none' }}
                onClick={() => onSelectTopic(subject.id, topic.id, 'quiz')}
              >
                <ClipboardCheck size={15} /> ทดสอบ
              </button>
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
}
