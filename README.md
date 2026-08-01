# AI Local Business Growth Coach

## Project Overview
AI Local Business Growth Coach is a production-ready web application that helps local businesses improve their online presence, attract more customers, and grow revenue using AI-powered insights from Google Gemini.

## Features
- User authentication with JWT
- Business profile management
- AI business analysis
- Competitor analysis
- AI review manager
- AI marketing generator
- AI chat coach
- Reports and admin dashboard

## Technology Stack
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- Backend: Flask + Flask REST API + SQLAlchemy + JWT
- Database: SQLite (ready for MySQL migration)
- AI: Google Gemini API

## Installation
### Frontend
```bash
cd frontend
npm install
```

### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## Configuration
Copy the backend env example and update it:
```bash
copy backend\.env.example backend\.env
```

Set your Gemini API key and JWT secret as needed.

## How to Run
### Backend
```bash
cd backend
python run.py
```

### Frontend
```bash
cd frontend
npm run dev
```

## Screenshots
Screenshots can be added to the docs/screenshots directory for showcase use.

## Future Scope
- MySQL production migration
- PDF report export
- Stripe billing integration
- Multi-language support
- Advanced analytics dashboards

## License
MIT
