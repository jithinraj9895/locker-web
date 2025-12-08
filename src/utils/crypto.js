// src/utils/crypto.js
const encoder = new TextEncoder();
const decoder = new TextDecoder();

/** Derive AES-GCM 256-bit CryptoKey from secretKey string & salt (Uint8Array) */
export async function deriveAesKey(secretKey, salt, iterations = 200_000) {
    const keyMaterial = await crypto.subtle.importKey(
        "raw",
        encoder.encode(secretKey),
        "PBKDF2",
        false,
        ["deriveKey"]
    );

    return crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt,
            iterations,
            hash: "SHA-256",
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
    );
}

/** Hash secretKey to vaultId (return hex) */
export async function sha256Hex(input) {
    const buf = await crypto.subtle.digest("SHA-256", encoder.encode(input));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

/** Encrypt a JS object (vault) -> base64 blob containing salt, iv, cipher */
export async function encryptVaultObject(obj, secretKey) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const aesKey = await deriveAesKey(secretKey, salt);

    const plaintext = encoder.encode(JSON.stringify(obj));
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, plaintext);

    const payload = {
        salt: Array.from(salt),
        iv: Array.from(iv),
        cipher: Array.from(new Uint8Array(cipher)),
    };

    return btoa(JSON.stringify(payload));
}

/** Decrypt base64 blob -> JS object */
export async function decryptVaultBlob(base64Blob, secretKey) {
    const raw = JSON.parse(atob(base64Blob));
    const salt = new Uint8Array(raw.salt);
    const iv = new Uint8Array(raw.iv);
    const cipher = new Uint8Array(raw.cipher).buffer;

    const aesKey = await deriveAesKey(secretKey, salt);
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, aesKey, cipher);
    return JSON.parse(decoder.decode(plainBuf));
}
