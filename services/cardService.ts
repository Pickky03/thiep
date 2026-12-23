
import type { CardData } from "@/types/card";

export class CardServiceError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "CardServiceError";
    }
}

export async function getCard(
    slug: string,
    signal?: AbortSignal
): Promise<CardData> {
    try {
        const response = await fetch(
            `/data/${encodeURIComponent(slug)}-card.json`,
            {
                method: "GET",
                cache: "no-store",
                signal,
            }
        );

        if (response.status === 404) {
            throw new CardServiceError(
                "Không tìm thấy thiệp bạn yêu cầu."
            );
        }

        if (!response.ok) {
            throw new CardServiceError(
                "Không thể tải dữ liệu thiệp."
            );
        }

        const data: unknown = await response.json();

        if (!isCardData(data)) {
            throw new CardServiceError(
                "Dữ liệu thiệp không đúng định dạng."
            );
        }

        return data;
    } catch (error) {
        if (
            error instanceof DOMException &&
            error.name === "AbortError"
        ) {
            throw error;
        }

        if (error instanceof CardServiceError) {
            throw error;
        }

        throw new CardServiceError(
            "Có lỗi xảy ra khi kết nối đến dữ liệu thiệp."
        );
    }
}

function isCardData(data: unknown): data is CardData {
    if (!data || typeof data !== "object") {
        return false;
    }

    const card = data as Record<string, unknown>;

    if (
        typeof card.id !== "string" ||
        typeof card.title !== "string" ||
        typeof card.recipient !== "string" ||
        typeof card.sender !== "string" ||
        typeof card.date !== "string" ||
        typeof card.message !== "string"
    ) {
        return false;
    }

    if (
        !["love", "christmas", "birthday", "wedding"].includes(
            String(card.type)
        )
    ) {
        return false;
    }

    const music = card.music;
    const theme = card.theme;

    if (!music || typeof music !== "object") {
        return false;
    }

    if (!theme || typeof theme !== "object") {
        return false;
    }

    const m = music as Record<string, unknown>;
    const t = theme as Record<string, unknown>;

    return (
        typeof m.src === "string" &&
        m.src.length > 0 &&
        typeof m.autoplay === "boolean" &&
        typeof m.volume === "number" &&
        m.volume >= 0 &&
        m.volume <= 1 &&
        typeof t.primary === "string" &&
        typeof t.secondary === "string" &&
        typeof t.background === "string"
    );
}
