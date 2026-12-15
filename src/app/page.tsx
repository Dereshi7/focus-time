"use client";
import { useEffect, useState } from "react";
import { formatTime } from "@/lib/time";
import { fetchQuote, type Quote } from "@/lib/quote";

type Session = { label: string; minutes: number };

export default function Home() {
  const [minutes, setMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [label, setLabel] = useState("");
  const [sessions, setSessions] = useState<Session[]>([]);
  const [quote, setQuote] = useState<Quote | null>(null);


  // Tick once per second; when the last second passes, log the session
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      if (secondsLeft <= 1) {
        setRunning(false);
        setSessions((prev) => [{ label: label || "Untitled", minutes }, ...prev]);
        fetchQuote().then(setQuote).catch(() => setQuote(null));
        setSecondsLeft(minutes * 60);
      } else {
        setSecondsLeft(secondsLeft - 1);
      }
    }, 1000);
    return () => clearTimeout(id);
    }, [running, secondsLeft, label, minutes]);

  function changeMinutes(value: number) {
    const m = Math.min(120, Math.max(1, value || 1));
    setMinutes(m);
    setSecondsLeft(m * 60);
  }

  const totalMinutes = sessions.reduce((sum, s) => sum + s.minutes, 0);

  return (
    <main style={{ maxWidth: 480, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Focus Time</h1>

      <p style={{ fontSize: "4rem", margin: "1rem 0" }} aria-live="off">
        {formatTime(secondsLeft)}
      </p>

      <label htmlFor="label">What are you focusing on?</label>
      <input id="label" value={label} onChange={(e) => setLabel(e.target.value)} disabled={running} />

      <label htmlFor="minutes">Minutes</label>
      <input
        id="minutes"
        type="number"
        value={minutes}
        disabled={running}
        onChange={(e) => changeMinutes(Number(e.target.value))}
      />

      <p>
        <button onClick={() => setRunning((r) => !r)}>{running ? "Pause" : "Start"}</button>{" "}
        <button
          onClick={() => {
            setRunning(false);
            setSecondsLeft(minutes * 60);
          }}
        >
          Reset
        </button>
      </p>

      {quote && (
        <blockquote>
          “{quote.quote}” <br />
          <small>{quote.author}</small>
        </blockquote>
      )}

      <h2>Today: {totalMinutes} min focused</h2>
      {sessions.length === 0 ? (
        <p>No sessions yet. Start the timer.</p>
      ) : (
        <ul>
          {sessions.map((s, i) => (
            <li key={i}>
              {s.label}: {s.minutes} min
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}