interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => (
  <div className="text-center py-20">
    <p className="text-gray-500 mb-4">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-outline">
        Try Again
      </button>
    )}
  </div>
);

export default ErrorMessage;
