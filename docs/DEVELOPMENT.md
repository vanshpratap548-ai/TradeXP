# TradeXP — Developer Guide (V7.0)

This guide provides practical instructions for engineers adding features, maintaining existing pages, running tests, or extending TradeXP.

---

## 1. Quick Start / Running Locally

### Prerequisites
- Node.js (version 18+)
- Python 3.9+ (for local dev server)

### Starting Local Development
```bash
npm start
# Launches scripts/dev-server.py on http://localhost:8000
```
Open `http://localhost:8000/dashboard.html` or `http://localhost:8000/` in your browser.

---

## 2. Running Automated Tests & Validation

```bash
# Run all test suites
npm test

# Run syntax & database integrity validation
npm run validate
```

---

## 3. How-To Guides for Common Tasks

### How to Add a New Course
1. Create a new directory under `src/features/academy/courses/<course_id>/`.
2. Add `course.js` exporting the course definition:
   ```javascript
   export const courseData = {
     id: "options_trading",
     title: "Options Trading & Hedging",
     level: "Advanced",
     duration: "75 Mins",
     modulesCount: 3,
     lessonsCount: 9,
     xpReward: 1200,
     icon: "⚡",
     badge: "Options Pro",
     description: "Master calls, puts, and Greeks.",
     moduleIds: ["opt_m1", "opt_m2", "opt_m3"]
   };
   export default courseData;
   ```
3. Register the course in `src/features/academy/courses/registry.js`.
4. Run `npm test` to verify course counts and registry retrieval.

### How to Add a Module
1. Create `src/features/academy/courses/<course_id>/modules/<module_id>/`.
2. Add `module.js`:
   ```javascript
   export const moduleData = {
     id: "opt_m1",
     number: 1,
     title: "Call & Put Fundamentals",
     timeEst: "20 Mins",
     xp: 300,
     description: "Understanding payoff diagrams and strike prices.",
     lessons: [
       { id: "opt_1", title: "What is an Option?", duration: "5 Mins", xp: 50, type: "interactive" }
     ],
     assessmentId: "opt_m1_assessment"
   };
   export default moduleData;
   ```
3. Add `assessment.js` with 7 smart questions and passingScore of 80.

### How to Add a Lesson
1. In `src/features/academy/courses/<course_id>/modules/<module_id>/lessons/`, create `<lesson_id>.js`:
   ```javascript
   export const lessonData = {
     id: "opt_1",
     title: "What is an Option?",
     xp: 50,
     difficulty: "Advanced",
     timeEst: "5 Mins",
     slides: [
       { type: "story", text: "An option gives you the right, but not the obligation..." },
       { type: "mcq", question: "What is strike price?", options: [...] }
     ]
   };
   export default lessonData;
   ```
2. If the lesson includes curated video enrichment, add the video ID to `src/features/academy/lesson-player/lesson-enrichment.js`.

### How to Add a Financial Tool / Calculator
1. Implement pure calculation logic in `src/features/financial-tools/calculators.js`.
2. Place tool SVG artwork in `assets/dashboard/`.
3. Add a tool card in `pages/dashboard.html` and bind inputs in `src/features/academy/dashboard/dashboard.js`.
4. Run `npm test` to verify.

### How to Add a New Page
1. Create `pages/<page_name>.html`.
2. Add root compatibility entrypoint `<page_name>.html` pointing to modular styles in `src/styles/` and logic in `src/features/<feature>/`.
3. Add clean URL rewrite in `vercel.json`:
   ```json
   { "source": "/<page_name>", "destination": "/<page_name>.html" }
   ```
4. Verify navigation links in `src/shared/components/navbar/sidebar-nav.js`.

---

## 4. Production Deployment & Verification Checklist

1. Run `npm test` (verify all 23 tests pass).
2. Run `npm run validate` (verify all 19 scripts pass syntax validation).
3. Push to feature branch and open Pull Request to `main`.
4. Deploy to Vercel production.
5. Verify live URLs:
   - `/` (HTTP 200)
   - `/dashboard.html` (HTTP 200)
   - `/course-journey` (HTTP 308 redirect)
   - `/lesson.html?id=stock_basics_1` (HTTP 200)
