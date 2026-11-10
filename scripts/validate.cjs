/**
 * TradeXP Course & Database Integrity Validator
 */
const fs = require('fs');
const path = require('path');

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
  'theme.js'
];

let errors = 0;
for (const file of criticalFiles) {
  try {
    const code = read(file);
    new Function(code);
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
