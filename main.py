from fastapi import FastAPI
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import faiss
import json
import numpy as np
import sqlite3
import time

# CACHE 
cache = {}

# DATABASE 
conn = sqlite3.connect("chat_memory.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS memory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT,
    role TEXT,
    message TEXT
)
""")
conn.commit()

# LOAD DATA 
with open("data.json", "r") as f:
    data = json.load(f)

# MODEL 
model = SentenceTransformer('all-MiniLM-L6-v2')

questions = [item["question"] for item in data]
answers = [item["response"] for item in data]

embeddings = model.encode(questions, normalize_embeddings=True)
embeddings = np.array(embeddings).astype("float32")

dimension = embeddings.shape[1]
index = faiss.IndexFlatIP(dimension)
index.add(embeddings)

# FASTAPI 
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# REQUEST MODEL
class ChatRequest(BaseModel):
    user_input: str
    session_id: str

# MEMORY FUNCTIONS
def save_message(session_id, role, message):
    cursor.execute(
        "INSERT INTO memory (session_id, role, message) VALUES (?, ?, ?)",
        (session_id, role, message)
    )
    conn.commit()

def get_last_messages(session_id, limit=5):
    cursor.execute(
        "SELECT role, message FROM memory WHERE session_id=? ORDER BY id DESC LIMIT ?",
        (session_id, limit)
    )
    rows = cursor.fetchall()
    return rows[::-1]

# CORE LOGIC 
def get_response(user_input, session_id):
    user_input = user_input.strip().lower()

    if user_input in cache:
        return cache[user_input]

    if user_input in ["hi", "hello", "hey"]:
        return "Hello! How can I help you?"

    query_embedding = model.encode([user_input], normalize_embeddings=True)
    query_embedding = np.array(query_embedding).astype("float32")

    distances, indices = index.search(query_embedding, k=3)

    responses = []
    for i in range(3):
        if distances[0][i] > 0.50:
            responses.append(answers[indices[0][i]])

    if responses:
        final_answer = responses[0]
    else:
        final_answer = "Sorry, I can only answer questions related to this system. Kindly rephrase your query!"

    save_message(session_id, "User", user_input)
    save_message(session_id, "Bot", final_answer)

    cache[user_input] = final_answer
    return final_answer

# ROUTES
@app.get("/")
def home():
    return {"message": "Strict Ultra Fast Chatbot API"}

@app.post("/chat")
def chat(request: ChatRequest):
    answer = get_response(request.user_input, request.session_id)
    return {"response": answer}

# STREAMING
@app.post("/chat-stream")
def chat_stream(request: ChatRequest):
    answer = get_response(request.user_input, request.session_id)

    def generate():
        for char in answer:
            yield char
            time.sleep(0.001)

    return StreamingResponse(generate(), media_type="text/plain")