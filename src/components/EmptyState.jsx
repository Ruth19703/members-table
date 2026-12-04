
function EmptyState({ onClear }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
      <div className="mb-4 text-4xl" aria-hidden="true">
        🔍
      </div>

      <h2 className="mb-2 text-lg font-semibold text-slate-800">
        No members found
      </h2>

      <p className="mb-5 max-w-md text-sm text-slate-500">
        We couldn't find any members matching your search or filters.
        Try changing your search or clearing your filters.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Clear Search and Filters
      </button>
    </div>
  );
}

export default EmptyState;
