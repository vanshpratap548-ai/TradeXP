# TradeXP — Developer Guide (V6.0)

This guide provides practical instructions for developers adding features, maintaining existing pages, running tests, or extending TradeXP.

---

## 1. Quick Start / Running Locally

### Prerequisites
- Node.js (version 18+)
- Python 3.9+ (optional, for local backend/server)

### Running the Frontend
Start the local HTTP development server:
```bash
npm start
# Server starts at http://localhost:8000
```
Or with standard Python:
```bash
python3 scripts/dev-server.py
```
Open `http://localhost:8000/index.html` or `http://localhost:8000/dashboard.html` in your browser.

---

## 2. Running Automated Tests

Run all unit, integration, and architecture tests:
```bash
npm test
```
Run script syntax and database integrity validation:
```bash
npm run validate
```

---

## 3. How-To Guides for Future Development

### How to Add a New Course
1. Open `courses-db.js`.
2. Append a new course object to `COURSES_DB`:
   ```javascript
   {
     id: "technical_analysis",
     title: "Technical Analysis & Chart Patterns",
     level: "Intermediate",
     duration: "90 Mins",
     modulesCount: 4,
     lessonsCount: 12,
     xpReward: 1800,
     icon: "📊",
     modules: [...]
   }
   ```
3. Add corresponding end-of-module assessments in `MODULES_ASSESSMENT_DB`.
4. Run `npm test` to verify module duration rollups and ID mapping.

### How to Add a New Lesson
1. Open `lessons-db.js`.
2. Add a new lesson record under `LESSONS_DB`:
   ```javascript
   {
     id: "candlestick_anatomy",
     moduleId: "stock_m3",
     title: "Candlestick Anatomy: Wicks, Real Bodies & Sentiment",
     duration: "5 Mins",
     xp: 50,
     sections: [...],
     quiz: [...]
   }
   ```
3. Add curated educational YouTube video links in `lesson-enrichment.js` if applicable.
4. Run `npm test`.

### How to Add a New Financial Tool
1. Write the calculation engine in `src/features/financial-tools/calculators.js`.
2. Add the tool SVG art in `assets/dashboard/`.
3. Add the HTML card in `dashboard.html` inside `#ref-tools-row`.
4. Connect the input handlers and modal display in `dashboard.js`.

### How to Add a New Serverless API Endpoint
1. Create a new handler in `api/<endpoint-name>.js`.
2. Export a standard Vercel request handler:
   ```javascript
   module.exports = async (req, res) => {
     if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
     // ... implementation
   };
   ```
3. If secret environment variables are required, read them via `process.env.<VAR_NAME>`. Never log or expose them to client responses.
