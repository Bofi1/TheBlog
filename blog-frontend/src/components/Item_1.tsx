import { Articles, STRAPI_URL } from "@/types/Post";
import RichText from "./RichText";

type Props = {
  item: Articles;
};

export default function Item_1({ item }: Props) {
  console.log(STRAPI_URL + item.image.url);

  return (
    <div className="grid gap-10 px-20">
      <h2 className="text-startbg-red-400 w-full text-black font-bold text-4xl">
        {item.title}
      </h2>
      <div className="w-full items-center flex flex-col">
        <img className="w-150 h-150" src={STRAPI_URL + item.image.url} alt="" />
        <p className="text-sm text-gray-400 w-full text-start">
          {item.imageDescription}
        </p>
      </div>

      <RichText paragraphs={item.richText} />
    </div>
  );
}
