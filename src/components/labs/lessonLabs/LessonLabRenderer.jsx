import React, { lazy } from 'react';

const SUBJECT_LAB_LOADERS = {
  'math-basic': lazy(() => import('./MathBasicLessonLabs.jsx')),
  'math-add': lazy(() => import('./MathAddLessonLabs.jsx')),
  'bio-basic': lazy(() => import('./BioBasicLessonLabs.jsx')),
  physics: lazy(() => import('./PhysicsLessonLabs.jsx')),
  chemistry: lazy(() => import('./ChemistryLessonLabs.jsx')),
  biology: lazy(() => import('./BiologyLessonLabs.jsx')),
  english: lazy(() => import('./EnglishLessonLabs.jsx')),
  thai: lazy(() => import('./ThaiLessonLabs.jsx')),
  social: lazy(() => import('./SocialLessonLabs.jsx')),
};

function inferSubjectId(lessonId) {
  if (!lessonId) return null;
  if (lessonId.startsWith('mc-') || lessonId.startsWith('mpr-')) return 'math-basic';
  if (
    lessonId.startsWith('mf-') ||
    lessonId.startsWith('mel-') ||
    lessonId.startsWith('mg-') ||
    lessonId.startsWith('mcn-')
  ) {
    return 'math-add';
  }
  if (lessonId.startsWith('bb')) return 'bio-basic';
  if (
    lessonId.startsWith('pe-') ||
    lessonId.startsWith('pw-') ||
    lessonId.startsWith('pm-') ||
    lessonId.startsWith('pp-')
  ) {
    return 'physics';
  }
  if (
    lessonId.startsWith('cm-') ||
    lessonId.startsWith('cs-') ||
    lessonId.startsWith('cst-')
  ) {
    return 'chemistry';
  }
  if (
    lessonId.startsWith('bd-') ||
    lessonId.startsWith('bg-') ||
    lessonId.startsWith('bt-')
  ) {
    return 'biology';
  }
  if (
    lessonId.startsWith('et-') ||
    lessonId.startsWith('ep-') ||
    lessonId.startsWith('ec-') ||
    lessonId.startsWith('er-')
  ) {
    return 'english';
  }
  if (
    lessonId.startsWith('tl-') ||
    lessonId.startsWith('tlit-') ||
    lessonId.startsWith('tc-') ||
    lessonId.startsWith('tw-')
  ) {
    return 'thai';
  }
  if (
    lessonId.startsWith('se-') ||
    lessonId.startsWith('slg-') ||
    lessonId.startsWith('sp-')
  ) {
    return 'social';
  }
  return null;
}

export default function LessonLabRenderer({ subjectId, lessonId, accent }) {
  const resolvedSubject = subjectId || inferSubjectId(lessonId);
  const SubjectLabs = SUBJECT_LAB_LOADERS[resolvedSubject];
  if (!SubjectLabs) return null;
  return <SubjectLabs lessonId={lessonId} accent={accent} />;
}
