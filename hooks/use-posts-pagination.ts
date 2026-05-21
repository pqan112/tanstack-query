import { QUERY_KEYS } from "@/constants/query-keys";
import { postsService } from "@/services/posts";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function usePostsPagination({ page }: { page: number }) {
  return useQuery({
    queryKey: [QUERY_KEYS.POSTS, "pagination", page],
    queryFn: () => postsService.getByPage(page),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 3, // 3 minutes
  });
}
