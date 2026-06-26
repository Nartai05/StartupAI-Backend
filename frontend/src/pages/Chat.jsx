import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

function Chat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, sender: "assistant", text: "Привет! Я твой ИИ-трекер ValoraAI. Опиши кратко, какой продукт или сервис ты хочешь создать?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatingReport, setGeneratingReport] = useState(false);

  // Фейковая история прошлых проверок для сайдбара
  const [historySessions, setHistorySessions] = useState([
    { id: "session_1", title: "Доставка еды для геймеров", date: "17.06" },
    { id: "session_2", title: "Платформа менторов IT", date: "15.06" },
    { id: "session_3", title: "Сканер штрих-кодов мобильный", date: "12.06" },
  ]);
  const [activeSessionId, setActiveSessionId] = useState("session_1");

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: inputValue
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setLoading(true);

    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        sender: "assistant",
        text: "Отличная мысль! Расскажи подробнее, кто твоя целевая аудитория? Почему они будут готовы платить за это решение?"
      };
      setMessages((prev) => [...prev, botMessage]);
      setLoading(false);
    }, 2000);
  };

  const handleCreateReport = () => {
    setGeneratingReport(true);
    setTimeout(() => {
      setGeneratingReport(false);
      navigate("/report/1"); 
    }, 2500);
  };

  const handleSelectSession = (id, title) => {
    setActiveSessionId(id);

    setMessages([
      { id: 1, sender: "assistant", text: `Загружена сохраненная сессия по идее: "${title.replace(/[^а-яёа-ялейти\s]/gi, '').trim()}". На каком этапе анализа мы остановились?` }
    ]);
  };

  if (generatingReport) {
    return (
      <div style={styles.loaderContainer}>
        <div style={{ textAlign: "center" }}>
          <h2 className="black-ops-title" style={styles.loaderTitle}>ValoraAI</h2>
          <div style={styles.spinner}></div>
          <p className="handjet-text" style={styles.loaderText}>АНАЛИЗИРУЮ ИНТЕРВЬЮ...</p>
          <p style={styles.loaderSubtext}>Формирую гипотезы, риски и профиль целевой аудитории</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.layoutContainer}>
      
     
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <button style={styles.newChatButton} onClick={() => {
            setActiveSessionId(null);
            setMessages([{ id: Date.now(), sender: "assistant", text: "Привет! Давай разберем твою новую стартап-идею. Какой продукт создаем?" }]);
          }}>
            + Новая проверка
          </button>
        </div>
        
        <div style={styles.historyList}>
          <p style={styles.historySectionTitle}>История анализов</p>
          {historySessions.map((session) => (
            <div
              key={session.id}
              onClick={() => handleSelectSession(session.id, session.title)}
              style={{
                ...styles.historyItem,
                backgroundColor: activeSessionId === session.id ? "rgba(139, 92, 246, 0.15)" : "transparent",
                borderColor: activeSessionId === session.id ? "rgba(139, 92, 246, 0.3)" : "transparent",
              }}
            >
              <span style={styles.historyItemTitle}>{session.title}</span>
              <span style={styles.historyItemDate}>{session.date}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.chatContainer}>
        {/* Шапка чата */}
        <div style={styles.chatHeader}>
          <div>
            <h2 style={styles.chatTitle}>Анализ идеи с ValoraAI</h2>
            <p style={styles.chatSubtitle}>Ответьте на вопросы ассистента, чтобы собрать MVP-отчёт</p>
          </div>
          {messages.length > 2 && (
            <button style={styles.reportButton} onClick={handleCreateReport}>
              ✨ Сформировать отчёт
            </button>
          )}
        </div>

        <div style={styles.messageList}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="animate-fade-in"
              style={{
                ...styles.messageItem,
                justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  ...styles.messageBubble,
                  backgroundColor: msg.sender === "user" ? "#8B5CF6" : "rgba(30, 41, 59, 0.75)",
                  borderBottomRightRadius: msg.sender === "user" ? "4px" : "16px",
                  borderBottomLeftRadius: msg.sender === "user" ? "16px" : "4px",
                  boxShadow: msg.sender === "user" ? "0 4px 14px rgba(139, 92, 246, 0.3)" : "none"
                }}
              >
                <span style={{ ...styles.senderLabel, color: msg.sender === "user" ? "#FFFFFF" : "#a997cf" }}>
                  {msg.sender === "user" ? "Вы" : "ValoraAI"}
                </span>
                <p style={styles.messageText}>{msg.text}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="animate-fade-in" style={{ ...styles.messageItem, justifyContent: "flex-start" }}>
              <div style={{ ...styles.messageBubble, backgroundColor: "rgba(30, 41, 59, 0.75)", borderBottomLeftRadius: "4px" }}>
                <span style={styles.senderLabel}>ValoraAI думает</span>
                <div style={styles.typingContainer}>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} style={styles.inputArea}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={loading ? "ValoraAI формирует ответ..." : "Опишите вашу идею или ответьте ассистенту..."}
            disabled={loading}
            style={styles.inputField}
          />
          <button type="submit" disabled={loading} style={styles.sendButton}>
            Отправить
          </button>
        </form>
      </div>

    </div>
  );
}

