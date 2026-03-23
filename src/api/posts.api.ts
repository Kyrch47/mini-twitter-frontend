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

export type CreatePostPayload = {
  title: string;
  content: string;
  image?: string;
};

export type UpdatePostPayload = {
  title: string;
  content: string;
  image?: string;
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

export async function createPost(payload: CreatePostPayload) {
  const { data } = await api.post("/posts/", payload);
  return data;
}

export async function updatePost(postId: number, payload: UpdatePostPayload) {
  const { data } = await api.put(`/posts/${postId}`, payload);
  return data;
}

export async function deletePost(postId: number) {
  const { data } = await api.delete(`/posts/${postId}`);
  return data;
}

export async function togglePostLike(postId: number) {
  const { data } = await api.post(`/posts/${postId}/like`);
  return data;
}
