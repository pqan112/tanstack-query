"use client";
import { useState, useEffect } from "react";
import { Post, postsService } from "@/services/posts";
import { PostCards } from "./PostCards";
import { SkeletonCards } from "./SkeletonCard";
import { usePostsPagination } from "@/hooks/use-posts-pagination";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";

export function PaginationPostList() {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();
  const { data, isPending, isPlaceholderData } = usePostsPagination({
    page,
  });
  const hasNextPage = data?.hasNextPage;

  useEffect(() => {
    if (!hasNextPage) return;
    queryClient.prefetchQuery({
      queryKey: [QUERY_KEYS.POSTS, "pagination", page + 1],
      queryFn: () => postsService.getByPage(page + 1),
      staleTime: 1000 * 60 * 3, // 3 minutes
    });
  }, [page, hasNextPage, queryClient]);

  if (isPending) {
    return <SkeletonCards />;
  }

  return (
    <div>
      <div
        className={`transition-opacity ${isPlaceholderData ? "opacity-50" : "opacity-100"}`}
      >
        <PostCards posts={data?.data || []} />
      </div>

      <div className="pagination">
        <button
          className="btn-ghost"
          onClick={() => {
            setPage((p) => Math.max(1, p - 1));
          }}
          disabled={page === 1}
        >
          ← Trước
        </button>
        <span className="page-indicator">Trang {page}</span>
        {isPlaceholderData && (
          <span className="fetching-badge">Đang tải...</span>
        )}
        <button
          className="btn-ghost"
          onClick={() => {
            setPage((p) => p + 1);
          }}
          disabled={!hasNextPage || isPlaceholderData}
        >
          Sau →
        </button>
      </div>
    </div>
  );
}
