import { Post, STRAPI_URL } from "@/types/Post";

type postCardProps = {
  post: Post;
};

export default async function PostCardPreview({ post }: postCardProps) {
  const imageUrl = `${STRAPI_URL}${post.coverImage.url}`;

  return (
    <article className="h-full  border-gray-300 rounded-xl shadow-xl text-black hover:scale-95 transition-all duration-300 ease-in-out">
      <img src={imageUrl} className="w-full h-50 object-cover rounded-t-xl" />
      <div className="p-5 flex flex-col gap-2">
        <p className="text-sm text-gray-400">{post.publishedDate}</p>
        <h1 className="font-bold text-xl mb-2">{post.title}</h1>
        <p className="text-gray-500">{post.excerpt}</p>
      </div>
    </article>

    // <article className="h-full  border-gray-300 rounded-xl shadow-xl text-black  transition-all duration-300 ease-in-out bg-white">
    //   {/* <img src={imageUrl} className="w-full h-50 object-cover rounded-t-xl" /> */}
    //   <div className="p-5">
    //     <h1 className="font-bold text-xl mb-3">{post.title}</h1>
    //     <p>{post.excerpt}</p>
    //   </div>
    // </article>
  );
}
