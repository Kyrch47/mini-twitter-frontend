import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { getPosts, type Post } from "../api/posts.api";
import { useAuthToken } from "../hooks/useAuthToken";
import { useDebounce } from "../hooks/useDebounce";
import { toUserHandle } from "../utils/userHandle";
import CreatePost from "../components/home/CreatePost";
import Logo from "../components/common/Logo";
import EditPostModal from "../components/home/EditPostModal";
import Header from "../components/home/Header";
import Pagination from "../components/home/Pagination";
import Tweet from "../components/home/Tweet";

function parsePageParam(value: string | null) {
  const numericPage = Number(value ?? "1");

  if (!Number.isInteger(numericPage) || numericPage < 1) {
    return 1;
  }

  return numericPage;
}

function Home() {
  const {
    isAuthenticated,
    user: authUser,
  } = useAuthToken();
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parsePageParam(searchParams.get("page"));
  const search = (searchParams.get("search") ?? "").trim();
  const hasPageParam = searchParams.has("page");

  const [searchInput, setSearchInput] = useState(search);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const debouncedSearch = useDebounce(searchInput, 500);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    if (hasPageParam) {
      return;
    }

    setSearchParams(
      (previousParams) => {
        const nextParams = new URLSearchParams(previousParams);
        nextParams.set("page", "1");
        return nextParams;
      },
      { replace: true },
    );
  }, [hasPageParam, setSearchParams]);

  useEffect(() => {
    if (debouncedSearch === search) {
      return;
    }

    setSearchParams(
      (previousParams) => {
        const nextParams = new URLSearchParams(previousParams);
        const normalizedSearch = debouncedSearch.trim();

        nextParams.set("page", "1");

        if (normalizedSearch) {
          nextParams.set("search", normalizedSearch);
        } else {
          nextParams.delete("search");
        }

        return nextParams;
      },
      { replace: true },
    );
  }, [debouncedSearch, search, setSearchParams]);

  const postsQuery = useQuery({
    queryKey: ["posts", page, search],
    queryFn: () =>
      getPosts({
        page,
        search: search || undefined,
      }),
    placeholderData: keepPreviousData,
  });

  const posts = postsQuery.data?.posts ?? [];
  const total = postsQuery.data?.total ?? 0;
  const limit = postsQuery.data?.limit ?? 10;
  const currentUserHandle = useMemo(
    () => toUserHandle(authUser.name),
    [authUser.name],
  );

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage === page) {
      return;
    }

    setSearchParams((previousParams) => {
      const nextParams = new URLSearchParams(previousParams);
      nextParams.set("page", String(nextPage));

      if (search) {
        nextParams.set("search", search);
      } else {
        nextParams.delete("search");
      }

      return nextParams;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isPostOwner = (post: Post) => {
    const postOwnerId =
      post.authorId ?? post.userId ?? post.author?.id ?? post.user?.id ?? null;

    if (authUser.id && postOwnerId) {
      return authUser.id === postOwnerId;
    }

    const postOwnerName =
      post.authorName ?? post.author?.name ?? post.user?.name ?? null;

    if (!currentUserHandle || !postOwnerName) {
      return false;
    }

    return toUserHandle(postOwnerName) === currentUserHandle;
  };

  return (
    <div className="flex min-h-screen w-full flex-col text-white">
      <Header searchValue={searchInput} onSearchChange={setSearchInput} />

      <main className="mx-auto w-full max-w-220 flex-1 px-4 pt-6 sm:px-6 lg:px-8">
        {isAuthenticated && <CreatePost />}

        {postsQuery.isLoading && (
          <p className="mt-6 text-secondary dark:text-secondary-dark">
            Carregando posts...
          </p>
        )}

        {postsQuery.isError && (
          <p className="text-red-500">Nao foi possivel carregar os posts.</p>
        )}

        {!postsQuery.isLoading && !postsQuery.isError && posts.length === 0 && (
          <p className="text-secondary dark:text-secondary-dark">
            Nenhum post encontrado para essa busca.
          </p>
        )}

        <div className="mt-6 flex flex-col gap-6">
          {posts.map((post) => (
            <Tweet
              key={post.id}
              post={post}
              isOwner={isPostOwner(post)}
              onEdit={setEditingPost}
            />
          ))}
        </div>

        {postsQuery.isFetching && !postsQuery.isLoading && (
          <p className="mt-4 text-center text-sm text-secondary dark:text-secondary-dark">
            Atualizando...
          </p>
        )}

        <Pagination
          currentPage={page}
          total={total}
          limit={limit}
          onPageChange={handlePageChange}
        />
      </main>

      {editingPost && (
        <EditPostModal post={editingPost} onClose={() => setEditingPost(null)} />
      )}

      <footer className="w-full bg-primary-dark py-6 dark:border-input-dark dark:bg-bg-gradient-start">
        <div className="flex h-full w-full items-center gap-4 px-6 sm:px-12">
          <Link
            to="/"
            className="h-4 flex-1 justify-start hidden sm:block"
          >
            <Logo />
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default Home;
