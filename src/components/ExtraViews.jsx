import React, { useMemo, useState } from 'react';
import { Bookmark, Eye, EyeOff, Printer, RotateCcw, CheckCircle2, XCircle, Trophy, ChevronRight } from 'lucide-react';

export function BookmarksView({ subjects, bookmarks, onToggleBookmark, onOpenTopic }) {
  const [recall, setRecall] = useState(false);
  const [revealed, setRevealed] = useState({});

  const items = useMemo(() => {
    const out = [];
    for (const s of subjects) {
      for (const t of s.topics) {
        t.summary.cheatSheet.forEach((card, idx) => {
          const key = `${t.id}::${idx}`;
          if (bookmarks.includes(key)) {
            out.push({ key, subject: s, topic: t, card });
          }
        });
      }
    }
    return out;
  }, [subjects, bookmarks]);

  return (
    <div className="page-pad">
      <div className="soft-card no-print">
        <div style={{ fontWeight: 700, marginBottom: 8 }}>
          โพยสูตรที่บันทึกไว้ ({items.length} การ์ด)
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${recall ? 'btn-primary' : 'btn-soft'}`}
            onClick={() => {
              setRecall((v) => !v);
              setRevealed({});
            }}
          >
            {recall ? <Eye size={15} /> : <EyeOff size={15} />}
            {recall ? 'โหมดปิดสูตร (แตะเพื่อเฉลย)' : 'โหมดปิดสูตรไว้ท่อง'}
          </button>
          <button className="btn btn-sm btn-outline" onClick={() => window.print()}>
            <Printer size={15} /> พิมพ์โพยรวม
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="soft-card" style={{ textAlign: 'center', padding: 28, color: 'var(--text-sub)' }}>
          ยังไม่ได้บันทึกการ์ดสูตรไว้เลย
          <br />
          เข้าหน้า <b>สรุป → สรุปจดเข้าห้องสอบ</b> แล้วกดรูปบุ๊กมาร์กเพื่อรวมโพยส่วนตัวไว้ที่นี่
        </div>
      ) : (
        items.map(({ key, subject, topic, card }) => {
          const blur = recall && !revealed[key];
          return (
            <div key={key} className="cheat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <button
                  className="chip"
                  style={{ background: subject.softColor, color: subject.accent }}
                  onClick={() => onOpenTopic(subject.id, topic.id, 'summary')}
                >
                  {subject.emoji} {topic.title}
                </button>
                <button
                  className="icon-btn no-print"
                  style={{ width: 34, height: 34 }}
                  onClick={() => onToggleBookmark(key)}
                >
                  <Bookmark size={16} color="var(--primary)" fill="var(--primary)" />
                </button>
              </div>
              <div style={{ fontWeight: 700, marginTop: 8 }}>{card.title}</div>
              <div
                className={`cheat-formula ${blur ? 'blurred' : ''}`}
                onClick={() => recall && setRevealed((p) => ({ ...p, [key]: !p[key] }))}
              >
                {card.formula}
              </div>
              {card.trick && <div className="cheat-trick">ทริคจำ: {card.trick}</div>}
            </div>
          );
        })
      )}
    </div>
  );
}

const CHOICE_LABELS = ['ก', 'ข', 'ค', 'ง'];

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function MixedExamView({ title, subtitle, pool, onRecordAnswer, onExit }) {
  const [questions, setQuestions] = useState(() =>
    shuffle(pool)
      .slice(0, Math.min(12, pool.length))
      .map((item) => {
        const indexed = item.q.choices.map((text, i) => ({ text, ok: i === item.q.answer }));
        const mixed = shuffle(indexed);
        return {
          ...item,
          displayChoices: mixed.map((m) => m.text),
          correctIdx: mixed.findIndex((m) => m.ok),
        };
      })
  );
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(
      shuffle(pool)
        .slice(0, Math.min(12, pool.length))
        .map((item) => {
          const indexed = item.q.choices.map((text, i) => ({ text, ok: i === item.q.answer }));
          const mixed = shuffle(indexed);
          return {
            ...item,
            displayChoices: mixed.map((m) => m.text),
            correctIdx: mixed.findIndex((m) => m.ok),
          };
        })
    );
    setIdx(0);
    setAnswers({});
    setFinished(false);
  };

  if (pool.length === 0) {
    return (
      <div className="page-pad">
        <div className="soft-card" style={{ textAlign: 'center', padding: 28 }}>
          <div style={{ fontSize: '1.8rem', marginBottom: 6 }}>🎉</div>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>ไม่มีข้อผิดค้างอยู่แล้ว!</div>
          <div style={{ color: 'var(--text-sub)', fontSize: '0.88rem', marginBottom: 14 }}>
            ไปลองทำข้อสอบบทอื่นเพิ่มเติมได้เลย
          </div>
          <button className="btn btn-primary" onClick={onExit}>
            กลับหน้าหลัก
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    const score = questions.reduce((s, item, i) => s + (answers[i] === item.correctIdx ? 1 : 0), 0);
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="page-pad">
        <div className="soft-card" style={{ textAlign: 'center', padding: 22 }}>
          <Trophy size={36} color="var(--primary)" style={{ marginBottom: 8 }} />
          <h2 style={{ margin: '0 0 6px' }}>
            คะแนนรวม {score} / {questions.length} ({pct}%)
          </h2>
          <p style={{ margin: '0 0 16px', color: 'var(--text-sub)', fontSize: '0.88rem' }}>{title}</p>
          <div style={{ display: 'grid', gap: 9 }}>
            <button className="btn btn-primary btn-full" onClick={restart}>
              <RotateCcw size={16} /> สุ่มชุดใหม่วนทำอีก
            </button>
            <button className="btn btn-soft btn-full" onClick={onExit}>
              กลับ
            </button>
          </div>
        </div>
      </div>
    );
  }

  const cur = questions[idx];
  const picked = answers[idx];
  const answered = picked !== undefined;

  return (
    <div className="page-pad">
      <div className="soft-card" style={{ padding: '12px 15px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 6 }}>
          <span style={{ fontWeight: 700 }}>{title}</span>
          <span>
            ข้อ {idx + 1}/{questions.length}
          </span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${((idx + 1) / questions.length) * 100}%`, background: 'var(--primary)' }}
          />
        </div>
      </div>

      <div className="soft-card">
        <div className="pill-row" style={{ marginBottom: 8 }}>
          <span className="chip primary">{cur.topicTitle}</span>
        </div>
        <div style={{ fontWeight: 700, fontSize: '1.02rem', marginBottom: 14 }}>{cur.q.q}</div>

        {cur.displayChoices.map((c, ci) => {
          let cls = 'choice-btn';
          if (answered) {
            if (ci === cur.correctIdx) cls += ' correct';
            else if (ci === picked) cls += ' wrong';
          }
          return (
            <button
              key={ci}
              className={cls}
              onClick={() => {
                if (answered) return;
                onRecordAnswer(cur.topicId, cur.q.id, ci === cur.correctIdx);
                setAnswers((prev) => ({ ...prev, [idx]: ci }));
              }}
            >
              <span className="choice-badge">{CHOICE_LABELS[ci]}</span>
              <span style={{ flex: 1, paddingTop: 2 }}>{c}</span>
              {answered && ci === cur.correctIdx && <CheckCircle2 size={20} color="var(--success)" />}
              {answered && ci === picked && ci !== cur.correctIdx && (
                <XCircle size={20} color="var(--danger)" />
              )}
            </button>
          );
        })}

        {answered && <div className="explain-box">{cur.q.explain}</div>}

        <button
          className="btn btn-primary btn-full"
          style={{ marginTop: 14, opacity: answered ? 1 : 0.45 }}
          disabled={!answered}
          onClick={() => (idx + 1 < questions.length ? setIdx(idx + 1) : setFinished(true))}
        >
          {idx + 1 < questions.length ? (
            <>
              ข้อถัดไป <ChevronRight size={17} />
            </>
          ) : (
            'ดูสรุปคะแนน'
          )}
        </button>
      </div>
    </div>
  );
}
