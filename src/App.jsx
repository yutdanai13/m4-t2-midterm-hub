import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Sparkles,
  Moon,
  Sun,
  Droplets,
  LayoutGrid,
  X,
  BookOpen,
  FileText,
  ClipboardCheck,
} from 'lucide-react';
import { SUBJECTS } from './data/index.js';
import { loadProgress, saveProgress } from './utils/storage.js';
import HubView from './components/HubView.jsx';
import SubjectView from './components/SubjectView.jsx';
import TopicView from './components/TopicView.jsx';
import { BookmarksView, MixedExamView } from './components/ExtraViews.jsx';
import MemoryGameView from './components/MemoryGameView.jsx';
import GlassSheet, { applyGlassVariables } from './components/GlassSheet.jsx';
import IosTabBar from './components/IosTabBar.jsx';
import DesktopSidebar from './components/DesktopSidebar.jsx';
import { stopSpeech } from './utils/speech.js';

function ReadingProgressBar({ resetKey }) {
  const barRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = barRef.current;
      if (!el) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / max));
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [resetKey]);

  return (
    <div
      ref={barRef}
      className="reading-progress-bar no-print"
      style={{ transform: 'scaleX(0)' }}
      aria-hidden="true"
    />
  );
}

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [route, setRoute] = useState({ page: 'hub', dir: 'fade' });
  const [glassSheetOpen, setGlassSheetOpen] = useState(false);
  const [chromeHidden, setChromeHidden] = useState(false);
  const [bottomBarExpanded, setBottomBarExpanded] = useState(false);
  const scrollPositionsRef = useRef({});
  const shouldRestoreScrollRef = useRef(false);

  const isFocusPage =
    route.page === 'topic' ||
    route.page === 'subjectMock' ||
    route.page === 'mistakes' ||
    route.page === 'game';

  const getScrollKey = (r) => {
    if (!r) return null;
    if (r.page === 'hub') return 'hub';
    if (r.page === 'subject') return `subject:${r.subjectId}`;
    if (r.page === 'bookmarks') return 'bookmarks';
    if (r.page === 'mistakes') return 'mistakes';
    return null;
  };

  const navigate = (next, dir = 'push') => {
    stopSpeech();
    if (next.page === 'hub' && route.page === 'hub') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const curKey = getScrollKey(route);
    if (curKey) {
      scrollPositionsRef.current[curKey] = window.scrollY;
    }
    if (dir === 'push' && next.page === 'subject') {
      scrollPositionsRef.current[`subject:${next.subjectId}`] = 0;
    }
    shouldRestoreScrollRef.current = dir === 'pop' || next.page === 'hub';
    setChromeHidden(false);
    setBottomBarExpanded(false);
    setRoute({ ...next, dir });
  };
  // route shapes:
  // { page: 'hub' }
  // { page: 'subject', subjectId }
  // { page: 'topic', subjectId, topicId, mode: 'review' | 'summary' | 'quiz' }
  // { page: 'subjectMock', subjectId }
  // { page: 'game', subjectId, topicId, gameMode }
  // { page: 'bookmarks' }
  // { page: 'mistakes' }

  useEffect(() => {
    saveProgress(progress);
    const theme = progress.theme || 'light';
    const glassLevel = progress.glassLevel ?? 70;
    const backdropTheme = progress.backdropTheme || 'aurora';
    const liteMode = !!progress.liteMode;
    document.documentElement.setAttribute('data-theme', theme);
    applyGlassVariables(glassLevel, theme, backdropTheme, liteMode);
  }, [progress]);

  useLayoutEffect(() => {
    const key = getScrollKey(route);
    const targetY =
      shouldRestoreScrollRef.current && key ? scrollPositionsRef.current[key] || 0 : 0;
    shouldRestoreScrollRef.current = false;
    window.scrollTo(0, targetY);
    if (targetY > 0) {
      const raf = requestAnimationFrame(() => window.scrollTo(0, targetY));
      return () => cancelAnimationFrame(raf);
    }
  }, [route.page, route.subjectId, route.topicId, route.mode]);

  // Reset collapsed chrome when switching routes/modes or opening glass sheet
  useEffect(() => {
    setChromeHidden(false);
    setBottomBarExpanded(false);
  }, [route.page, route.subjectId, route.topicId, route.mode]);

  useEffect(() => {
    if (glassSheetOpen) {
      setChromeHidden(false);
    }
  }, [glassSheetOpen]);

  // Smooth scroll-direction listener to auto-hide bars on mobile study/exam pages
  useEffect(() => {
    if (!isFocusPage || glassSheetOpen) {
      setChromeHidden(false);
      return;
    }

    let lastY = Math.max(0, window.scrollY);
    let accum = 0;
    let ticking = false;

    const onScroll = () => {
      if (window.innerWidth >= 900) {
        setChromeHidden(false);
        return;
      }
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = Math.max(0, window.scrollY);
        const delta = y - lastY;
        lastY = y;

        if (y <= 32) {
          accum = 0;
          setChromeHidden(false);
          return;
        }

        // Ignore sub-pixel jitter
        if (Math.abs(delta) < 1) return;

        // Reset accumulator on direction change
        if ((delta > 0 && accum < 0) || (delta < 0 && accum > 0)) {
          accum = 0;
        }
        accum += delta;

        if (accum > 44 && y > 64) {
          setChromeHidden(true);
          setBottomBarExpanded(false);
          accum = 0;
        } else if (accum < -32) {
          setChromeHidden(false);
          accum = 0;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isFocusPage, glassSheetOpen]);

  const activeSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === route.subjectId) || null,
    [route.subjectId]
  );

  const activeTopic = useMemo(
    () => activeSubject?.topics.find((t) => t.id === route.topicId) || null,
    [activeSubject, route.topicId]
  );

  const toggleTheme = () => {
    setProgress((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }));
  };

  const toggleReviewed = (topicId) => {
    setProgress((p) => {
      const exists = p.reviewedTopics.includes(topicId);
      return {
        ...p,
        reviewedTopics: exists
          ? p.reviewedTopics.filter((id) => id !== topicId)
          : [...p.reviewedTopics, topicId],
      };
    });
  };

  const markSummaryRead = (topicId) => {
    setProgress((p) => {
      const exists = p.summaryRead.includes(topicId);
      return {
        ...p,
        summaryRead: exists
          ? p.summaryRead.filter((id) => id !== topicId)
          : [...p.summaryRead, topicId],
      };
    });
  };

  const toggleBookmark = (key) => {
    setProgress((p) => {
      const exists = p.bookmarks.includes(key);
      return {
        ...p,
        bookmarks: exists ? p.bookmarks.filter((k) => k !== key) : [...p.bookmarks, key],
      };
    });
  };

  const handleFinishSet = (scoreKey, score, total) => {
    setProgress((p) => {
      const prev = p.quizScores[scoreKey];
      return {
        ...p,
        quizScores: {
          ...p.quizScores,
          [scoreKey]: {
            best: Math.max(prev?.best || 0, score),
            total,
            attempts: (prev?.attempts || 0) + 1,
            lastDate: new Date().toISOString().slice(0, 10),
          },
        },
      };
    });
  };

  const handleRecordAnswer = (topicId, questionId, isCorrect) => {
    setProgress((p) => {
      const curList = p.wrongBank[topicId] || [];
      let nextList;
      if (isCorrect) {
        nextList = curList.filter((id) => id !== questionId);
      } else {
        nextList = curList.includes(questionId) ? curList : [...curList, questionId];
      }
      return {
        ...p,
        wrongBank: { ...p.wrongBank, [topicId]: nextList },
      };
    });
  };

  const handleSaveGameResult = (type, result) => {
    setProgress((p) => {
      const prev = p.gameStats || {};
      const next = {
        ...prev,
        gamesPlayed: (prev.gamesPlayed || 0) + 1,
      };
      if (type === 'match') {
        next.bestMatchScore = Math.max(prev.bestMatchScore || 0, result.score || 0);
        if (result.timeSec && (!prev.bestMatchTimeSec || result.timeSec < prev.bestMatchTimeSec)) {
          next.bestMatchTimeSec = result.timeSec;
        }
      } else if (type === 'blitz') {
        next.bestBlitzScore = Math.max(prev.bestBlitzScore || 0, result.score || 0);
        next.bestBlitzStreak = Math.max(prev.bestBlitzStreak || 0, result.maxCombo || 0);
      }
      return { ...p, gameStats: next };
    });
  };

  const openGame = (subjectId = 'all', topicId = null, gameMode = 'match') => {
    navigate({ page: 'game', subjectId, topicId, gameMode }, 'push');
  };

  const goBack = () => {
    if (route.page === 'topic' || route.page === 'subjectMock') {
      navigate({ page: 'subject', subjectId: route.subjectId }, 'pop');
    } else if (route.page === 'game') {
      if (route.topicId && route.subjectId && route.subjectId !== 'all') {
        navigate({ page: 'topic', subjectId: route.subjectId, topicId: route.topicId, mode: 'quiz' }, 'pop');
      } else if (route.subjectId && route.subjectId !== 'all') {
        navigate({ page: 'subject', subjectId: route.subjectId }, 'pop');
      } else {
        navigate({ page: 'hub' }, 'pop');
      }
    } else {
      navigate({ page: 'hub' }, 'pop');
    }
  };

  const headerInfo = useMemo(() => {
    if (route.page === 'hub') {
      return { title: 'M.4 Study Hub', subtitle: 'ติวสอบกลางภาค เทอม 2', canBack: false };
    }
    if (route.page === 'subject' && activeSubject) {
      return {
        title: `${activeSubject.emoji} ${activeSubject.name}`,
        subtitle: `เลือกบทเรียน (${activeSubject.topics.length} บท)`,
        canBack: true,
      };
    }
    if (route.page === 'topic' && activeSubject && activeTopic) {
      return {
        title: activeTopic.title,
        subtitle: `${activeSubject.name} • ทบทวน / สรุป / ทดสอบ`,
        canBack: true,
      };
    }
    if (route.page === 'subjectMock' && activeSubject) {
      return {
        title: `สอบรวม: ${activeSubject.name}`,
        subtitle: 'สุ่มข้อสอบคละทุกบท',
        canBack: true,
      };
    }
    if (route.page === 'game') {
      return {
        title: '⚡ มินิเกมจำไว',
        subtitle: activeTopic
          ? `${activeSubject?.name || ''} • ${activeTopic.title}`
          : activeSubject
          ? `วิชา ${activeSubject.name}`
          : 'จับคู่คำสำคัญ & Blitz 60 วิ',
        canBack: true,
      };
    }
    if (route.page === 'bookmarks') {
      return { title: 'โพยสูตรที่บันทึกไว้', subtitle: 'รวมการ์ดจดเข้าห้องสอบ', canBack: true };
    }
    if (route.page === 'mistakes') {
      return { title: 'ซ่อมข้อที่เคยผิด', subtitle: 'แก้ตัวให้แม่นทุกจุดอ่อน', canBack: true };
    }
    return { title: 'M.4 Study Hub', subtitle: '', canBack: false };
  }, [route, activeSubject, activeTopic]);

  const allMistakesPool = useMemo(() => {
    const out = [];
    for (const s of SUBJECTS) {
      for (const t of s.topics) {
        const wrongIds = progress.wrongBank[t.id] || [];
        if (wrongIds.length === 0) continue;
        for (const set of t.quizSets) {
          for (const q of set.questions) {
            if (wrongIds.includes(q.id)) {
              out.push({ topicId: t.id, topicTitle: `${s.name} • ${t.title}`, q });
            }
          }
        }
      }
    }
    return out;
  }, [progress.wrongBank]);

  const subjectMockPool = useMemo(() => {
    if (!activeSubject) return [];
    const out = [];
    for (const t of activeSubject.topics) {
      for (const set of t.quizSets) {
        for (const q of set.questions) {
          out.push({ topicId: t.id, topicTitle: t.title, q });
        }
      }
    }
    return out;
  }, [activeSubject]);

  const totalMistakesCount = allMistakesPool.length;
  const bottomBarHidden = isFocusPage && !bottomBarExpanded && !glassSheetOpen;

  return (
    <>
      <div className="liquid-bg no-print" aria-hidden="true" />
      {route.page === 'topic' && route.mode !== 'quiz' && (
        <ReadingProgressBar resetKey={`${route.topicId}-${route.mode}`} />
      )}
      <div className="desktop-frame">
        <DesktopSidebar
          subjects={SUBJECTS}
          route={route}
          progress={progress}
          totalMistakesCount={totalMistakesCount}
          onNavigate={navigate}
          onOpenGame={openGame}
          onOpenGlass={() => setGlassSheetOpen(true)}
          onToggleTheme={toggleTheme}
        />
        <div
          className={`app-shell ${isFocusPage ? 'focus-mode' : ''} ${
            chromeHidden ? 'chrome-hidden' : ''
          } ${bottomBarExpanded ? 'bottom-expanded' : ''}`}
        >
          <header className="top-bar no-print">
            <div className="top-bar-left">
              {headerInfo.canBack ? (
                <button className="icon-btn" onClick={goBack} aria-label="ย้อนกลับ">
                  <ArrowLeft size={20} />
                </button>
              ) : (
                <div
                  className="icon-btn mobile-brand-icon"
                  style={{
                    background: 'linear-gradient(135deg, #4b6bfb, #a855f7)',
                    color: '#fff',
                    border: 'none',
                  }}
                >
                  <Sparkles size={19} />
                </div>
              )}
              <div className="top-title-wrap">
                <h1 className="top-title">{headerInfo.title}</h1>
                <p className="top-subtitle">{headerInfo.subtitle}</p>
              </div>
            </div>

            {route.page === 'topic' && (
              <div className="desktop-topbar-modes" role="tablist" aria-label="สลับโหมดการเรียน">
                <button
                  type="button"
                  role="tab"
                  aria-selected={route.mode === 'review'}
                  className={`desktop-mode-btn ${route.mode === 'review' ? 'active' : ''}`}
                  onClick={() => {
                    stopSpeech();
                    setRoute((r) => ({ ...r, mode: 'review' }));
                  }}
                >
                  <BookOpen size={15} /> ทบทวน
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={route.mode === 'summary'}
                  className={`desktop-mode-btn ${route.mode === 'summary' ? 'active' : ''}`}
                  onClick={() => {
                    stopSpeech();
                    setRoute((r) => ({ ...r, mode: 'summary' }));
                  }}
                >
                  <FileText size={15} /> สรุป/โพย
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={route.mode === 'quiz'}
                  className={`desktop-mode-btn ${route.mode === 'quiz' ? 'active' : ''}`}
                  onClick={() => {
                    stopSpeech();
                    setRoute((r) => ({ ...r, mode: 'quiz' }));
                  }}
                >
                  <ClipboardCheck size={15} /> ทดสอบ
                </button>
              </div>
            )}

            <div className="mobile-topbar-actions">
              <button
                className="icon-btn"
                onClick={() => setGlassSheetOpen(true)}
                aria-label="ปรับระดับความใส Liquid Glass"
                title="ปรับระดับความใส Liquid Glass"
                style={{ color: 'var(--primary)' }}
              >
                <Droplets size={19} />
              </button>
              <button className="icon-btn" onClick={toggleTheme} aria-label="สลับโหมดสี">
                {progress.theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
              </button>
            </div>
          </header>

      <main
        key={`${route.page}-${route.subjectId || ''}-${route.topicId || ''}`}
        className={
          route.dir === 'pop'
            ? 'view-pop'
            : route.dir === 'push'
            ? 'view-push'
            : 'view-enter'
        }
      >
        {route.page === 'hub' && (
          <HubView
            subjects={SUBJECTS}
            progress={progress}
            onSelectSubject={(subjectId) => navigate({ page: 'subject', subjectId }, 'push')}
            onSelectTopic={(subjectId, topicId, mode) =>
              navigate({ page: 'topic', subjectId, topicId, mode }, 'push')
            }
            onOpenBookmarks={() => navigate({ page: 'bookmarks' }, 'push')}
            onOpenMistakes={() => navigate({ page: 'mistakes' }, 'push')}
            onOpenGame={openGame}
          />
        )}

        {route.page === 'subject' && activeSubject && (
          <SubjectView
            subject={activeSubject}
            progress={progress}
            onSelectTopic={(subjectId, topicId, mode) =>
              navigate({ page: 'topic', subjectId, topicId, mode }, 'push')
            }
            onStartSubjectMock={(subjectId) => navigate({ page: 'subjectMock', subjectId }, 'push')}
            onOpenGame={openGame}
          />
        )}

        {route.page === 'topic' && activeSubject && activeTopic && (
          <TopicView
            subject={activeSubject}
            topic={activeTopic}
            mode={route.mode}
            progress={progress}
            onChangeMode={(mode) => {
              stopSpeech();
              setRoute((r) => ({ ...r, mode }));
            }}
            onToggleReviewed={toggleReviewed}
            onMarkSummaryRead={markSummaryRead}
            onToggleBookmark={toggleBookmark}
            onFinishSet={handleFinishSet}
            onRecordAnswer={handleRecordAnswer}
            onOpenGame={(gameMode) => openGame(activeSubject.id, activeTopic.id, gameMode)}
          />
        )}

        {route.page === 'subjectMock' && activeSubject && (
          <MixedExamView
            title={`สอบรวมกลางภาค: ${activeSubject.name}`}
            subtitle="สุ่มโจทย์จากทุกบทในวิชานี้"
            pool={subjectMockPool}
            onRecordAnswer={handleRecordAnswer}
            onExit={() => navigate({ page: 'subject', subjectId: activeSubject.id }, 'pop')}
          />
        )}

        {route.page === 'game' && (
          <MemoryGameView
            subjects={SUBJECTS}
            initialSubjectId={route.subjectId || 'all'}
            initialTopicId={route.topicId || null}
            initialMode={route.gameMode || 'match'}
            gameStats={progress.gameStats}
            onSaveGameResult={handleSaveGameResult}
            onRecordAnswer={handleRecordAnswer}
            onExit={goBack}
          />
        )}

        {route.page === 'bookmarks' && (
          <BookmarksView
            subjects={SUBJECTS}
            bookmarks={progress.bookmarks}
            onToggleBookmark={toggleBookmark}
            onOpenTopic={(subjectId, topicId, mode) =>
              navigate({ page: 'topic', subjectId, topicId, mode }, 'push')
            }
          />
        )}

        {route.page === 'mistakes' && (
          <MixedExamView
            title="ชุดซ่อมข้อที่เคยตอบผิด"
            subtitle="ตอบถูกแล้วจะถูกลบออกจากรายการผิด"
            pool={allMistakesPool}
            onRecordAnswer={handleRecordAnswer}
            onExit={() => navigate({ page: 'hub' }, 'pop')}
          />
        )}
      </main>

      {isFocusPage && !glassSheetOpen && (
        <button
          type="button"
          className={`focus-menu-orb no-print ${
            bottomBarExpanded ? 'is-expanded' : ''
          } ${chromeHidden && !bottomBarExpanded ? 'is-dimmed' : ''}`}
          onClick={() => {
            if (bottomBarExpanded) {
              setBottomBarExpanded(false);
            } else {
              setChromeHidden(false);
              setBottomBarExpanded(true);
            }
          }}
          aria-label={bottomBarExpanded ? 'ซ่อนแถบเมนู' : 'เปิดแถบเมนู'}
          aria-expanded={bottomBarExpanded}
          title={bottomBarExpanded ? 'ซ่อนแถบเมนู' : 'เปิดแถบเมนู'}
        >
          {bottomBarExpanded ? (
            <X size={18} strokeWidth={2.3} />
          ) : (
            <LayoutGrid size={20} strokeWidth={2.1} />
          )}
        </button>
      )}

      <IosTabBar
        activeIndex={
          glassSheetOpen
            ? 3
            : route.page === 'bookmarks'
            ? 1
            : route.page === 'mistakes'
            ? 2
            : 0
        }
        bookmarksCount={progress.bookmarks.length}
        mistakesCount={totalMistakesCount}
        glassLevel={progress.glassLevel ?? 70}
        hidden={bottomBarHidden}
        onSelectIndex={(idx) => {
          setBottomBarExpanded(false);
          if (idx === 0) {
            setGlassSheetOpen(false);
            navigate({ page: 'hub' }, 'pop');
          } else if (idx === 1) {
            setGlassSheetOpen(false);
            navigate({ page: 'bookmarks' }, 'fade');
          } else if (idx === 2) {
            setGlassSheetOpen(false);
            navigate({ page: 'mistakes' }, 'fade');
          } else if (idx === 3) {
            setGlassSheetOpen(true);
          }
        }}
      />

        </div>
      </div>

      {glassSheetOpen && (
        <GlassSheet
          glassLevel={progress.glassLevel ?? 70}
          backdropTheme={progress.backdropTheme || 'aurora'}
          liteMode={!!progress.liteMode}
          onChangeGlass={(val) => setProgress((p) => ({ ...p, glassLevel: val }))}
          onChangeBackdrop={(bg) => setProgress((p) => ({ ...p, backdropTheme: bg }))}
          onToggleLite={() => setProgress((p) => ({ ...p, liteMode: !p.liteMode }))}
          onClose={() => setGlassSheetOpen(false)}
        />
      )}
    </>
  );
}
