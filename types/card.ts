
export type CardType =
    | "love"
    | "christmas"
    | "birthday"
    | "wedding";

export interface CardMusic {
    src: string;
    autoplay: boolean;
    volume: number;
}

export interface CardTheme {
    primary: string;
    secondary: string;
    background: string;
}

export interface CardData {
    id: string;
    type: CardType;

    title: string;
    recipient: string;
    sender: string;

    date: string;
    message: string;

    music: CardMusic;
    theme: CardTheme;
}
