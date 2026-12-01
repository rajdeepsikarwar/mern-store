import { useEffect, useState } from "react";

function App() {
  const [health, setHealth] = useState<string>("checking...");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setHealth(`API: ${data.status}, DB: ${data.db}`))
      .catch(() => setHealth("API not reachable"));
  }, []);

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>MERN Store</h1>
      <p>{health}</p>
    </div>
  );
}

export default App;
