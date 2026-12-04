
function SortableHeader({
  label,
  sortKey,
  sortBy,
  order,
  onSort,
}) {
  const isActive = sortBy === sortKey;

  const ariaSort = isActive
    ? order === "asc"
      ? "ascending"
      : "descending"
    : "none";

  const handleSort = () => {
    const nextOrder =
      isActive && order === "asc" ? "desc" : "asc";

    onSort(sortKey, nextOrder);
  };

  return (
    <th
      scope="col"
      aria-sort={ariaSort}
      className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
    >
      <button
        type="button"
        onClick={handleSort}
        className="inline-flex items-center gap-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        {label}

        <span aria-hidden="true">
          {isActive ? (order === "asc" ? "↑" : "↓") : "↕"}
        </span>
      </button>
    </th>
  );
}

export default SortableHeader;
