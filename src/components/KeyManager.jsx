// src/components/KeyManager.jsx
import React, { useEffect, useState } from "react";
import ASCIIBox from "./ASCIIBox";
import { sha256Hex } from "../utils/crypto";
import { getLatestVault, getVault } from "../services/api";
import LatestVaults from "./LatestVaults";

function randomBase64Key(len = 32) {
    const bytes = crypto.getRandomValues(new Uint8Array(len));
    // base64-url friendly
    return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, '');
}

export default function KeyManager({ onKeyReady }) {
    const [key, setKey] = useState("");
    const [status, setStatus] = useState("Save this key offline. If lost — vault cannot be recovered.");
    const [latestVaults, setLatestVaults] = useState([]);
    const [page, setPage] = useState(1);
    const [hasNext, setHasNext] = useState(false);
    const limit = 4;

    const sleepingVaults = [
        {
            vaultId: "⏳ Application is sleeping...",
            dateTime: "2024-01-01"
        },
        {
            vaultId: "💤 Waiting for first request...",
            dateTime: "2024-01-01"
        },
        {
            vaultId: "🚀 Server will wake up shortly...",
            dateTime: "2024-01-01"
        },
        {
            vaultId: "⚡ Please wait...",
            dateTime: "2024-01-01"
        }
    ];




    async function loadVaults(p) {
        const res = await getLatestVault(p, limit + 1);

        if (res.length > limit) {
            setHasNext(true);
            setLatestVaults(res.slice(0, limit));
        } else {
            setHasNext(false);
            setLatestVaults(res);
        }
    }

    useEffect(() => {
        loadVaults(page);
    }, [page]);


    function createKey() {
        const k = randomBase64Key(32);
        setKey(k);
        onKeyReady(k);
    }

    async function importKey() {
        if (!key) return setStatus("Paste your secret key into the box and click Import.");
        try {
            const vaultId = await sha256Hex(key);
            setStatus("Checking vault.");
            const vault = await getVault(vaultId);
            if (vault && vault.encryptedData) {
                onKeyReady(key);
            } else {
                setStatus("No vault found for this key.");
            }
        } catch (err) {
            setStatus("No vault found for this key.");
        }
    }

    function loadSaved() {
        setStatus("Key is only kept in memory. Paste or generate a key.");
    }

    function downloadKey() {
        if (!key) return setStatus("Generate or paste a key first.");
        const blob = new Blob([key], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "key.txt";
        a.click();
        URL.revokeObjectURL(url);
    }


    return (
        <>
            <ASCIIBox title="Secret Key Manager">
                <div style={{
                    width: "100%",
                    maxWidth: "500px",
                    margin: "0 auto",
                }}>
                    <div style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                    }}>
                        <button onClick={createKey}>Generate New Key</button>
                        <button onClick={loadSaved}>Load Saved Key</button>
                    </div>

                    <div style={{ marginTop: 10 }}>
                        <textarea
                            value={key}
                            onChange={e => setKey(e.target.value)}
                            rows={2}
                            style={{ width: "90%" }}
                            placeholder="Paste or generated key here"
                        />
                    </div>

                    <div style={{
                        marginTop: 8,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                    }}>
                        <button onClick={importKey}>Import Key</button>
                        <button onClick={downloadKey}>Download Key</button>
                    </div>

                    <div style={{ marginTop: 8, fontSize: 12 }}>{status}</div>
                </div>
            </ASCIIBox>
            <LatestVaults
                vaults={latestVaults}
                page={page}
                hasNext={hasNext}
                onNext={() => setPage((p) => p + 1)}
                onPrev={() => setPage((p) => Math.max(1, p - 1))}
            />


        </>
    );
}
