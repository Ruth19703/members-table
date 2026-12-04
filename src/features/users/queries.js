
import {
  useQuery,
  keepPreviousData,
  useQueryClient,
} from "@tanstack/react-query";

import { fetchUsers } from "../../api/users";

export const userKeys = {
  all: ["users"],
  lists: () => [...userKeys.all, "list"],
  list: (params) => [...userKeys.lists(), params],
};

export function useUsers(params) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => fetchUsers(params),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  });

  const nextPage = params.page + 1;

  const totalPages = query.data
    ? Math.ceil(query.data.total / params.pageSize)
    : 0;

  if (
    query.data &&
    nextPage <= totalPages &&
    !query.isPlaceholderData
  ) {
    queryClient.prefetchQuery({
      queryKey: userKeys.list({
        ...params,
        page: nextPage,
      }),
      queryFn: () =>
        fetchUsers({
          ...params,
          page: nextPage,
        }),
      staleTime: 1000 * 60 * 5,
    });
  }

  return query;
}
