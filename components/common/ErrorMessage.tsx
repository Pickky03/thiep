
interface ErrorMessageProps {
    message: string;
    onRetry?: () => void;
}

export default function ErrorMessage({
    message,
    onRetry,
}: ErrorMessageProps) {
    return (
        <div className="error-screen">
            <div className="error-icon">💔</div>

            <h2>Oops! Something went wrong.</h2>

            <p>{message}</p>

            {onRetry && (
                <button
                    className="retry-button"
                    onClick={onRetry}
                >
                    Thử lại
                </button>
            )}
        </div>
    );
}
