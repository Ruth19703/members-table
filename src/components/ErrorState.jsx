
function ErrorState({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-6 py-12 text-center"
    >
      <div className="mb-4 text-4xl" aria-hidden="true">
        ⚠️
      </div>

      <h2 className="mb-2 text-lg font-semibold text-red-800">
        Something went wrong
      </h2>

      <p className="mb-5 max-w-md text-sm text-red-700">
        {message || "Unable to load members. Please try again."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorState;
