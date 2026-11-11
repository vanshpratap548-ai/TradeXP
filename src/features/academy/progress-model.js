/**
 * TRADEXP ACADEMY PROGRESS & UNLOCK RULES (V6.0)
 * Single Source of Truth for Course Completion & Module Unlock Logic.
 */

export const ACADEMY_CONFIG = {
  FLAGSHIP_COURSE_ID: 'stock_fundamentals',
  MODULES_COUNT: 5,
  LESSONS_PER_MODULE: 3,
  TOTAL_LESSONS: 15,
  XP_PER_LESSON: 50,
  XP_PER_ASSESSMENT: 150,
  PASSING_SCORE_PCT: 80
};

export function isModuleUnlocked(moduleIndex, completedAssessments = [], unlockedModules = []) {
  if (moduleIndex === 0) return true;
  const prevModuleId = `stock_m${moduleIndex}`;
  return completedAssessments.includes(prevModuleId) || unlockedModules.includes(`stock_m${moduleIndex + 1}`);
}

export function isModuleCompleted(moduleId, completedLessons = [], completedAssessments = [], moduleLessons = []) {
  const allLessonsDone = moduleLessons.length > 0 && moduleLessons.every(l => completedLessons.includes(l.id));
  const assessmentDone = completedAssessments.includes(moduleId);
  return allLessonsDone && assessmentDone;
}

export function calculateCourseProgress(completedLessons = [], totalLessons = ACADEMY_CONFIG.TOTAL_LESSONS) {
  const count = completedLessons.length;
  const pct = totalLessons > 0 ? Math.min(100, Math.round((count / totalLessons) * 100)) : 0;
  return { completedCount: count, totalLessons, percent: pct };
}

if (typeof window !== 'undefined') {
  window.TradeXPAcademyModel = {
    ACADEMY_CONFIG,
    isModuleUnlocked,
    isModuleCompleted,
    calculateCourseProgress
  };
}

