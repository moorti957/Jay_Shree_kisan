import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./AIChatPro.css";

const AIChatPro = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto open after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to bottom when new message added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const toggleChat = () => setOpen(!open);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "आप एक मददगार सहायक हैं।" },
            { role: "user", content: input }
          ],
        },
        {
          headers: {
            "Authorization": `Bearer ${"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"}`,
            "Content-Type": "application/json",
          },
        }
      );

      const botText = response.data.choices[0].message.content;
      setMessages(prev => [...prev, { sender: "bot", text: botText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { sender: "bot", text: "क्षमा करें, कुछ गलती हो गई।" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className={`ai-chat-pro ${open ? "open" : ""}`}>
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
            {loading && <div className="message bot typing">Typing...</div>}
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

export default AIChatPro;
