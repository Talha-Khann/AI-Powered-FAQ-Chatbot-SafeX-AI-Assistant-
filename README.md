# SafeX AI Assistant 
### AI-Powered FAQ Chatbot for Organizations

An intelligent, domain-specific FAQ chatbot built with React, FastAPI, Sentence Transformers, and FAISS.

## 🎯 Problem It Solves

Organizations receive hundreds of repetitive questions from customers about their services, pricing, processes, policies, and general information.

Handling these questions manually:
- Consumes employees' valuable time.
- Increases customer waiting time.
- Creates repetitive workloads for support teams.
- Makes it difficult to provide instant support outside working hours.
- Can lead to inconsistent responses.

**SafeX AI Assistant solves this problem by providing an intelligent chatbot that automatically understands and answers organization-related questions using semantic search.**

Instead of searching for exact keywords, users can ask questions naturally and receive relevant answers from the organization's knowledge base.

## 💡 Project Overview

SafeX AI Assistant is an AI-powered FAQ chatbot developed for [SafeX Solutions](https://safexsolutions.com/).

It uses Natural Language Processing (NLP) and semantic similarity search to understand user queries and retrieve the most relevant answers from a predefined question-answer dataset.

The system also provides multiple chat sessions, persistent chat history, response caching, and a modern conversational interface.

## ✨ Key Features

- **Semantic Search:** Understands the meaning of questions instead of relying only on exact keyword matching.
- **Fast Responses:** Uses FAISS vector similarity search and caching for efficient retrieval.
- **Multi-Session Chat:** Allows users to maintain separate conversations.
- **Chat History:** Stores conversations using SQLite.
- **Streaming Responses:** Displays responses with a real-time typing effect.
- **Smart Query Matching:** Uses Sentence Transformers (MiniLM) to generate text embeddings.
- **Domain-Specific Responses:** Restricts answers to the organization's knowledge base.
- **Modern Chat Interface:** React-based UI with suggestions and a ChatGPT-style conversational experience.
- **Persistent Sessions:** Uses browser LocalStorage to preserve chat sessions after refreshing the page.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Python, FastAPI |
| AI Model | Sentence Transformers (MiniLM) |
| Vector Search | FAISS |
| Database | SQLite |
| Programming Languages | Python, JavaScript |
| API Communication | Fetch API |

## ⚙️ How It Works

The chatbot follows a semantic retrieval-based approach.

1. User enters a question through the React chat interface.
2. The question is sent to the FastAPI backend.
3. The backend normalizes the input and checks the response cache.
4. Sentence Transformers converts the question into a numerical embedding.
5. FAISS searches for semantically similar questions in the knowledge base.
6. The system identifies the best match using a similarity threshold of 0.50.
7. If a suitable match is found, the corresponding answer is returned.
8. If no suitable match is found, a fallback response is provided.
9. The conversation is stored in SQLite and displayed in the frontend.

## 🏢 How Other Organizations Can Build Their Own Chatbot

One of the main goals of this project is to demonstrate how organizations can create their own customized AI-powered FAQ chatbots without building an AI system from scratch.

The same architecture can be adapted for:

- **Hospitals:** Patient FAQs, appointments, departments, and services.
- **Universities:** Admissions, fee structures, programs, and academic information.
- **E-commerce Businesses:** Product information, orders, returns, and delivery FAQs.
- **Software Companies:** Services, pricing, technical FAQs, and customer support.
- **Government Organizations:** Public services, application procedures, and general inquiries.
- **Banks:** General banking information, account FAQs, and service guidance.

### How to Customize This Project

**Step 1: Collect Organizational Information**

Gather frequently asked questions, answers, service details, policies, and other relevant information.

**Step 2: Prepare Your Knowledge Base**

Add your organization's question-answer pairs to the `data.json` dataset.

Example:

```json
[
  {
    "question": "What services does our organization provide?",
    "response": "Our organization provides software development, IT consulting, and digital solutions."
  },
  {
    "question": "How can I contact support?",
    "response": "You can contact our support team through our official website."
  }
]
```

**Step 3: Configure the AI Retrieval System**

Load your dataset, generate embeddings using Sentence Transformers, and create a FAISS index for semantic similarity search.

**Step 4: Customize the Chatbot Interface**

Update the chatbot name, logo, branding, welcome message, suggested questions, and UI according to your organization's identity.

**Step 5: Run and Test**

Start the FastAPI backend and React frontend. Test different questions to evaluate response relevance and improve your knowledge base.

**Step 6: Deploy**

Deploy the backend and frontend to suitable hosting platforms to make the chatbot accessible to your customers.

The result is a customized FAQ chatbot powered by your organization's own knowledge base.

## 📁 Project Architecture

```text
SafeX-AI-Assistant/
│
├── backend/
│   ├── main.py
│   ├── data.json
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── README.md
```

*Note: Adjust the folder structure above according to your actual project directories.*

## 🚀 Getting Started

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SafeX-AI-Assistant
```

### 2. Run the Backend

Open a terminal:

```bash
cd backend
```

Install the required Python dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
py -m uvicorn main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

*Note: The frontend start command may differ depending on the scripts configured in package.json. Use `npm run dev` if your project uses Vite.*

## ⚡ Performance Optimization

The project incorporates several techniques to improve response speed:

- FAISS for efficient vector similarity search.
- Response caching to avoid repeated computations.
- MiniLM for lightweight text embedding generation.
- Streaming output for a responsive chat experience.

## ⚠️ Current Limitations

- Responses are limited to the predefined organizational dataset.
- The chatbot does not have real-time internet knowledge.
- Answer accuracy depends on the quality and completeness of the knowledge base.
- It does not currently use an LLM fallback for unmatched queries.

## 🔮 Future Improvements

- Integrate an LLM fallback using OpenAI or other APIs.
- Support PDF, DOCX, and website-based knowledge ingestion.
- Add voice-based input and output.
- Implement user authentication and admin dashboard.
- Support cloud database integration.
- Add Docker-based deployment and cloud hosting.
- Provide an easy knowledge-base management system for organizations.

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack AI applications.
- Implementing NLP and semantic search.
- Working with text embeddings and vector databases.
- Developing REST APIs using FastAPI.
- Connecting React frontend with Python backend.
- Managing persistent chat sessions using SQLite.
- Optimizing AI response performance.

## 👨‍💻 Developer

**Talha Khan**

Domain: Artificial Intelligence & Machine Learning

Project: SafeX AI Assistant

---

**SafeX AI Assistant — Making organizational information accessible through intelligent conversations.**
