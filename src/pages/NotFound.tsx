import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../site/site.css";

const NotFound = () => {
  useEffect(() => {
    document.body.style.background = "#060b1f";
  }, []);

  return (
    <div className="site" style={{ minHeight: "100svh", display: "grid", placeItems: "center", textAlign: "center", padding: 24, cursor: "auto" }}>
      <div style={{ display: "grid", gap: 14, justifyItems: "center" }}>
        <span className="mono" style={{ color: "var(--accent)" }}>Error 404</span>
        <h1 style={{ font: "700 clamp(44px, 9vw, 110px)/1 var(--display)", letterSpacing: "-.045em" }}>Lost in the grid.</h1>
        <p style={{ color: "var(--muted)" }}>That page doesn't exist.</p>
        <Link className="btn pri" to="/">Back to portfolio</Link>
      </div>
    </div>
  );
};

export default NotFound;
