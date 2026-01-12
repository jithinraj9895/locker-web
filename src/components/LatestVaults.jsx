import React from "react";
import ASCIIBox from "./ASCIIBox";


const sleepingVaults = [
    {
        vaultId: "⏳ Server is sleeping...",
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
        vaultId: "⚡ Please wait... and reload ...",
        dateTime: "2024-01-01"
    }
];


export default function LatestVaults({
    vaults = [],
    page,
    hasNext,
    onNext,
    onPrev
}) {
    const displayVaults = vaults.length === 0 ? sleepingVaults : vaults;
    return (
        <ASCIIBox title="Latest Vaults">
            <div style={{ maxWidth: "500px", margin: "0 auto" }}>
                {displayVaults.length === 0 && (
                    <div style={{ fontSize: 12, color: "#777" }}>
                        No vaults found
                    </div>
                )}

                {displayVaults.map((v) => (
                    <div
                        key={v.vaultId}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "8px",
                            padding: "8px 0",
                            borderBottom: "1px solid #333",
                            fontSize: 12
                        }}
                    >
                        {/* Vault ID */}
                        <span
                            style={{
                                flex: 1,
                                wordBreak: "break-all",
                                overflowWrap: "anywhere"
                            }}
                        >
                            {v.vaultId}
                        </span>

                        {/* Date */}
                        <span
                            style={{
                                whiteSpace: "nowrap",
                                color: "#888"
                            }}
                        >
                            {new Date(v.dateTime).toLocaleDateString()}
                        </span>
                    </div>
                ))}

                {/* Pagination */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: "12px",
                        fontSize: 12
                    }}
                >
                    <button
                        onClick={onPrev}
                        disabled={page === 1}
                    >
                        ◀ Prev
                    </button>

                    <span style={{ color: "#777" }}>
                        Page {page}
                    </span>

                    <button
                        onClick={onNext}
                        disabled={!hasNext}
                    >
                        Next ▶
                    </button>
                </div>
            </div>
        </ASCIIBox>
    );
}

const buttonStyle = {
    background: "transparent",
    border: "1px solid #333",
    color: "#ccc",
    padding: "4px 8px",
    cursor: "pointer",
    fontSize: 12
};
