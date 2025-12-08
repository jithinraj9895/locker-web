// src/components/ASCIIBox.jsx
import React from "react";

export default function ASCIIBox({ title, children }) {
    return (
        <div className="ascii-box">
            <div className="ascii-title">[ {title} ]</div>
            <div className="ascii-body">{children}</div>
        </div>
    );
}
