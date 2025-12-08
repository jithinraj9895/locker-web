// src/App.jsx
import React, { useState } from "react";
import KeyManager from "./components/KeyManager";
import VaultEditor from "./components/VaultEditor";
import "./styles.css";

export default function App() {
  const [secretKey, setSecretKey] = useState(localStorage.getItem("pm_secret_key") || "");

  return (
    <div className="app-root">
      <h2>-Locker-</h2>
      {!secretKey ? (
        <KeyManager onKeyReady={k => setSecretKey(k)} />
      ) : (
        <>
          <div style={{ marginBottom: 12 }}>
            <button onClick={() => { localStorage.removeItem("pm_secret_key"); setSecretKey(""); }}>Logout (forget key)</button>
          </div>
          <VaultEditor secretKey={secretKey} />
        </>
      )}
    </div>
  );
}
