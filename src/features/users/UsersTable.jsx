
import { useTableParams } from "../../hooks/useTableParams";
import { useUsers } from "./queries";

import TableToolbar from "./TableToolbar";
import TablePagination from "./TablePagination";
import SortableHeader from "./SortableHeader";

import ErrorState from "../../components/ErrorState";
import EmptyState from "../../components/EmptyState";

function SkeletonRows() {
  return Array.from({ length: 10 }).map((_, index) => (
    <tr key={index} className="animate-pulse">
      {Array.from({ length: 7 }).map((_, cellIndex) => (
        <td
          key={cellIndex}
          className={`px-5 py-5 ${
            cellIndex === 0 ? "sticky left-0 bg-white" : ""
          }`}
        >
          <div className="h-4 w-24 rounded bg-slate-200" />
        </td>
      ))}
    </tr>
  ));
}

function UsersTable() {
  const { params, update } = useTableParams();

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useUsers(params);

  const users = data?.users || [];
  const total = data?.total || 0;

  const totalPages = Math.ceil(total / params.pageSize);

  const start =
    total === 0 ? 0 : (params.page - 1) * params.pageSize + 1;

  const end = Math.min(params.page * params.pageSize, total);

  const handleSort = (field, direction) => {
    update({
      sortBy: field,
      order: direction,
    });
  };

  const clearFilters = () => {
    update({
      q: "",
      gender: "",
    });
  };

  // Initial loading state
  if (isLoading) {
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-[1000px] w-full text-sm">
          <tbody>
            <SkeletonRows />
          </tbody>
        </table>
      </div>
    );
  }

  // Initial error state
  if (isError && !data) {
    return (
      <ErrorState
        message={error?.message}
        onRetry={() => refetch()}
      />
    );
  }

  // Empty state
  if (total === 0) {
    return (
      <div className="space-y-5">
        <TableToolbar
          params={params}
          update={update}
          total={total}
        />

        <EmptyState onClear={clearFilters} />
      </div>
    );
  }

  return (
    <section className="space-y-5">
      {/* Toolbar */}
      <TableToolbar
        params={params}
        update={update}
        total={total}
      />

      {/* Table information */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600" aria-live="polite">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {start}–{end}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-900">
            {total}
          </span>{" "}
          members
          {params.q && ` for "${params.q}"`}
        </p>

        {isFetching && (
          <span
            role="status"
            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
          >
            Updating...
          </span>
        )}
      </div>

      {/* Table */}
      <div
        className={`overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm transition-opacity ${
          isPlaceholderData ? "opacity-60" : "opacity-100"
        }`}
      >
        <table className="min-w-[1000px] w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <SortableHeader
                label="Member name"
                sortKey="firstName"
                sortBy={params.sortBy}
                order={params.order}
                onSort={handleSort}
              />

              <th
                scope="col"
                className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Email
              </th>

              <th
                scope="col"
                className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Phone
              </th>

              <SortableHeader
                label="Age"
                sortKey="age"
                sortBy={params.sortBy}
                order={params.order}
                onSort={handleSort}
              />

              <SortableHeader
                label="Gender"
                sortKey="gender"
                sortBy={params.sortBy}
                order={params.order}
                onSort={handleSort}
              />

              <th
                scope="col"
                className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Company
              </th>

              <th
                scope="col"
                className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Location
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr
                key={user.id}
                className="transition hover:bg-slate-50"
              >
                {/* Member name */}
                <td className="sticky left-0 bg-white px-5 py-4 font-semibold text-slate-900">
                  {user.firstName} {user.lastName}
                </td>

                {/* Email */}
                <td className="px-5 py-4 text-slate-600">
                  {user.email}
                </td>

                {/* Phone */}
                <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                  {user.phone}
                </td>

                {/* Age */}
                <td className="px-5 py-4 text-slate-600">
                  {user.age}
                </td>

                {/* Gender */}
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      user.gender === "female"
                        ? "bg-pink-50 text-pink-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {user.gender}
                  </span>
                </td>

                {/* Company */}
                <td className="px-5 py-4 text-slate-600">
                  {user.company?.name || "N/A"}
                </td>

                {/* Location */}
                <td className="px-5 py-4 text-slate-600">
                  {user.address?.city || "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <TablePagination
        page={params.page}
        totalPages={totalPages}
        onPageChange={(newPage) => update({ page: newPage })}
      />

      {/* Background refresh error */}
      {isError && data && (
        <ErrorState
          message="Unable to refresh the members. Your previous data is still displayed."
          onRetry={() => refetch()}
        />
      )}
    </section>
  );
}

export default UsersTable;
