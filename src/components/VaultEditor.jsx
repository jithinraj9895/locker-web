import React, { useEffect, useState } from "react";
import ASCIIBox from "./ASCIIBox";
import { encryptVaultObject, decryptVaultBlob, sha256Hex } from "../utils/crypto";
import { getVault, saveVault, updateVault } from "../services/api";

export default function VaultEditor({ secretKey }) {
    const [vaultObj, setVaultObj] = useState({ items: [] });
    const [status, setStatus] = useState("");
    const [vaultId, setVaultId] = useState("");
    const [isNewVault, setIsNewVault] = useState(true); // <-- NEW FLAG

    useEffect(() => {
        if (!secretKey) return;
        (async () => {
            const id = await sha256Hex(secretKey);
            setVaultId(id);
            setStatus("Fetching vault...");

            try {
                const res = await getVault(id);

                if (res && res.encryptedData) {
                    const obj = await decryptVaultBlob(res.encryptedData, secretKey);
                    setVaultObj(obj);
                    setIsNewVault(false);            // <-- Vault exists
                    setStatus("Vault loaded.");
                } else {
                    setVaultObj({ items: [] });
                    setIsNewVault(true);             // <-- Vault does not exist
                    setStatus("No vault yet. Create entries and save.");
                }

            } catch (e) {
                setVaultObj({ items: [] });
                setIsNewVault(true);                 // <-- treat as new vault
                setStatus("New vault (no existing data).");
            }
        })();
    }, [secretKey]);

    function addItem() {
        setVaultObj(prev => ({
            ...prev,
            items: [...prev.items, { id: Date.now().toString(), site: "", username: "", password: "" }]
        }));
    }

    function updateItem(idx, key, value) {
        setVaultObj(prev => {
            const items = [...prev.items];
            items[idx] = { ...items[idx], [key]: value };
            return { ...prev, items };
        });
        setStatus("Item updated. You need to update to save change !!")
    }

    function removeItem(id) {
        setStatus("Item removed. You need to update to save change !!");
        setVaultObj(prev => ({ ...prev, items: prev.items.filter(it => it.id !== id) }))
    }


    function copy() {
        navigator.clipboard.writeText(secretKey)
            .then(() => console.log("Copied!"))
            .catch(err => console.error("Failed to copy:", err));

        setStatus("Key copied.");
    }

    async function save() {
        setStatus("Encrypting and saving...");
        try {
            const encrypted = await encryptVaultObject(vaultObj, secretKey);
            await saveVault(vaultId, encrypted);
            setIsNewVault(false);
            setStatus("Saved.");
        } catch (err) {
            setStatus(`Save failed: ${err.message}`);
        }
    }

    async function update() {
        setStatus("Encrypting and updating...");
        try {
            const encrypted = await encryptVaultObject(vaultObj, secretKey);
            await updateVault(vaultId, encrypted);
            setStatus("Updated.");
        } catch (err) {
            setStatus(`Update failed: ${err.message}`);
        }
    }

    return (
        <ASCIIBox title={`Vault — ${vaultId.slice(0, 8)}...`}>
            <div style={{ marginBottom: 8 }}>
                <button onClick={addItem} >Add Entry</button>

                {isNewVault ? (
                    <button onClick={save} style={{ marginLeft: 0 }}>Save Vault</button>
                ) : (
                    <button onClick={update} style={{ marginLeft: 0 }}>Update Vault</button>
                )}

                <button onClick={copy} style={{ marginLeft: 0 }}>Copy Key</button>
            </div>

            <div>
                {vaultObj.items.map((it, idx) => (
                    <div
                        key={it.id}
                        className="vault-row"
                    >
                        <input
                            placeholder="Site"
                            value={it.site}
                            onChange={e => updateItem(idx, "site", e.target.value)}
                            style={{ flex: 1 }}
                        />

                        <input
                            placeholder="Username"
                            value={it.username}
                            onChange={e => updateItem(idx, "username", e.target.value)}
                            style={{ flex: 1 }}
                        />

                        <input
                            placeholder="Password"
                            value={it.password}
                            onChange={e => updateItem(idx, "password", e.target.value)}
                            style={{ flex: 1 }}
                        />

                        <button
                            onClick={() => removeItem(it.id)}
                            style={{
                                background: "transparent",
                                border: "1px dashed #f33",
                                padding: "2px 6px",
                                color: "#f55",
                                cursor: "pointer",
                                borderRadius: "4px"
                            }}
                        >
                            ✖
                        </button>
                    </div>


                ))}
            </div>

            <div style={{ marginTop: 10, fontSize: 13, color: "#ddd" }}>{status}</div>
        </ASCIIBox>
    );
}
