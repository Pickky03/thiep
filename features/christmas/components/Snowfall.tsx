
"use client";

export default function Snowfall() {
    const snowflakes = Array.from({ length: 65 }, (_, i) => ({
        id: i,
        left: (i * 37 + 13) % 100,
        duration: 6 + ((i * 7) % 10),
        delay: -((i * 3) % 15),
        size: 8 + ((i * 5) % 13),
        opacity: 0.4 + ((i * 7) % 6) / 10,
    }));

    return (
        <div className="snowfall" aria-hidden="true">
            {snowflakes.map((snow) => (
                <span
                    key={snow.id}
                    className="snowflake"
                    style={{
                        left: `${snow.left}%`,
                        animationDuration: `${snow.duration}s`,
                        animationDelay: `${snow.delay}s`,
                        fontSize: `${snow.size}px`,
                        opacity: snow.opacity,
                    }}
                >
                    ❄
                </span>
            ))}
        </div>
    );
}
