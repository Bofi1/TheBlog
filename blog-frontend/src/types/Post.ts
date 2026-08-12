export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export type Post = {
  id: number;
  title: string;
  excerpt: string;
  slug: string;
  content: any[];
  coverImage: {
    url: string;
    formats: {
      small: {
        url: string;
      };
    };
  };
  publishedDate: string;
  subtitle: string;
  lecture_time: number;
};

export type Articles = {
  imageDescription: string;
  reverse: boolean;
  itemNumber: number;
  title: string;
  id: number;
  heading: string;
  __component: string;
  image: {
    url: string;
    alternativeText: string;
  };
  richText: {
    type: string;
    children: [
      {
        type: string;
        text: string;
        bold: boolean;
        italic: boolean;
      }
    ];
  }[];
};
