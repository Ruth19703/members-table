
import { useEffect, useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";

function TableToolbar({ params, update, total = 0 }) {
  const [searchValue, setSearchValue] = useState(params.q);

  const debouncedSearch = useDebounce(searchValue, 400);

  // Synchronize search input with URL changes
  useEffect(() => {
    setSearchValue(params.q);
  }, [params.q]);

  // Update search after the debounce delay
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

  return (
    <section className="mb-6 space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

        {/* Search */}
        <div className="w-full lg:max-w-md">
          <label
            htmlFor="member-search"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Search members
          </label>

          <div className="relative">
            <input
              id="member-search"
              type="search"
              value={searchValue}
              onChange={(event) =>
                setSearchValue(event.target.value)
              }
              placeholder="Search by member name..."
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            {searchValue && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-slate-500 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Gender filter */}
        <div className="w-full lg:w-48">
          <label
            htmlFor="gender-filter"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Filter by gender
          </label>

          <select
            id="gender-filter"
            value={params.gender}
            onChange={handleGenderChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">All genders</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>

        {/* Page size */}
        <div className="w-full lg:w-40">
          <label
            htmlFor="page-size"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Members per page
          </label>

          <select
            id="page-size"
            value={params.pageSize}
            onChange={handlePageSizeChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* Search and filter explanation */}
      <p className="text-xs text-slate-500">
        Search and gender filtering cannot be combined with the
        current DummyJSON API. Selecting a gender clears your search.
      </p>

      {/* Results summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <p className="text-sm text-slate-600" aria-live="polite">
          {total} {total === 1 ? "member" : "members"} found
          {params.q && ` for "${params.q}"`}
          {params.gender && ` · ${params.gender}`}
        </p>

        <p className="text-xs font-medium text-slate-500">
          Page {params.page}
        </p>
      </div>
    </section>
  );
}

export default TableToolbar;
