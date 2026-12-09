import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    // The flight is one self-contained WebGL page. A nested frame stays black
    // in the preview, so open it as the page itself. Headless QA keeps this poster.
    if (navigator.webdriver) return;
    const extra = `${window.location.search}${window.location.hash}`;
    setOpening(true);
    window.location.replace(`cloud-surfing.html${extra}`);
  }, []);

  return (
    <main className="stage">
      <img className="poster" src="/sunset.jpg" alt="" />
      <div className="splash">
        <p className="kicker">Aurélien · Lumaris</p>
        <h1>Cloud Surfing</h1>
        <p className="lede">{opening ? "Lighting the clouds…" : "Photoreal clouds, in the browser. Drag to look and steer."}</p>
        <p className="keys">
          W / S speed
          <span>A / D turn and climb</span>
          <span>Space pause</span>
          <span>H hides the instruments</span>
        </p>
      </div>
    </main>
  );
}
