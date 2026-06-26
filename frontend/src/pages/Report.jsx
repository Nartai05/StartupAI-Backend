import { useNavigate, useParams } from "react-router-dom";

function Report() {
  const navigate = useNavigate();
  const { id } = useParams(); 

  const reportData = {
    title: "Платформа ValoraAI",
    problem: "Начинающие стартаперы тратят месяцы и миллионы тенге на запуск идей, которые никому не нужны, так как не умеют проводить кастдев и оценивать рынок до начала разработки.",
    segment: "IT-студенты, начинающие предприниматели, авторы проектов без технического бэкграунда (No-Code фаундеры) в возрасте 18-30 лет.",
    monetization: "B2C подписка (5 000 тг/мес) за безлимитный анализ идей. B2B тариф для инкубаторов и вузов (150 000 тг/курс) для отслеживания прогресса студентов.",
    weakPoints: [
      "Высокая зависимость от стоимости токенов Claude API.",
      "Скепсис опытных инвесторов к автоматическим отчетам.",
      "Сложность удержания пользователя (после проверки 2-3 идей подписка отменяется)."
    ],
    hypotheses: [
      "Провести 15 интервью со студентами IT-вузов и узнать, как они оценивают свои лабы/стартапы.",
      "Запустить одностраничный лендинг с формой предзаписи за 2 000 тг и проверить реальный спрос.",
      "Предложить ручную валидацию отчетов первыми 5 трекерами из местных акселераторов."
    ]
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Ссылка на отчет скопирована в буфер обмена! 🚀");
  };

  return (
    <div style={styles.container}>
   
      <button style={styles.backButton} onClick={() => navigate("/chat")}>
        ← Вернуться в чат
      </button>

    
      <div style={styles.header}>
        <span className="handjet-text" style={styles.badge}>VALORA AI // MVP REPORT #{id || "1"}</span>
        <h1 className="black-ops-title" style={styles.title}>Анализ идеи: {reportData.title}</h1>
        <p style={styles.subtitle}>Отчет сформирован нейросетью ValoraAI на основе вашего интервью с ассистентом</p>
      </div>


      <div style={styles.grid}>
        
        <div style={{ ...styles.card, gridColumn: "span 2" }}>
          <h3 style={styles.cardTitle}>🎯 Описание проблемы</h3>
          <p style={styles.cardText}>{reportData.problem}</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>👥 Целевая аудитория</h3>
          <p style={styles.cardText}>{reportData.segment}</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>💰 Монетизация</h3>
          <p style={styles.cardText}>{reportData.monetization}</p>
        </div>

        <div style={{ ...styles.card, borderColor: "rgba(239, 68, 68, 0.2)" }}>
          <h3 style={{ ...styles.cardTitle, color: "#FCA5A5" }}>⚠️ Слабые места (Риски)</h3>
          <ul style={styles.list}>
            {reportData.weakPoints.map((item, index) => (
              <li key={index} style={styles.listItem}>{item}</li>
            ))}
          </ul>
        </div>

        <div style={{ ...styles.card, borderColor: "rgba(16, 185, 129, 0.2)" }}>
          <h3 style={{ ...styles.cardTitle, color: "#A7F3D0" }}>🚀 Гипотезы для проверки</h3>
          <ul style={styles.list}>
            {reportData.hypotheses.map((item, index) => (
              <li key={index} style={styles.listItem}>{item}</li>
            ))}
          </ul>
        </div>

      </div>

      <div style={styles.actionArea}>
        <button style={styles.secondaryButton} onClick={handleCopyLink}>
          Поделиться отчетом
        </button>
        <button style={styles.primaryButton} onClick={() => alert("Экспорт в PDF будет доступен после подключения бэкенда ValoraAI! 📄")}>
          Скачать PDF-версию
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    paddingBottom: "60px",
  },
  backButton: {
    background: "transparent",
    color: "#94A3B8",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    marginBottom: "20px",
    transition: "color 0.2s",
  },
  header: {
    marginBottom: "32px",
  },
  badge: {
    color: "#8B5CF6",
    fontSize: "20px",
    letterSpacing: "1px",
  },
  title: {
    fontSize: "36px",
    marginTop: "8px",
    marginBottom: "8px",
    background: "linear-gradient(to right, #F8FAFC, #A997CF)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: "15px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  card: {
    backgroundColor: "rgba(30, 41, 59, 0.5)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "16px",
    padding: "24px",
    border: "1px solid rgba(255, 255, 255, 0.06)",
  },
  cardTitle: {
    fontSize: "18px",
    color: "#8B5CF6",
    marginBottom: "12px",
    fontWeight: "600",
  },
  cardText: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#E2E8F0",
  },
  list: {
    paddingLeft: "20px",
    color: "#E2E8F0",
  },
  listItem: {
    fontSize: "14px",
    lineHeight: "1.6",
    marginBottom: "8px",
  },
  actionArea: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "16px",
    marginTop: "32px",
  },
  primaryButton: {
    background: "#8B5CF6",
    color: "white",
    border: "none",
    padding: "14px 28px",
    borderRadius: "12px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(139, 92, 246, 0.3)",
  },
  secondaryButton: {
    background: "rgba(255, 255, 255, 0.05)",
    color: "#F8FAFC",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    padding: "14px 28px",
    borderRadius: "12px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  }
};

export default Report;