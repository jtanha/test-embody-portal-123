"use client";

import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import News from "@/components/models/NewsModel";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import { Editor } from "@tinymce/tinymce-react";
import React, { useState } from "react";

export default function EditNewsPage() {
  const [editorData, setEditorData] = useState<string | null>("");
  const [title, setTitle] = useState<string | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [text, setText] = useState("");
  const [isCreated, setIsCreated] = useState(false);

  const handleFileInput = (files: FileList | null) => {
    if (files && files[0]) {
      setPhoto(files[0]);
    }
  };

  const handleFormSubmit = async (e: any) => {
    e.preventDefault();

    if (!value || !title || !photo) {
      return;
    }

    const photoTitle = title.replaceAll(" ", "_");
    const storageRef = `news/${photoTitle}.${photo.type.split("/")[1]}`;

    // Upload the news thumbnail
    await FirebaseStorage.upload(photo, storageRef);
    const imageUrl = await FirebaseStorage.getImageUrl(storageRef);

    const news = new News();
    news.title = title;
    news.post = value;
    news.thumbnail = imageUrl;

    await news.create();
    setIsCreated(true);
  };

  return (
    <main className="flex h-screen w-full flex-col items-center gap-6 px-5 pt-4 sm:px-40">
      <Dialog open={isCreated}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">News Added!</h1>
          </DialogHeader>
          <button
            onClick={() => {
              setIsCreated(false);
            }}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            Close
          </button>
        </DialogContent>
      </Dialog>

      {/* Cover */}
      <div className="flex h-fit w-fit flex-col gap-6 bg-gray-100 p-8">
        <div className="group relative">
          {photo !== null ? (
            <img
              src={URL.createObjectURL(photo)} // Use URL.createObjectURL to preview the image
              alt="Selected preview"
              className="h-50 w-50 rounded object-cover"
            />
          ) : (
            <div className="h-50 w-50 bg-coral" />
          )}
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
            <span className="text-sm/5 font-medium text-white">
              Upload Photo
            </span>
          </button>
        </div>
        <p className="max-w-50 text-wrap text-center text-xs">
          Image size should be under 1MB and image ratio needs to be 1:1
        </p>
      </div>

      {/* Forms */}
      <div className="flex w-full flex-col divide-y-2 rounded-2xl bg-white">
        <div className="flex items-center justify-between px-8 py-4">
          <h2 className="font-poppins text-xl font-semibold">Add News</h2>
        </div>

        <form
          className="flex flex-col gap-6 px-8 pb-9 pt-4"
          onSubmit={handleFormSubmit}
        >
          {/* Title */}
          <label className="flex flex-col gap-4" htmlFor="news-title">
            <span className="text-xl font-semibold">News Title</span>
            <div className="flex grow items-center gap-2 rounded-lg border border-gray-100 px-5 py-2.5">
              <input
                id="news-title"
                type="text"
                placeholder="Please write the question title ..."
                className="grow text-base focus:outline-none"
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </label>

          {/* Description */}
          {/* <label className="flex flex-col gap-4" htmlFor="news-description"> */}
          <span className="text-xl font-semibold">News Description</span>
          <div className="border-gradient-to-t gradient-sea-sky overflow-clip rounded-2xl">
            {/* Editor */}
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
                  // Core editing features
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
                  // Your account includes a free trial of TinyMCE premium features
                  // Try the most popular premium features until Nov 28, 2024:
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
                  // Early access to document converters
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
                exportword_converter_options: { document: { size: "Letter" } },
                importword_converter_options: {
                  formatting: {
                    styles: "inline",
                    resets: "inline",
                    defaults: "inline",
                  },
                },
              }}
              initialValue="Welcome to EmbodyXR News!"
            />
          </div>
          {/* </label> */}

          {/* Submit */}
          <button className="rounded-full bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild">
            Add News
          </button>
        </form>
      </div>
    </main>
  );
}
