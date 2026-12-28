import React, { useMemo, useState } from 'react';
import {
  Search,
  Sparkles,
  FileText,
  CheckCircle2,
  Bookmark,
  RotateCcw,
  ChevronRight,
  Sliders,
  Zap,
  Layers,
} from 'lucide-react';
import HeroOrbitSvg from './HeroOrbitSvg.jsx';

export default function HubView({
  subjects,
  progress,
  onSelectSubject,
  onSelectTopic,
  onOpenBookmarks,
  onOpenMistakes,
  onOpenGame,
}) {
  const [query, setQuery] = useState('');

  const stats = useMemo(() => {
    const allTopics = subjects.flatMap((s) => s.topics);
    const totalTopics = allTopics.length;
    const reviewed = allTopics.filter((t) => progress.reviewedTopics.includes(t.id)).length;
    const totalQuestions = allTopics.reduce(
      (sum, t) => sum + t.quizSets.reduce((qs, set) => qs + set.questions.length, 0),
      0
    );
    const totalWrong = Object.values(progress.wrongBank).reduce(
      (sum, arr) => sum + (arr?.length || 0),
      0
    );
    const completedSets = Object.keys(progress.quizScores).length;
    const totalLabs =
      allTopics.length +
      allTopics.reduce((sum, t) => sum + (t.lessons?.length || 0), 0);
    return { totalTopics, reviewed, totalQuestions, totalWrong, completedSets, totalLabs };
  }, [subjects, progress]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out = [];
    for (const subject of subjects) {
      for (const topic of subject.topics) {
        const hay = `${subject.name} ${topic.title} ${topic.subtitle}`.toLowerCase();
        if (hay.includes(q)) {
          out.push({ subject, topic });
        }
      }
    }
    return out;
  }, [query, subjects]);

  return (
    <div className="page-pad">
      <section className="hero-card hero-showcase">
        <div className="hero-split">
          <div className="hero-copy">
            <div className="hero-badge">
              <Sparkles size={14} /> ม.4 เทอม 2 • สอบกลางภาค
            </div>
            <h1 className="hero-title">
              อ่านให้เห็นภาพ
              <br />
              ติวครบ <span className="hero-highlight">9 วิชา 32 บท</span>
            </h1>
            <p className="hero-desc">
              สรุปเจาะลึกพร้อมแผนภาพ Infographic, {stats.totalLabs} Interactive Labs (มีให้เล่นทุกหัวข้อย่อย), เสียงอ่านสรุป และข้อสอบหลายชุดวนทำได้เรื่อยๆ
            </p>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-val">
                  {stats.reviewed}/{stats.totalTopics}
                </div>
                <div className="hero-stat-lbl">บทที่ทบทวนแล้ว</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-val">{stats.totalQuestions}+</div>
                <div className="hero-stat-lbl">คลังข้อสอบ</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-val">{stats.completedSets}</div>
                <div className="hero-stat-lbl">ชุดที่ลองทำ</div>
              </div>
            </div>
          </div>

          <HeroOrbitSvg subjects={subjects} onSelectSubject={onSelectSubject} />
        </div>
      </section>

      {onOpenGame && !query.trim() && (
        <div className="soft-card hub-game-banner accent-top-card" style={{ '--card-accent': '#f59e0b' }}>
          <div className="hub-game-inner">
            <div>
              <span className="chip warning" style={{ marginBottom: 5 }}>
                <Zap size={12} /> Active Recall Arena
              </span>
              <div className="hub-game-title">
                มินิเกมจำไว &amp; Blitz 60 วิ
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-sub)', marginTop: 2 }}>
                สถิติสูงสุด: จับคู่ {progress.gameStats?.bestMatchScore || 0} • Blitz{' '}
                {progress.gameStats?.bestBlitzScore || 0}
              </div>
            </div>
            <div className="hub-game-btns">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ borderRadius: 14 }}
                onClick={() => onOpenGame('all', null, 'match')}
              >
                <Layers size={15} /> จับคู่ไว
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ borderRadius: 14 }}
                onClick={() => onOpenGame('all', null, 'blitz')}
              >
                <Zap size={15} /> Blitz 60 วิ
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="search-box">
        <Search size={18} color="var(--text-muted)" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ค้นหาบทเรียน เช่น โมล, ฟังก์ชัน, สมดุลกล, If-Clause..."
          aria-label="ค้นหาบทเรียน"
        />
      </div>

      {query.trim() ? (
        <div>
          <div className="section-head">
            <h2 className="section-title">ผลการค้นหา ({searchResults.length})</h2>
          </div>
          {searchResults.length === 0 ? (
            <div className="soft-card" style={{ textAlign: 'center', color: 'var(--text-sub)' }}>
              ไม่พบบทเรียนที่ตรงกับ "{query}" ลองค้นคำสั้นลง เช่น "โมล" หรือ "กราฟ"
            </div>
          ) : (
            <div className="topic-grid">
              {searchResults.map(({ subject, topic }) => (
                <button
                  key={topic.id}
                  className="topic-card"
                  onClick={() => onSelectTopic(subject.id, topic.id, 'review')}
                >
                  <div className="topic-card-top">
                    <div>
                      <span
                        className="chip"
                        style={{ background: subject.softColor, color: subject.accent, marginBottom: 6 }}
                      >
                        {subject.emoji} {subject.name}
                      </span>
                      <h3 className="topic-card-title">{topic.title}</h3>
                      <p className="topic-card-sub">{topic.subtitle}</p>
                    </div>
                    <ChevronRight size={20} color="var(--text-muted)" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {(progress.bookmarks.length > 0 || stats.totalWrong > 0) && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              <button
                className="soft-card"
                style={{
                  margin: 0,
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '13px 14px',
                }}
                onClick={onOpenBookmarks}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 14,
                    background: 'var(--primary-soft)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Bookmark size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>โพยที่บันทึก</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>
                    {progress.bookmarks.length} การ์ดสูตร
                  </div>
                </div>
              </button>

              <button
                className="soft-card"
                style={{
                  margin: 0,
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '13px 14px',
                }}
                onClick={onOpenMistakes}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 14,
                    background: 'var(--danger-soft)',
                    color: 'var(--danger)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <RotateCcw size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>ซ่อมข้อที่ผิด</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>
                    {stats.totalWrong} ข้อรอแก้ตัว
                  </div>
                </div>
              </button>
            </div>
          )}

          <div className="section-head">
            <h2 className="section-title">เลือกวิชาหลัก ({subjects.length} วิชา)</h2>
            <span className="section-sub">แตะเพื่อเลือกบทเรียน</span>
          </div>

          <div className="subject-grid">
            {subjects.map((subj, sIdx) => {
              const doneCount = subj.topics.filter((t) =>
                progress.reviewedTopics.includes(t.id)
              ).length;
              const pct = Math.round((doneCount / subj.topics.length) * 100);
              return (
                <button
                  key={subj.id}
                  className="subject-card accent-top-card"
                  style={{ '--card-accent': subj.accent }}
                  onClick={() => onSelectSubject(subj.id)}
                >
                  <div className="subject-card-head">
                    <div
                      className="subject-icon-pill"
                      style={{ background: subj.gradient }}
                    >
                      {subj.emoji}
                    </div>
                    <span
                      className="subject-index-badge"
                      style={{ color: subj.accent, background: subj.softColor }}
                    >
                      {String(sIdx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="subject-name">{subj.name}</h3>
                  <div className="subject-meta">
                    {subj.topics.length} บท • ครบ 3 โหมด + แผนภาพ
                  </div>
                  <div style={{ marginTop: 'auto' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.72rem',
                        color: 'var(--text-sub)',
                        marginBottom: 4,
                      }}
                    >
                      <span>ทบทวนแล้ว {doneCount}/{subj.topics.length}</span>
                      <span style={{ fontWeight: 700, color: pct > 0 ? subj.accent : 'var(--text-sub)' }}>{pct}%</span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${pct}%`, background: subj.accent }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="soft-card" style={{ marginTop: 18 }}>
            <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 8 }}>
              วิธีใช้เว็บติวนี้ให้ได้คะแนนปัง
            </div>
            <div className="hub-tips-grid">
              <div style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                <Sliders size={16} color="var(--primary)" />
                <span>
                  <b>ทบทวน:</b> อ่านเจาะลึก + เล่น Interactive Lab ให้เห็นภาพจริงทุกบท
                </span>
              </div>
              <div style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                <FileText size={16} color="var(--warning)" />
                <span>
                  <b>สรุป:</b> อ่านสรุปย่อ + กดโหมดปิดสูตรเพื่อท่องโพยก่อนเข้าห้องสอบ
                </span>
              </div>
              <div style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                <CheckCircle2 size={16} color="var(--success)" />
                <span>
                  <b>ทดสอบ:</b> ทำข้อสอบไล่ระดับ ชุด 1 → 3 และกดสุ่มวนจนคล่อง
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
