import api from "./api";

type PostAuthor = {
  id?: number;
  name?: string;
  email?: string;
};

export type Post = {
  id: number;
  authorId?: number;
  authorName?: string;
  userId?: number;
  title?: string;
  content?: string;
  description?: string;
  imageUrl?: string;
  image?: string;
  likesCount?: number;
  createdAt?: string;
  created_at?: string;
  user?: PostAuthor;
  author?: PostAuthor;
};

export type GetPostsResponse = {
  posts: Post[];
  total: number;
  page: number;
  limit: number;
};

type GetPostsParams = {
  page: number;
  search?: string;
};

export async function getPosts({ page, search }: GetPostsParams) {
  const { data } = await api.get<GetPostsResponse>("/posts/", {
    params: {
      page,
      ...(search ? { search } : {}),
    },
  });

  return data;
}
