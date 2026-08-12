import PostCardPreview from "@/components/PostCardPreview";
import { Post } from "@/types/Post";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";

import { Montserrat } from "next/font/google";
import { log } from "console";

const montserrat = Montserrat({
  // weight: "400",
  subsets: ["latin"],
});

export default async function Home() {
  const response = await fetch("http://localhost:1337/api/posts?populate=*");

  const dataResponse = await response.json();

  // const data = dataResponse.data;

  const { data }: { data: Post[] } = dataResponse;

  data.reverse();

  // console.log(data[1]);

  console.log(data);

  const sortedPosts = [...data].sort(
    (a, b) =>
      new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );

  return (
    // <div className="grid grid-cols-[70%_30%]">
    //   <main className="grid grid-cols-3 gap-10 justify-stretch bg-white p-10">
    //     {data.map((post) => (
    //       <Link key={post.id} href={`/posts/${post.slug}`}>
    //         <PostCardPreview key={post.id} post={post} />
    //       </Link>
    //     ))}
    //   </main>
    //   <Sidebar />
    //   <div />
    // </div>

    <main
      className={`grid grid-cols-4 gap-10 justify-stretch bg-white ${montserrat.className}`}
    >
      {sortedPosts.map((post) => (
        <Link key={post.id} href={`/posts/${post.slug}`}>
          <PostCardPreview key={post.id} post={post} />
        </Link>
      ))}
    </main>
  );
}
