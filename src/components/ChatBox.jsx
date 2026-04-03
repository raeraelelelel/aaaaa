import React, { useState } from "react";

export default function ChatBox({ navigate }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [log, setLog] = useState(["Hello! How can we help you today?"]);

  const sendMessage = () => {
    const text = message.trim();
    if (!text) return;
    let reply = "Agent: Thanks, we will get back shortly.";
    
    if (/^hello$/i.test(text)) {
      reply = "Agent: Hello there! How can I make your day better?";
    }

    if (/^what is this website for$/i.test(text)) {
      reply = "Agent: This website is for browsing and purchasing pets.";
    }

     if (/^what pets do you recommend$/i.test(text)) {
      reply = "Agent: I recommend checking out our featured pets!";
    }

    if (/^bfpj zu$/i.test(text)) {
      setLog((prev) => [...prev, "You: " + text, "RaeRae: 決して諦めない"]);
      setMessage("");
      setOpen(false);
      if (navigate) navigate("darkmode");
      return;
    }

    setLog((prev) => [...prev, "You: " + text, reply]);
    setMessage("");
  };

  return (
    <div className={`chatbox ${open ? "open" : ""}`}>
      <button className="chat-floating-btn" onClick={() => setOpen(!open)}>
        <span className="chat-icon">💬</span>
      </button>
      {open && (
        <div className="chat-body">
          <div className="chat-log">
            {log.map((line, idx) => (
              <div key={idx} className="chat-line">{line}</div>
            ))}
          </div>
          <div className="chat-input-row">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button className="btn" type="button" onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
