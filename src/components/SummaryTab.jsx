import React, { useEffect, useRef, useState } from 'react';
import {
  FileText,
  Sparkles,
  Eye,
  EyeOff,
  Copy,
  Check,
  Printer,
  Bookmark,
  AlertCircle,
  CheckCircle2,
  Volume2,
  Square,
  Gauge,
  RotateCcw,
} from 'lucide-react';
import {
  extractEnglishSentences,
  isSpeechSupported,
  speakSegments,
  stopSpeech,
} from '../utils/speech.js';
import { RichStudyText } from '../utils/studyFormatter.jsx';

const SPEEDS = [0.85, 1, 1.25];

export default function SummaryTab({
  topic,
  subject,
  isSummaryRead,
  bookmarks,
  onMarkSummaryRead,
  onToggleBookmark,
  onGoNext,
}) {
  const [subTab, setSubTab] = useState('full'); // 'full' | 'cheat'
  const [recallMode, setRecallMode] = useState(false);
  const [unblurred, setUnblurred] = useState({});
  const [copied, setCopied] = useState(false);
  const [checkedPoints, setCheckedPoints] = useState({});
  const accentColor = subject?.accent || 'var(--primary)';

  // Audio Review state
  const speechReady = isSpeechSupported();
  const [speakingKey, setSpeakingKey] = useState(null); // 'full' | 'cheat' | 'sec-0' | 'card-0' | 'en-...'
  const [speechProgress, setSpeechProgress] = useState(null); // { idx, total }
  const [rateIdx, setRateIdx] = useState(1); // default 1x
  const copyTimerRef = useRef(null);
  const speechRate = SPEEDS[rateIdx];

  useEffect(() => {
    setCheckedPoints({});
    setUnblurred({});
    setCopied(false);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [topic.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    stopSpeech();
    setSpeakingKey(null);
    setSpeechProgress(null);
    return () => stopSpeech();
  }, [topic.id, subTab]);

  const togglePoint = (key) => {
    setCheckedPoints((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalSummaryPoints = topic.summary.overview.reduce(
    (sum, sec) => sum + (sec.bullets?.length || 0),
    0
  );
  const checkedCount = Object.values(checkedPoints).filter(Boolean).length;

  const stopNow = () => {
    stopSpeech();
    setSpeakingKey(null);
    setSpeechProgress(null);
  };

  const playSegments = (key, segments, overrideRate) => {
    if (speakingKey === key) {
      stopNow();
      return;
    }
    setSpeakingKey(key);
    setSpeechProgress(null);
    speakSegments(segments, {
      rate: overrideRate ?? speechRate,
      onProgress: (idx, total) => setSpeechProgress({ idx: idx + 1, total }),
      onEnd: () => {
        setSpeakingKey(null);
        setSpeechProgress(null);
      },
      onError: () => {
        setSpeakingKey(null);
        setSpeechProgress(null);
      },
    });
  };

  const handlePlayFullSummary = () => {
    const segs = [
      { text: `สรุปบทเรียน ${topic.title}`, lang: 'th-TH' },
      ...topic.summary.overview.flatMap((sec) => [
        { text: sec.heading, lang: 'th-TH' },
        ...sec.bullets.map((b) => ({ text: b })),
      ]),
    ];
    if (topic.summary.examTraps?.length) {
      segs.push({ text: 'จุดหลอกที่ออกข้อสอบบ่อย', lang: 'th-TH' });
      topic.summary.examTraps.forEach((t) => segs.push({ text: t }));
    }
    playSegments('full', segs);
  };

  const handlePlayAllCheat = () => {
    const segs = [
      { text: `โพยจดเข้าห้องสอบ ${topic.title}`, lang: 'th-TH' },
      ...topic.summary.cheatSheet.flatMap((c, i) => {
        const items = [{ text: `ข้อที่ ${i + 1} ${c.title}` }];
        if (c.formula) items.push({ text: c.formula });
        if (c.trick) items.push({ text: `ทริคจำ ${c.trick}`, lang: 'th-TH' });
        return items;
      }),
    ];
    playSegments('cheat', segs);
  };

  const cycleSpeed = () => {
    const nextIdx = (rateIdx + 1) % SPEEDS.length;
    setRateIdx(nextIdx);
    if (speakingKey) {
      stopNow();
    }
  };

  const toggleRevealCard = (idx) => {
    setUnblurred((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyCheatSheet = async () => {
    const lines = [
      `=== โพยจดเข้าห้องสอบ: ${subject.name} - ${topic.title} ===`,
      '',
      ...topic.summary.cheatSheet.map(
        (c, i) => `${i + 1}. [${c.tag}] ${c.title}\n${c.formula}\nทริคจำ: ${c.trick}\n`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  const isEnglishSubject = subject?.id === 'english';

  return (
    <div>
      <div className="sub-tabs no-print">
        <button
          className={`sub-tab ${subTab === 'full' ? 'active' : ''}`}
          onClick={() => setSubTab('full')}
        >
          <FileText size={16} /> สรุปครบทุกเรื่อง
        </button>
        <button
          className={`sub-tab ${subTab === 'cheat' ? 'active' : ''}`}
          onClick={() => setSubTab('cheat')}
        >
          <Sparkles size={16} /> สรุปจดเข้าห้องสอบ
        </button>
      </div>

      <div key={subTab} className="view-enter">
      {subTab === 'full' ? (
        <div>
          {speechReady && (
            <div className="audio-review-bar no-print">
              <button
                type="button"
                className={`btn btn-sm ${speakingKey === 'full' ? 'btn-primary' : 'btn-soft'}`}
                onClick={handlePlayFullSummary}
              >
                {speakingKey === 'full' ? <Square size={14} /> : <Volume2 size={15} />}
                {speakingKey === 'full' ? 'หยุดฟังสรุป' : 'ฟังสรุปทั้งบท'}
              </button>
              <button
                type="button"
                className="chip"
                onClick={cycleSpeed}
                title="ปรับความเร็วเสียงพูด"
              >
                <Gauge size={13} /> {speechRate}×
              </button>
              {speakingKey && speechProgress && (
                <span className="audio-progress-pill">
                  กำลังอ่าน {speechProgress.idx}/{speechProgress.total}
                </span>
              )}
            </div>
          )}

          <div className="summary-progress-bar-row no-print">
            <span className="chip primary">
              <CheckCircle2 size={12} /> เช็กความจำแล้ว {checkedCount}/{totalSummaryPoints} ประเด็น
            </span>
            {checkedCount > 0 && (
              <button
                type="button"
                className="chip"
                onClick={() => setCheckedPoints({})}
              >
                <RotateCcw size={12} /> ล้างที่ติ๊ก
              </button>
            )}
          </div>

          <div className="summary-overview-grid" style={{ '--card-accent': accentColor }}>
          {topic.summary.overview.map((sec, idx) => {
            const secKey = `sec-${idx}`;
            const isSecPlaying = speakingKey === secKey;
            return (
              <div
                key={idx}
                className="soft-card accent-top-card"
                style={{ '--card-accent': accentColor }}
              >
                <div className="summary-sec-head">
                  <div className="summary-sec-title-wrap">
                    <span className="summary-sec-num">{String(idx + 1).padStart(2, '0')}</span>
                    <h3 style={{ margin: 0, fontSize: '0.96rem', color: 'var(--text)', lineHeight: 1.3 }}>
                      {sec.heading}
                    </h3>
                  </div>
                  {speechReady && (
                    <button
                      type="button"
                      className={`audio-mini-btn no-print ${isSecPlaying ? 'playing' : ''}`}
                      onClick={() =>
                        playSegments(secKey, [
                          { text: sec.heading, lang: 'th-TH' },
                          ...sec.bullets.map((b) => ({ text: b })),
                        ])
                      }
                      aria-label={isSecPlaying ? 'หยุดฟังหัวข้อนี้' : 'ฟังหัวข้อนี้'}
                      title={isSecPlaying ? 'หยุดฟัง' : 'อ่านออกเสียงหัวข้อนี้'}
                    >
                      {isSecPlaying ? <Square size={13} /> : <Volume2 size={15} />}
                    </button>
                  )}
                </div>
                <div className="summary-point-list">
                  {sec.bullets.map((b, bi) => {
                    const ptKey = `${idx}-${bi}`;
                    const checked = !!checkedPoints[ptKey];
                    return (
                      <button
                        key={ptKey}
                        type="button"
                        className={`summary-point-item ${checked ? 'is-checked' : ''}`}
                        onClick={() => togglePoint(ptKey)}
                        aria-pressed={checked}
                      >
                        <span className="summary-check-ring" aria-hidden="true">
                          {checked && <Check size={11} strokeWidth={3} />}
                        </span>
                        <span style={{ minWidth: 0 }}>
                          <RichStudyText text={b} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          </div>

          {topic.summary.compareTable && (
            <div className="soft-card">
              <h3 style={{ margin: '0 0 8px', fontSize: '0.96rem' }}>ตารางเปรียบเทียบหัวใจสำคัญ</h3>
              <div className="compare-table-wrap">
                <table className="compare-table">
                  <thead>
                    <tr>
                      {topic.summary.compareTable.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topic.summary.compareTable.rows.map((row, ri) => (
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

          {topic.summary.examTraps?.length > 0 && (
            <div className="soft-card" style={{ background: 'var(--warning-soft)', '--card-accent': '#f59e0b' }}>
              <div className="trap-section-head">
                <AlertCircle size={18} style={{ flexShrink: 0 }} /> จุดหลอกที่ออกข้อสอบกลางภาคบ่อย ({topic.summary.examTraps.length} กับดัก)
              </div>
              <div className="trap-card-grid">
                {topic.summary.examTraps.map((trap, i) => (
                  <div key={i} className="trap-card">
                    <span className="trap-card-badge">กับดัก #{i + 1}</span>
                    <div>
                      <RichStudyText text={trap} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="soft-card" style={{ display: 'grid', gap: 10 }}>
            <button
              className={`btn btn-full ${isSummaryRead ? 'btn-success' : 'btn-primary'}`}
              onClick={onMarkSummaryRead}
            >
              <CheckCircle2 size={18} />
              {isSummaryRead ? 'อ่านสรุปบทนี้เรียบร้อย ✓' : 'ติ๊กว่าอ่านสรุปครบแล้ว'}
            </button>
            <button className="btn btn-soft btn-full" onClick={() => setSubTab('cheat')}>
              เปิดดู "โพยจดเข้าห้องสอบ" →
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="soft-card no-print" style={{ padding: '13px 15px' }}>
            <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 8 }}>
              โพยสั้นสำหรับจดสรุป 1 หน้า / ท่องก่อนเข้าห้องสอบ
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <button
                className={`btn btn-sm ${recallMode ? 'btn-primary' : 'btn-soft'}`}
                onClick={() => {
                  setRecallMode((v) => !v);
                  setUnblurred({});
                }}
              >
                {recallMode ? <Eye size={15} /> : <EyeOff size={15} />}
                {recallMode ? 'กำลังปิดสูตร (แตะการ์ดเพื่อเฉลย)' : 'โหมดปิดสูตรไว้ท่องจำ'}
              </button>
              {speechReady && (
                <>
                  <button
                    type="button"
                    className={`btn btn-sm ${speakingKey === 'cheat' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={handlePlayAllCheat}
                  >
                    {speakingKey === 'cheat' ? <Square size={14} /> : <Volume2 size={15} />}
                    {speakingKey === 'cheat' ? 'หยุดฟัง' : 'ฟังโพยทั้งหมด'}
                  </button>
                  <button
                    type="button"
                    className="chip"
                    onClick={cycleSpeed}
                    title="ปรับความเร็วเสียงพูด"
                  >
                    <Gauge size={13} /> {speechRate}×
                  </button>
                </>
              )}
              <button className="btn btn-sm btn-outline" onClick={handleCopyCheatSheet}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'คัดลอกแล้ว!' : 'คัดลอกไปจด'}
              </button>
              <button className="btn btn-sm btn-outline" onClick={() => window.print()}>
                <Printer size={15} /> พิมพ์ / PDF
              </button>
            </div>
            {speakingKey === 'cheat' && speechProgress && (
              <div className="audio-progress-pill" style={{ marginTop: 8, display: 'inline-block' }}>
                กำลังอ่านโพย {speechProgress.idx}/{speechProgress.total}
              </div>
            )}
          </div>

          <div className="cheat-grid">
          {topic.summary.cheatSheet.map((card, idx) => {
            const bmKey = `${topic.id}::${idx}`;
            const isBookmarked = bookmarks.includes(bmKey);
            const isBlurred = recallMode && !unblurred[idx];
            const cardKey = `card-${idx}`;
            const isCardPlaying = speakingKey === cardKey;
            const enLines = isEnglishSubject
              ? extractEnglishSentences(`${card.title}\n${card.formula}`)
              : [];

            return (
              <div key={idx} className="cheat-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span className="chip primary">{card.tag}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {speechReady && (
                      <button
                        type="button"
                        className={`audio-mini-btn no-print ${isCardPlaying ? 'playing' : ''}`}
                        onClick={() =>
                          playSegments(cardKey, [
                            { text: card.title },
                            { text: card.formula },
                            ...(card.trick ? [{ text: `ทริคจำ ${card.trick}`, lang: 'th-TH' }] : []),
                          ])
                        }
                        aria-label={isCardPlaying ? 'หยุดฟังการ์ดนี้' : 'ฟังการ์ดนี้'}
                        title="อ่านออกเสียงการ์ดนี้"
                      >
                        {isCardPlaying ? <Square size={13} /> : <Volume2 size={15} />}
                      </button>
                    )}
                    <button
                      className="icon-btn no-print"
                      style={{ width: 34, height: 34 }}
                      onClick={() => onToggleBookmark(bmKey)}
                      aria-label="บันทึกการ์ดสูตร"
                      title="บันทึกไว้ดูซ้ำ"
                    >
                      <Bookmark
                        size={16}
                        color={isBookmarked ? 'var(--primary)' : 'var(--text-muted)'}
                        fill={isBookmarked ? 'var(--primary)' : 'none'}
                      />
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: 7 }}>
                  {card.title}
                </div>
                <div
                  className={`cheat-formula ${isBlurred ? 'blurred' : ''}`}
                  onClick={() => recallMode && toggleRevealCard(idx)}
                  title={isBlurred ? 'แตะเพื่อดูสูตร' : ''}
                >
                  {card.formula}
                </div>
                {isBlurred && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: -4 }}>
                    แตะที่กล่องเบลอเพื่อเช็กความจำ
                  </div>
                )}
                {card.trick && <div className="cheat-trick">ทริคจำ: {card.trick}</div>}
                {speechReady && enLines.length > 0 && (
                  <div className="en-audio-row no-print">
                    {enLines.slice(0, 2).map((line, ei) => {
                      const enKey = `cheat-en-${idx}-${ei}`;
                      const playingEn = speakingKey === enKey;
                      return (
                        <button
                          key={enKey}
                          type="button"
                          className={`en-audio-pill ${playingEn ? 'playing' : ''}`}
                          onClick={() => playSegments(enKey, [{ text: line, lang: 'en-US' }], 0.95)}
                        >
                          {playingEn ? <Square size={11} /> : <Volume2 size={12} />}
                          <span>EN: {line.length > 42 ? `${line.slice(0, 41)}…` : line}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          </div>

          <button
            className="btn btn-primary btn-full no-print"
            style={{ marginTop: 6 }}
            onClick={() => onGoNext('quiz')}
          >
            พร้อมแล้ว! ไปลองทำข้อสอบบทนี้ →
          </button>
        </div>
      )}
      </div>
    </div>
  );
}

