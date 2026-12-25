import React, { useRef } from 'react';
import { BookOpen, FileText, ClipboardCheck } from 'lucide-react';
import ReviewTab from './ReviewTab.jsx';
import SummaryTab from './SummaryTab.jsx';
import QuizTab from './QuizTab.jsx';

const MODE_ORDER = ['review', 'summary', 'quiz'];

export default function TopicView({
  subject,
  topic,
  mode,
  progress,
  onChangeMode,
  onToggleReviewed,
  onMarkSummaryRead,
  onToggleBookmark,
  onFinishSet,
  onRecordAnswer,
  onOpenGame,
}) {
  const prevIdxRef = useRef(MODE_ORDER.indexOf(mode));
  const curIdx = Math.max(0, MODE_ORDER.indexOf(mode));
  const slideDir = curIdx >= prevIdxRef.current ? 'view-push' : 'view-pop';
  prevIdxRef.current = curIdx;

  return (
    <div className="page-pad">
      <div className="mode-tabs mode-tabs-sliding no-print" role="tablist" aria-label="โหมดการเรียน">
        {/* Smooth sliding liquid glass indicator */}
        <div
          className="mode-tab-slider"
          style={{
            transform: `translate3d(${curIdx * 100}%, 0, 0)`,
          }}
          aria-hidden="true"
        />
        <button
          role="tab"
          aria-selected={mode === 'review'}
          className={`mode-tab ${mode === 'review' ? 'active' : ''}`}
          onClick={() => onChangeMode('review')}
        >
          <BookOpen size={16} /> ทบทวน
        </button>
        <button
          role="tab"
          aria-selected={mode === 'summary'}
          className={`mode-tab ${mode === 'summary' ? 'active' : ''}`}
          onClick={() => onChangeMode('summary')}
        >
          <FileText size={16} /> สรุป
        </button>
        <button
          role="tab"
          aria-selected={mode === 'quiz'}
          className={`mode-tab ${mode === 'quiz' ? 'active' : ''}`}
          onClick={() => onChangeMode('quiz')}
        >
          <ClipboardCheck size={16} /> ทดสอบ
        </button>
      </div>

      <div key={mode} className={slideDir}>
        {mode === 'review' && (
          <ReviewTab
            topic={topic}
            subject={subject}
            isReviewed={progress.reviewedTopics.includes(topic.id)}
            onToggleReviewed={() => onToggleReviewed(topic.id)}
            onGoNext={onChangeMode}
          />
        )}

        {mode === 'summary' && (
          <SummaryTab
            topic={topic}
            subject={subject}
            isSummaryRead={progress.summaryRead.includes(topic.id)}
            bookmarks={progress.bookmarks}
            onMarkSummaryRead={() => onMarkSummaryRead(topic.id)}
            onToggleBookmark={onToggleBookmark}
            onGoNext={onChangeMode}
          />
        )}

        {mode === 'quiz' && (
          <QuizTab
            topic={topic}
            quizScores={progress.quizScores}
            wrongQuestionIds={progress.wrongBank[topic.id] || []}
            onFinishSet={onFinishSet}
            onRecordAnswer={onRecordAnswer}
            onOpenGame={onOpenGame}
          />
        )}
      </div>
    </div>
  );
}
