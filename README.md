# Project

This repository contains a full-stack web application with a Django backend and a React + Vite frontend.

## Features

### Backend (Django)
- User registration and login
- JWT authentication
- User management
- Todo/chat functionality (assumed from `todo-chat-page`)
- LLM-related endpoints (see `views_llm.py`)

### Frontend (React + Vite)
- User registration and login forms
- Todo/chat page
- Modern UI components (Button, Card, Input, Label)

## API Endpoints

- `POST /api/users/register/` — Register a new user
- `POST /api/users/login/` — Login and receive JWT token
- `POST /api/users/ask-llm/` — Ask a question to the LLM
.

## Getting Started

### Backend
1. Install dependencies: `pip install -r requirements.txt`
2. Run migrations: `python manage.py migrate`
3. Start server: `python manage.py runserver`

### Frontend
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`

## Folder Structure
- `backend/` — Django backend
- `frontend/` — React + Vite frontend

## License
MIT
