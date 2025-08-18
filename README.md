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


### AI Model & Preprocessing

The chatbot logic is in `chatbot1_logic.ipynb`.  

**Steps to train / preprocess:**
1. Open `chatbot1_logic.ipynb` in Google Colab.
2. Run all cells to preprocess the dataset (`atdigital.json`) and generate embeddings.
3. The notebook will create `faq_index.pt` in the `data/` folder.
4. The backend uses this file to answer questions.

### Dataset & Questions

- Dataset: `data/atdigital.json`
- The chatbot is trained to answer **15 distinct types of questions** based on this dataset.
- You can extend the dataset by adding more Q/A pairs in JSON format.


### Testing the Chatbot

1. Start the backend (`uvicorn main:app --reload`).
2. Start the frontend (`ng serve`).
3. Open your browser at `http://localhost:4200`.
4. Type a question. The chatbot will show:
   - Answer from the dataset
   - The source page URL


### License
This project is licensed under the MIT License. See the LICENSE file for details.


