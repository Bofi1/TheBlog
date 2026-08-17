import PostCardPreview from "@/components/PostCardPreview";
import { Post, STRAPI_URL } from "@/types/Post";
import Link from "next/link";

import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export default async function Home() {
  const response = await fetch(`${STRAPI_URL}/api/posts?populate=*`);

  const dataResponse = await response.json();

  const { data }: { data: Post[] } = dataResponse;

  const sortedPosts = [...data].sort(
    (a, b) =>
      new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );

  return (
    <main
      className={`grid 2xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10 justify-stretch px-5 ${montserrat.className}`}
    >
      {sortedPosts.map((post) => (
        <Link key={post.id} href={`/posts/${post.slug}`}>
          <PostCardPreview post={post} />
        </Link>
      ))}
    </main>
  );
}
