import React, { useState, useEffect, useRef } from "react";
import "./AIChatWidget.css";

const AIChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Auto open chat after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to bottom when new message added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleChat = () => setOpen(!open);

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    setMessages([...messages, { sender: "user", text: input }]);
    
    // Simulate bot response after 1 sec (replace this with real AI API)
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "यह सिर्फ एक डेमो उत्तर है।" }
      ]);
    }, 1000);

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className={`ai-chat-widget ${open ? "open" : ""}`}>
      <div className="chat-header" onClick={toggleChat}>
        💬 चैट करें
      </div>
      {open && (
        <div className="chat-body">
          <div className="messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={input}
              placeholder="टाइप करें..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button onClick={handleSend}>➡️</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChatWidget;
