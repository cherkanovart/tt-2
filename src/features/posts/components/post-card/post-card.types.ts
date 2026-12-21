import type { PostPreview } from '@/features/posts/model/post.types';

export type PostCardProps = {
  post: PostPreview;
  className?: string;
  onNavigate: () => void;
};
