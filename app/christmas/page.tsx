
"use client";

import { useState, useRef, useEffect } from "react";
import Snowfall from "@/features/christmas/components/Snowfall";
import cardData from "@/public/data/christmas.json";

export default function ChristmasPage() {
    const [musicOn, setMusicOn] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 0.5;

        audio.play()
            .then(() => setMusicOn(true))
            .catch(() => setMusicOn(false));
    }, []);

    const toggleMusic = async () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (musicOn) {
            audio.pause();
            setMusicOn(false);
        } else {
            try {
                await audio.play();
                setMusicOn(true);
            } catch {
                setMusicOn(false);
            }
        }
    };

    return (
        <main className="christmas-page">
            <Snowfall />

            <div className="snow-ground" aria-hidden="true">
                <div className="snow-hill snow-hill-one" />
                <div className="snow-hill snow-hill-two" />
                <div className="snow-surface" />
            </div>

            <video
                className="christmas-video"
                src="/images/noel.mp4"
                autoPlay
                muted
                playsInline
                loop
            />

            <audio
                ref={audioRef}
                src="/music/christmas-music.mp3"
                loop
                preload="auto"
            />

            <button className="music-toggle" onClick={toggleMusic}>
                {musicOn ? "🔊 Tắt nhạc" : "🎵 Bật nhạc"}
            </button>

            <div className="christmas-greeting">
                <p className="card-recipient">{cardData.recipient}</p>
                <h1>{cardData.title}</h1>
                <p className="card-subtitle">{cardData.subtitle}</p>
                <div className="card-message">{cardData.message}</div>
                <p className="card-signature">{cardData.signature}</p>
                <p className="card-sender">{cardData.sender}</p>
            </div>
        </main>
    );
}
