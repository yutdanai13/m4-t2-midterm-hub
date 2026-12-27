import React, { useEffect, useState } from 'react';
import {
  Home,
  Zap,
  Bookmark,
  RotateCcw,
  Droplets,
  Moon,
  Sun,
  Sparkles,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

export default function DesktopSidebar({
  subjects,
  route,
  progress,
  totalMistakesCount,
  onNavigate,
  onOpenGame,
  onOpenGlass,
  onToggleTheme,
}) {
  const [expandedSubjectId, setExpandedSubjectId] = useState(route.subjectId || null);

  useEffect(() => {
    if (route.subjectId && route.subjectId !== 'all') {
      setExpandedSubjectId(route.subjectId);
    }
  }, [route.subjectId]);

  const totalTopics = subjects.reduce((sum, s) => sum + s.topics.length, 0);
  const reviewedCount = progress.reviewedTopics.length;
  const overallPct = totalTopics > 0 ? Math.round((reviewedCount / totalTopics) * 100) : 0;

  return (
    <aside className="desktop-sidebar no-print" aria-label="แถบนำทางหลักสำหรับคอมและ iPad">
      {/* Brand Header */}
      <button
        type="button"
        className="sidebar-brand"
        onClick={() => onNavigate({ page: 'hub' }, 'fade')}
      >
        <div className="sidebar-brand-icon">
          <Sparkles size={18} />
        </div>
        <div style={{ minWidth: 0, textAlign: 'left' }}>
          <div className="sidebar-brand-title">M.4 Study Hub</div>
          <div className="sidebar-brand-sub">ติวกลางภาค ม.4 เทอม 2</div>
        </div>
      </button>

      {/* Overall Progress Pill */}
      <div className="sidebar-progress-box">
        <div className="sidebar-progress-row">
          <span>ทบทวนแล้ว {reviewedCount}/{totalTopics} บท</span>
          <b>{overallPct}%</b>
        </div>
        <div className="progress-track" style={{ height: 6 }}>
          <div
            className="progress-fill"
            style={{
              width: `${overallPct}%`,
              background: 'linear-gradient(90deg, #4f6ef7, #a855f7)',
            }}
          />
        </div>
      </div>

      {/* Primary Nav */}
      <nav className="sidebar-nav-group" aria-label="เมนูหลัก">
        <button
          type="button"
          className={`sidebar-nav-item ${route.page === 'hub' ? 'active' : ''}`}
          onClick={() => onNavigate({ page: 'hub' }, 'fade')}
        >
          <Home size={17} />
          <span>หน้าหลักทุกวิชา</span>
        </button>

        <button
          type="button"
          className={`sidebar-nav-item ${route.page === 'game' ? 'active' : ''}`}
          onClick={() => onOpenGame('all', null, 'match')}
        >
          <Zap size={17} />
          <span>มินิเกมจำไว &amp; Blitz</span>
          {(progress.gameStats?.bestMatchScore > 0 || progress.gameStats?.bestBlitzScore > 0) && (
            <span className="sidebar-badge primary">
              {Math.max(
                progress.gameStats?.bestMatchScore || 0,
                progress.gameStats?.bestBlitzScore || 0
              )}
            </span>
          )}
        </button>

        <button
          type="button"
          className={`sidebar-nav-item ${route.page === 'bookmarks' ? 'active' : ''}`}
          onClick={() => onNavigate({ page: 'bookmarks' }, 'fade')}
        >
          <Bookmark size={17} />
          <span>โพยที่บันทึกไว้</span>
          {progress.bookmarks.length > 0 && (
            <span className="sidebar-badge">{progress.bookmarks.length}</span>
          )}
        </button>

        <button
          type="button"
          className={`sidebar-nav-item ${route.page === 'mistakes' ? 'active' : ''}`}
          onClick={() => onNavigate({ page: 'mistakes' }, 'fade')}
        >
          <RotateCcw size={17} />
          <span>ซ่อมข้อที่เคยผิด</span>
          {totalMistakesCount > 0 && (
            <span className="sidebar-badge danger">{totalMistakesCount}</span>
          )}
        </button>
      </nav>

      {/* Subject & Topic Tree */}
      <div className="sidebar-section-label">วิชาเรียนทั้งหมด ({subjects.length})</div>
      <div className="sidebar-subjects-scroll">
        {subjects.map((subj) => {
          const isSubjectActive =
            (route.page === 'subject' || route.page === 'subjectMock') &&
            route.subjectId === subj.id;
          const isExpanded = expandedSubjectId === subj.id;
          const doneCount = subj.topics.filter((t) =>
            progress.reviewedTopics.includes(t.id)
          ).length;

          return (
            <div key={subj.id} className="sidebar-subj-group">
              <div className={`sidebar-subj-row ${isSubjectActive ? 'active' : ''}`}>
                <button
                  type="button"
                  className="sidebar-subj-main"
                  onClick={() => {
                    setExpandedSubjectId(subj.id);
                    onNavigate({ page: 'subject', subjectId: subj.id }, 'fade');
                  }}
                >
                  <span className="sidebar-subj-emoji">{subj.emoji}</span>
                  <span className="sidebar-subj-name">{subj.name}</span>
                  <span className="sidebar-subj-count">
                    {doneCount}/{subj.topics.length}
                  </span>
                </button>
                <button
                  type="button"
                  className="sidebar-subj-toggle"
                  onClick={() =>
                    setExpandedSubjectId((cur) => (cur === subj.id ? null : subj.id))
                  }
                  aria-label={`กางบทเรียนวิชา${subj.name}`}
                  aria-expanded={isExpanded}
                >
                  <ChevronRight
                    size={15}
                    className={`sidebar-chevron ${isExpanded ? 'open' : ''}`}
                  />
                </button>
              </div>

              {isExpanded && (
                <div className="sidebar-topic-list">
                  {subj.topics.map((topic, idx) => {
                    const isTopicActive =
                      route.page === 'topic' && route.topicId === topic.id;
                    const isReviewed = progress.reviewedTopics.includes(topic.id);
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        className={`sidebar-topic-item ${isTopicActive ? 'active' : ''}`}
                        onClick={() =>
                          onNavigate(
                            {
                              page: 'topic',
                              subjectId: subj.id,
                              topicId: topic.id,
                              mode: isTopicActive ? route.mode : 'review',
                            },
                            'fade'
                          )
                        }
                      >
                        <span className="sidebar-topic-num">{idx + 1}</span>
                        <span className="sidebar-topic-title">{topic.title}</span>
                        {isReviewed && (
                          <CheckCircle2
                            size={13}
                            color="var(--success)"
                            style={{ flexShrink: 0 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Appearance Controls Footer */}
      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-footer-btn"
          onClick={onOpenGlass}
          title="ปรับระดับความใส Liquid Glass"
        >
          <Droplets size={16} color="var(--primary)" />
          <span>ใส {progress.glassLevel ?? 70}%</span>
        </button>
        <button
          type="button"
          className="sidebar-footer-btn"
          onClick={onToggleTheme}
          title="สลับโหมดสว่าง/มืด"
        >
          {progress.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          <span>{progress.theme === 'dark' ? 'โหมดสว่าง' : 'โหมดมืด'}</span>
        </button>
      </div>
    </aside>
  );
}
