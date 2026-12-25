import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Zap,
  Flame,
  Trophy,
  Clock,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Sparkles,
  Play,
  Volume2,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { isSpeechSupported, speakSegments, stopSpeech } from '../utils/speech.js';

const CHOICE_LABELS = ['ก', 'ข', 'ค', 'ง'];
const MATCH_PAIRS_PER_ROUND = 5;
const BLITZ_DURATION_SEC = 60;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function truncate(str, max = 96) {
  if (!str) return '';
  const single = String(str).replace(/\s*\n\s*/g, ' • ').replace(/\s+/g, ' ').trim();
  return single.length > max ? `${single.slice(0, max - 1)}…` : single;
}

function buildMatchPool(subjects, subjectId, topicId) {
  const pairs = [];
  const seenLeft = new Set();

  for (const s of subjects) {
    if (subjectId && subjectId !== 'all' && s.id !== subjectId) continue;
    for (const t of s.topics) {
      if (topicId && t.id !== topicId) continue;

      for (const l of t.lessons || []) {
        for (const kt of l.keyTerms || []) {
          const left = truncate(kt.term, 54);
          const right = truncate(kt.def, 105);
          const norm = left.toLowerCase();
          if (left && right && !seenLeft.has(norm)) {
            seenLeft.add(norm);
            pairs.push({
              id: `kt::${t.id}::${pairs.length}`,
              left,
              right,
              tag: `${s.emoji} ${t.title}`,
              kind: 'คำสำคัญ',
            });
          }
        }
      }

      for (const c of t.summary?.cheatSheet || []) {
        const left = truncate(c.title, 54);
        const right = truncate(c.formula || c.trick, 105);
        const norm = left.toLowerCase();
        if (left && right && !seenLeft.has(norm)) {
          seenLeft.add(norm);
          pairs.push({
            id: `cs::${t.id}::${pairs.length}`,
            left,
            right,
            tag: `${s.emoji} ${c.tag || t.title}`,
            kind: 'สูตร/ทริค',
          });
        }
      }
    }
  }
  return pairs;
}

function buildBlitzPool(subjects, subjectId, topicId) {
  const realQuestions = [];
  const keyTermsPool = [];

  for (const s of subjects) {
    if (subjectId && subjectId !== 'all' && s.id !== subjectId) continue;
    for (const t of s.topics) {
      if (topicId && t.id !== topicId) continue;

      for (const set of t.quizSets || []) {
        for (const q of set.questions || []) {
          realQuestions.push({
            id: q.id,
            topicId: t.id,
            badge: `${s.emoji} ${t.title}`,
            question: q.q,
            choices: q.choices,
            answer: q.answer,
            explain: q.explain,
            isRealQuiz: true,
          });
        }
      }

      for (const l of t.lessons || []) {
        for (const kt of l.keyTerms || []) {
          if (kt.term && kt.def) {
            keyTermsPool.push({
              topicId: t.id,
              badge: `${s.emoji} ${t.title}`,
              term: kt.term,
              def: kt.def,
            });
          }
        }
      }
    }
  }

  // Also create quick key-term recognition items if pool is small (< 24 items)
  const synthetic = [];
  if (realQuestions.length < 24 && keyTermsPool.length >= 4) {
    const shuffledTerms = shuffle(keyTermsPool);
    for (let i = 0; i < Math.min(12, shuffledTerms.length); i++) {
      const target = shuffledTerms[i];
      const distractors = shuffle(
        keyTermsPool.filter((k) => k.term !== target.term)
      ).slice(0, 3);
      if (distractors.length < 3) continue;
      synthetic.push({
        id: `syn-kt-${i}-${target.topicId}`,
        topicId: target.topicId,
        badge: `${target.badge} • คำสำคัญ`,
        question: `"${target.term}" ตรงกับความหมายข้อใดมากที่สุด?`,
        choices: [
          truncate(target.def, 110),
          ...distractors.map((d) => truncate(d.def, 110)),
        ],
        answer: 0,
        explain: `${target.term}: ${target.def}`,
        isRealQuiz: false,
      });
    }
  }

  return shuffle([...realQuestions, ...synthetic]).map((item) => {
    const indexed = item.choices.map((text, idx) => ({
      text,
      isCorrect: idx === item.answer,
    }));
    const mixed = shuffle(indexed);
    return {
      ...item,
      displayChoices: mixed.map((m) => m.text),
      correctIdx: mixed.findIndex((m) => m.isCorrect),
    };
  });
}

