import type { Ref } from 'react';
import type { PostPreview } from '@/features/posts/model/post.types';

export type PostGridProps = {
  posts: readonly PostPreview[];
  ref: Ref<HTMLOListElement>;
  onNavigate: (index: number) => void;
};
