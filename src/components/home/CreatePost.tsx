import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Gallery } from "iconsax-reactjs";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { createPost } from "../../api/posts.api";
import { getAuthErrorMessage } from "../../api/auth.api";
import { useAuthToken } from "../../hooks/useAuthToken";
import PrimaryButton from "../common/PrimaryButton";
import { createPostSchema, type CreatePostSchema } from "../../schemas/post.schema";

function CreatePost() {
  const { isAuthenticated } = useAuthToken();
  const queryClient = useQueryClient();
  const [showImageInput, setShowImageInput] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CreatePostSchema>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: "",
      content: "",
      image: "",
    },
  });

  const watchedContent = watch("content") ?? "";
  const watchedTitle = watch("title") ?? "";
  const shouldShowTitleInput = watchedContent.trim().length > 0;

  useEffect(() => {
    if (!shouldShowTitleInput) {
      setValue("title", "");
    }
  }, [setValue, shouldShowTitleInput]);

  const createPostMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      reset({
        title: "",
        content: "",
        image: "",
      });
      setShowImageInput(false);
      void queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const onSubmit = (values: CreatePostSchema) => {
    createPostMutation.mutate({
      title: values.title.trim(),
      content: values.content.trim(),
      ...(values.image?.trim() ? { image: values.image.trim() } : {}),
    });
  };

  const isPostDisabled = useMemo(() => {
    return (
      createPostMutation.isPending ||
      watchedContent.trim().length === 0 ||
      watchedTitle.trim().length === 0
    );
  }, [createPostMutation.isPending, watchedContent, watchedTitle]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <article className="rounded-xl border border-input-border bg-white p-5 dark:border-secondary-input dark:bg-input-dark">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <textarea
          {...register("content")}
          rows={4}
          placeholder="E aí, o que está rolando?"
          className="w-full resize-none border-none bg-transparent text-secondary break-all placeholder:text-secondary-dark focus:outline-none dark:text-secondary-dark dark:placeholder:text-secondary"
        />

        {errors.content?.message && (
          <p className="mt-2 text-sm text-red-500">{errors.content.message}</p>
        )}

        {shouldShowTitleInput && (
          <div className="mt-4">
            <input
              {...register("title")}
              type="text"
              placeholder="Titulo do post"
              className="w-full rounded-lg border border-input-border bg-transparent p-3 text-secondary break-all placeholder:text-secondary-dark focus:outline-none dark:border-secondary-input dark:text-secondary-dark dark:placeholder:text-secondary"
            />
            {errors.title?.message && (
              <p className="mt-2 text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>
        )}

        {showImageInput && (
          <div className="mt-4">
            <input
              {...register("image")}
              type="url"
              placeholder="URL da imagem"
              className="w-full rounded-lg border border-input-border bg-transparent p-3 text-secondary break-all placeholder:text-secondary-dark focus:outline-none dark:border-secondary-input dark:text-secondary-dark dark:placeholder:text-secondary"
            />
            {errors.image?.message && (
              <p className="mt-2 text-sm text-red-500">{errors.image.message}</p>
            )}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-input-border pt-4 dark:border-secondary-input">
          <button
            type="button"
            onClick={() => {
              setShowImageInput((previousValue) => {
                const nextValue = !previousValue;

                if (!nextValue) {
                  setValue("image", "");
                }

                return nextValue;
              });
            }}
            className="cursor-pointer rounded-lg p-2 text-primary transition-opacity hover:opacity-85"
            aria-label="Adicionar URL da imagem"
            title="Adicionar URL da imagem"
          >
            <Gallery size={28} />
          </button>

          <PrimaryButton
            type="submit"
            variant="filled"
            className="w-auto! px-8! py-2! disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isPostDisabled}
          >
            {createPostMutation.isPending ? "Postando..." : "Postar"}
          </PrimaryButton>
        </div>

        {createPostMutation.isError && (
          <p className="mt-3 text-sm text-red-500">
            {getAuthErrorMessage(createPostMutation.error)}
          </p>
        )}
      </form>
    </article>
  );
}

export default CreatePost;
