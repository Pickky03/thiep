
"use client";

import { useLoveCard } from "./hooks/useLoveCard";
import HeartScene from "./components/HeartScene";
import Loading from "@/components/common/Loading";
import ErrorMessage from "@/components/common/ErrorMessage";

export default function LoveCard() {
    const {
        card,
        loading,
        error,
        retry,
    } = useLoveCard();

    if (loading) {
        return <Loading />;
    }

    if (error || !card) {
        return (
            <ErrorMessage
                message={error ?? "Không tìm thấy dữ liệu thiệp."}
                onRetry={retry}
            />
        );
    }

    const formattedDate = new Intl.DateTimeFormat(
        "vi-VN",
        {
            day: "2-digit",
            month: "long",
            year: "numeric",
        }
    ).format(new Date(`${card.date}T00:00:00`));

    return (
        <main
            className="card-preview"
            style={{
                background: card.theme.background,
                color: "#ffffff",
            }}
        >
            <HeartScene />
            {/* <div className="card-content">
                <span className="card-label">
                    {card.title}
                </span>

                <h1>{card.recipient}</h1>

                <p>{card.message}</p>

                <div className="card-date">
                    ♥ {formattedDate} ♥
                </div>

                <div className="card-sender">
                    From: {card.sender}
                </div>
            </div> */}
        </main>
    );
}
