import { sanityFetch } from "@/sanity/lib/live";
import { ARTICLES_QUERY } from "@/sanity/lib/queries";

export default async function Home() {
  const { data: articles } = await sanityFetch({ query: ARTICLES_QUERY });

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col gap-8 py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Rewired
        </h1>
        {articles.length === 0 ? (
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            No articles yet. Publish one in the Sanity Studio at{" "}
            <a
              href="http://localhost:3333"
              className="font-medium underline underline-offset-4"
            >
              localhost:3333
            </a>{" "}
            and watch this page update live.
          </p>
        ) : (
          <ul className="flex flex-col gap-6">
            {articles.map((article) => (
              <li key={article._id}>
                <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
                  {article.title}
                </h2>
                {article.publishedAt && (
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {new Date(article.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                )}
                {article.excerpt && (
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {article.excerpt}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
