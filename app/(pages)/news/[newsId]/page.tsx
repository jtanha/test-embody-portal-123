"use client";

import News from "@/components/models/NewsModel";
import DOMPurify from "dompurify";
import moment from "moment";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

// Utility function to format date using moment
const formatDate = (date: string | Date): string => {
  return moment(date).format('MMM DD, YYYY, hh:mm A');
};

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [latestNews, setLatestNews] = useState(null);
  const [loading, setLoading] = useState(true);

  const params = useParams<{ newsId: string }>();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const latest = await News.query();
        const currentNews = latest.find((item) => item.id === params.newsId);
        setLatestNews(currentNews);
        setNews(latest);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="w-32">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
            <circle
              fill="#21527C"
              stroke="#21527C"
              stroke-width="15"
              r="15"
              cx="40"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="1"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.4"
              ></animate>
            </circle>
            <circle
              fill="#21527C"
              stroke="#21527C"
              stroke-width="15"
              r="15"
              cx="100"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="1"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.2"
              ></animate>
            </circle>
            <circle
              fill="#21527C"
              stroke="#21527C"
              stroke-width="15"
              r="15"
              cx="160"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="1"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="0"
              ></animate>
            </circle>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <main className="flex flex-col xl:flex-row gap-6 px-5 pb-28 pt-18 xl:px-32">
      <section className="flex-1 overflow-auto">
        {latestNews ? (
          <LatestNewsArticle news={latestNews} />
        ) : (
          <div>No latest news available</div>
        )}
      </section>
      <aside className="w-full xl:w-[410px] xl:max-w-[410px] xl:sticky xl:top-20">
        <MoreNewsSection news={news} />
      </aside>
    </main>
  );
}

const LatestNewsArticle = ({ news }) => (
  <article className="flex w-full h-fit flex-col gap-6 rounded-md bg-white p-5 pb-8">
    {/* Header */}
    <div className="flex flex-col gap-4">
      <h1 className="text-bold font-alexandria text-2xl">{news.title}</h1>
      <p className="text-sm/[150%] text-[#50739F]">
        {formatDate(news.dateTime)}
      </p>
      <p className="text-base/[130%]">By {news.author}</p>
    </div>
    {/* Cover Image */}
    {news.thumbnail && (
      <img
        src={news.thumbnail}
        alt={news.title}
        className="h-full w-full object-cover"
      />
    )}
    {/* Body */}
    <div
      dangerouslySetInnerHTML={{
        __html: DOMPurify.sanitize(news.post),
      }}
    />
  </article>
);

const MoreNewsSection = ({ news }) => (
  <section className="h-fit min-w-[410px] max-w-[410px] flex-col rounded-md bg-white p-5">
    <h2 className="alexandria text-2xl font-bold">More News</h2>
    <ul className="divide-y-2 divide-[#E6E9EE]">
      {news.map((item, index) => (
        <Link href={"/news/" + item.id} key={index}>
          <MoreNewsItem key={index} news={item} />
        </Link>
      ))}
    </ul>
  </section>
);

const MoreNewsItem = ({ news }) => (
  <li className="flex gap-6 py-6">
    {/* Cover */}
    {news.thumbnail && (
      <div className="relative min-h-full min-w-[140px] max-w-[140px]">
        <img
          src={news.thumbnail}
          alt={news.title}
          className="h-full w-full bg-gray-600 object-cover"
        />
      </div>
    )}
    {/* Detail */}
    <div className="flex flex-col gap-4">
      <h3 className="text-wrap text-base/[130%] font-medium">{news.title}</h3>
      <div className="text-wrap text-sm">
        <div
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(news.post.slice(0, 50)),
          }}
        />
        ...
      </div>
      <div className="text-sm">
        <span>{news.author}</span> -{" "}
        <span className="text-[#B4B7C1]">{formatDate(news.dateTime)}</span>
      </div>
    </div>
  </li>
);
