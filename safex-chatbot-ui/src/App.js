import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState({}); 
  const [chatNames, setChatNames] = useState({}); 

  const [input, setInput] = useState("");
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const suggestions = [
    "What is SafeX AI Assistant?",
    "How does this chatbot work?",
    "Is my data secure?",
    "Can I customize responses?"
  ];

  useEffect(() => {
    const savedSessions = JSON.parse(localStorage.getItem("sessions")) || [];
    const savedHistory = JSON.parse(localStorage.getItem("chatHistory")) || {};
    const savedNames = JSON.parse(localStorage.getItem("chatNames")) || {};
    const savedCurrent = localStorage.getItem("currentSession") || "";

    setSessions(savedSessions);
    setChatHistory(savedHistory);
    setChatNames(savedNames);
    setCurrentSession(savedCurrent);

    if (savedCurrent && savedHistory[savedCurrent]) {
      setMessages(savedHistory[savedCurrent]);
    } else if (savedSessions.length === 0) {
      createNewChat();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("sessions", JSON.stringify(sessions));
    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
    localStorage.setItem("chatNames", JSON.stringify(chatNames));
    localStorage.setItem("currentSession", currentSession);
  }, [sessions, chatHistory, chatNames, currentSession]);

  const createNewChat = () => {
    const newSessionId = "session_" + Date.now();

    setSessions((prev) => [...prev, newSessionId]);
    setCurrentSession(newSessionId);
    setMessages([]);

    setChatHistory((prev) => ({
      ...prev,
      [newSessionId]: []
    }));

    setChatNames((prev) => ({
      ...prev,
      [newSessionId]: "New Chat"
    }));
  };

  const switchSession = (sessionId) => {
    setCurrentSession(sessionId);
    setMessages(chatHistory[sessionId] || []);
  };

  const sendMessage = async (customInput) => {
    const textToSend = customInput || input;
    if (!textToSend.trim() || !currentSession) return;

    const userMsg = { sender: "user", text: textToSend };

    const updatedMessages = [
      ...(chatHistory[currentSession] || []),
      userMsg
    ];

    setChatHistory((prev) => ({
      ...prev,
      [currentSession]: updatedMessages
    }));

    setMessages(updatedMessages);

    if (
      !chatNames[currentSession] ||
      chatNames[currentSession] === "New Chat"
    ) {
      setChatNames((prev) => ({
        ...prev,
        [currentSession]: textToSend.slice(0, 25)
      }));
    }

    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_input: textToSend,
          session_id: currentSession
        })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");

      let fullText = "";

      setMessages((prev) => [...prev, { sender: "bot", text: "" }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        fullText += chunk;

        setMessages((prev) => {
          const updated = [...prev];
          const lastIndex = updated.length - 1;

          if (updated[lastIndex]?.sender === "bot") {
            updated[lastIndex] = {
              sender: "bot",
              text: fullText
            };
          }
          return updated;
        });

        setChatHistory((prev) => {
          const sessionMsgs = [...(prev[currentSession] || [])];

          if (
            sessionMsgs.length > 0 &&
            sessionMsgs[sessionMsgs.length - 1].sender === "bot"
          ) {
            sessionMsgs[sessionMsgs.length - 1].text = fullText;
          } else {
            sessionMsgs.push({ sender: "bot", text: fullText });
          }

          return {
            ...prev,
            [currentSession]: sessionMsgs
          };
        });
      }

      setIsTyping(false);
    } catch (error) {
      console.error(error);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          AI Architect
          <p>Enterprise Edition</p>
        </div>

        <button className="new-chat-btn" onClick={createNewChat}>
          + New Chat
        </button>

        <div className="session-list">
          {sessions.map((session, index) => (
            <div
              key={index}
              className={`session ${
                currentSession === session ? "active" : ""
              }`}
              onClick={() => switchSession(session)}
            >
              {chatNames[session] || `Chat ${index + 1}`}
            </div>
          ))}
        </div>
      </aside>

      {/* MAIN */}
      <div className="main">

        <div className="header">
          <span>SafeX AI Assistant</span>
        </div>

        <div className="faq-section">
          <div className="faq-item" onClick={() => sendMessage("What is SafeX AI?")}>
            What is SafeX AI?
          </div>

          <div className="faq-item" onClick={() => sendMessage("Does SafeX offer web development?")}>
            Does SafeX offer web development?
          </div>

          <div className="faq-item" onClick={() => sendMessage("Is SafeX a global company?")}>
            Is SafeX a global company?
          </div>

          <div className="faq-item" onClick={() => sendMessage("How can I contact you?")}>
            How can I contact you?
          </div>
        </div>

        <div className="chat-box">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-row ${msg.sender}`}>
              <div className={`bubble ${msg.sender}`}>
                {msg.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="chat-row bot">
              <div className="bubble bot typing">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="suggestions">
          {suggestions.map((text, i) => (
            <div
              key={i}
              className="suggestion-chip"
              onClick={() => sendMessage(text)}
            >
              {text}
            </div>
          ))}
        </div>

        <div className="input-container">
          <input
            type="text"
            placeholder="Command the Architect..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={sendMessage}>➤</button>
        </div>

      </div>
    </div>
  );
}

export default App;