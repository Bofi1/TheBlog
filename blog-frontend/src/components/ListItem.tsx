import { Articles, STRAPI_URL } from "@/types/Post";
import RichText from "./RichText";

type Props = {
  item: Articles;
};

export default function ListItem({ item }: Props) {
  return (
    <>
      <div className="grid xl:grid-cols-[1fr_1fr] xl:px-0 relative gap-10 px-5 ">
        <img
          className={`h-full object-cover object-center grid rounded-xl w-full xl:max-h-[540px] ${
            item.reverse && "order-2"
          } `}
          src={`${STRAPI_URL}${item.image.url}`}
          alt={item.image.alternativeText}
        />
        <div className={`text-justify relative ${item.reverse && "order-1"}`}>
          <p className="font-bold text-[#796B9F]  bg-[#796B9F]/20 rounded-full text-sm flex justify-center items-center w-fit p-2">
            {item.itemNumber < 10 ? 0 : ""}
            {item.itemNumber}
          </p>
          <div className="grid gap-2">
            <h2 className="font-bold text-black text-3xl my-4">{item.title}</h2>

            <RichText paragraphs={item.richText} />
          </div>
          <div className="absolute -bottom-[45px] right-0 w-full h-px bg-gray-300"></div>
        </div>
      </div>
    </>
  );
}
