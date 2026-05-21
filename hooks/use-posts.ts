import { QUERY_KEYS } from "@/constants/query-keys";
import { postsService } from "@/services/posts";
import { useQuery } from "@tanstack/react-query";

export function usePosts() {
  return useQuery({
    queryKey: [QUERY_KEYS.POSTS, "all"],
    queryFn: () => postsService.getAll(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
