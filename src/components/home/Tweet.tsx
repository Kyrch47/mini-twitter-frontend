import { Edit2, Heart } from "iconsax-reactjs";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { togglePostLike, type Post } from "../../api/posts.api";
import { toUserHandle } from "../../utils/userHandle";

interface TweetProps {
  post: Post;
  isOwner: boolean;
  onEdit?: (post: Post) => void;
}

function formatPostDate(value?: string) {
  if (!value) {
    return "";
  }

  const normalizedValue = value.includes(" ") ? value.replace(" ", "T") : value;
  const parsedDate = new Date(normalizedValue);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("pt-BR").format(parsedDate);
}

function Tweet({ post, isOwner, onEdit }: TweetProps) {
  const queryClient = useQueryClient();
  const [isOptimisticLiked, setIsOptimisticLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount ?? 0);
  const [isLikeFeedbackActive, setIsLikeFeedbackActive] = useState(false);
  const animationTimeoutRef = useRef<number | null>(null);

  const author = post.author ?? post.user;
  const authorName = post.authorName ?? author?.name ?? "Usuario";
  const authorHandle = toUserHandle(authorName) ?? "@usuario";
  const createdAt = formatPostDate(post.createdAt ?? post.created_at);
  const title = post.title?.trim();
  const body = post.content ?? post.description ?? "";
  const imageUrl = post.imageUrl ?? post.image;
  const hasLikes = likesCount >= 1;

  useEffect(() => {
    setLikesCount(post.likesCount ?? 0);
  }, [post.likesCount]);

  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current !== null) {
        window.clearTimeout(animationTimeoutRef.current);
      }
    };
  }, []);

  const likeMutation = useMutation({
    mutationFn: () => togglePostLike(post.id),
    onMutate: () => {
      const previousState = {
        isOptimisticLiked,
        likesCount,
      };

      const nextLiked = !isOptimisticLiked;
      setIsOptimisticLiked(nextLiked);
      setLikesCount((currentCount) =>
        Math.max(0, currentCount + (nextLiked ? 1 : -1)),
      );

      if (animationTimeoutRef.current !== null) {
        window.clearTimeout(animationTimeoutRef.current);
      }

      setIsLikeFeedbackActive(true);
      animationTimeoutRef.current = window.setTimeout(() => {
        setIsLikeFeedbackActive(false);
      }, 1000);

      return previousState;
    },
    onError: (_error, _variables, context) => {
      if (!context) {
        return;
      }

      setIsOptimisticLiked(context.isOptimisticLiked);
      setLikesCount(context.likesCount);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return (
    <article className="rounded-xl border border-input-border bg-white dark:border-secondary-input dark:bg-input-dark p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
          <p className="inline-flex items-center gap-1">
            <span className="font-bold text-secondary dark:text-primary-dark">
              {authorName}
            </span>
            <span className="text-secondary-dark dark:text-secondary text-sm">
              {authorHandle}
            </span>
          </p>
          {createdAt && (
            <p className="text-secondary-dark dark:text-secondary text-sm">
              · {createdAt}
            </p>
          )}
        </div>

        {isOwner && (
          <button
            type="button"
            onClick={() => onEdit?.(post)}
            className="rounded-full p-2 text-primary bg-input-border/70 dark:bg-secondary/20 dark:text-secondary-dark transition-opacity hover:opacity-80 cursor-pointer"
            aria-label="Editar post"
            title="Editar post"
          >
            <Edit2 size={20} />
          </button>
        )}
      </div>

      {title && (
        <h3 className="mt-4 text-lg font-bold text-secondary dark:text-primary-dark wrap-break-word">
          {title}
        </h3>
      )}

      {body && (
        <p className="mt-4 text-secondary dark:text-secondary-dark wrap-break-word">
          {body}
        </p>
      )}

      {imageUrl && (
        <div className="mt-6 overflow-hidden rounded-2xl bg-[#002b5e]">
          <img
            src={imageUrl}
            alt={title ?? "Imagem do post"}
            className="h-85 w-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      <div className="mt-6 flex items-center gap-2">
        <button
          type="button"
          onClick={() => likeMutation.mutate()}
          disabled={likeMutation.isPending}
          className={`cursor-pointer rounded-full transition-all duration-200 ${
            isLikeFeedbackActive ? "scale-110" : "scale-100"
          } ${likeMutation.isPending ? "opacity-70" : "opacity-100"}`}
          aria-label={isOptimisticLiked ? "Remover curtida" : "Curtir post"}
          title={isOptimisticLiked ? "Remover curtida" : "Curtir post"}
        >
          <Heart
            size={30}
            variant={isLikeFeedbackActive ? "Bold" : "Outline"}
            color="#EF5B5B"
          />
        </button>

        {hasLikes && (
          <p className="text-secondary-dark dark:text-secondary text-sm">
            {likesCount} {likesCount === 1 ? "curtida" : "curtidas"}
          </p>
        )}
      </div>
    </article>
  );
}

export default Tweet;
