import { useEffect, useState } from "react";

export default function App() {
  const [points, setPoints] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const backendUrl = "https://browniebackend.onrender.com/api/FirebaseCounter";

  // Fetch current points on load
  useEffect(() => {
    fetch(backendUrl)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch points");
        return res.json();
      })
      .then((data) => {
        setPoints(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={styles.container}>Loading...</div>;
  if (error) return <div style={styles.container}>Error: {error}</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Aarav's Brownie Points</h1>
      <div style={styles.points}>{points}</div>
      {/* Buttons removed, so no increment/decrement */}
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#fff",
    textShadow: "0 2px 5px rgba(0,0,0,0.3)",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "1rem",
  },
  points: {
    fontSize: "6rem",
    fontWeight: "bold",
    padding: "0.5rem 1.5rem",
    borderRadius: "1rem",
    background: "rgba(255, 255, 255, 0.3)",
    boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
    userSelect: "none",
    marginBottom: "1.5rem",
    minWidth: "6rem",
    textAlign: "center",
  },
};

