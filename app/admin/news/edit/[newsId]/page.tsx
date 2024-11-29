"use client";

import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import News from "@/components/models/NewsModel";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import { Editor } from "@tinymce/tinymce-react";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

export default function EditNewsPage() {
  const params = useParams<{ newsId: string }>();

  const [isLoading, setIsLoading] = useState(false);
  const [news, setNews] = useState<News | null>(null);
  const [title, setTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [dialog, setDialog] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function fetchNews() {
      const newsData = await News.query();
      const currentNews = newsData.find((item) => item.id === params.newsId);
      if (currentNews) {
        setNews(currentNews);
        setTitle(currentNews.title || "");
        setPostContent(currentNews.post || "");
      }
    }
    fetchNews();
  }, [params.newsId]);

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!title || !postContent) {
      setDialog({
        type: "error",
        message: "Title and News content cannot be empty!",
      });
      return;
    }

    try {
      const newsItem = new News(params.newsId);
      await newsItem.setUserData();

      if (photo) {
        const photoTitle = title.replaceAll(" ", "_");
        const storageRef = `news/${photoTitle}.${photo.type.split("/")[1]}`;

        await FirebaseStorage.upload(photo, storageRef);
        newsItem.thumbnail = await FirebaseStorage.getImageUrl(storageRef);
      } else {
        newsItem.thumbnail = news?.thumbnail || "";
      }

      newsItem.title = title;
      newsItem.post = postContent;

      await newsItem.mergeWithDB();
      setDialog({ type: "success", message: "News Updated!" });
      setIsLoading(false);
    } catch (error) {
      setDialog({
        type: "error",
        message: "An error occurred while updating news.",
      });
      setIsLoading(false);
    }
  };

  const handleFileInput = (files: FileList | null) => {
    if (files && files.length > 0) {
      setPhoto(files[0]);
    }
  };

  return (
    <main className="flex h-screen w-full flex-col items-center gap-6 px-5 pt-4 overflow-y-scroll sm:px-40">
      {/* Dialog for Success/Error */}
      {dialog && (
        <Dialog open={true}>
          <DialogContent className="min-w-[850px] gap-9 bg-fog">
            <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
              <h1 className="text-center text-xl font-semibold">
                {dialog.message}
              </h1>
            </DialogHeader>
            <button
              onClick={() => setDialog(null)}
              className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
            >
              Close
            </button>
          </DialogContent>
        </Dialog>
      )}

      {/* Cover Image */}
      <div className="flex h-fit w-fit flex-col gap-6 bg-gray-100 p-8">
        <div className="group relative">
          <img
            src={photo ? URL.createObjectURL(photo) : news?.thumbnail || ""}
            alt={news?.title || "News Thumbnail"}
            className="h-50 w-50 object-cover"
          />
          <input
            type="file"
            ref={inputRef}
            className="hidden"
            onChange={(e) => handleFileInput(e.target.files)}
          />
          <button
            onClick={() => inputRef.current?.click()}
            className="invisible absolute bottom-0 flex h-12 w-full items-center justify-center gap-2 bg-black/50 p-3 group-hover:visible"
          >
            <svg
              fill="none"
              viewBox="0 0 24 24"
              className="h-6 w-6 stroke-white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.0625 7.68647L12 3.75L15.9375 7.68647"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 14.2499V3.75269"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20.25 14.25V19.5C20.25 19.6989 20.171 19.8897 20.0303 20.0303C19.8897 20.171 19.6989 20.25 19.5 20.25H4.5C4.30109 20.25 4.11032 20.171 3.96967 20.0303C3.82902 19.8897 3.75 19.6989 3.75 19.5V14.25"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm font-medium text-white">Upload Photo</span>
          </button>
        </div>
        <p className="text-center text-xs">
          Image size should be under 1MB and image ratio needs to be 1:1
        </p>
      </div>

      {/* Edit News Form */}
      <div className="flex w-full flex-col divide-y-2 rounded-2xl bg-white">
        <div className="flex items-center justify-between px-8 py-4">
          <h2 className="text-xl font-semibold">Edit News</h2>
        </div>

        <form
          onSubmit={handleEditSubmit}
          className="flex flex-col gap-6 px-8 pb-9 pt-4"
        >
          {/* Title */}
          <label htmlFor="news-title" className="flex flex-col gap-4">
            <span className="text-xl font-semibold">News Title</span>
            <input
              id="news-title"
              type="text"
              placeholder="Please write the news title ..."
              className="rounded-lg border border-gray-100 px-5 py-2.5 focus:outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          {/* Description */}
          <label htmlFor="news-description" className="flex flex-col gap-4">
            <span className="text-xl font-semibold">News Description</span>
            <div className="border-gradient-to-t gradient-sea-sky overflow-clip rounded-2xl">
              <Editor
                apiKey="xvlbk6rkrztptv7h9x5ose6450aoeu92rxpplmfu0lc4m3t2"
                value={postContent}
                onEditorChange={(content) => setPostContent(content)}
                init={{
                  // plugins: [
                  //   "anchor",
                  //   "autolink",
                  //   "charmap",
                  //   "codesample",
                  //   "emoticons",
                  //   "image",
                  //   "link",
                  //   "lists",
                  //   "media",
                  //   "searchreplace",
                  //   "table",
                  //   "visualblocks",
                  //   "wordcount",
                  //   // "checklist",
                  //   // "mediaembed",
                  //   "casechange",
                  //   "export",
                  //   "formatpainter",
                  //   "pageembed",
                  //   "a11ychecker",
                  //   "tinymcespellchecker",
                  //   "permanentpen",
                  //   "powerpaste",
                  //   "advtable",
                  //   "advcode",
                  //   "editimage",
                  //   "advtemplate",
                  //   "ai",
                  //   "mentions",
                  //   "tinycomments",
                  //   "tableofcontents",
                  //   "footnotes",
                  //   "mergetags",
                  //   "autocorrect",
                  //   "typography",
                  //   "inlinecss",
                  //   "markdown",
                  //   "importword",
                  //   "exportword",
                  //   "exportpdf",
                  // ],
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
                  exportword_converter_options: { document: { size: "Letter" } },
                  importword_converter_options: {
                    formatting: {
                      styles: "inline",
                      resets: "inline",
                      defaults: "inline",
                    },
                  },
                }}
              />
            </div>
          </label>

          {/* Submit Button */}
          <button
            className={`rounded-full bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild ${
              isLoading ? "bg-gray-400 flex justify-center" : ""
            }`}
          >
            {isLoading ? (
              <>
                <svg
                  className="mr-3 h-5 w-5 animate-spin text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Loading...
              </>
            ) : (
              "Save News"
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
