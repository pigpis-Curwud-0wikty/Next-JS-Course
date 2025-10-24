import ArticlesItems from "@/components/articles/articlesItems";
import { Articles } from "@/utils/types";

const page = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!response.ok) {
    throw new Error("Failed to fetch articles");
  }

  const articles: Articles[] = await response.json();

  return (
    <section className="container m-auto px-5">
      <ArticlesItems articles={articles} />
    </section>
  );
};

export default page;
