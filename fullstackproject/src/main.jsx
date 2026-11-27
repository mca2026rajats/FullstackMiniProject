import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [localTime, setLocalTime] = useState("");
  const [times, setTimes] = useState(null);
  const [error, setError] = useState("");

  function convert(event) {
    event.preventDefault();
    if (!localTime) return setError("Enter a local date and time.");
    const time = new Date(localTime);
    if (Number.isNaN(time.getTime())) return setError("Enter a valid date and time.");

    setError("");
    setTimes({
      gmt: time.toLocaleString("en-GB", { timeZone: "Europe/London" }),
      pst: time.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }),
    });
  }

  function reset() {
    setLocalTime("");
    setTimes(null);
    setError("");
  }

  return (
    <>
      <style>{`
        * { box-sizing: border-box }
        body { margin: 0; background: #f3f6fb; color: #202a3b; font: 16px Arial, sans-serif }
        main { width: min(620px, 92%); margin: 8vh auto; padding: 36px; background: white; border-radius: 18px; box-shadow: 0 12px 40px #26344b18 }
        h1 { margin: 0 0 10px; font-size: 32px }
        p { color: #68758a; line-height: 1.5 }
        label { display: block; margin: 24px 0 8px; font-weight: bold }
        input { width: 100%; padding: 13px; border: 1px solid #ccd4e0; border-radius: 8px; font: inherit }
        small { display: block; margin: 8px 0 18px; color: #7d899b }
        button { padding: 12px 16px; border: 0; border-radius: 8px; font: inherit; cursor: pointer }
        .convert { color: white; background: #3868dc }
        .reset { margin-left: 8px; color: #35435a; background: #eef1f6 }
        .error { color: #bd3543 }
        .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 26px }
        article { padding: 18px; border: 1px solid #e2e7ef; border-radius: 12px; background: #f8faff }
        article h2 { margin: 0 0 12px; font-size: 17px }
        article strong { font-size: 18px }
        @media (max-width: 520px) { main { padding: 24px } .cards { grid-template-columns: 1fr } }
      `}</style>
      <main>
        <h1>World Time Converter</h1>
        <p>Enter a date and time in your browser’s local time zone.</p>
        <form onSubmit={convert}>
          <label htmlFor="local-time">Your local date and time</label>
          <input id="local-time" type="datetime-local" value={localTime} onChange={(event) => setLocalTime(event.target.value)} />
          <small>The time you enter is interpreted using your browser’s local time zone.</small>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="convert" type="submit">Convert Time</button>
          <button className="reset" type="button" onClick={reset}>Reset</button>
        </form>
        {times && <section className="cards" aria-live="polite">
          <article><h2>GMT · London</h2><strong>{times.gmt}</strong></article>
          <article><h2>PST · Pacific Time</h2><strong>{times.pst}</strong></article>
        </section>}
      </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
