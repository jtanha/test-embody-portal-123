"use client";

import HDivider from "@/components/HDivider";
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

import Image from "next/image";

import avatar from "@/public/assets/avatars/jamal.png";
import daniel from "../people/daniel.png";
import maria from "../people/maria.png";
import sarah from "../people/sarah.png";

export default function ForumPage() {
  return (
    <main className="flex flex-col items-center gap-13 px-40 pb-28 pt-18">
      {/* Modal */}
      <section className="flex flex-col items-center gap-2">
        <strong className="text-lg/5 font-semibold text-sea">Question</strong>
        <h1 className="font-alexandria text-2xl/7 font-bold">
          How Can XR Enhance My Experience in Healthcare Studies?
        </h1>
      </section>

      {/* Content */}
      <section className="flex w-full max-w-4xl flex-col gap-4">
        {/* Status */}
        <div className="flex justify-between">
          <div className="flex items-center gap-2.5">
            <Image src={avatar} alt="" className="h-14 w-14 rounded-full" />
            <div>
              <strong className="text-xl/6 font-semibold">Mike Carter</strong>
              <p className="text-sm/4 text-[#7A757D]">
                Clinical Research Assistant
              </p>
            </div>
          </div>
          <span className="text-[#7A757D]">2 days ago</span>
        </div>
        {/* Discussion */}
        <div className="border-gradient-to-t gradient-sea-sky flex flex-col gap-5 rounded-xl bg-white p-5">
          {/* Body */}
          <p className="font-medium leading-5 text-[#7A757D]">
            A student inquires about the practical benefits of using XR
            (Extended Reality) and VR (Virtual Reality) in their healthcare
            studies. They are curious about how these advanced technologies can
            improve their understanding of complex medical concepts, provide
            hands-on practice...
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
              <span className="text-[#34364A]">3 Answers</span>
            </div>
          </div>
        </div>
        <HDivider className="bg-abyss" />
        <div className="border-gradient-to-t gradient-sea-sky overflow-clip rounded-2xl">
          <CKEditor
            editor={ClassicEditor}
            config={{
              toolbar: [
                "bold",
                "italic",
                "underline",
                "alignment:left",
                "alignment:center",
                "alignment:right",
                "alignment:justify",
                "bulletedList",
                "numberedList",
              ],
              plugins: [
                Bold,
                Italic,
                List,
                Alignment,
                Essentials,
                Paragraph,
                Underline,
              ],
            }}
          />
        </div>
        <button className="self-end rounded-full bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild">
          Give Answer
        </button>
        <HDivider className="bg-abyss" />
        <ol className="flex flex-col gap-5">
          {[
            {
              name: "Sarah Thompson",
              avatar: sarah,
              message:
                "XR and VR provide a highly immersive learning environment that helps visualize complex anatomy and surgical procedures. Unlike traditional methods, these technologies allow for hands-on practice in a risk-free setting, which is invaluable for mastering techniques and building confidence.",
              posted_at: "1 days ago",
            },
            {
              name: "Sarah Thompson",
              avatar: daniel,
              message:
                "One of the biggest advantages of XR and VR is the ability to simulate real-life scenarios that you might not encounter frequently during regular training. These tools offer repetitive practice and detailed feedback, helping students refine their skills and improve their decision-making abilities.",
              posted_at: "1 days ago",
            },
            {
              name: "Sarah Thompson",
              avatar: maria,
              message:
                "XR and VR make it easier to understand and retain complex information through interactive and engaging experiences. Instead of passively reading or watching, you're actively participating, which enhances learning and helps in retaining critical medical knowledge and procedures more effectively.",
              posted_at: "1 days ago",
            },
          ].map(({ avatar, name, message, posted_at }, index) => (
            <li
              key={index}
              className="border-gradient-to-t gradient-sea-sky flex flex-col gap-6 rounded-xl bg-white px-6 py-4"
            >
              {/* Status */}
              <div className="flex justify-between">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={avatar}
                    alt=""
                    className="h-14 w-14 rounded-full"
                  />
                  <div>
                    <strong className="text-xl/6 font-semibold">{name}</strong>
                    <p className="text-sm/4 text-[#7A757D]">Medical Student</p>
                  </div>
                </div>
                <span className="text-[#7A757D]">{posted_at}</span>
              </div>
              {/* Body */}
              <p className="font-medium leading-5 text-[#7A757D]">{message}</p>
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
                <div className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 fill-coral"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17 4.5C14.9 4.5 13.05 5.55 12 7.2C10.95 5.55 9.1 4.5 7 4.5C3.7 4.5 1 7.2 1 10.5C1 16.45 12 22.5 12 22.5C12 22.5 23 16.5 23 10.5C23 7.2 20.3 4.5 17 4.5Z" />
                  </svg>
                  <span>1</span>
                  <span>Likes</span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
