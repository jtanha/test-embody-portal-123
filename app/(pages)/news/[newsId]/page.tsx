"use server"
import DOMPurify from "isomorphic-dompurify";
import moment from "moment";
import News from "@/components/models/NewsModel";
import Loading from "@/components/Loading/Loading";
import { customFetch } from "@/components/providers/customFetch";

const formatDate = (date) => moment(date).format("MMM DD, YYYY, hh:mm A");

async function fetchNewsData(newsId, isEmbody = false) {
  if (isEmbody) {
    try {
      const response = await customFetch(`/news/${newsId}`);
      console.log("API Response:", response);
      if (response?.data?.news) {
        return response.data.news;
      }
      throw new Error('News not found');
    } catch (error) {
      console.error("Error fetching embody news:", error);
      return null;
    }
  }

  const news = await News.query();
  return news.find((item) => item.id === newsId) || null;
}

export default async function NewsPage({ params, searchParams }) {
  const { newsId } = params;
  const isEmbody = searchParams?.embody === 'true';
  const news = await fetchNewsData(newsId, isEmbody);

  console.log("News Data:", news);

  if (!news) {
    return (
      <main className="flex flex-wrap gap-6 px-5 pb-28 pt-18 xl:flex-nowrap xl:px-32">
        <Loading />
      </main>
    );
  }

  return (
    <main className="flex flex-wrap gap-6 px-5 pb-28 pt-18 xl:flex-nowrap xl:px-32">
      <article className="flex h-fit w-full flex-col gap-6 rounded-md bg-white p-5 pb-8">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <h1 className="text-bold font-alexandria text-2xl">
            {news.title}
          </h1>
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
        <div className="tinymce"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(news.post),
          }}
        />
      </article>
    </main>
  );
}
