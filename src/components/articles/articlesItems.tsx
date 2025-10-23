import Link from "next/link";
import { Articles } from "@/utils/types";

interface ArticlesItemsProps {
  articles: Articles[];
}

const ArticlesItems = ({ articles }: ArticlesItemsProps) => {
  return (
    <div className="flex items-center justify-center flex-wrap gap-7">
      {articles.map((article) => (
        <div
          key={article.id}
          className="p-5 rounded-lg my-1 shadow-lg border-2 border-gray-400 hover:bg-slate-200 w-full md:w-2/5 lg:w-1/4"
        >
          <h2 className="text-xl font-bold text-gray-900 line-clamp-1">{article.title}</h2>
          <p className="my-2 text-xl text-gray-700 p-1 line-clamp-1">
            {article.body}
          </p>
          <Link
            href={`/articles/${article.id}`}
            className="text-xl bg-purple-700 hover:bg-purple-800 w-full block text-center p-1 text-white text-white px-3 py-1 rounded-lg hover:bg-purple-700 rounded-lg"
          >
            Read More
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ArticlesItems;
