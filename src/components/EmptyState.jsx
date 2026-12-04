
function EmptyState({ onClear }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E9DED1] bg-[#FAF7F2] px-6 py-12 text-center">
      <div
        className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F1E8DC] text-3xl"
        aria-hidden="true"
      >
        🔍
      </div>

      <h2 className="mb-2 text-lg font-bold text-[#493326]">
        No members found
      </h2>

      <p className="mb-5 max-w-md text-sm leading-6 text-[#806F60]">
        We couldn't find any members matching your search or filters.
        Try changing your search or clearing your filters.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="rounded-xl bg-[#493326] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#654832] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6246]"
      >
        Clear Search and Filters
      </button>
    </div>
  );
}

export default EmptyState;
