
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
        <td key={cellIndex} className="px-3 py-3">
          <div className="h-3 w-full max-w-24 rounded-full bg-[#E9DED1]" />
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

  if (isLoading) {
    return (
      <div className="overflow-x-auto rounded-xl border border-[#E9DED1] bg-[#FFFCF8]">
        <table className="w-full min-w-[760px] table-fixed text-xs">
          <tbody>
            <SkeletonRows />
          </tbody>
        </table>
      </div>
    );
  }

  if (isError && !data) {
    return (
      <ErrorState
        message={error?.message}
        onRetry={() => refetch()}
      />
    );
  }

  if (total === 0) {
    return (
      <div className="space-y-4">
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
    <section className="space-y-4">

      <TableToolbar
        params={params}
        update={update}
        total={total}
      />

      {/* Results information */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[#806F60]" aria-live="polite">
          Showing{" "}
          <span className="font-bold text-[#493326]">
            {start}–{end}
          </span>{" "}
          of{" "}
          <span className="font-bold text-[#493326]">
            {total}
          </span>{" "}
          members
          {params.q && ` for "${params.q}"`}
        </p>

        {isFetching && (
          <span
            role="status"
            className="rounded-full bg-[#E8F0E8] px-3 py-1 text-xs font-semibold text-[#527761]"
          >
            Updating...
          </span>
        )}
      </div>

      {/* Responsive members table */}
      <div
        className={`w-full overflow-x-auto rounded-xl border border-[#E9DED1] bg-[#FFFCF8] shadow-sm transition-opacity ${
          isPlaceholderData ? "opacity-60" : "opacity-100"
        }`}
      >
        <table className="w-full min-w-[760px] table-fixed divide-y divide-[#E9DED1] text-xs">

          <colgroup>
            <col className="w-[16%]" />
            <col className="w-[21%]" />
            <col className="w-[15%]" />
            <col className="w-[7%]" />
            <col className="w-[10%]" />
            <col className="w-[16%]" />
            <col className="w-[15%]" />
          </colgroup>

          {/* Table headings */}
          <thead className="bg-[#E9D8C5]">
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
                className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-[#493326]"
              >
                Email
              </th>

              <th
                scope="col"
                className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-[#493326]"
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
                className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-[#493326]"
              >
                Company
              </th>

              <th
                scope="col"
                className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wide text-[#493326]"
              >
                Location
              </th>
            </tr>
          </thead>

          {/* Member records */}
          <tbody className="divide-y divide-[#F0E8DF]">
            {users.map((user, index) => (
              <tr
                key={user.id}
                className={`transition-colors duration-200 hover:bg-[#F3E9DC] ${
                  index % 2 === 0
                    ? "bg-[#FFFCF8]"
                    : "bg-[#FAF5EF]"
                }`}
              >
                <td className="break-words px-3 py-3 font-semibold text-[#493326]">
                  {user.firstName} {user.lastName}
                </td>

                <td className="break-all px-3 py-3 text-[#746456]">
                  {user.email}
                </td>

                <td className="break-words px-3 py-3 text-[#746456]">
                  {user.phone}
                </td>

                <td className="px-3 py-3 font-medium text-[#493326]">
                  {user.age}
                </td>

                <td className="px-3 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold capitalize ${
                      user.gender === "female"
                        ? "bg-[#F3E4E2] text-[#805B58]"
                        : "bg-[#E8F0E8] text-[#527761]"
                    }`}
                  >
                    {user.gender}
                  </span>
                </td>

                <td className="break-words px-3 py-3 text-[#746456]">
                  {user.company?.name || "N/A"}
                </td>

                <td className="break-words px-3 py-3 text-[#746456]">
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
