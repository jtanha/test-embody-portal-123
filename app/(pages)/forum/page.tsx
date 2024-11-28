"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/Dialog";
import HDivider from "@/components/HDivider";
import ArrowIcon from "@/components/icons/ArrowIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import Forum from "@/components/models/ForumModel";
import { fetchForum } from "@/components/providers/forumFetchData";
import userAvatar from "@/public/assets/avatars/user.png";
import { Editor } from "@tinymce/tinymce-react";
import DOMPurify from "dompurify";
import moment from "moment";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { redirect } from "next/navigation";

// Ticket Input Component
const TicketInput = ({ label, isTextArea = false, onChange }) => (
  <label className="flex flex-col gap-4">
    <span className="text-xl/6 font-semibold">{label}</span>
    {isTextArea ? (
      <textarea
        aria-multiline={true}
        className="min-h-80 rounded-2xl border border-sky bg-white p-6"
        onChange={onChange}
      />
    ) : (
      <input
        type="text"
        className="rounded-2xl border border-sky px-5 py-2.5 text-sm/4"
        onChange={onChange}
      />
    )}
  </label>
);

const FilterButton = ({
  id,
  name,
  label,
  checked,
  onChange,
  type = "radio",
}) => (
  <label className="flex items-center gap-2" htmlFor={id}>
    <input
      id={id}
      name={name}
      type={type}
      checked={checked}
      onChange={onChange}
      className="peer h-4 w-4 appearance-none rounded-full border border-[#34364A] checked:border-[#BBD6FD] checked:bg-abyss"
    />
    {label}
  </label>
);

