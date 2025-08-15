# AT Digital Chatbot

A chatbot web application using FastAPI (backend) and Angular (frontend) to answer questions based on AT Digital's dataset.

## Features

- RESTful API with FastAPI and Sentence Transformers
- Angular 20 frontend with SSR support
- Responsive chat interface

## 📁 Project Structure

chatbot1/
├── backend/ # FastAPI backend (main.py, app folder)
├── chatbot1-frontend/ # Angular 20 frontend
├── data/ # Contains atdigital.json
├── README.md # ← You are here
├── .gitignore

## Setup Instructions

### Backend (FastAPI)
```bash
cd backend/app
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn main:app --reload

Your backend will run at: http://127.0.0.1:8000

Test it by visiting:

http://127.0.0.1:8000/health → should return {"status": "ok"}


### Frontend (Angular 20)

cd chatbot1-frontend
npm install
ng serve

Your frontend will run at: http://localhost:4200

### Testing

You can test by typing any question related to your dataset into the chatbot interface. It should show the answer and a source page link.

### License
This project is licensed under the MIT License. See the LICENSE file for details.


