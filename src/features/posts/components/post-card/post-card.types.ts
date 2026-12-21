export type PostPreview = {
  id: number;
  title: string;
  excerpt: string;
};

export type PostCardProps = {
  post: PostPreview;
  className?: string;
};
