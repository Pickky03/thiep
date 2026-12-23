
interface LoadingProps {
    message?: string;
}

export default function Loading({
    message = "Đang chuẩn bị món quà...",
}: LoadingProps) {
    return (
        <div className="loading-screen">
            <div className="loading-heart">♥</div>

            <h2>{message}</h2>

            <div className="loading-bar">
                <div className="loading-progress" />
            </div>
        </div>
    );
}
