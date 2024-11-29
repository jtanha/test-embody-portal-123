"use client";

import HDivider from "@/components/HDivider";

import DOMPurify from "dompurify";
import moment from "moment";
import Image from "next/image";

import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import Forum from "@/components/models/ForumModel";
import {
  fetchAnswers,
  fetchForumId,
} from "@/components/providers/forumFetchData";
import userAvatar from "@/public/assets/avatars/user.png";
import { Editor } from "@tinymce/tinymce-react";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ForumPage() {
  const params = useParams<{ discussion: string }>();
  const [forum, setForum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [value, setValue] = useState("");
  const [text, setText] = useState("");
  const session = useSession();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginPop, setLoginPop] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [like, setLike] = useState(false);

  useEffect(() => {
    setIsLoggedIn(session.status === "authenticated");
  }, [session]);

  useEffect(() => {
    async function fetchForum() {
      try {
        const getForum = await fetchForumId(params.discussion);
        setForum({
          ...getForum,
          answers: await fetchAnswers(params.discussion),
        });
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchForum();
  }, []);

  const AnswerToQ = async () => {
    setIsLoading(true);
    if (!isLoggedIn) {
      setLoginPop(true);
    } else {
      if (value !== "" && value) {
        const editForum = new Forum(forum.id);
        await editForum.setForumData();
        editForum.answers = [
          ...forum.answers,
          {
            userId: session.data.user.id,
            answer: value,
            likeCount: 0,
            answers: [],
          },
        ];

        await editForum.mergeWithDB();
        setIsCreated(true);
      } else {
        setIsValid(true);
      }
    }
    setIsLoading(false);
  };

  const LikeAnswer = async () => {
    if (!like) {
      setLike(true);
    } else {
      setLike(false);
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
    <main className="flex flex-col items-center gap-13 px-40 pb-28 pt-18">
      {/* Login Dialog*/}
      <Dialog open={loginPop}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              For Answer, you should login first...
            </h1>
          </DialogHeader>
          <button
            onClick={() => setLoginPop(false)}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            OK
          </button>
        </DialogContent>
      </Dialog>
      {/* Success Dialog */}
      <Dialog open={isCreated}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              Your Answer Added!
            </h1>
          </DialogHeader>
          <button
            onClick={() => {
              setIsCreated(false);
              window.location.reload();
            }}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            OK
          </button>
        </DialogContent>
      </Dialog>
      {/* Validation Dialog */}
      <Dialog open={isValid}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              Your Answer is not valid
            </h1>
          </DialogHeader>
          <button
            onClick={() => setIsValid(false)}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            OK
          </button>
        </DialogContent>
      </Dialog>
      {/* Modal */}
      <section className="flex flex-col items-center gap-2">
        <strong className="text-lg/5 font-semibold text-sea">Question</strong>
        <h1 className="font-alexandria text-2xl/7 font-bold">{forum.title}</h1>
      </section>

      {/* Content */}
      <section className="flex w-full max-w-4xl flex-col gap-4">
        {/* Status */}
        <div className="flex justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={forum.profile || userAvatar.src}
              alt=""
              className="h-14 w-14 rounded-full"
            />
            <div>
              <strong className="text-xl/6 font-semibold">{forum.name}</strong>
              <p className="text-sm/4 text-[#7A757D]">
                {forum.medicalspecialties}
              </p>
            </div>
          </div>
          <span className="text-[#7A757D]">
            {moment(forum.dateTime).fromNow()}
          </span>
        </div>
        {/* Discussion */}
        <div className="border-gradient-to-t gradient-sea-sky flex flex-col gap-5 rounded-xl bg-white p-5">
          {/* Body */}
          <p className="font-medium leading-5 text-[#7A757D]">
            <div
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(forum.question),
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
                {forum.answers.length} Answers
              </span>
            </div>
          </div>
        </div>
        <HDivider className="bg-abyss" />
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
              //   "checklist",
              //   "mediaembed",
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
        </div>
        <button
          onClick={AnswerToQ}
          className={`rounded-full bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild ${
            isLoading ? "flex justify-center bg-gray-400" : ""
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
            "Give Answer"
          )}
        </button>
        <HDivider className="bg-abyss" />
        <ol className="flex flex-col gap-5">
          {forum?.answers.map(
            ({ profile, name, answer, dateTime, likeCount }, index) => (
              <li
                key={index}
                className="border-gradient-to-t gradient-sea-sky flex flex-col gap-6 rounded-xl bg-white px-6 py-4"
              >
                {/* Status */}
                <div className="flex justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={profile || userAvatar.src}
                      alt=""
                      className="h-14 w-14 rounded-full"
                    />
                    <div>
                      <strong className="text-xl/6 font-semibold">
                        {name}
                      </strong>
                      <p className="text-sm/4 text-[#7A757D]">
                        Medical Student
                      </p>
                    </div>
                  </div>
                  <span className="text-[#7A757D]">
                    {moment(dateTime).fromNow()}
                  </span>
                </div>
                {/* Body */}
                <p className="font-medium leading-5 text-[#7A757D]">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(answer),
                    }}
                  />
                </p>
                {/* Footer */}
                <div className="flex gap-5 text-[#34364A]">
                  <div className="flex items-center gap-2">
                    <svg
                      viewBox="0 0 32 32"
                      className="h-8 w-8 fill-[#34364A]"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M8.00033 18.6665H18.667V15.9998H8.00033V18.6665ZM8.00033 14.6665H24.0003V11.9998H8.00033V14.6665ZM8.00033 10.6665H24.0003V7.99984H8.00033V10.6665ZM2.66699 29.3332V5.33317C2.66699 4.59984 2.92833 3.97184 3.45099 3.44917C3.97277 2.92739 4.60033 2.6665 5.33366 2.6665H26.667C27.4003 2.6665 28.0283 2.92739 28.551 3.44917C29.0728 3.97184 29.3337 4.59984 29.3337 5.33317V21.3332C29.3337 22.0665 29.0728 22.6945 28.551 23.2172C28.0283 23.7389 27.4003 23.9998 26.667 23.9998H8.00033L2.66699 29.3332Z" />
                    </svg>
                    <span>Reply</span>
                  </div>
                  <div className="flex items-center gap-2 cursor-pointer" onClick={LikeAnswer}>
                    {like ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-6 w-6 fill-coral"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M17 4.5C14.9 4.5 13.05 5.55 12 7.2C10.95 5.55 9.1 4.5 7 4.5C3.7 4.5 1 7.2 1 10.5C1 16.45 12 22.5 12 22.5C12 22.5 23 16.5 23 10.5C23 7.2 20.3 4.5 17 4.5Z" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        // xmlns:xlink="http://www.w3.org/1999/xlink"
                        fill="#000000"
                        height="800px"
                        width="800px"
                        version="1.1"
                        id="Capa_1"
                        viewBox="0 0 471.701 471.701"
                        className="h-6 w-6"
                        // xml:space="preserve"
                      >
                        <g>
                          <path d="M433.601,67.001c-24.7-24.7-57.4-38.2-92.3-38.2s-67.7,13.6-92.4,38.3l-12.9,12.9l-13.1-13.1   c-24.7-24.7-57.6-38.4-92.5-38.4c-34.8,0-67.6,13.6-92.2,38.2c-24.7,24.7-38.3,57.5-38.2,92.4c0,34.9,13.7,67.6,38.4,92.3   l187.8,187.8c2.6,2.6,6.1,4,9.5,4c3.4,0,6.9-1.3,9.5-3.9l188.2-187.5c24.7-24.7,38.3-57.5,38.3-92.4   C471.801,124.501,458.301,91.701,433.601,67.001z M414.401,232.701l-178.7,178l-178.3-178.3c-19.6-19.6-30.4-45.6-30.4-73.3   s10.7-53.7,30.3-73.2c19.5-19.5,45.5-30.3,73.1-30.3c27.7,0,53.8,10.8,73.4,30.4l22.6,22.6c5.3,5.3,13.8,5.3,19.1,0l22.4-22.4   c19.6-19.6,45.7-30.4,73.3-30.4c27.6,0,53.6,10.8,73.2,30.3c19.6,19.6,30.3,45.6,30.3,73.3   C444.801,187.101,434.001,213.101,414.401,232.701z" />
                        </g>
                      </svg>
                    )}
                    {/* <span>{likeCount || 0}</span> */}
                    <span>Likes</span>
                  </div>
                </div>
              </li>
            )
          )}
        </ol>
      </section>
    </main>
  );
}
