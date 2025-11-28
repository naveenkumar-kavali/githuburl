import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000";

export default function URLShortener() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState("");
  const [urls, setUrls] = useState([]);

  // 🔁 Fetch all URLs
  const fetchUrls = async () => {
    try {
      const res = await axios.get(`${API_BASE}/url/all`);
      setUrls(res.data);
    } catch (err) {
      console.error(err);
      setError("Error fetching URLs.");
    }
  };

  // ✅ Auto-refresh every 10 seconds
  // useEffect(() => {
  //   fetchUrls(); // initial fetch
  //   const interval = setInterval(fetchUrls, 10000); // 10000 ms = 10 sec
  //   return () => clearInterval(interval); // cleanup on unmount
  // }, []);

  // 🔗 Create short URL
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setShortUrl("");
    setAnalytics(null);

    try {
      const res = await axios.post(`${API_BASE}/url`, { url });
      const newShortUrl = `${API_BASE}/${res.data.id}`;
      setShortUrl(newShortUrl);
      setUrl("");
      fetchUrls(); // refresh immediately
    } catch (err) {
      console.error(err);
      setError("Error creating short URL. Please try again.");
    }
  };

  // 🔍 Fetch analytics for a specific short URL
  const fetchAnalytics = async (shortID) => {
    try {
      const res = await axios.get(`${API_BASE}/url/analytics/${shortID}`);
      setAnalytics({ shortID, ...res.data });
    } catch (err) {
      console.error(err);
      setError("Error fetching analytics.");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        width: "700px",
        margin: "20px auto",
        textAlign: "center",
      }}
    >
      <h1> URL Shortener</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "10px",
            width: "100%",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Shorten URL
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {shortUrl && (
        <div style={{ marginTop: "20px" }}>
          <p>
            Short URL:{" "}
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
              {shortUrl}
            </a>
          </p>
        </div>
      )}

      {/* ✅ All URLs Table */}
      <h2 style={{ marginTop: "30px" }}>📜 All URLs</h2>
      <table
        border="1"
        style={{ margin: "auto", borderCollapse: "collapse", width: "100%" }}
      >
        <thead style={{ background: "#ddd" }}>
          <tr>
            <th>Original URL</th>
            <th>Short URL</th>
            <th>Clicks</th>
            <th>Analytics</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((u) => (
            <tr key={u._id}>
              <td>
                <a href={u.redirectURL} target="_blank" rel="noopener noreferrer">
                  {u.redirectURL}
                </a>
              </td>
              <td>
                <a href={`${API_BASE}/${u.shortID}`} target="_blank" rel="noopener noreferrer">
                  {`${API_BASE}/${u.shortID}`}
                </a>
              </td>
              <td style={{ textAlign: "center" }}>{u.visithistory.length}</td>
              <td>
                <button
                  onClick={() => fetchAnalytics(u.shortID)}
                  style={{
                    padding: "5px 10px",
                    backgroundColor: "#28a745",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Show analytics for selected short URL */}
      {analytics && (
        <div style={{ marginTop: "20px", textAlign: "left" }}>
          <h3>Analytics for {analytics.shortID}</h3>
          <p>Total Clicks: {analytics.totalClicks}</p>
          <ul>
            {analytics.analytics.map((a, i) => (
              <li key={i}>{new Date(a.timestamp).toLocaleString()}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
