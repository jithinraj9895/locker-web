import React from "react";
import ASCIIBox from "./ASCIIBox";

export default function LatestVaults({ vaults = [] }) {
    return (
        <ASCIIBox title="Latest Vaults">
            <div style={{ maxWidth: "500px", margin: "0 auto" }}>
                {vaults.map((v) => (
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
            </div>
        </ASCIIBox>
    );
}
