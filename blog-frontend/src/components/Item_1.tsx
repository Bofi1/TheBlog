import { Articles, STRAPI_URL } from "@/types/Post";
import RichText from "./RichText";

type Props = {
  item: Articles;
};

export default function Item_1({ item }: Props) {
  return (
    <div className="grid gap-10 xl:px-20 px-10">
      <h2 className="text-startbg-red-400 w-full text-black font-bold md:text-4xl text-xl">
        {item.title}
      </h2>
      <div className="w-full items-center flex flex-col">
        <img className="" src={STRAPI_URL + item.image.url} alt="" />
        <p className="md:text-sm text-[8px] text-gray-400 w-full text-start">
          {item.imageDescription}
        </p>
      </div>

      <RichText paragraphs={item.richText} />
    </div>
  );
}