const styles = {
  layoutContainer: {
    display: "flex",
    height: "calc(100vh - 120px)",
    gap: "20px",
    overflow: "hidden",
  },

  sidebar: {
    width: "280px",
    backgroundColor: "rgba(17, 24, 39, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "20px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    display: "flex",
    flexDirection: "column",
    padding: "16px",
  },
  sidebarHeader: {
    marginBottom: "20px",
  },
  newChatButton: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.03)",
    color: "#F8FAFC",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "10px",
    padding: "12px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  historyList: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    overflowY: "auto",
  },
  historySectionTitle: {
    fontSize: "11px",
    fontWeight: "700",
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    paddingLeft: "8px",
    marginBottom: "4px",
  },
  historyItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    border: "1px solid transparent",
    transition: "background 0.2s, border 0.2s",
  },
  historyItemTitle: {
    fontSize: "14px",
    color: "#E2E8F0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "190px",
  },
  historyItemDate: {
    fontSize: "11px",
    color: "#64748B",
  },

  chatContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    backgroundColor: "rgba(17, 24, 39, 0.6)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "20px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    overflow: "hidden",
  },
  chatHeader: {
    padding: "20px",
    backgroundColor: "rgba(30, 41, 59, 0.5)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chatTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#F8FAFC",
  },
  chatSubtitle: {
    fontSize: "13px",
    color: "#94A3B8",
    marginTop: "4px",
  },
  reportButton: {
    background: "linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 0 15px rgba(139, 92, 246, 0.4)",
  },
  messageList: {
    flex: 1,
    padding: "24px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  messageItem: {
    display: "flex",
    width: "100%",
  },
  messageBubble: {
    maxWidth: "70%",
    padding: "14px 18px",
    borderRadius: "16px",
    border: "1px solid rgba(255, 255, 255, 0.03)",
  },
  senderLabel: {
    display: "block",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    marginBottom: "6px",
    opacity: 0.9,
  },
  messageText: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#F8FAFC",
  },
  typingContainer: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    padding: "6px 0",
  },
  inputArea: {
    display: "flex",
    padding: "18px",
    backgroundColor: "rgba(30, 41, 59, 0.5)",
    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
    gap: "12px",
  },
  inputField: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "12px",
    padding: "14px 18px",
    color: "#F8FAFC",
    fontSize: "15px",
    outline: "none",
  },
  sendButton: {
    backgroundColor: "#8B5CF6",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "0 28px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
  loaderContainer: {
    display: "flex",
    height: "calc(100vh - 120px)",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15, 23, 42, 0.6)",
    backdropFilter: "blur(20px)",
    borderRadius: "20px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
  },
  loaderTitle: {
    fontSize: "32px",
    color: "#8B5CF6",
    marginBottom: "24px",
    letterSpacing: "3px",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "3px solid rgba(139, 92, 246, 0.2)",
    borderTop: "3px solid #8B5CF6",
    borderRadius: "50%",
    margin: "0 auto 20px auto",
    animation: "spin 1s linear infinite",
  },
  loaderText: {
    color: "#F8FAFC",
    fontSize: "24px",
    letterSpacing: "1px",
    marginBottom: "8px",
  },
  loaderSubtext: {
    color: "#94A3B8",
    fontSize: "14px",
  }
};

if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
  document.head.appendChild(styleSheet);
}

export default Chat;