import { useEffect, useState } from "react";
import { fetchHealth } from "./api.js";

type ApiState = "checking" | "up" | "down";

export function App() {
  const [api, setApi] = useState<ApiState>("checking");

  useEffect(() => {
    const controller = new AbortController();
    fetchHealth(controller.signal)
      .then((h) => setApi(h.status === "ok" ? "up" : "down"))
      .catch(() => {
        if (!controller.signal.aborted) setApi("down");
      });
    return () => controller.abort();
  }, []);

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "1.5rem", maxWidth: 640 }}>
      <h1 lang="ne">स्टुडियो</h1>
      <p lang="en">Studio</p>
      <p role="status">API: {api}</p>
    </main>
  );
}
