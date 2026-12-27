import React, { useMemo, useState, useEffect } from 'react';
import {
  Play,
  Shuffle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  Trophy,
  ChevronRight,
  Sparkles,
  Zap,
} from 'lucide-react';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Shuffle choices while tracking the new correct index
function prepareQuestions(rawQuestions, shouldShuffleChoices = true) {
  return rawQuestions.map((q) => {
    if (!shouldShuffleChoices) return { ...q, displayChoices: q.choices, correctIdx: q.answer };
    const indexed = q.choices.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const mixed = shuffleArray(indexed);
    return {
      ...q,
      displayChoices: mixed.map((m) => m.text),
      correctIdx: mixed.findIndex((m) => m.isCorrect),
    };
  });
}

const CHOICE_LABELS = ['ก', 'ข', 'ค', 'ง'];

export default function QuizTab({
  topic,
  quizScores,
  wrongQuestionIds = [],
  onFinishSet,
  onRecordAnswer,
  onOpenGame,
}) {
  const [activeRun, setActiveRun] = useState(null);
  const [examMode, setExamMode] = useState('practice'); // 'practice' (instant explain) | 'timed' (exam style)
  const [elapsedSec, setElapsedSec] = useState(0);

  const allQuestions = useMemo(
    () => topic.quizSets.flatMap((s) => s.questions),
    [topic]
  );

  const wrongQuestions = useMemo(
    () => allQuestions.filter((q) => wrongQuestionIds.includes(q.id)),
    [allQuestions, wrongQuestionIds]
  );

  useEffect(() => {
    if (!activeRun || activeRun.finished) return;
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [activeRun]);

  const startSet = (setObj, isEndless = false) => {
    const sourceQuestions = isEndless
      ? shuffleArray(allQuestions).slice(0, Math.min(8, allQuestions.length))
      : setObj.questions;
    const prepared = prepareQuestions(sourceQuestions, true);
    setElapsedSec(0);
    setActiveRun({
      setId: setObj.id,
      title: setObj.title,
      questions: prepared,
      index: 0,
      answers: {}, // { qIndex: selectedIdx }
      finished: false,
      isEndless,
    });
  };

  const handleSelectChoice = (choiceIdx) => {
    if (!activeRun || activeRun.finished) return;
    const curQ = activeRun.questions[activeRun.index];
    if (examMode === 'practice' && activeRun.answers[activeRun.index] !== undefined) {
      return; // locked after answering in instant-feedback mode
    }
    const isCorrect = choiceIdx === curQ.correctIdx;
    onRecordAnswer(topic.id, curQ.id, isCorrect);
    setActiveRun((prev) => ({
      ...prev,
      answers: { ...prev.answers, [prev.index]: choiceIdx },
    }));
  };

  const finishRun = () => {
    if (!activeRun) return;
    let score = 0;
    activeRun.questions.forEach((q, idx) => {
      if (activeRun.answers[idx] === q.correctIdx) score += 1;
    });
    onFinishSet(`${topic.id}::${activeRun.setId}`, score, activeRun.questions.length);
    setActiveRun((prev) => ({ ...prev, finished: true, score }));
  };

  const nextQuestion = () => {
    if (!activeRun) return;
    if (activeRun.index + 1 < activeRun.questions.length) {
      setActiveRun((prev) => ({ ...prev, index: prev.index + 1 }));
    } else {
      finishRun();
    }
  };

  const startNextSequentialSet = () => {
    if (!activeRun) return;
    const curIdx = topic.quizSets.findIndex((s) => s.id === activeRun.setId);
    if (curIdx >= 0 && curIdx + 1 < topic.quizSets.length) {
      startSet(topic.quizSets[curIdx + 1], false);
    } else {
      startSet({ id: 'shuffle-loop', title: 'ชุดสุ่มวนสลับข้อ & สลับช้อยส์' }, true);
    }
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Lobby view: select quiz set
  if (!activeRun) {
    return (
      <div>
        <div className="soft-card" style={{ padding: '14px 16px' }}>
          <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 8 }}>
            เลือกรูปแบบการทำข้อสอบ
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button
              className={`sub-tab ${examMode === 'practice' ? 'active' : ''}`}
              style={{ minWidth: 0, padding: '10px 8px', fontSize: '0.8rem' }}
              onClick={() => setExamMode('practice')}
            >
              ฝึกหัด (เฉลยทันที)
            </button>
            <button
              className={`sub-tab ${examMode === 'timed' ? 'active' : ''}`}
              style={{ minWidth: 0, padding: '10px 8px', fontSize: '0.8rem' }}
              onClick={() => setExamMode('timed')}
            >
              สอบจริง (เฉลยตอนส่ง)
            </button>
          </div>
        </div>

        <div className="section-head" style={{ marginTop: 10 }}>
          <h2 className="section-title">เลือกชุดข้อสอบ ({topic.quizSets.length} ชุด + สุ่มวน)</h2>
        </div>

        <div className="quiz-lobby-grid">
        {topic.quizSets.map((set, i) => {
          const rec = quizScores[`${topic.id}::${set.id}`];
          return (
            <button key={set.id} className="quiz-set-card" onClick={() => startSet(set, false)}>
              <div>
                <div className="pill-row" style={{ marginBottom: 5 }}>
                  <span className="chip primary">ชุดที่ {i + 1}</span>
                  <span className="chip">{set.level}</span>
                  <span className="chip">{set.questions.length} ข้อ</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{set.title}</div>
                {rec && (
                  <div style={{ fontSize: '0.78rem', color: 'var(--success)', marginTop: 4 }}>
                    สูงสุด {rec.best}/{rec.total} คะแนน • ทำไปแล้ว {rec.attempts} รอบ
                  </div>
                )}
              </div>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 14,
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Play size={18} />
              </div>
            </button>
          );
        })}

        {/* Endless Shuffle Mode */}
        <button
          className="quiz-set-card"
          style={{
            background: 'linear-gradient(135deg, rgba(79,110,247,0.12), rgba(177,92,232,0.12))',
            borderColor: 'color-mix(in srgb, var(--primary) 30%, transparent)',
          }}
          onClick={() =>
            startSet({ id: 'shuffle-loop', title: 'ชุดสุ่มวนสลับข้อ & สลับช้อยส์' }, true)
          }
        >
          <div>
            <div className="pill-row" style={{ marginBottom: 5 }}>
              <span className="chip primary">
                <Sparkles size={12} /> วนทำได้ไม่ซ้ำ
              </span>
              <span className="chip">{Math.min(8, allQuestions.length)} ข้อสุ่ม</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
              โหมดสุ่มวนคละทุกชุด (Endless Loop)
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-sub)', marginTop: 3 }}>
              ดึงโจทย์ทุกชุดมาสลับลำดับและสลับตัวเลือกใหม่ทุกรอบ
            </div>
          </div>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 14,
              background: 'var(--primary)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Shuffle size={18} />
          </div>
        </button>

        {/* Topic Mini-Game Launcher */}
        {onOpenGame && (
          <div
            className="soft-card"
            style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(239,68,68,0.10))',
              borderColor: 'color-mix(in srgb, var(--warning) 32%, transparent)',
              padding: '14px 16px',
            }}
          >
            <div className="pill-row" style={{ marginBottom: 6 }}>
              <span className="chip warning">
                <Zap size={12} /> จำไวเฉพาะบทนี้
              </span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 3 }}>
              มินิเกมบทนี้: จับคู่คำสำคัญ หรือ Blitz 60 วิ
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-sub)', marginBottom: 10 }}>
              ฝึกดึงความจำคำสำคัญ สูตร และโจทย์ของบทนี้แบบจับเวลาคอมโบ
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ borderRadius: 13 }}
                onClick={() => onOpenGame('match')}
              >
                จับคู่ไว
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ borderRadius: 13 }}
                onClick={() => onOpenGame('blitz')}
              >
                Blitz 60 วิ
              </button>
            </div>
          </div>
        )}
        </div>

        {/* Mistake drill */}
        {wrongQuestions.length > 0 && (
          <button
            className="quiz-set-card"
            style={{ borderColor: 'color-mix(in srgb, var(--danger) 35%, transparent)' }}
            onClick={() =>
              startSet(
                {
                  id: 'mistakes',
                  title: 'ชุดซ่อมข้อที่เคยตอบผิด',
                  questions: wrongQuestions,
                },
                false
              )
            }
          >
            <div>
              <span className="chip danger" style={{ marginBottom: 5 }}>
                เก็บจุดอ่อน
              </span>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                ซ่อมเฉพาะข้อที่เคยผิด ({wrongQuestions.length} ข้อ)
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-sub)', marginTop: 3 }}>
                ตอบถูกแล้วจะถูกลบออกจากรายการข้อผิดอัตโนมัติ
              </div>
            </div>
            <RotateCcw size={20} color="var(--danger)" />
          </button>
        )}
      </div>
    );
  }

  // Result view
  if (activeRun.finished) {
    const total = activeRun.questions.length;
    const pct = Math.round((activeRun.score / total) * 100);
    return (
      <div>
        <div className="soft-card" style={{ textAlign: 'center', padding: '24px 18px' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 22,
              background: pct >= 70 ? 'var(--success-soft)' : 'var(--warning-soft)',
              color: pct >= 70 ? 'var(--success)' : 'var(--warning)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 10,
            }}
          >
            <Trophy size={32} />
          </div>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.35rem' }}>
            ได้ {activeRun.score} / {total} คะแนน ({pct}%)
          </h2>
          <p style={{ margin: '0 0 16px', color: 'var(--text-sub)', fontSize: '0.9rem' }}>
            ใช้เวลา {formatTime(elapsedSec)} •{' '}
            {pct >= 80
              ? 'แม่นมาก พร้อมเข้าห้องสอบเลย!'
              : pct >= 60
              ? 'มาถูกทางแล้ว ลองทวนข้อที่พลาดอีกนิด'
              : 'ลองกลับไปดูโพยสรุปแล้วกดวนทำใหม่อีกรอบนะ'}
          </p>

          <div style={{ display: 'grid', gap: 9 }}>
            <button className="btn btn-primary btn-full" onClick={startNextSequentialSet}>
              ทำชุดถัดไป / สุ่มวนรอบใหม่ →
            </button>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
              <button
                className="btn btn-soft"
                onClick={() =>
                  startSet(
                    {
                      id: activeRun.setId,
                      title: activeRun.title,
                      questions: activeRun.questions,
                    },
                    activeRun.isEndless
                  )
                }
              >
                <RotateCcw size={16} /> ทำชุดนี้ซ้ำ
              </button>
              <button className="btn btn-outline" onClick={() => setActiveRun(null)}>
                เลือกชุดอื่น
              </button>
            </div>
          </div>
        </div>

        <div className="section-head">
          <h3 className="section-title">เฉลยละเอียดทุกข้อ</h3>
        </div>
        {activeRun.questions.map((q, idx) => {
          const picked = activeRun.answers[idx];
          const ok = picked === q.correctIdx;
          return (
            <div key={idx} className="soft-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span className="chip">ข้อที่ {idx + 1}</span>
                <span className={`chip ${ok ? 'success' : 'danger'}`}>
                  {ok ? 'ตอบถูก ✓' : 'ตอบผิด ✗'}
                </span>
              </div>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>{q.q}</div>
              {!ok && picked !== undefined && (
                <div style={{ fontSize: '0.84rem', color: 'var(--danger)', marginBottom: 4 }}>
                  ที่เลือก: {q.displayChoices[picked]}
                </div>
              )}
              <div style={{ fontSize: '0.86rem', color: 'var(--success)', fontWeight: 700 }}>
                คำตอบที่ถูก: {q.displayChoices[q.correctIdx]}
              </div>
              <div className="explain-box">{q.explain}</div>
            </div>
          );
        })}
      </div>
    );
  }

  // Active question view
  const curQ = activeRun.questions[activeRun.index];
  const selected = activeRun.answers[activeRun.index];
  const answered = selected !== undefined;
  const showFeedbackNow = examMode === 'practice' && answered;
  const pctDone = ((activeRun.index + 1) / activeRun.questions.length) * 100;

  return (
    <div className="quiz-focus-wrap">
      <div className="soft-card" style={{ padding: '13px 16px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.82rem',
            marginBottom: 8,
          }}
        >
          <span style={{ fontWeight: 700 }}>
            ข้อ {activeRun.index + 1} / {activeRun.questions.length}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-sub)' }}>
            <Clock size={14} /> {formatTime(elapsedSec)}
          </span>
          <button
            style={{ fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 600 }}
            onClick={() => setActiveRun(null)}
          >
            ออก
          </button>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pctDone}%`, background: 'var(--primary)' }} />
        </div>
      </div>

      <div key={activeRun.index} className="soft-card pop-enter" style={{ padding: '18px' }}>
        <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700, marginBottom: 6 }}>
          {activeRun.title}
        </div>
        <div style={{ fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.55, marginBottom: 16 }}>
          {curQ.q}
        </div>

        <div className="choices-grid">
        {curQ.displayChoices.map((choiceText, ci) => {
          let cls = 'choice-btn';
          if (showFeedbackNow) {
            if (ci === curQ.correctIdx) cls += ' correct';
            else if (ci === selected) cls += ' wrong';
          } else if (ci === selected) {
            cls += ' selected';
          }

          return (
            <button key={ci} className={cls} onClick={() => handleSelectChoice(ci)}>
              <span className="choice-badge">{CHOICE_LABELS[ci]}</span>
              <span style={{ flex: 1, paddingTop: 2 }}>{choiceText}</span>
              {showFeedbackNow && ci === curQ.correctIdx && (
                <CheckCircle2 size={20} color="var(--success)" style={{ flexShrink: 0 }} />
              )}
              {showFeedbackNow && ci === selected && ci !== curQ.correctIdx && (
                <XCircle size={20} color="var(--danger)" style={{ flexShrink: 0 }} />
              )}
            </button>
          );
        })}
        </div>

        {showFeedbackNow && (
          <div className="explain-box pop-enter">
            <div style={{ fontWeight: 700, marginBottom: 4 }}>
              {selected === curQ.correctIdx ? 'ถูกต้อง! 🎉' : 'ยังไม่ถูก ลองดูเฉลยนะ:'}
            </div>
            {curQ.explain}
          </div>
        )}

        <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
          {activeRun.index > 0 && examMode === 'timed' && (
            <button
              className="btn btn-soft"
              onClick={() => setActiveRun((prev) => ({ ...prev, index: prev.index - 1 }))}
            >
              ย้อนกลับ
            </button>
          )}
          <button
            className="btn btn-primary btn-full"
            disabled={!answered}
            style={{ opacity: answered ? 1 : 0.45 }}
            onClick={nextQuestion}
          >
            {activeRun.index + 1 < activeRun.questions.length ? (
              <>
                ข้อถัดไป <ChevronRight size={18} />
              </>
            ) : (
              'ส่งข้อสอบ & ดูผลคะแนน'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
