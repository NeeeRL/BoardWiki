export type Game = {
  slug: string;
  title: string;
  summary: string;
  image?: {
    src: string;
    alt: string;
  };
  repositoryUrl: string;
};
