/**
 * Script to decompose COURSES_DB and LESSONS_DB into dedicated course folders
 * and generate the centralized registry.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
global.window = global;
require(path.join(ROOT, 'courses-db.js'));
require(path.join(ROOT, 'lessons-db.js'));

const COURSES_DIR = path.join(ROOT, 'src', 'features', 'academy', 'courses');

// Map of all 36 lessons by ID
const lessonMap = new Map();
if (Array.isArray(LESSONS_DB)) {
  LESSONS_DB.forEach(l => lessonMap.set(l.id, l));
}

console.log(`Loaded ${COURSES_DB.length} courses, ${lessonMap.size} lessons, ${Object.keys(MODULES_ASSESSMENT_DB).length} assessments.`);

// Ensure directories
fs.mkdirSync(COURSES_DIR, { recursive: true });

// Process each course
COURSES_DB.forEach(course => {
  const courseFolder = path.join(COURSES_DIR, course.id);
  const modulesFolder = path.join(courseFolder, 'modules');
  fs.mkdirSync(modulesFolder, { recursive: true });

  // 1. Write course.js
  const courseData = {
    id: course.id,
    title: course.title,
    level: course.level,
    category: course.category,
    duration: course.duration,
    modulesCount: course.modulesCount,
    lessonsCount: course.lessonsCount,
    xpReward: course.xpReward,
    icon: course.icon,
    badge: course.badge,
    accentColor: course.accentColor,
    description: course.description,
    outcomes: course.outcomes,
    moduleIds: course.modules.map(m => m.id)
  };

  const courseFileContent = `/**
 * Course: ${course.title} (${course.id})
 * Level: ${course.level} | Duration: ${course.duration} | XP: ${course.xpReward}
 */

export const courseData = ${JSON.stringify(courseData, null, 2)};

export default courseData;
`;
  fs.writeFileSync(path.join(courseFolder, 'course.js'), courseFileContent, 'utf8');

  // 2. Process each module
  course.modules.forEach(m => {
    const modFolder = path.join(modulesFolder, m.id);
    const modLessonsFolder = path.join(modFolder, 'lessons');
    fs.mkdirSync(modLessonsFolder, { recursive: true });

    // Module file
    const moduleData = {
      id: m.id,
      number: m.number,
      title: m.title,
      timeEst: m.timeEst,
      xp: m.xp,
      description: m.description,
      lessons: m.lessons,
      assessmentId: m.assessmentId
    };

    const moduleFileContent = `/**
 * Module ${m.number}: ${m.title} (${m.id})
 * Course: ${course.id}
 */

export const moduleData = ${JSON.stringify(moduleData, null, 2)};

export default moduleData;
`;
    fs.writeFileSync(path.join(modFolder, 'module.js'), moduleFileContent, 'utf8');

    // Module lessons
    if (m.lessons) {
      m.lessons.forEach(l => {
        const fullLesson = lessonMap.get(l.id) || {
          id: l.id,
          title: l.title,
          module: m.title,
          xp: l.xp || 50,
          difficulty: course.level,
          timeEst: l.duration || '5 Mins',
          badgeName: l.title,
          badgeIcon: '📚',
          slides: [
            {
              type: 'story',
              text: `Welcome to ${l.title}. This lesson covers key principles of ${m.title}.`
            }
          ]
        };

        const lessonFileContent = `/**
 * Lesson: ${l.title} (${l.id})
 * Module: ${m.id} | Course: ${course.id}
 */

export const lessonData = ${JSON.stringify(fullLesson, null, 2)};

export default lessonData;
`;
        fs.writeFileSync(path.join(modLessonsFolder, `${l.id}.js`), lessonFileContent, 'utf8');
      });
    }

    // Module assessment
    const assessment = MODULES_ASSESSMENT_DB[m.id] || {
      id: m.assessmentId || `${m.id}_assessment`,
      title: `${m.title} Assessment`,
      description: `Comprehensive module exam for ${m.title}. Passing grade is 80%.`,
      timeLimitMinutes: 10,
      passingScore: 80,
      xpReward: 150,
      questions: []
    };

    const assessmentFileContent = `/**
 * Assessment for Module: ${m.id}
 * Course: ${course.id}
 */

export const assessmentData = ${JSON.stringify(assessment, null, 2)};

export default assessmentData;
`;
    fs.writeFileSync(path.join(modFolder, 'assessment.js'), assessmentFileContent, 'utf8');
  });
});

// Also write common standalone lessons (e.g. futures, options) if not already in modules
const standaloneDir = path.join(COURSES_DIR, 'common_lessons');
fs.mkdirSync(standaloneDir, { recursive: true });
LESSONS_DB.forEach(l => {
  const filePath = path.join(standaloneDir, `${l.id}.js`);
  const content = `/**
 * Standalone Lesson: ${l.title} (${l.id})
 */

export const lessonData = ${JSON.stringify(l, null, 2)};

export default lessonData;
`;
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('✅ All course folders, modules, lessons and assessments generated successfully.');
