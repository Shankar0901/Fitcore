// =============================================
// FitCore — Health Chat Component
// =============================================

import { useState } from "react";
import geminiService from "../../utils/geminiService";

export default function HealthChat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm your health & fitness advisor. Ask me anything about nutrition, fitness, or wellness!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await geminiService.healthChat(input);
      const assistantMessage = { role: "assistant", content: response };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = {
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "calc(100vh - 200px)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid rgba(255,255,255,0.1)",
        background: "rgba(255,255,255,0.02)",
        overflow: "hidden",
      }}
    >
      {/* Chat Header */}
      <div
        style={{
          padding: "20px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(255,255,255,0.02)",
        }}
      >
        <h3
          style={{
            fontSize: 16,
            fontWeight: 700,
            margin: 0,
            color: "#78b8ff",
            letterSpacing: 1,
          }}
        >
          💬 HEALTH ADVISOR
        </h3>
        <p
          style={{
            fontSize: 11,
            color: "rgba(255,255,255,0.4)",
            margin: "4px 0 0",
          }}
        >
          Ask about nutrition, fitness, wellness, and more
        </p>
      </div>

      {/* Chat Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              animation: "fadeIn 0.3s ease",
            }}
          >
            <div
              style={{
                maxWidth: "70%",
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                background:
                  msg.role === "user"
                    ? "rgba(168,255,120,0.15)"
                    : "rgba(120,184,255,0.15)",
                border:
                  msg.role === "user"
                    ? "1px solid rgba(168,255,120,0.3)"
                    : "1px solid rgba(120,184,255,0.3)",
                color: "rgba(255,255,255,0.9)",
                fontSize: 12,
                lineHeight: 1.6,
                whiteSpace: "pre-wrap",
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
            }}
          >
            <div
              style={{
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                background: "rgba(120,184,255,0.15)",
                border: "1px solid rgba(120,184,255,0.3)",
                color: "rgba(120,184,255,0.8)",
                fontSize: 12,
                animation: "pulse 1.5s ease infinite",
              }}
            >
              Thinking...
            </div>
          </div>
        )}
      </div>

      {/* Input Section */}
      <div
        style={{
          padding: "16px 24px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(255,255,255,0.01)",
          display: "flex",
          gap: 8,
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask your health question... (Shift+Enter for new line)"
          disabled={loading}
          style={{
            flex: 1,
            minHeight: 40,
            maxHeight: 100,
            padding: "10px 12px",
            borderRadius: "var(--radius-md)",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.03)",
            color: "var(--color-text)",
            fontSize: 12,
            fontFamily: "'DM Mono', monospace",
            resize: "vertical",
            outline: "none",
            opacity: loading ? 0.6 : 1,
            cursor: loading ? "not-allowed" : "text",
          }}
          onFocus={(e) => (e.target.style.borderColor = "rgba(168,255,120,0.5)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
        />
        <button
          onClick={handleSendMessage}
          disabled={loading || !input.trim()}
          style={{
            padding: "10px 16px",
            borderRadius: "var(--radius-md)",
            border: "1px solid #78b8ff",
            background: "#78b8ff",
            color: "#0a0a0f",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 0.5,
            cursor: loading || !input.trim() ? "not-allowed" : "pointer",
            transition: "all 0.2s",
            opacity: loading || !input.trim() ? 0.6 : 1,
            minHeight: 40,
            minWidth: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}
