/**
 * TradeXP Course & Database Integrity Validator (V7 Modular)
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

console.log('🔍 Validating TradeXP Core Scripts & Databases...');

const criticalFiles = [
  'courses-db.js',
  'lessons-db.js',
  'lesson.js',
  'lesson-enrichment.js',
  'progress-sync.js',
  'dashboard.js',
  'assessment.js',
  'auth.js',
  'search.js',
  'theme.js',
  'src/features/academy/courses/registry.js',
  'src/features/academy/dashboard/dashboard.js',
  'src/features/academy/lesson-player/lesson.js',
  'src/features/academy/assessments/assessment.js',
  'src/features/academy/progress/progress-sync.js',
  'src/features/authentication/auth.js',
  'src/features/financial-tools/calculators.js',
  'src/features/academy/progress-model.js',
  'src/utils/formatters.js'
];

let errors = 0;
for (const file of criticalFiles) {
  try {
    const fullPath = path.join(root, file);
    const code = read(file);
    if (code.includes('export ')) {
      execSync(`node --check "${fullPath}"`);
    } else {
      new Function(code);
    }
    console.log(`  ✓ ${file} syntax valid`);
  } catch (err) {
    console.error(`  ✗ ${file} syntax error:`, err.message);
    errors++;
  }
}

if (errors > 0) {
  console.error(`\n❌ Validation failed with ${errors} errors.`);
  process.exit(1);
} else {
  console.log('\n✅ All critical scripts are syntactically sound and valid.');
}
