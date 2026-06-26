// src/components/Header.jsx
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={styles.header}>
      <Link 
        to="/" 
        className="black-ops-title" 
        style={styles.logo}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "#a855f7"; 
          e.currentTarget.style.textShadow = "0 0 12px #8b5cf6, 0 0 25px rgba(139, 92, 246, 0.8)";
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "#8B5CF6"; 
          e.currentTarget.style.textShadow = "none";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        Valora
      </Link>

      <Link 
        to="/chat" 
        style={styles.navLink}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "#ffffff"; 
          e.currentTarget.style.textShadow = "0 0 10px rgba(255, 255, 255, 0.6), 0 0 20px rgba(255, 255, 255, 0.3)";
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "#F8FAFC"; 
          e.currentTarget.style.textShadow = "none";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        Чат с AI
      </Link>
    </header>
  );
}

const styles = {
  header: {
    padding: "20px 40px",
    background: "rgba(30, 41, 59, 0.2)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
  },
  logo: {
    color: "#8B5CF6",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "26px",
    letterSpacing: "2px",
    display: "inline-block",
    transition: "transform 0.2s ease, text-shadow 0.2s ease, color 0.2s ease",
  },
  navLink: {
    color: "#F8FAFC",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
    letterSpacing: "0.5px",
    display: "inline-block",
    transition: "transform 0.2s ease, text-shadow 0.2s ease, color 0.2s ease",
  }
};

export default Header;