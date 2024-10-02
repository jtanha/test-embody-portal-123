"use client";

import News from "@/components/models/NewsModel";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  Alignment,
  Bold,
  ClassicEditor,
  Essentials,
  Italic,
  List,
  Paragraph,
  Underline,
} from "ckeditor5";
import { useState } from "react";

export default function EditNewsPage() {

  const [editorData, setEditorData] = useState<string | null>(null)
  const [title, setTitle] = useState<string | null>(null)
  const [photo, setPhoto] = useState<File | null>(null)

  const handleFileInput = (files: FileList | null) => {
    if (files instanceof FileList && files[0] != null) {
      setPhoto(files[0])
    }
  }

  const handleFormSubmit = async (e: any) => {
    e.preventDefault();

    if (editorData == null || title == null || photo == null) {
      return;
    }

    const photoTitle = title.replaceAll(" ", "_");

    // Upload the news thumbnail
    const storageRef = "news/" + photoTitle + "." + photo.type.split("/")[1];
    await FirebaseStorage.upload(photo, storageRef);
    const imageUrl = await FirebaseStorage.getImageUrl(storageRef)

    const news = new News()
    news.title = title;
    news.post = editorData;
    news.thumbnail = imageUrl;

    console.log(news);
    news.create();
  }


  return (
    // <main className="flex h-screen w-full flex-col items-center gap-6 px-40 pt-4">
    //   {/* Cover */}
    //   <div className="flex h-fit w-fit flex-col gap-6 bg-gray-100 p-8">
    //     <div className="group relative">
    //       <div className="h-50 w-50 bg-coral" />
    //       <input type="file" id="fileInput" className="hidden" onChange={(e) => {
    //         handleFileInput(e.target.files);
    //       }} />
    //       <button
    //         onClick={
    //           () => {
    //             document.getElementById("fileInput")?.click()
    //           }
    //         }
    //         className="invisible absolute bottom-0 flex h-12 w-full items-center justify-center gap-2 bg-black/50 p-3 group-hover:visible">
    //         <svg
    //           fill="none"
    //           viewBox="0 0 24 24"
    //           className="h-6 w-6 stroke-white"
    //           xmlns="http://www.w3.org/2000/svg"
    //         >
    //           <path
    //             d="M8.0625 7.68647L12 3.75L15.9375 7.68647"
    //             strokeWidth="1.5"
    //             strokeLinecap="round"
    //             strokeLinejoin="round"
    //           />
    //           <path
    //             d="M12 14.2499V3.75269"
    //             strokeWidth="1.5"
    //             strokeLinecap="round"
    //             strokeLinejoin="round"
    //           />
    //           <path
    //             d="M20.25 14.25V19.5C20.25 19.6989 20.171 19.8897 20.0303 20.0303C19.8897 20.171 19.6989 20.25 19.5 20.25H4.5C4.30109 20.25 4.11032 20.171 3.96967 20.0303C3.82902 19.8897 3.75 19.6989 3.75 19.5V14.25"
    //             strokeWidth="1.5"
    //             strokeLinecap="round"
    //             strokeLinejoin="round"
    //           />
    //         </svg>
    //         <span className="text-sm/5 font-medium text-white">
    //           Upload Photo
    //         </span>
    //       </button>
    //     </div>
    //     <p className="max-w-50 text-wrap text-center text-xs">
    //       Image size should be under 1MB and image ration needs to be 1:1
    //     </p>
    //   </div>
    //   {/* Forms */}
    //   <div className="flex w-full flex-col divide-y-2 rounded-2xl bg-white">
    //     {/* Title */}
    //     <div className="flex items-center justify-between px-8 py-4">
    //       <h2 className="font-poppins text-xl font-semibold">Add News</h2>
    //     </div>
    //     {/* Forms */}
    //     <form className="flex flex-col gap-6 px-8 pb-9 pt-4" onSubmit={handleFormSubmit}>
    //       {/* Title */}
    //       <label className="flex flex-col gap-4" htmlFor="news-title">
    //         <span className="text-xl font-semibold">News Title</span>
    //         <div className="flex grow items-center gap-2 rounded-lg border border-gray-100 px-5 py-2.5 has-[:focus]:border-abyss">
    //           <input
    //             id="news-title"
    //             type="text"
    //             placeholder="Please write the question title ..."
    //             className="grow text-base/4 focus:outline-none"
    //             onChange={(e) => {
    //               setTitle(e.target.value)
    //             }}
    //           />
    //         </div>
    //       </label>
    //       {/* Description */}
    //       <label className="flex flex-col gap-4" htmlFor="news-description">
    //         <span className="text-xl font-semibold">News Description</span>
    //         <div className="border-gradient-to-t gradient-sea-sky overflow-clip rounded-2xl">
    //           <CKEditor
    //             id="news-description"
    //             editor={ClassicEditor}
    //             onChange={(event, editor) => {
    //               const data = editor.getData();
    //               setEditorData(data);
    //             }}
    //             config={{
    //               toolbar: [
    //                 "bold",
    //                 "italic",
    //                 "underline",
    //                 "alignment:left",
    //                 "alignment:center",
    //                 "alignment:right",
    //                 "alignment:justify",
    //                 "bulletedList",
    //                 "numberedList",
    //               ],
    //               plugins: [
    //                 Bold,
    //                 Italic,
    //                 List,
    //                 Alignment,
    //                 Essentials,
    //                 Paragraph,
    //                 Underline,
    //               ],
    //             }}
    //           />
    //         </div>
    //       </label>
    //       {/* Submit */}
    //       <button className="rounded-full bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild">
    //         Add News
    //       </button>
    //     </form>
    //   </div>
    // </main>
    <main></main>
  );
}
