# TradeXP — Maintenance & Development Scripts

This directory contains utility scripts for local development and verification.

## Scripts

### `dev-server.py`
A lightweight FastAPI-based local HTTP static server with CORS and health endpoints.
```bash
python3 scripts/dev-server.py
```

### `validate.cjs`
Validates JavaScript syntax and database integrity across all course modules and lessons.
```bash
node scripts/validate.cjs
```

