import DOMPurify from "isomorphic-dompurify";
import moment from "moment";
import Link from "next/link";
import News from "@/components/models/NewsModel";
import Loading from "@/components/Loading/Loading";
import { customFetch } from "@/components/providers/customFetch";

// Force dynamic rendering - no static generation
export const dynamic = 'force-dynamic';
export const revalidate = 0;

const formatDate = (date) => moment(date).format("MMM DD, YYYY, hh:mm A");

async function fetchNewsData() {
  try {
    const latest = await News.queryLatest();
    const allNews = await News.query();
    return { latestNews: latest[0] || null, news: allNews || [] };
  } catch (error) {
    console.error("Error fetching news:", error);
    return { latestNews: null, news: [] };
  }
}

export default async function NewsPage() {
  const { latestNews, news } = await fetchNewsData();

  // Fetch API news with error handling
  let apiNews = [];
  try {
    const response = await customFetch("/news");
    apiNews = response?.data?.news || [];
  } catch (error) {
    console.error("Failed to fetch API news:", error);
    // Continue rendering with local news only
  }

  if (!latestNews && news.length === 0 && apiNews.length === 0) {
    return (
      <main className="flex flex-wrap gap-6 px-5 pb-28 pt-18 xl:flex-nowrap xl:px-32">
        <Loading />
      </main>
    );
  }

  return (
    <main className="flex flex-col gap-8 px-5 pb-28 pt-18 xl:px-32">


      {/* API News Section */}
      {apiNews.length > 0 && (
        <section className="rounded-md bg-white p-5">
          <h2 className="alexandria mb-6 text-2xl font-bold">Embody News</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {apiNews.map((item, index) => (
              <article key={index} className="flex flex-col gap-4 rounded-lg border p-4">
                <Link href={`/news/${item.id}?embody=true`} className="flex flex-col gap-4">
                  {item.thumbnail && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-48 w-full rounded-lg object-cover"
                    />
                  )}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <div
                      className="text-sm text-gray-600"
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(item.post?.slice(0, 100) || ''),
                      }}
                    />
                    <div className="mt-2 text-sm text-gray-500">
                      <span>{item.author}</span> -{" "}
                      <span>{formatDate(item.dateTime)}</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}


      {/* Latest News Section */}
      {(latestNews || news.length > 0) && (
        <section className="flex flex-wrap gap-6 xl:flex-nowrap">
          {latestNews ? (
            <article className="flex h-fit w-full flex-col gap-6 rounded-md bg-white p-5 pb-8">
              {/* Header */}
              <div className="flex flex-col gap-4">
                <h1 className="text-bold font-alexandria text-2xl">
                  {latestNews.title}
                </h1>
                <p className="text-sm/[150%] text-[#50739F]">
                  {formatDate(latestNews.dateTime)}
                </p>
                <p className="text-base/[130%]">By {latestNews.author}</p>
              </div>
              {/* Cover Image */}
              {latestNews.thumbnail && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={latestNews.thumbnail}
                  alt={latestNews.title}
                  className="h-full w-full object-cover"
                />
              )}
              {/* Body */}
              <div className="tinymce"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(latestNews.post),
                }}
              />
            </article>
          ) : null}
          {news.length > 0 && (
            <section className="h-fit min-w-[410px] max-w-[410px] flex-col rounded-md bg-white p-5">
              <h2 className="alexandria text-2xl font-bold">More News</h2>
              <ul className="divide-y-2 divide-[#E6E9EE]">
                {news.map((item, index) => (
                  <Link href={`/news/${item.id}`} key={index}>
                    <li className="flex gap-6 py-6">
                      {/* Cover */}
                      {item.thumbnail && (
                        <div className="relative min-h-full min-w-[140px] max-w-[140px]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="h-full w-full bg-gray-600 object-cover"
                          />
                        </div>
                      )}
                      {/* Detail */}
                      <div className="flex flex-col gap-4">
                        <h3 className="text-wrap text-base/[130%] font-medium">
                          {item.title}
                        </h3>
                        <div className="text-wrap text-sm">
                          <div
                            dangerouslySetInnerHTML={{
                              __html: DOMPurify.sanitize(item.post.slice(0, 50)),
                            }}
                          />
                          ...
                        </div>
                        <div className="text-sm">
                          <span>{item.author}</span> -{" "}
                          <span className="text-[#B4B7C1]">
                            {formatDate(item.dateTime)}
                          </span>
                        </div>
                      </div>
                    </li>
                  </Link>
                ))}
              </ul>
            </section>
          )}
        </section>
      )}
    </main>
  );
}