export default function MemoryGameView({
  subjects,
  initialSubjectId = 'all',
  initialTopicId = null,
  initialMode = 'match',
  gameStats,
  onSaveGameResult,
  onRecordAnswer,
  onExit,
}) {
  const [mode, setMode] = useState(initialMode); // 'match' | 'blitz'
  const [scopeSubjectId, setScopeSubjectId] = useState(initialSubjectId || 'all');
  const [scopeTopicId, setScopeTopicId] = useState(initialTopicId || null);
  const [phase, setPhase] = useState('lobby'); // 'lobby' | 'playing' | 'result'

  // ===== Memory Match State =====
  const [matchLeft, setMatchLeft] = useState([]);
  const [matchRight, setMatchRight] = useState([]);
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongFlash, setWrongFlash] = useState(null); // { leftId, rightId }
  const [matchScore, setMatchScore] = useState(0);
  const [matchCombo, setMatchCombo] = useState(0);
  const [matchMaxCombo, setMatchMaxCombo] = useState(0);
  const [matchAttempts, setMatchAttempts] = useState(0);
  const [matchElapsed, setMatchElapsed] = useState(0);
  const [missedPairs, setMissedPairs] = useState([]);
  const [isNewRecord, setIsNewRecord] = useState(false);

  // ===== Blitz 60s State =====
  const [blitzQueue, setBlitzQueue] = useState([]);
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzTimeLeft, setBlitzTimeLeft] = useState(BLITZ_DURATION_SEC);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzCombo, setBlitzCombo] = useState(0);
  const [blitzMaxCombo, setBlitzMaxCombo] = useState(0);
  const [blitzCorrect, setBlitzCorrect] = useState(0);
  const [blitzAnswered, setBlitzAnswered] = useState(0);
  const [blitzFeedback, setBlitzFeedback] = useState(null); // { pickedIdx, isCorrect }
  const [blitzTimeBonusFlash, setBlitzTimeBonusFlash] = useState(false);
  const [blitzMissed, setBlitzMissed] = useState([]);

  const lockRef = useRef(false);
  const timerRef = useRef(null);
  const feedbackTimerRef = useRef(null);
  const blitzScoreRef = useRef(0);
  const blitzMaxComboRef = useRef(0);

  const speechReady = isSpeechSupported();

  const matchPool = useMemo(
    () => buildMatchPool(subjects, scopeSubjectId, scopeTopicId),
    [subjects, scopeSubjectId, scopeTopicId]
  );

  const selectedTopicObj = useMemo(() => {
    if (!scopeTopicId) return null;
    for (const s of subjects) {
      const found = s.topics.find((t) => t.id === scopeTopicId);
      if (found) return { subject: s, topic: found };
    }
    return null;
  }, [subjects, scopeTopicId]);

  useEffect(() => {
    return () => {
      stopSpeech();
      if (timerRef.current) clearInterval(timerRef.current);
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  // Timer for active Memory Match or Blitz 60s
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (phase !== 'playing') return;

    if (mode === 'match') {
      timerRef.current = setInterval(() => {
        setMatchElapsed((t) => t + 1);
      }, 1000);
    } else if (mode === 'blitz') {
      timerRef.current = setInterval(() => {
        setBlitzTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            finishBlitz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, mode]);

  const finishBlitz = () => {
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    const finalScore = blitzScoreRef.current;
    const finalMaxCombo = blitzMaxComboRef.current;
    const beat = finalScore > (gameStats?.bestBlitzScore || 0) && finalScore > 0;
    setIsNewRecord(beat);
    onSaveGameResult?.('blitz', {
      score: finalScore,
      maxCombo: finalMaxCombo,
    });
    setPhase('result');
  };

  const startMatchGame = () => {
    stopSpeech();
    const picked = shuffle(matchPool).slice(0, Math.min(MATCH_PAIRS_PER_ROUND, matchPool.length));
    if (picked.length < 2) return;
    setMatchLeft(shuffle(picked));
    setMatchRight(shuffle(picked));
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds([]);
    setWrongFlash(null);
    setMatchScore(0);
    setMatchCombo(0);
    setMatchMaxCombo(0);
    setMatchAttempts(0);
    setMatchElapsed(0);
    setMissedPairs([]);
    setIsNewRecord(false);
    lockRef.current = false;
    setMode('match');
    setPhase('playing');
  };

  const startBlitzGame = () => {
    stopSpeech();
    const queue = buildBlitzPool(subjects, scopeSubjectId, scopeTopicId);
    if (!queue.length) return;
    setBlitzQueue(queue);
    setBlitzIdx(0);
    setBlitzTimeLeft(BLITZ_DURATION_SEC);
    setBlitzScore(0);
    setBlitzCombo(0);
    setBlitzMaxCombo(0);
    setBlitzCorrect(0);
    setBlitzAnswered(0);
    setBlitzFeedback(null);
    setBlitzTimeBonusFlash(false);
    setBlitzMissed([]);
    setIsNewRecord(false);
    blitzScoreRef.current = 0;
    blitzMaxComboRef.current = 0;
    lockRef.current = false;
    setMode('blitz');
    setPhase('playing');
  };

  const evaluateMatchPair = (leftItem, rightItem) => {
    lockRef.current = true;
    const nextAttempts = matchAttempts + 1;
    setMatchAttempts(nextAttempts);

    if (leftItem.id === rightItem.id) {
      const nextCombo = matchCombo + 1;
      const nextMax = Math.max(matchMaxCombo, nextCombo);
      const gained = 100 + (nextCombo - 1) * 30;
      const nextScore = matchScore + gained;
      const nextMatched = [...matchedIds, leftItem.id];

      setMatchCombo(nextCombo);
      setMatchMaxCombo(nextMax);
      setMatchScore(nextScore);
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      lockRef.current = false;
      if (navigator.vibrate) navigator.vibrate(12);

      // Check round complete
      if (nextMatched.length >= matchLeft.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        // Speed bonus: faster finish = extra points
        const speedBonus = Math.max(0, 150 - matchElapsed * 3);
        const totalScore = nextScore + speedBonus;
        setMatchScore(totalScore);
        const beat = totalScore > (gameStats?.bestMatchScore || 0);
        setIsNewRecord(beat);
        onSaveGameResult?.('match', {
          score: totalScore,
          timeSec: Math.max(1, matchElapsed),
        });
        setTimeout(() => setPhase('result'), 360);
      }
    } else {
      setMatchCombo(0);
      setWrongFlash({ leftId: leftItem.id, rightId: rightItem.id });
      setMissedPairs((prev) => {
        if (prev.some((p) => p.id === leftItem.id)) return prev;
        return [...prev, leftItem];
      });
      if (navigator.vibrate) navigator.vibrate([16, 40, 16]);
      feedbackTimerRef.current = setTimeout(() => {
        setWrongFlash(null);
        setSelectedLeft(null);
        setSelectedRight(null);
        lockRef.current = false;
      }, 480);
    }
  };

  const handleTapLeft = (item) => {
    if (lockRef.current || matchedIds.includes(item.id)) return;
    if (selectedLeft?.id === item.id) {
      setSelectedLeft(null);
      return;
    }
    setSelectedLeft(item);
    if (selectedRight) {
      evaluateMatchPair(item, selectedRight);
    }
  };

  const handleTapRight = (item) => {
    if (lockRef.current || matchedIds.includes(item.id)) return;
    if (selectedRight?.id === item.id) {
      setSelectedRight(null);
      return;
    }
    setSelectedRight(item);
    if (selectedLeft) {
      evaluateMatchPair(selectedLeft, item);
    }
  };

  const handleBlitzAnswer = (choiceIdx) => {
    if (lockRef.current || phase !== 'playing') return;
    const cur = blitzQueue[blitzIdx];
    if (!cur) return;

    lockRef.current = true;
    const isCorrect = choiceIdx === cur.correctIdx;
    setBlitzAnswered((n) => n + 1);
    setBlitzFeedback({ pickedIdx: choiceIdx, isCorrect });

    if (cur.isRealQuiz) {
      onRecordAnswer?.(cur.topicId, cur.id, isCorrect);
    }

    if (isCorrect) {
      const nextCombo = blitzCombo + 1;
      const nextMax = Math.max(blitzMaxCombo, nextCombo);
      const gained = 100 + (nextCombo - 1) * 25;
      const nextScore = blitzScore + gained;
      blitzScoreRef.current = nextScore;
      blitzMaxComboRef.current = nextMax;

      setBlitzCorrect((n) => n + 1);
      setBlitzCombo(nextCombo);
      setBlitzMaxCombo(nextMax);
      setBlitzScore(nextScore);

      // Every 3-streak earns +2s bonus time!
      if (nextCombo > 0 && nextCombo % 3 === 0) {
        setBlitzTimeLeft((t) => Math.min(BLITZ_DURATION_SEC, t + 2));
        setBlitzTimeBonusFlash(true);
        setTimeout(() => setBlitzTimeBonusFlash(false), 750);
      }
      if (navigator.vibrate) navigator.vibrate(10);
    } else {
      setBlitzCombo(0);
      setBlitzMissed((prev) => [
        ...prev,
        {
          question: cur.question,
          correctText: cur.displayChoices[cur.correctIdx],
          explain: cur.explain,
        },
      ]);
      if (navigator.vibrate) navigator.vibrate([18, 40, 18]);
    }

    feedbackTimerRef.current = setTimeout(() => {
      setBlitzFeedback(null);
      setBlitzIdx((idx) => {
        if (idx + 1 < blitzQueue.length) return idx + 1;
        // Reshuffle queue if user clears all items before 60s!
        const refreshed = buildBlitzPool(subjects, scopeSubjectId, scopeTopicId);
        setBlitzQueue(refreshed);
        return 0;
      });
      lockRef.current = false;
    }, isCorrect ? 380 : 620);
  };

  const formatSec = (s) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem.toString().padStart(2, '0')}`;
  };

  // ==================== LOBBY VIEW ====================
  if (phase === 'lobby') {
    return (
      <div className="page-pad">
        <section
          className="hero-card"
          style={{
            background:
              'linear-gradient(135deg, rgba(245, 158, 11, 0.78) 0%, rgba(239, 68, 68, 0.72) 55%, rgba(168, 85, 247, 0.76) 100%)',
            marginBottom: 14,
          }}
        >
          <div className="hero-badge">
            <Zap size={14} /> Active Recall Speed Arena
          </div>
          <h1 className="hero-title">มินิเกมจำไว &amp; Blitz 60 วิ</h1>
          <p className="hero-desc" style={{ marginBottom: 12 }}>
            ฝึกสมองดึงคำสำคัญ สูตร และข้อสอบออกมาใช้แบบเร่งด่วน จำแม่นขึ้นกว่าการอ่านเฉยๆ หลายเท่า!
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-val">{gameStats?.bestMatchScore || 0}</div>
              <div className="hero-stat-lbl">สถิติจับคู่ไว</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-val">{gameStats?.bestBlitzScore || 0}</div>
              <div className="hero-stat-lbl">สถิติ Blitz 60 วิ</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-val">{gameStats?.bestBlitzStreak || 0}🔥</div>
              <div className="hero-stat-lbl">คอมโบสูงสุด</div>
            </div>
          </div>
        </section>

        {/* Mode Selector */}
        <div className="soft-card" style={{ padding: '14px 16px' }}>
          <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 9 }}>
            1. เลือกโหมดมินิเกม
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button
              type="button"
              className={`sub-tab ${mode === 'match' ? 'active' : ''}`}
              style={{ minWidth: 0, padding: '11px 8px' }}
              onClick={() => setMode('match')}
            >
              <Layers size={15} /> จับคู่ไว
            </button>
            <button
              type="button"
              className={`sub-tab ${mode === 'blitz' ? 'active' : ''}`}
              style={{ minWidth: 0, padding: '11px 8px' }}
              onClick={() => setMode('blitz')}
            >
              <Zap size={15} /> Blitz 60 วิ
            </button>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-sub)', marginTop: 9 }}>
            {mode === 'match'
              ? 'จับคู่ "คำสำคัญ / ชื่อสูตร" ด้านซ้าย กับ "ความหมาย / สูตร" ด้านขวาให้เร็วที่สุด ตอบติดกันคอมโบคะแนนคูณพุ่ง!'
              : 'ตอบคำถามรัวภายใน 60 วินาที ตอบถูกติดกันทุก 3 ข้อรับโบนัสเวลาเพิ่ม +2 วินาที พร้อมสรุปเฉลยข้อที่พลาด!'}
          </div>
        </div>

        {/* Scope Selector */}
        <div className="soft-card" style={{ padding: '14px 16px' }}>
          <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 9 }}>
            2. เลือกขอบเขตวิชาที่จะเล่น
          </div>
          {selectedTopicObj && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                padding: '9px 12px',
                borderRadius: 14,
                background: 'var(--primary-soft)',
                marginBottom: 10,
                fontSize: '0.82rem',
              }}
            >
              <span>
                <b>เฉพาะบท:</b> {selectedTopicObj.subject.emoji} {selectedTopicObj.topic.title}
              </span>
              <button
                type="button"
                className="chip"
                onClick={() => setScopeTopicId(null)}
              >
                เปลี่ยนเป็นทั้งวิชา
              </button>
            </div>
          )}

          <div className="game-scope-pills">
            <button
              type="button"
              className={`lab-pill ${scopeSubjectId === 'all' && !scopeTopicId ? 'active' : ''}`}
              onClick={() => {
                setScopeSubjectId('all');
                setScopeTopicId(null);
              }}
            >
              🌟 คละทุกวิชา (9 วิชา)
            </button>
            {subjects.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`lab-pill ${
                  scopeSubjectId === s.id && !scopeTopicId ? 'active' : ''
                }`}
                onClick={() => {
                  setScopeSubjectId(s.id);
                  setScopeTopicId(null);
                }}
              >
                {s.emoji} {s.name}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 6 }}>
            คลังพร้อมเล่นในขอบเขตนี้: {matchPool.length} คู่คำสำคัญ/สูตร
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-full"
          style={{ padding: '15px 18px', fontSize: '1rem' }}
          onClick={mode === 'match' ? startMatchGame : startBlitzGame}
        >
          <Play size={18} />
          {mode === 'match' ? 'เริ่มเกมจับคู่ไวเลย!' : 'เริ่ม Blitz 60 วินาที!'}
        </button>
      </div>
    );
  }

  // ==================== ACTIVE MEMORY MATCH ====================
  if (phase === 'playing' && mode === 'match') {
    const remaining = matchLeft.length - matchedIds.length;
    return (
      <div className="page-pad">
        <div className="game-hud">
          <div className="game-hud-item">
            <span className="game-hud-lbl">คะแนน</span>
            <span className="game-hud-val" style={{ color: 'var(--primary)' }}>
              {matchScore}
            </span>
          </div>
          <div className="game-hud-item">
            <span className="game-hud-lbl">คอมโบ</span>
            <span className="game-hud-val" style={{ color: matchCombo >= 2 ? 'var(--warning)' : 'var(--text)' }}>
              {matchCombo > 0 ? `${matchCombo}🔥` : '0'}
            </span>
          </div>
          <div className="game-hud-item">
            <span className="game-hud-lbl">เวลา</span>
            <span className="game-hud-val">{formatSec(matchElapsed)}</span>
          </div>
          <div className="game-hud-item">
            <span className="game-hud-lbl">เหลือ</span>
            <span className="game-hud-val">{remaining} คู่</span>
          </div>
        </div>

        <div className="progress-track" style={{ marginBottom: 14 }}>
          <div
            className="progress-fill"
            style={{
              width: `${(matchedIds.length / Math.max(1, matchLeft.length)) * 100}%`,
              background: 'var(--success)',
            }}
          />
        </div>

        <div style={{ fontSize: '0.8rem', color: 'var(--text-sub)', marginBottom: 10, textAlign: 'center' }}>
          แตะ <b>คำสำคัญ/ชื่อสูตร</b> ฝั่งซ้าย แล้วแตะจับคู่กับ <b>ความหมาย/สูตร</b> ฝั่งขวา
        </div>

        <div className="match-board">
          <div className="match-col">
            <div className="match-col-head">คำสำคัญ / หัวข้อ</div>
            {matchLeft.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedLeft?.id === item.id;
              const isWrong = wrongFlash?.leftId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  className={`match-card ${isSelected ? 'selected' : ''} ${
                    isMatched ? 'matched' : ''
                  } ${isWrong ? 'wrong' : ''}`}
                  onClick={() => handleTapLeft(item)}
                >
                  <div className="match-card-tag">{item.kind}</div>
                  <div className="match-card-left-text">{item.left}</div>
                  {isMatched && <CheckCircle2 size={14} color="var(--success)" className="match-check" />}
                </button>
              );
            })}
          </div>

          <div className="match-col">
            <div className="match-col-head">ความหมาย / สูตร</div>
            {matchRight.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedRight?.id === item.id;
              const isWrong = wrongFlash?.rightId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  className={`match-card ${isSelected ? 'selected' : ''} ${
                    isMatched ? 'matched' : ''
                  } ${isWrong ? 'wrong' : ''}`}
                  onClick={() => handleTapRight(item)}
                >
                  <div className="match-card-right-text">{item.right}</div>
                  {isMatched && <CheckCircle2 size={14} color="var(--success)" className="match-check" />}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="btn btn-outline btn-sm btn-full"
          style={{ marginTop: 14 }}
          onClick={() => setPhase('lobby')}
        >
          ออกจากรอบนี้
        </button>
      </div>
    );
  }

  // ==================== ACTIVE BLITZ 60s ====================
  if (phase === 'playing' && mode === 'blitz') {
    const cur = blitzQueue[blitzIdx];
    const pct = (blitzTimeLeft / BLITZ_DURATION_SEC) * 100;
    const barColor =
      blitzTimeLeft <= 10
        ? 'var(--danger)'
        : blitzTimeLeft <= 20
        ? 'var(--warning)'
        : 'var(--primary)';

    return (
      <div className="page-pad">
        <div className="game-hud">
          <div className="game-hud-item">
            <span className="game-hud-lbl">เวลา</span>
            <span className="game-hud-val" style={{ color: barColor }}>
              {blitzTimeLeft}s
              {blitzTimeBonusFlash && <span className="blitz-bonus">+2s!</span>}
            </span>
          </div>
          <div className="game-hud-item">
            <span className="game-hud-lbl">คะแนน</span>
            <span className="game-hud-val" style={{ color: 'var(--primary)' }}>
              {blitzScore}
            </span>
          </div>
          <div className="game-hud-item">
            <span className="game-hud-lbl">คอมโบ</span>
            <span className="game-hud-val" style={{ color: blitzCombo >= 2 ? 'var(--warning)' : 'var(--text)' }}>
              {blitzCombo}🔥
            </span>
          </div>
          <div className="game-hud-item">
            <span className="game-hud-lbl">ถูก</span>
            <span className="game-hud-val" style={{ color: 'var(--success)' }}>
              {blitzCorrect}/{blitzAnswered}
            </span>
          </div>
        </div>

        <div className="progress-track" style={{ height: 8, marginBottom: 14 }}>
          <div
            className="progress-fill"
            style={{ width: `${pct}%`, background: barColor }}
          />
        </div>

        {cur && (
          <div key={`${cur.id}-${blitzIdx}`} className="soft-card pop-enter">
            <div className="pill-row" style={{ marginBottom: 8 }}>
              <span className="chip primary">{cur.badge}</span>
              <span className="chip">ข้อที่ {blitzAnswered + 1}</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.01rem', marginBottom: 14, lineHeight: 1.5 }}>
              {cur.question}
            </div>

            {cur.displayChoices.map((choiceText, ci) => {
              let cls = 'choice-btn';
              if (blitzFeedback) {
                if (ci === cur.correctIdx) cls += ' correct';
                else if (ci === blitzFeedback.pickedIdx && !blitzFeedback.isCorrect) cls += ' wrong';
              }
              return (
                <button
                  key={ci}
                  type="button"
                  className={cls}
                  disabled={!!blitzFeedback}
                  onClick={() => handleBlitzAnswer(ci)}
                >
                  <span className="choice-badge">{CHOICE_LABELS[ci]}</span>
                  <span>{choiceText}</span>
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          className="btn btn-outline btn-sm btn-full"
          style={{ marginTop: 8 }}
          onClick={finishBlitz}
        >
          จบเกมและดูสรุปคะแนนเลย
        </button>
      </div>
    );
  }

  // ==================== RESULT VIEW ====================
  const isMatchResult = mode === 'match';
  const score = isMatchResult ? matchScore : blitzScore;
  const accuracy = isMatchResult
    ? Math.round((matchLeft.length / Math.max(1, matchAttempts)) * 100)
    : Math.round((blitzCorrect / Math.max(1, blitzAnswered)) * 100);
  const maxCombo = isMatchResult ? matchMaxCombo : blitzMaxCombo;

  return (
    <div className="page-pad">
      <div className="soft-card pop-enter" style={{ textAlign: 'center', padding: '22px 18px' }}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: '50%',
            margin: '0 auto 10px',
            background: 'var(--primary-soft)',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Trophy size={28} />
        </div>
        {isNewRecord && (
          <div className="chip warning" style={{ marginBottom: 8 }}>
            <Sparkles size={13} /> ทำลายสถิติใหม่!
          </div>
        )}
        <h2 style={{ margin: '0 0 4px', fontSize: '1.22rem' }}>
          {isMatchResult ? 'จับคู่ครบทุกคู่แล้ว!' : 'หมดเวลา 60 วินาที!'}
        </h2>
        <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1.2 }}>
          {score.toLocaleString()} <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>คะแนน</span>
        </div>

        <div className="game-result-grid">
          <div className="lab-readout">
            <div className="lab-readout-k">{isMatchResult ? 'เวลาที่ใช้' : 'ตอบถูก'}</div>
            <div className="lab-readout-v">
              {isMatchResult ? formatSec(matchElapsed) : `${blitzCorrect}/${blitzAnswered} ข้อ`}
            </div>
          </div>
          <div className="lab-readout">
            <div className="lab-readout-k">ความแม่นยำ</div>
            <div className="lab-readout-v" style={{ color: accuracy >= 80 ? 'var(--success)' : 'var(--warning)' }}>
              {accuracy}%
            </div>
          </div>
          <div className="lab-readout">
            <div className="lab-readout-k">คอมโบสูงสุด</div>
            <div className="lab-readout-v">{maxCombo} 🔥</div>
          </div>
        </div>
      </div>

      {/* Missed items recap so errors actually stick in memory! */}
      {isMatchResult && missedPairs.length > 0 && (
        <div className="soft-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, marginBottom: 10, color: 'var(--warning)' }}>
            <Flame size={17} /> คำที่จับคู่พลาดรอบนี้ — ทวนซ้ำให้ติดหัว! ({missedPairs.length})
          </div>
          <div style={{ display: 'grid', gap: 9 }}>
            {missedPairs.map((pair) => (
              <div key={pair.id} className="explain-box" style={{ marginTop: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong style={{ color: 'var(--primary)' }}>{pair.left}</strong>
                  {speechReady && (
                    <button
                      type="button"
                      className="chip primary"
                      onClick={() => speakSegments([`${pair.left} คือ ${pair.right}`])}
                    >
                      <Volume2 size={13} /> ฟัง
                    </button>
                  )}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-sub)', marginTop: 4 }}>
                  {pair.right}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isMatchResult && blitzMissed.length > 0 && (
        <div className="soft-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, marginBottom: 10, color: 'var(--danger)' }}>
            <XCircle size={17} /> ข้อที่ตอบพลาดรอบนี้ ({blitzMissed.length} ข้อ)
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {blitzMissed.map((m, idx) => (
              <div key={idx} className="explain-box" style={{ marginTop: 0, borderLeftColor: 'var(--danger)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>{m.question}</div>
                <div style={{ color: 'var(--success)', fontWeight: 700, fontSize: '0.85rem', marginBottom: 4 }}>
                  คำตอบที่ถูก: {m.correctText}
                </div>
                {m.explain && (
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-sub)' }}>{m.explain}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="soft-card" style={{ display: 'grid', gap: 9 }}>
        <button
          type="button"
          className="btn btn-primary btn-full"
          onClick={isMatchResult ? startMatchGame : startBlitzGame}
        >
          <RotateCcw size={17} />
          {isMatchResult ? 'เล่นจับคู่ชุดใหม่ (สุ่มใหม่)' : 'เล่น Blitz 60 วิ อีกรอบ!'}
        </button>
        <button
          type="button"
          className="btn btn-soft btn-full"
          onClick={isMatchResult ? startBlitzGame : startMatchGame}
        >
          <ArrowRight size={17} />
          {isMatchResult ? 'สลับไปลองโหมด Blitz 60 วิ' : 'สลับไปลองโหมดจับคู่ไว'}
        </button>
        <button
          type="button"
          className="btn btn-outline btn-full"
          onClick={() => setPhase('lobby')}
        >
          เปลี่ยนวิชา / ขอบเขตเกม
        </button>
      </div>
    </div>
  );
}
