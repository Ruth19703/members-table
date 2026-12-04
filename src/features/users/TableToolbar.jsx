
import { useEffect, useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";

function TableToolbar({ params, update, total = 0 }) {
  const [searchValue, setSearchValue] = useState(params.q);

  const debouncedSearch = useDebounce(searchValue, 400);

  useEffect(() => {
    setSearchValue(params.q);
  }, [params.q]);

  useEffect(() => {
    if (debouncedSearch !== params.q) {
      update({ q: debouncedSearch });
    }
  }, [debouncedSearch, params.q, update]);

  const handleGenderChange = (event) => {
    update({
      gender: event.target.value,
      q: "",
    });
  };

  const handlePageSizeChange = (event) => {
    update({
      pageSize: Number(event.target.value),
    });
  };

  const clearSearch = () => {
    setSearchValue("");
    update({ q: "" });
  };

  const fieldClass =
    "w-full rounded-xl border border-[#E4D7C9] bg-[#FFFCF8] px-4 py-3 text-sm text-[#493326] outline-none transition placeholder:text-[#A8998A] focus:border-[#8B6246] focus:ring-2 focus:ring-[#8B6246]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#493326]";

  return (
    <section className="space-y-5">

      {/* Search and filters */}
      <div className="rounded-2xl border border-[#E9DED1] bg-[#FAF7F2] p-4 sm:p-5">
        <div className="mb-5">
          <h3 className="text-base font-bold text-[#493326]">
            Find a member
          </h3>
          <p className="mt-1 text-xs text-[#8B7765]">
            Search and organize the member directory.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_200px_170px]">

          {/* Search */}
          <div>
            <label htmlFor="member-search" className={labelClass}>
              Search members
            </label>

            <div className="relative">
              <span
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#9B8877]"
                aria-hidden="true"
              >
                ⌕
              </span>

              <input
                id="member-search"
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search by member name..."
                className={`${fieldClass} pl-11 pr-12`}
              />

              {searchValue && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-[#8B7765] transition hover:bg-[#E9DED1] hover:text-[#493326] focus-visible:outline-2 focus-visible:outline-[#8B6246]"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Gender filter */}
          <div>
            <label htmlFor="gender-filter" className={labelClass}>
              Filter by gender
            </label>

            <select
              id="gender-filter"
              value={params.gender}
              onChange={handleGenderChange}
              className={fieldClass}
            >
              <option value="">All genders</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </div>

          {/* Page size */}
          <div>
            <label htmlFor="page-size" className={labelClass}>
              Members per page
            </label>

            <select
              id="page-size"
              value={params.pageSize}
              onChange={handlePageSizeChange}
              className={fieldClass}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>

        {/* API explanation */}
        <p className="mt-4 rounded-lg bg-[#F1E8DC] px-3 py-2 text-xs leading-5 text-[#806F60]">
          Search and gender filtering cannot be combined with the
          current DummyJSON API. Selecting a gender clears your search.
        </p>
      </div>

      {/* Results summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DED1] pb-4">
        <p className="text-sm text-[#806F60]" aria-live="polite">
          <span className="font-bold text-[#493326]">{total}</span>{" "}
          {total === 1 ? "member" : "members"} found
          {params.q && ` for "${params.q}"`}
          {params.gender && ` · ${params.gender}`}
        </p>

        <span className="rounded-full bg-[#E8F0E8] px-3 py-1.5 text-xs font-semibold text-[#527761]">
          Page {params.page}
        </span>
      </div>
    </section>
  );
}

export default TableToolbar;
