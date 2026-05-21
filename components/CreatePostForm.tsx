"use client";

import { CreatePostInput } from "@/services/posts";
import { useForm } from "react-hook-form";
import { useCreatePost } from "@/hooks/use-create-post";

export function CreatePostForm() {
  const { isPending, mutate, isSuccess } = useCreatePost();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreatePostInput>();

  async function submitPost(data: CreatePostInput) {
    if (isPending) return;
    mutate({ title: data.title, body: data.body || "Nội dung mặc định" });
    reset();
  }

  return (
    <div className="form-card">
      <p className="form-card-title">Viết bài mới</p>
      <form onSubmit={handleSubmit(submitPost)}>
        <div className="form-row">
          <input
            className="form-input"
            placeholder="Tiêu đề bài viết..."
            {...register("title", { required: "Tiêu đề không được để trống" })}
          />

          <button type="submit" disabled={isPending} className="btn-primary">
            {isPending ? "Đang đăng..." : "Đăng bài"}
          </button>
        </div>
        {errors.title && <p className="form-error">{errors.title.message}</p>}
        {isSuccess && <p className="form-success">✓ Đăng bài thành công!</p>}
      </form>
    </div>
  );
}
