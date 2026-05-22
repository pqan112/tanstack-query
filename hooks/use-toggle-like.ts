import { QUERY_KEYS } from "@/constants/query-keys";
import { PaginatedPosts, Post, postsService } from "@/services/posts";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useToggleLike(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (liked: boolean) => postsService.toggleLike(postId, liked),
    onSuccess: (updatedPost) => {
      const applyUpdate = (p: Post) => (p.id === postId ? updatedPost : p);

      queryClient.setQueriesData<PaginatedPosts>(
        {
          queryKey: [QUERY_KEYS.POSTS, "pagination"],
        },
        (oldData) =>
          oldData && { ...oldData, data: oldData.data.map(applyUpdate) },
      );

      queryClient.setQueryData<PaginatedPosts>(
        [QUERY_KEYS.POSTS, "all"],
        (oldData) =>
          oldData && { ...oldData, data: oldData.data.map(applyUpdate) },
      );
    },
  });
}
