import React from "react";

export default function CareerGuidanceChatbot() {
  const [messages, setMessages] = React.useState([
    {
      role: "bot",
      text: "Hi 👋 Tell me what you studied and I will suggest careers.",
    },
  ]);

  const [input, setInput] = React.useState("");

  const careerSuggestions = {
    "computer science": [
      "Software Developer",
      "Web Developer",
      "AI Engineer",
      "Cybersecurity Analyst",
    ],

    commerce: [
      "Chartered Accountant",
      "Financial Analyst",
      "Business Analyst",
    ],

    biology: [
      "Doctor",
      "Pharmacist",
      "Biotechnologist",
    ],

    mechanical: [
      "Mechanical Engineer",
      "Automobile Engineer",
      "Robotics Engineer",
    ],
  };

  const getSuggestion = (text) => {
    const lowerText = text.toLowerCase();

    for (const key in careerSuggestions) {
      if (lowerText.includes(key)) {
        return `Based on ${key}, you can become:\n\n${careerSuggestions[
          key
        ]
          .map((career) => `• ${career}`)
          .join("\n")}`;
      }
    }

    return "Please enter a valid field like Computer Science, Commerce, Biology, or Mechanical.";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      text: input,
    };

    const botReply = {
      role: "bot",
      text: getSuggestion(input),
    };

    setMessages((prev) => [...prev, userMessage, botReply]);

    setInput("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          background: "white",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            background: "#2563eb",
            color: "white",
            padding: "20px",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          Career Guidance Chatbot
        </div>

        <div
          style={{
            height: "500px",
            overflowY: "auto",
            padding: "20px",
            background: "#f9fafb",
          }}
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent:
                  msg.role === "user"
                    ? "flex-end"
                    : "flex-start",
                marginBottom: "15px",
              }}
            >
              <div
                style={{
                  background:
                    msg.role === "user"
                      ? "#2563eb"
                      : "white",
                  color:
                    msg.role === "user"
                      ? "white"
                      : "black",
                  padding: "12px 16px",
                  borderRadius: "16px",
                  maxWidth: "80%",
                  whiteSpace: "pre-line",
                  border:
                    msg.role === "bot"
                      ? "1px solid #ddd"
                      : "none",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            padding: "20px",
            borderTop: "1px solid #ddd",
          }}
        >
          <input
            type="text"
            placeholder="Example: I studied Computer Science"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && sendMessage()
            }
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}