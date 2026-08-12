type Props = {
  params: Promise<{
    slug: string;
  }>;
};

import { Articles } from "@/types/Post";
import ArticleHero from "@/components/ArticleHero";
import ListItem from "@/components/ListItem";
import Item_1 from "@/components/Item_1";

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  const response = await fetch(
    `http://localhost:1337/api/posts?filters[slug][$eq]=${slug}&populate[coverImage][populate]=*&populate[content][populate]=*`
  );

  const dataResponse = response.json();

  const { data } = await dataResponse;

  const post = data[0];
  const postContent = post.content;

  console.log(postContent);

  //   console.log(postItem);

  //   console.log(postContent);
  //   console.log(
  //     `http://localhost:1337/api/posts?filters[slug][$eq]=${slug}&populate[coverImage][populate]=*&populate[content][populate]=*`
  //   );

  return (
    <div className=" flex flex-col items-center gap-20">
      <ArticleHero post={post} />

      <div className="grid gap-40">
        {postContent.map((item: Articles) => {
          switch (item.__component) {
            case "list-item.list-item":
              return <ListItem key={item.id} item={item} />;

            case "item-1.item-1":
              return <Item_1 key={item.id} item={item} />;

            default:
              return (
                <div className="text-black" key={1}>
                  error
                </div>
              );
          }
        })}
      </div>
    </div>
  );
}
