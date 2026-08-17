import { Post } from "@/types/Post";

type Props = {
  post: Post;
};

import { STRAPI_URL } from "@/types/Post";
import { MdOutlineCalendarToday } from "react-icons/md";
import { MdAccessTime } from "react-icons/md";
import { MdBookmarkBorder } from "react-icons/md";

export function formatDate(date: string) {
  const d = new Date(date);

  const day = d.getDate();
  const month = new Intl.DateTimeFormat("es-MX", {
    month: "long",
  }).format(d);
  const year = d.getFullYear();

  return `${day} ${month} ${year}`;
}

export default function ArticleHero({ post }: Props) {
  return (
    <div className="w-full ">
      <img
        className="w-full min-h-[210px] max-h-[500px] object-cover object-top lg:rounded-xl"
        src={`${STRAPI_URL}${post.coverImage.url}`}
        alt=""
      />
      <div className="mx-5 xl:mx-0">
        <div className="xl:px-25  w-full border-b border-gray-300 xl:pb-20 pb-10">
          <div className="mt-10 max-w-3xl flex flex-col gap-7">
            <h1 className="font-serif lg:text-6xl text-3xl font-bold leading-tight text-zinc-900">
              {post.title}
            </h1>

            <p className="max-w-3xl lg:text-2xl text-sm leading-relaxed text-zinc-600">
              {post.subtitle}
            </p>

            <div className="flex gap-7 lg:gap-10 ">
              <div className="flex gap-2 lg:gap-5 items-center">
                <MdOutlineCalendarToday
                  className="text-xl lg:text-2xl"
                  color="#52525c"
                />
                <p className="text-[#52525c] text-[13px] lg:text-md">
                  {formatDate(post.publishedDate)}
                </p>
              </div>
              <div className="flex gap-2 lg:gap-5 items-center">
                <MdAccessTime className="text-xl lg:text-2xl" color="#52525c" />
                <p className="text-[#52525c] text-[13px] lg:text-md">
                  {post.lecture_time} min
                </p>
              </div>
              <div className="flex gap-2 lg:gap-5 items-center">
                <MdBookmarkBorder
                  className="text-xl lg:text-2xl"
                  color="#52525c"
                />
                <p className="text-[#52525c] text-[13px] lg:text-md">Guardar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
