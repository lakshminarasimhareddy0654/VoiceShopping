import React from "react";
import useSpeech from "../utils/useSpeech";
import "./ShoppingApp.css";

export default function ShoppingApp() {
  const {
    message,
    listening,
    startRecognition,
    stopRecognition,
    list,
    language,
    setLanguage
  } = useSpeech();

  return (
    <div className="gradient-bg">
      <div className="glass-card">

        <h1 className="title">🎤 Voice Shopping Assistant</h1>

        <div className="section">
          <p className="label">Recognized text:</p>
          <p className="recognized-box">{message || "Say something..."}</p>
        </div>

        <div className="status-row">
          <p className="label">Listening:</p>
          <span className={listening ? "yes" : "no"}>
            {listening ? "● Yes" : "○ No"}
          </span>
        </div>

        {/* Microphone Button */}
        <div className="mic-container">
          <button
            className={listening ? "mic-btn active" : "mic-btn"}
            onClick={listening ? stopRecognition : startRecognition}
          >
            🎙
          </button>
        </div>

        {/* Language */}
        <label className="label">Language</label>
        <select
          className="dropdown"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en-US">English</option>
          <option value="hi-IN">Hindi</option>
          <option value="gu-IN">Gujarati</option>
        </select>

        {/* Shopping list */}
        <h2 className="list-title">🛍 Your Shopping List</h2>

        <div className="list-container">
          {(!list || list.length === 0) ? 
             (
            <p className="empty">No items yet. Use voice to add!</p>
          ) : (
            list.map((item, i) => (
              <div key={i} className="list-item">
                <span>{item.name}</span>
                <span className="count">x {item.count}</span>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
