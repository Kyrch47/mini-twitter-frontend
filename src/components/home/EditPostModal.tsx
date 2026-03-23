import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CloseCircle } from "iconsax-reactjs";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { getAuthErrorMessage } from "../../api/auth.api";
import { deletePost, type Post, updatePost } from "../../api/posts.api";
import { createPostSchema, type CreatePostSchema } from "../../schemas/post.schema";
import PrimaryButton from "../common/PrimaryButton";

interface EditPostModalProps {
  post: Post;
  onClose: () => void;
}

function getPostFormValues(post: Post): CreatePostSchema {
  return {
    title: post.title ?? "",
    content: post.content ?? post.description ?? "",
    image: post.imageUrl ?? post.image ?? "",
  };
}

function EditPostModal({ post, onClose }: EditPostModalProps) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePostSchema>({
    resolver: zodResolver(createPostSchema),
    mode: "onChange",
    defaultValues: getPostFormValues(post),
  });

  useEffect(() => {
    reset(getPostFormValues(post));
  }, [post, reset]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const updatePostMutation = useMutation({
    mutationFn: (values: CreatePostSchema) =>
      updatePost(post.id, {
        title: values.title.trim(),
        content: values.content.trim(),
        ...(values.image?.trim() ? { image: values.image.trim() } : { image: "" }),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
      onClose();
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: () => deletePost(post.id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
      onClose();
    },
  });

  const onSubmit = (values: CreatePostSchema) => {
    updatePostMutation.mutate(values);
  };

  const handleDelete = () => {
    deletePostMutation.mutate();
  };

  const isPending = updatePostMutation.isPending || deletePostMutation.isPending;
  const mutationError = updatePostMutation.error ?? deletePostMutation.error;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-[2px]"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <article className="w-full max-w-220 rounded-xl border border-input-border bg-white p-5 dark:border-secondary-input dark:bg-input-dark">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-secondary dark:text-primary-dark">
            Editar post
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full p-1 text-secondary transition-opacity hover:opacity-80 dark:text-secondary-dark"
            aria-label="Fechar modal de edição"
            title="Fechar"
          >
            <CloseCircle size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor={`edit-title-${post.id}`}
                className="mb-2 block text-sm text-secondary dark:text-secondary-dark"
              >
                Titulo
              </label>
              <input
                id={`edit-title-${post.id}`}
                type="text"
                {...register("title")}
                className="w-full rounded-lg border border-input-border bg-transparent p-3 text-secondary break-all placeholder:text-secondary-dark focus:outline-none dark:border-secondary-input dark:text-secondary-dark dark:placeholder:text-secondary"
              />
              {errors.title?.message && (
                <p className="mt-2 text-sm text-red-500">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`edit-content-${post.id}`}
                className="mb-2 block text-sm text-secondary dark:text-secondary-dark"
              >
                Conteudo
              </label>
              <textarea
                id={`edit-content-${post.id}`}
                rows={4}
                {...register("content")}
                className="w-full resize-none rounded-lg border border-input-border bg-transparent p-3 text-secondary break-all placeholder:text-secondary-dark focus:outline-none dark:border-secondary-input dark:text-secondary-dark dark:placeholder:text-secondary"
              />
              {errors.content?.message && (
                <p className="mt-2 text-sm text-red-500">{errors.content.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`edit-image-${post.id}`}
                className="mb-2 block text-sm text-secondary dark:text-secondary-dark"
              >
                URL da imagem
              </label>
              <input
                id={`edit-image-${post.id}`}
                type="url"
                {...register("image")}
                className="w-full rounded-lg border border-input-border bg-transparent p-3 text-secondary break-all placeholder:text-secondary-dark focus:outline-none dark:border-secondary-input dark:text-secondary-dark dark:placeholder:text-secondary"
              />
              {errors.image?.message && (
                <p className="mt-2 text-sm text-red-500">{errors.image.message}</p>
              )}
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-3 border-t border-input-border pt-4 dark:border-secondary-input">
            <PrimaryButton
              type="button"
              variant="bordered"
              onClick={handleDelete}
              disabled={isPending}
              className="w-auto! px-8! py-2! border-red-500! text-red-500! hover:bg-red-500/20! disabled:cursor-not-allowed disabled:opacity-60"
            >
              {deletePostMutation.isPending ? "Apagando..." : "Apagar"}
            </PrimaryButton>

            <PrimaryButton
              type="submit"
              variant="filled"
              disabled={isPending}
              className="w-auto! px-8! py-2! disabled:cursor-not-allowed disabled:opacity-60"
            >
              {updatePostMutation.isPending ? "Salvando..." : "Salvar"}
            </PrimaryButton>
          </div>

          {mutationError && (
            <p className="mt-3 text-sm text-red-500">
              {getAuthErrorMessage(mutationError)}
            </p>
          )}
        </form>
      </article>
    </div>
  );
}

export default EditPostModal;
