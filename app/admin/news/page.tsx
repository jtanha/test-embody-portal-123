"use client";

import CourseCard from "@/components/CourseCard";
import SearchIcon from "@/components/icons/SearchIcon";
import News from "@/components/models/NewsModel";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NewsPage() {
  const [news, setNews] = useState<News[] | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage] = useState<number>(8); // Set the number of items per page

  useEffect(() => {
    async function fetchNews() {
      const newsData = await News.query();
      setNews(newsData);
    }
    fetchNews();
  }, []);

  // Filter news based on search query
  const filteredNews = news?.filter((newsItem) =>
    newsItem.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate the news to be displayed for the current page
  const indexOfLastNews = currentPage * itemsPerPage;
  const indexOfFirstNews = indexOfLastNews - itemsPerPage;
  const currentNews = filteredNews?.slice(indexOfFirstNews, indexOfLastNews);

  // Calculate total pages
  const totalPages = Math.ceil((filteredNews?.length || 0) / itemsPerPage);

  // Handle page change
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="flex h-screen flex-col gap-6 px-10 pt-18">
      <div className="flex justify-between">
        <Header />
        <SearchAndPagination
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          currentPage={currentPage}
          totalPages={totalPages}
          handlePreviousPage={handlePreviousPage}
          handleNextPage={handleNextPage}
        />
      </div>
      <NewsList news={currentNews} />
    </div>
  );
}

// Header Component
const Header = () => (
  <div className="flex flex-wrap justify-between sm:flex-nowrap">
    <div className="flex gap-8">
      <h2 className="text-[2rem] font-bold">News</h2>
      <Link href="/admin/news/new">
        <button className="flex items-center gap-2 rounded-lg border border-sea p-2.5 pe-8">
          <NewIcon />
          <span className="uppercase text-sea">New News</span>
        </button>
      </Link>
    </div>
  </div>
);

// Search and Pagination Component
const SearchAndPagination = ({
  searchQuery,
  setSearchQuery,
  currentPage,
  totalPages,
  handlePreviousPage,
  handleNextPage,
}: {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentPage: number;
  totalPages: number;
  handlePreviousPage: () => void;
  handleNextPage: () => void;
}) => (
  <div className="mt-5 flex items-center gap-16 sm:mt-0">
    <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white p-2">
      <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
      <input
        type="text"
        placeholder="Search"
        className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      handlePreviousPage={handlePreviousPage}
      handleNextPage={handleNextPage}
    />
  </div>
);

// Pagination Component
const Pagination = ({
  currentPage,
  totalPages,
  handlePreviousPage,
  handleNextPage,
}: {
  currentPage: number;
  totalPages: number;
  handlePreviousPage: () => void;
  handleNextPage: () => void;
}) => (
  <div className="flex gap-3">
    <PaginationButton direction="left" onClick={handlePreviousPage} />
    <span className="self-center text-sm text-gray-600">
      {currentPage} of {totalPages}
    </span>
    <PaginationButton direction="right" onClick={handleNextPage} />
  </div>
);

// Pagination Button Component
const PaginationButton = ({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) => (
  <button
    className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]"
    onClick={onClick}
    disabled={
      direction === "left" &&
      onClick.name === "handlePreviousPage" &&
      onClick.name === "handleNextPage"
    }
  >
    {direction === "left" ? (
      <ArrowLeft2 size={12} />
    ) : (
      <ArrowRight2 size={12} />
    )}
  </button>
);

// New Icon Component (SVG for "New News" button)
const NewIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    className="fill-none stroke-sea"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9.99996 4.79175V15.2084M15.2083 10.0001H4.79163"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// News List Component
const NewsList = ({ news }: { news: News[] | null }) => (
  <ul className="grid grid-cols-[repeat(auto-fill,minmax(264px,1fr))] gap-4 overflow-y-auto">
    {news?.length ? (
      news.map((newsItem) => <NewsItem key={newsItem.id} newsItem={newsItem} />)
    ) : (
      <li>No news available</li>
    )}
  </ul>
);

// News Item Component
const NewsItem = ({ newsItem }: { newsItem: News }) => (
  <CourseCard as="li" className="" link={`/admin/news/edit/${newsItem.id}`}>
    <CourseCard.Cover cover={newsItem.thumbnail} alt="xray" />
    <CourseCard.Title className="text-sm">{newsItem.title}</CourseCard.Title>
    <Link href={`/admin/news/edit/${newsItem.id}`}>
      <button className="flex w-fit items-center gap-2 self-center rounded-lg border border-sea p-2.5 pe-8">
        <EditIcon />
        <span className="uppercase text-sea">Edit</span>
      </button>
    </Link>
  </CourseCard>
);

// Edit Icon Component (SVG for "Edit" button)
const EditIcon = () => (
  <svg
    width="21"
    height="20"
    viewBox="0 0 21 20"
    className="fill-none stroke-sea"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.5 2.5H4.66667C4.22464 2.5 3.80072 2.67559 3.48816 2.98816C3.17559 3.30072 3 3.72464 3 4.16667V15.8333C3 16.2754 3.17559 16.6993 3.48816 17.0118C3.80072 17.3244 4.22464 17.5 4.66667 17.5H16.3333C16.7754 17.5 17.1993 17.3244 17.5118 17.0118C17.8244 16.6993 18 16.2754 18 15.8333V10"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.8125 2.18769C16.144 1.85617 16.5937 1.66992 17.0625 1.66992C17.5313 1.66992 17.981 1.85617 18.3125 2.18769C18.644 2.51921 18.8303 2.96885 18.8303 3.43769C18.8303 3.90653 18.644 4.35617 18.3125 4.68769L10.8017 12.1994C10.6038 12.3971 10.3593 12.5418 10.0908 12.6202L7.69666 13.3202C7.62496 13.3411 7.54895 13.3424 7.47659 13.3238C7.40423 13.3053 7.33819 13.2676 7.28537 13.2148C7.23255 13.162 7.1949 13.096 7.17637 13.0236C7.15783 12.9512 7.15908 12.8752 7.18 12.8035L7.88 10.4094C7.95877 10.1411 8.10378 9.8969 8.30166 9.69936L15.8125 2.18769Z"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
