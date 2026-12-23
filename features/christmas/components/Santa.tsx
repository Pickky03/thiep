
"use client";

export default function Santa() {
    return (
        <div className="santa-scene">
            {/* Ánh sáng phía sau ông già Noel */}
            <div className="santa-light" />

            {/* Ông già Noel */}
            <div className="santa-character">
                <span className="santa-emoji">🎅</span>
                <div className="santa-shadow" />
            </div>

            {/* Ánh sáng dưới chân */}
            <div className="santa-ground-light" />
        </div>
    );
}
