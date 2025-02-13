"use server"
import DOMPurify from "isomorphic-dompurify";
import moment from "moment";
import Link from "next/link";
import News from "@/components/models/NewsModel";
import Loading from "@/components/Loading/Loading";

const formatDate = (date) => moment(date).format("MMM DD, YYYY, hh:mm A");

async function fetchNewsData(newsId) {
  const news = await News.query();
  const currentNews = news.find((item) => item.id === newsId);
  return { latestNews: currentNews || null, news };
}

export default async function NewsPage({ params }) {
  const { newsId } = params;
  const { latestNews, news } = await fetchNewsData(newsId);

  if (!latestNews && news.length === 0) {
    return (
      <main className="flex flex-wrap gap-6 px-5 pb-28 pt-18 xl:flex-nowrap xl:px-32">
        <Loading />
      </main>
    );
  }

  return (
    <main className="flex flex-wrap gap-6 px-5 pb-28 pt-18 xl:flex-nowrap xl:px-32">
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
      ) : (
        <div>No latest news available</div>
      )}
      <section className="h-fit min-w-[410px] max-w-[410px] flex-col rounded-md bg-white p-5">
        <h2 className="alexandria text-2xl font-bold">More News</h2>
        <ul className="divide-y-2 divide-[#E6E9EE]">
          {news.map((item, index) => (
            <Link href={`/news/${item.id}`} key={index}>
              <li className="flex gap-6 py-6">
                {/* Cover */}
                {item.thumbnail && (
                  <div className="relative min-h-full min-w-[140px] max-w-[140px]">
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
    </main>
  );
}
