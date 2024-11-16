"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import News from "@/components/models/NewsModel";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import { Editor } from "@tinymce/tinymce-react";

export default function EditNewsPage() {
  const [value, setValue] = useState("");
  const [text, setText] = useState("");
  const [news, setNews] = useState<News | null>(null);

  // Get id from URL
  const params = useParams<{ tag: string; newsId: string }>();

  // Fetch the news data on mount
  useEffect(() => {
    async function getNews() {
      const newsData = await News.query();
      const currentNews = newsData.find(item => item.id === params.newsId);
      if (currentNews) {
        setNews(currentNews);
      }
    }
    getNews();
  }, [params.newsId]);

  return (
    <main className="flex h-screen w-full flex-col items-center gap-6 px-5 pt-4 sm:px-40">
      {/* Cover */}
      <div className="flex h-fit w-fit flex-col gap-6 bg-gray-100 p-8">
        <div className="group relative">
          {news ? (
            <img
              src={news.thumbnail}
              alt={news.title}
              className="h-50 w-50 object-cover"
            />
          ) : (
            <div className="h-50 w-50 bg-coral" />
          )}
          <button className="invisible absolute bottom-0 flex h-12 w-full items-center justify-center gap-2 bg-black/50 p-3 group-hover:visible">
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

      {/* Forms */}
      <div className="flex w-full flex-col divide-y-2 rounded-2xl bg-white">
        <div className="flex items-center justify-between px-8 py-4">
          <h2 className="text-xl font-semibold">Edit News</h2>
        </div>

        <form className="flex flex-col gap-6 px-8 pb-9 pt-4">
          {/* Title */}
          <label htmlFor="news-title" className="flex flex-col gap-4">
            <span className="text-xl font-semibold">News Title</span>
            <input
              id="news-title"
              type="text"
              placeholder="Please write the news title ..."
              className="px-5 py-2.5 rounded-lg border border-gray-100 focus:outline-none"
              value={news?.title || ""}
              onChange={(e) => {
                if (news) setNews({ ...news, title: e.target.value });
              }}
            />
          </label>

          {/* Description */}
          <label htmlFor="news-description" className="flex flex-col gap-4">
            <span className="text-xl font-semibold">News Description</span>
            <div className="border-gradient-to-t gradient-sea-sky overflow-clip rounded-2xl">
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
                }}
                initialValue={news?.post || "Welcome to EmbodyXR News!"}
              />
            </div>
          </label>

          {/* Submit */}
          <button className="rounded-full bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild">
            Save News
          </button>
        </form>
      </div>
    </main>
  );
}
