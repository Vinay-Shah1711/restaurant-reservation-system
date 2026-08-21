// src/components/ChatWidget.jsx
// AI Chatbot widget — connects to the ALREADY DEPLOYED chatbot backend
// (the separate Groq-powered chatbot project, not the reservation backend)

import { useState, useRef, useEffect } from "react";

// IMPORTANT: Ab chatbot isi reservation backend ka hissa hai (alag project nahi)
// Local testing: "http://localhost:5000/api/chat"
// Deploy karne ke baad: "https://tumhara-reservation-backend.onrender.com/api/chat"
const CHATBOT_API_URL = "http://localhost:5000/api/chat";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Namaste! 🙏 Menu, timing, delivery — kuch bhi poochh sakte hain." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const history = useRef([]); // conversation context Groq ko bhejne ke liye

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function sendMessage() {
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch(CHATBOT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: history.current }),
      });
      const data = await res.json();
      setIsTyping(false);

      if (data.reply) {
        setMessages((prev) => [...prev, { role: "bot", text: data.reply }]);
        history.current.push({ role: "user", content: text });
        history.current.push({ role: "assistant", content: data.reply });
        if (history.current.length > 10) history.current = history.current.slice(-10);
      } else {
        setMessages((prev) => [...prev, { role: "bot", text: "Sorry, something went wrong." }]);
      }
    } catch (err) {
      setIsTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text: "Connection error. Please try again." }]);
    }
  }

  function handleKeyPress(e) {
    if (e.key === "Enter") sendMessage();
  }

  return (
    <>
      <button className="chat-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Chat with us">
        💬
      </button>

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <span>Kathiyawadi Rasoi Assistant</span>
            <span className="chat-close" onClick={() => setIsOpen(false)}>✕</span>
          </div>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>
                {m.text}
              </div>
            ))}
            {isTyping && <div className="chat-typing">Typing...</div>}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}