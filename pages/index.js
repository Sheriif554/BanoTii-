import { useState, useEffect } from "react";

export default function Home() {
  const correctPassword = "2562006"; // غير الباسورد
  const startDate = new Date("2025-03-11T00:00:00"); // تاريخ التعارف

  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [timePassed, setTimePassed] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = now - startDate;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);

      setTimePassed(`${days} يوم • ${hours} ساعة • ${minutes} دقيقة`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      {!unlocked ? (
        <>
          <h1>💜 Enter Password 💜</h1>

          <input
            type="password"
            placeholder="Enter your secret..."
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button
            onClick={() => {
              password === correctPassword
                ? setUnlocked(true)
                : alert("الباسورد غلط 😅");
            }}
            style={styles.button}
          >
            🔒 Unlock
          </button>
        </>
      ) : (
        <>
          <h1>💞 Our Story 💞</h1>

          <p style={styles.counter}>{timePassed}</p>

          <p style={styles.text}>
            من يوم 11/3/2025  
            وإنتي أحلى حاجة حصلت ف دنيتي 🫀🌍
          </p>

          {/* 🎵 Music */}
          <audio controls autoPlay loop style={{ marginTop: 20 }}>
            <source src="/music.mp3" type="audio/mpeg" />
          </audio>

          {/* 🖼️ Memories */}
          <div style={styles.images}>
            <img src="/1.jpg" />
            <img src="/2.jpg" />
            <img src="/3.jpg" />
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#4b0082,#8a2be2)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: 20,
    fontFamily: "Arial",
  },
  input: {
    padding: 12,
    borderRadius: 10,
    border: "none",
    marginBottom: 10,
    width: 220,
    textAlign: "center",
  },
  button: {
    padding: 12,
    borderRadius: 10,
    background: "#ff69b4",
    border: "none",
    color: "white",
    fontSize: 16,
  },
  text: {
    maxWidth: 300,
    fontSize: 16,
    lineHeight: 1.6,
    marginTop: 10,
  },
  counter: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ffd1dc",
    marginBottom: 10,
  },
  images: {
    display: "flex",
    gap: 10,
    marginTop: 20,
  },
};
