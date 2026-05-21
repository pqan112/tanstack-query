import { QUERY_KEYS } from "@/constants/query-keys";
import { type CreatePostInput, postsService } from "@/services/posts";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePostInput) => postsService.create(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.POSTS] });
      console.log("Tạo thành công, ID mới là:", data.id);
    },
    onError: (error) => {
      console.error("Lỗi khi tạo bài viết:", error.message);
    },
  });
}
