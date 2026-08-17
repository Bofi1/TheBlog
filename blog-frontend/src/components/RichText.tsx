import { Articles } from "@/types/Post";

type Props = {
  paragraphs: Articles["richText"];
};

export default function RichText({ paragraphs }: Props) {
  return paragraphs.map((paragraph, index) => (
    <p
      key={index}
      className="text-justify text-black md:text-xl text-[12px] mb-3"
    >
      <>
        {paragraph.children.map((child, index) => {
          if (child.type == "text") {
            if (child.bold) {
              return (
                <strong key={index} className="font-bold text-black">
                  {child.text}
                </strong>
              );
            }

            if (child.italic) {
              return (
                <em
                  key={index}
                  className="text-[#796B9F] font-bold md:text-xl text-sm"
                >
                  {child.text}
                </em>
              );
            }
          }

          return child.text;
        })}
      </>
    </p>
  ));
}
