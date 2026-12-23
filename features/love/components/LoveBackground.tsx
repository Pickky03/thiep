
"use client";

export default function LoveBackground() {
    return (
        <div className="love-background">
            {/* Ánh sáng hồng trung tâm */}
            <div className="pink-glow pink-glow-one" />
            <div className="pink-glow pink-glow-two" />

            {/* Những trái tim trang trí */}
            <div className="floating-hearts" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, i) => (
                    <span
                        key={i}
                        className={`floating-heart heart-${i + 1}`}
                    >
                        ♥
                    </span>
                ))}
            </div>

            {/* Hạt sáng trang trí */}
            <div className="pink-sparkles" aria-hidden="true">
                {Array.from({ length: 24 }).map((_, i) => (
                    <span
                        key={i}
                        className={`sparkle sparkle-${i + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
