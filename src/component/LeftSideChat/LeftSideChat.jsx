import React, { useState, useEffect } from "react";
import "./LeftSideChat.css";

const LeftSideChat = () => {
  const [open, setOpen] = useState(false);

  // Automatically open after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const toggleChat = () => {
    setOpen(!open);
  };

  return (
    <div className={`chat-widget ${open ? "open" : ""}`} onClick={toggleChat}>
      <div className="chat-header">💬 Chat with us</div>
      <div className="chat-body">
        <p>Hello! How can I help you today?</p>
      </div>
    </div>
  );
};

export default LeftSideChat;
