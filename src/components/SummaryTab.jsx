import React, { useState } from 'react';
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
} from 'lucide-react';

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
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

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
          {topic.summary.overview.map((sec, idx) => (
            <div key={idx} className="soft-card">
              <h3 style={{ margin: '0 0 9px', fontSize: '0.98rem', color: 'var(--primary)' }}>
                {sec.heading}
              </h3>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.9rem' }}>
                {sec.bullets.map((b, bi) => (
                  <li key={bi} style={{ marginBottom: 6 }}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}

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
            <div className="soft-card" style={{ background: 'var(--warning-soft)' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontWeight: 700,
                  marginBottom: 8,
                  color: 'var(--warning)',
                }}
              >
                <AlertCircle size={18} /> จุดหลอกที่ออกข้อสอบกลางภาคบ่อย
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem' }}>
                {topic.summary.examTraps.map((trap, i) => (
                  <li key={i} style={{ marginBottom: 5 }}>
                    {trap}
                  </li>
                ))}
              </ul>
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
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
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
              <button className="btn btn-sm btn-outline" onClick={handleCopyCheatSheet}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'คัดลอกแล้ว!' : 'คัดลอกไปจด'}
              </button>
              <button className="btn btn-sm btn-outline" onClick={() => window.print()}>
                <Printer size={15} /> พิมพ์ / PDF
              </button>
            </div>
          </div>

          {topic.summary.cheatSheet.map((card, idx) => {
            const bmKey = `${topic.id}::${idx}`;
            const isBookmarked = bookmarks.includes(bmKey);
            const isBlurred = recallMode && !unblurred[idx];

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
              </div>
            );
          })}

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
