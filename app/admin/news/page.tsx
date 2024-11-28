"use client";

import CourseCard from "@/components/CourseCard";
import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      const newsData = await News.query();
      setNews(newsData);
      setLoading(false);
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

  const [isDeleted, setIsDeleted] = useState(false);

  const DeleteHandler: any = async (id: string) => {
    const news = new News(id);
    await news.delete();
    setIsDeleted(true);
  };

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
    <div className="flex h-screen flex-col gap-6 px-10 pt-18">
      <Dialog open={isDeleted}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">News Deleted!</h1>
          </DialogHeader>
          <button
            onClick={() => {
              setIsDeleted(false);
              window.location.reload();
            }}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            Close
          </button>
        </DialogContent>
      </Dialog>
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
      <NewsList news={currentNews} DeleteItem={(id) => DeleteHandler(id)} />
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
    disabled={direction === "left"}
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
const NewsList = ({
  news,
  DeleteItem,
}: {
  news: News[] | null;
  DeleteItem: any;
}) => (
  <ul className="grid grid-cols-[repeat(auto-fill,minmax(264px,1fr))] gap-4 overflow-y-auto">
    {news?.length ? (
      news.map((newsItem) => (
        <NewsItem
          key={newsItem.id}
          newsItem={newsItem}
          DeleteHandler={(id) => DeleteItem(id)}
        />
      ))
    ) : (
      <li>No news available</li>
    )}
  </ul>
);

// News Item Component
const NewsItem = ({
  newsItem,
  DeleteHandler,
}: {
  newsItem: News;
  DeleteHandler: any;
}) => (
  <CourseCard as="li" className="" link={``}>
    <CourseCard.Cover cover={newsItem.thumbnail} alt="xray" />
    <CourseCard.Title className="text-sm">{newsItem.title}</CourseCard.Title>
    <div className="flex gap-x-2">
      <Link href={`/admin/news/edit/${newsItem.id}`}>
        <button className="flex w-fit items-center gap-2 self-center rounded-lg border border-sea p-2.5 pe-8">
          <EditIcon />
          <span className="uppercase text-sea">Edit</span>
        </button>
      </Link>
      <button
        onClick={() => DeleteHandler(newsItem.id)}
        className="flex w-fit items-center gap-2 self-center rounded-lg border border-sea p-2.5 pe-8"
      >
        <DeleteIcon />
        <span className="uppercase text-sea">Delete</span>
      </button>
    </div>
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

// Delete Icon Component (SVG for "Edit" button)
const DeleteIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    width="21"
    height="21"
    viewBox="0 0 24 24"
    className="stroke-sea"
  >
    <path d="M 10 2 L 9 3 L 3 3 L 3 5 L 4.109375 5 L 5.8925781 20.255859 L 5.8925781 20.263672 C 6.023602 21.250335 6.8803207 22 7.875 22 L 16.123047 22 C 17.117726 22 17.974445 21.250322 18.105469 20.263672 L 18.107422 20.255859 L 19.890625 5 L 21 5 L 21 3 L 15 3 L 14 2 L 10 2 z M 6.125 5 L 17.875 5 L 16.123047 20 L 7.875 20 L 6.125 5 z"></path>
  </svg>
);
