import { useState } from "react";
import { Link } from "react-router-dom";
import Animated from "../components/Animated"; 

function Home() {
  const [clicks, setClicks] = useState([]);

  const handleBackgroundClick = (e) => {
    // Если кликнули на саму кнопку или ссылки, анимацию круга не запускаем
    if (e.target.tagName === "BUTTON" || e.target.closest("a")) return;

    console.log("Клик по фону сработал! Координаты сохранены."); 

    // Получаем координаты клика относительно контейнера
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newClick = {
      id: Date.now() + Math.random(), // Добавили random, чтобы ID были 100% уникальными при быстром спаме кликов
      x,
      y,
    };

    setClicks((prev) => [...prev, newClick]);

    // Удаляем круг через 600мс, когда анимация затухания в CSS завершится
    setTimeout(() => {
      setClicks((prev) => prev.filter((click) => click.id !== newClick.id));
    }, 600);
  };

  return (
    /* 1. ОБЯЗАТЕЛЬНО вешаем onClick на главный контейнер экрана */
    <div style={styles.container} onClick={handleBackgroundClick}>
      
      {/* Наш живой фон */}
      <Animated />

      {/* 2. Рендерим светящиеся точки строго ТУТ (внутри разметки контейнера) */}
      {clicks.map((click) => (
        <div
          key={click.id}
          className="click-pointer"
          style={{
            left: `${click.x}px`,
            top: `${click.y}px`,
            position: "absolute",
            zIndex: 9999,         /* Поднимаем круги на самый верхний слой */
            pointerEvents: "none"  /* Чтобы круги не мешали кликать повторно в ту же точку */
          }}
        />
      ))}

      <div style={styles.content}>
        <h1 className="black-ops-title fade-in-lead" style={styles.title}>
          ValoraAI
        </h1>
        
        <p className="fade-in-sub" style={styles.subtitle}>
          Проверь свою стартап-идею до встречи с инвесторами и менторами. 
          ИИ-ассистент проведет кастдев-интервью в реальном времени и сформирует детальный MVP-отчёт.
        </p>

        <Link to="/chat" className="fade-in-btn" style={{ textDecoration: "none" }}>
          <button 
            style={styles.button}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#a855f7";
              e.currentTarget.style.boxShadow = "0 0 20px #8b5cf6, 0 0 40px rgba(139, 92, 246, 0.6)";
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#8b5cf6";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(139, 92, 246, 0.4)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Начать проверку
          </button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    width: "100%",
    height: "calc(100vh - 80px)", 
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    cursor: "crosshair", // Футуристичный прицел мышки вместо обычной стрелочки
  },
  content: {
    position: "relative",
    zIndex: 1,
    textAlign: "center",
    maxWidth: "600px",
    padding: "20px",
  },
  title: {
    fontSize: "54px",
    fontWeight: "800",
    marginBottom: "16px",
    letterSpacing: "-1px",
    background: "linear-gradient(to right, #ffffff, #5f4499)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    userSelect: "none",
  },
  subtitle: {
    fontSize: "18px",
    color: "#94a3b8",
    marginBottom: "32px",
    lineHeight: "1.6",
    userSelect: "none",
  },
  button: {
    background: "#8b5cf6",
    color: "white",
    border: "none",
    padding: "14px 32px",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 20px rgba(139, 92, 246, 0.4)",
    transition: "transform 0.2s, background 0.2s, box-shadow 0.2s",
  },
};

export default Home;