export default function ForumPage() {
  const session = useSession();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [title, setTitle] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [text, setText] = useState("");
  const [isCreated, setIsCreated] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [forums, setForums] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    filter1: "allDiscussions",
    filter2: "",
    filter3: "",
    noReplies: false,
  });

  // Handle ticket submission
  const handleSubmitForum = async () => {
    if (title !== "" && value !== "" && title !== null) {
      const forum = new Forum();
      forum.title = title;
      forum.question = value;
      forum.userId = session?.data?.user?.id;

      console.log(await forum.create());

      setIsOpen(false);
      setIsCreated(true);

      redirect("forum/d/" + forum.id);
    } else {
      setIsError(true);
    }
  };

  const handleFilterChange = (filterGroup, value) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [filterGroup]: value,
    }));
  };

  // Fetch forums on component mount
  useEffect(() => {
    async function getForums() {
      const allForums = await fetchForum();
      setForums(allForums);
      setLoading(false);
    }

    getForums();
  }, []);

  useEffect(() => {
    setIsLoggedIn(session.status === "authenticated");
  }, [session]);

  // Filtering logic
  const filteredForums = forums
    .filter((forum) => {
      // Filter by discussion type
      if (filters.filter1 && filters.filter1 !== "allDiscussions") {
        if (
          filters.filter1 === "myDiscussions" &&
          forum.userId !== session.data.user.uid
        )
          return false;
        if (
          filters.filter1 === "myParticipation" &&
          forum.userId !== session.data.user.uid
        )
          return false;
        if (filters.filter1 === "myAnswers") {
          // Check if the current user's ID exists in any of the answers
          const userId = session?.data?.user?.id;
          if (!forum.answers.some((answer) => answer.userId === userId)) {
            return false;
          }
        }
      }

      // Filter by discussion status
      if (filters.filter2) {
        if (
          filters.filter2 === "completed" &&
          moment().diff(moment(forum.dateTime), "days") < 50
        )
          return false;
        if (
          filters.filter2 === "ongoing" &&
          moment().diff(moment(forum.dateTime), "days") > 50
        )
          return false;
      }

      // Filter for "No replies yet"
      if (filters.noReplies && forum.answers && forum.answers.length > 0) {
        return false;
      }

      return true;
    })
    .filter((forumItem) =>
      forumItem.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // Sorting logic
  if (filters.filter3 === "oldest") {
    filteredForums.sort((a, b) => {
      return moment(a.dateTime).valueOf() - moment(b.dateTime).valueOf();
    });
  } else if (filters.filter3 === "newest") {
    filteredForums.sort((a, b) => {
      return moment(b.dateTime).valueOf() - moment(a.dateTime).valueOf();
    });
  }

  const ITEMS_PER_PAGE = 10;

  // Pagination logic
  const totalPages = Math.ceil(filteredForums?.length / ITEMS_PER_PAGE);
  const currentForum = filteredForums?.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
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
    <div className="flex flex-wrap xl:flex-nowrap gap-5 px-5 pb-28 pt-18 sm:px-10 xl:px-40">
      {/* Create Successfully Dialog*/}
      <Dialog open={isCreated}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              Your Question Added!
            </h1>
          </DialogHeader>
          <button
            onClick={() => {
              setIsCreated(false);
              window.location.reload();
            }}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            Close
          </button>
        </DialogContent>
      </Dialog>
      <main className="flex sm:basis-2/3 xl:basis-3/4 basis-full flex-col gap-4">
        {/* Search */}
        <div className="flex gap-2.5 rounded-full border border-sea bg-white px-5 py-2.5">
          <SearchIcon className="h-8 w-8" />
          <input
            type="text"
            className="w-full focus:outline-none"
            placeholder="Find your problem..."
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Discussions */}
        <ol className="flex basis-2/3 flex-col gap-4">
          {currentForum?.length &&
            currentForum.map((item, index) => (
              <li key={index} className="">
                <Link
                  href={`/forum/d/${item.id}`}
                  className="border-gradient-to-t gradient-sea-sky flex flex-col gap-6 rounded-xl bg-white px-6 py-4"
                >
                  {/* Title */}
                  <h2 className="font-alexandria sm:text-2xl/7 text-lg font-bold">
                    {item.title}
                  </h2>
                  {/* Status */}
                  <div className="flex justify-between">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={item.profile || userAvatar}
                        alt={item.name}
                        width={7}
                        height={7}
                        className="sm:h-14 sm:w-14 h-7 w-7 rounded-full"
                      />
                      <div>
                        <strong className="sm:text-xl/6 text-lg font-semibold">
                          {item.name}
                        </strong>
                        <p className="text-sm/4 text-[#7A757D]">
                          {item.medicalspecialties}
                        </p>
                      </div>
                    </div>
                    <span className="text-[#7A757D] sm:text-base text-sm">
                      {moment(item.dateTime).fromNow()}
                    </span>
                  </div>
                  {/* Body */}
                  <p className="font-medium leading-5 text-[#7A757D]">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(item.question).slice(0, 200),
                      }}
                    />
                  </p>
                  {/* Footer */}
                  <div className="flex gap-5">
                    <div className="flex items-center gap-2">
                      <svg
                        viewBox="0 0 32 32"
                        className="h-8 w-8 fill-[#34364A]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M8.00033 18.6665H18.667V15.9998H8.00033V18.6665ZM8.00033 14.6665H24.0003V11.9998H8.00033V14.6665ZM8.00033 10.6665H24.0003V7.99984H8.00033V10.6665ZM2.66699 29.3332V5.33317C2.66699 4.59984 2.92833 3.97184 3.45099 3.44917C3.97277 2.92739 4.60033 2.6665 5.33366 2.6665H26.667C27.4003 2.6665 28.0283 2.92739 28.551 3.44917C29.0728 3.97184 29.3337 4.59984 29.3337 5.33317V21.3332C29.3337 22.0665 29.0728 22.6945 28.551 23.2172C28.0283 23.7389 27.4003 23.9998 26.667 23.9998H8.00033L2.66699 29.3332Z" />
                      </svg>
                      <span className="text-[#34364A]">
                        {item.answers.length} Answers
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
        </ol>

        <HDivider className="border-[#7A757D]" />
        {/* Pagination */}
        <div className="flex justify-center gap-4">
          <button
            onClick={handlePreviousPage}
            className="group flex h-12 w-12 items-center justify-center rounded-full hover:bg-sea/60 active:bg-sea active:text-fog"
          >
            <ArrowIcon
              direction="left"
              className="h-6 w-6 stroke-sea group-hover:stroke-fog"
            />
          </button>
          <div className="flex">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full bg-transparent",
                    "text-center text-sm font-medium",
                    "hover:bg-sea/60 active:bg-sea active:text-fog",
                    currentPage === page && "bg-sea text-fog"
                  )}
                >
                  {page}
                </button>
              )
            )}
          </div>
          <button
            onClick={handleNextPage}
            className="group flex h-12 w-12 items-center justify-center rounded-full hover:bg-sea/60 active:bg-sea"
          >
            <ArrowIcon className="h-6 w-6 stroke-sea group-hover:stroke-fog" />
          </button>
        </div>
      </main>
      <aside className="sm:basis-1/4 basis-full flex-col gap-y-10 sm:gap-4 xl:flex">
        {/* Ask */}
        <Dialog >
          <DialogTrigger className="flex h-fit w-full justify-center gap-4 rounded-2xl bg-abyss px-5 py-6">
            <span className="text-base font-bold text-white">
              Ask a question
            </span>
            <svg
              fill="none"
              viewBox="0 0 24 24"
              className="h-6 w-6 stroke-white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.9997 12.001L4.3957 6.56397C4.2227 5.00797 5.8247 3.86497 7.23969 4.53597L19.1837 10.194C20.7087 10.916 20.7087 13.086 19.1837 13.808L7.23969 19.467C5.8247 20.137 4.2227 18.995 4.3957 17.439L4.9997 12.001ZM4.9997 12.001H11.9997"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </DialogTrigger>
          {/* Conditional content based on login status */}
          {isLoggedIn ? (
            isOpen && (
              <DialogContent className="min-w-[850px] gap-9 bg-fog">
                <DialogHeader className="h-fit justify-start gap-4 border-b-4 pb-2">
                  <DialogTitle className="text-start">
                    Ask Your Question
                  </DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-6">
                  <TicketInput
                    label="Question Title"
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  <Editor
                    apiKey="xvlbk6rkrztptv7h9x5ose6450aoeu92rxpplmfu0lc4m3t2"
                    value={value}
                    onInit={(evt, editor) => {
                      setText(editor.getContent({ format: "text" }));
                    }}
                    onEditorChange={(newValue, editor) => {
                      setValue(newValue);
                      setText(editor.getContent({ format: "text" }));
                    }}
                    init={{
                      plugins: [
                        "anchor",
                        "autolink",
                        "charmap",
                        "codesample",
                        "emoticons",
                        "image",
                        "link",
                        "lists",
                        "media",
                        "searchreplace",
                        "table",
                        "visualblocks",
                        "wordcount",
                        "checklist",
                        "mediaembed",
                        "casechange",
                        "export",
                        "formatpainter",
                        "pageembed",
                        "a11ychecker",
                        "tinymcespellchecker",
                        "permanentpen",
                        "powerpaste",
                        "advtable",
                        "advcode",
                        "editimage",
                        "advtemplate",
                        "ai",
                        "mentions",
                        "tinycomments",
                        "tableofcontents",
                        "footnotes",
                        "mergetags",
                        "autocorrect",
                        "typography",
                        "inlinecss",
                        "markdown",
                        "importword",
                        "exportword",
                        "exportpdf",
                      ],
                      toolbar:
                        "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat",
                      tinycomments_mode: "embedded",
                      tinycomments_author: "Author name",
                      mergetags_list: [
                        { value: "First.Name", title: "First Name" },
                        { value: "Email", title: "Email" },
                      ],
                      ai_request: (request, respondWith) =>
                        respondWith.string(() =>
                          Promise.reject("See docs to implement AI Assistant")
                        ),
                      exportpdf_converter_options: {
                        format: "Letter",
                        margin_top: "1in",
                        margin_right: "1in",
                        margin_bottom: "1in",
                        margin_left: "1in",
                      },
                      exportword_converter_options: {
                        document: { size: "Letter" },
                      },
                      importword_converter_options: {
                        formatting: {
                          styles: "inline",
                          resets: "inline",
                          defaults: "inline",
                        },
                      },
                    }}
                    initialValue="Welcome to EmbodyXR Forum!"
                  />
                  {isError == true ? (
                    <p className="text-end text-sm font-semibold text-red-600">
                      please Complete your title and question text !!!
                    </p>
                  ) : (
                    ""
                  )}
                  <div className="font-font-medium self-end rounded-full bg-abyss px-10 py-2.5 text-sm/6 text-fog shadow-lg">
                    <button onClick={handleSubmitForum}>Ask Question</button>
                  </div>
                </div>
              </DialogContent>
            )
          ) : (
            <DialogContent className="min-w-[850px] gap-9 bg-fog">
              <DialogHeader className="h-fit justify-start gap-4 border-b-4 pb-2">
                <DialogTitle className="text-start">
                  To Create a Question on Forum, you need to login first...
                </DialogTitle>
              </DialogHeader>
            </DialogContent>
          )}
        </Dialog>

        {/* Filters */}
        <aside className="flex mt-5 xl:mt-0 h-fit w-full basis-1/4 items-start justify-center gap-4 rounded-xl border border-midnight bg-white sm:p-4">
          <div className="w-fit flex-col gap-6 px-2 xl:flex">
            <h3 className="font-semibold">Filtered by:</h3>
            <form className="flex flex-col gap-2.5">
              <FilterButton
                id="allDiscussions"
                name="filter1"
                label="All discussions"
                checked={filters.filter1 === "allDiscussions"}
                onChange={() => handleFilterChange("filter1", "allDiscussions")}
              />
              <FilterButton
                id="myDiscussions"
                name="filter1"
                label="My discussions"
                checked={filters.filter1 === "myDiscussions"}
                onChange={() => handleFilterChange("filter1", "myDiscussions")}
              />
              <FilterButton
                id="myParticipation"
                name="filter1"
                label="My participation"
                checked={filters.filter1 === "myParticipation"}
                onChange={() =>
                  handleFilterChange("filter1", "myParticipation")
                }
              />
              <FilterButton
                id="myAnswers"
                name="filter1"
                label="My answers"
                checked={filters.filter1 === "myAnswers"}
                onChange={() => handleFilterChange("filter1", "myAnswers")}
              />
            </form>
            <HDivider />
            <form className="flex flex-col gap-2.5">
              <FilterButton
                id="completed"
                name="filter2"
                label="Completed discussions"
                checked={filters.filter2 === "completed"}
                onChange={() => handleFilterChange("filter2", "completed")}
              />
              <FilterButton
                id="ongoing"
                name="filter2"
                label="Ongoing discussions"
                checked={filters.filter2 === "ongoing"}
                onChange={() => handleFilterChange("filter2", "ongoing")}
              />
            </form>
            <HDivider />
            <form className="flex flex-col gap-2.5">
              <FilterButton
                id="oldest"
                name="filter3"
                label="Oldest discussions"
                checked={filters.filter3 === "oldest"}
                onChange={() => handleFilterChange("filter3", "oldest")}
              />
              <FilterButton
                id="newest"
                name="filter3"
                label="Newest discussions"
                checked={filters.filter3 === "newest"}
                onChange={() => handleFilterChange("filter3", "newest")}
              />
            </form>
            <HDivider />
            <form className="flex flex-col gap-2.5">
              <FilterButton
                id="noReplies"
                name="filter4"
                label="No replies yet"
                type="checkbox"
                checked={filters.noReplies}
                onChange={() =>
                  handleFilterChange("noReplies", !filters.noReplies)
                }
              />
            </form>
          </div>
        </aside>
      </aside>
    </div>
  );
}
