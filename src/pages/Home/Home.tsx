import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div style={{ padding: "24px" }}>
      <h1>Welcome 👋</h1>
      <p>Select a module to continue:</p>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        
        {/* Medicine Tracker */}
        <Link to="/medicine" style={cardStyle}>
          <h2>💊 Medicine Tracker</h2>
          <p>Track daily medicines, dosage, and reminders.</p>
        </Link>

        {/* Gut Tracker */}
        <Link to="/gut" style={cardStyle}>
          <h2>🥗 Gut Tracker</h2>
          <p>Log meals, gut health, and digestion patterns.</p>
        </Link>

      </div>
    </div>
  );
};

const cardStyle: React.CSSProperties = {
  flex: 1,
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  textDecoration: "none",
  color: "inherit",
  backgroundColor: "#fafafa",
};

export default Home;