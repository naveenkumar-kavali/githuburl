import React from "react";
import URLShortener from "./components/URLShortener";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8f9fa",
        flexDirection: "column",
      }}
    >
      <h1 style={{ color: "#333" }}>Simplify -shorten your long URL</h1>
      <URLShortener />
    </div>
  );
}

export default App;
