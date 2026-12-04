
function ErrorState({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-[#E8D8CE] bg-[#FAF3EE] px-6 py-12 text-center"
    >
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F0E2D8] text-2xl text-[#966B54]"
        aria-hidden="true"
      >
        ⚠
      </div>

      <h2 className="mb-2 text-lg font-bold text-[#493326]">
        Something went wrong
      </h2>

      <p className="mb-5 max-w-md text-sm leading-6 text-[#806F60]">
        {message || "Unable to load members. Please try again."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="rounded-xl bg-[#493326] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#654832] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6246]"
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorState;
