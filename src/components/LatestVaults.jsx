import React from "react";
import ASCIIBox from "./ASCIIBox";

export default function LatestVaults({ vaults }) {
    return (
        <ASCIIBox title="Latest Vaults">
            <div style={{ maxWidth: "500px", margin: "0 auto" }}>
                {vaults.map((vault) => (
                    <div key={vault.vaultId} style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "8px 0",
                        borderBottom: "1px solid #333",
                        fontSize: 12
                    }}>
                        <span>{vault.vaultId}</span>
                        <span style={{ color: "#888" }}>
                            {new Date(vault.updatedAt).toLocaleDateString()}
                        </span>
                    </div>
                ))}
            </div>
        </ASCIIBox>
    );
}
