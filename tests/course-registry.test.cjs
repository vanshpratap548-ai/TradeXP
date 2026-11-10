const test = require('node:test');
const assert = require('node:assert/strict');
const registry = require('../src/features/academy/courses/registry.js');

test('Registry contains all 6 courses with valid IDs and module lists', () => {
  const courses = registry.getAllCourses();
  assert.equal(courses.length, 6);
  const expectedIds = [
    'stock_fundamentals',
    'technical_analysis',
    'fundamental_analysis',
    'financial_statements',
    'portfolio_management',
    'trading_psychology'
  ];
  assert.deepEqual(courses.map(c => c.id), expectedIds);
});

test('Flagship course Stock Market Fundamentals has 5 modules and 15 lessons', () => {
  const c1 = registry.getCourseById('stock_fundamentals');
  assert.ok(c1);
  assert.equal(c1.modules.length, 5);
  const totalLessons = c1.modules.flatMap(m => m.lessons);
  assert.equal(totalLessons.length, 15);
  assert.equal(new Set(totalLessons.map(l => l.id)).size, 15);
});

test('Registry resolves lesson by ID and locates owning course and module', () => {
  const lesson = registry.getLessonById('stock_basics_1');
  assert.ok(lesson);
  assert.equal(lesson.title, 'What is a Stock?');

  const owner = registry.getCourseAndModuleForLesson('stock_basics_1');
  assert.ok(owner);
  assert.equal(owner.course.id, 'stock_fundamentals');
  assert.equal(owner.module.id, 'stock_m1');
});

test('Registry resolves valid lesson route URL', () => {
  const url = registry.resolveValidLessonRoute('stock_basics_1');
  assert.equal(url, 'lesson.html?id=stock_basics_1');
});

test('Registry provides all 5 module assessments for flagship course', () => {
  const modIds = ['stock_m1', 'stock_m2', 'stock_m3', 'stock_m4', 'stock_m5'];
  for (const mid of modIds) {
    const exam = registry.getAssessmentByModuleId(mid);
    assert.ok(exam, `Missing exam for ${mid}`);
    assert.equal(exam.questions.length, 7);
    assert.equal(exam.passingScore, 80);
  }
});
