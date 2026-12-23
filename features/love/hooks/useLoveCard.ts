
"use client";

import { useCallback, useEffect, useState } from "react";

import {
    getCard,
    CardServiceError,
} from "@/services/cardService";

import type { CardData } from "@/types/card";

interface UseLoveCardResult {
    card: CardData | null;
    loading: boolean;
    error: string | null;
    retry: () => void;
}

export function useLoveCard(): UseLoveCardResult {
    const [card, setCard] = useState<CardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);

    const retry = useCallback(() => {
        setAttempt((prev) => prev + 1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadCard() {
            setLoading(true);
            setError(null);

            try {
                const data = await getCard(
                    "love",
                    controller.signal
                );

                setCard(data);
            } catch (err) {
                if (
                    err instanceof DOMException &&
                    err.name === "AbortError"
                ) {
                    return;
                }

                setError(
                    err instanceof CardServiceError
                        ? err.message
                        : "Đã xảy ra lỗi không xác định."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadCard();

        return () => {
            controller.abort();
        };
    }, [attempt]);

    return {
        card,
        loading,
        error,
        retry,
    };
}
