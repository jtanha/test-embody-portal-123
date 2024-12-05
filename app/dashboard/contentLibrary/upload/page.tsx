import UploadImg from "@/public/assets/dashboard/SvgjsSvg1001.png";
import { DocumentUpload, Layer } from "iconsax-react";
import Link from "next/link";

export default function page() {
  return (
    <main className="w-full overflow-y-scroll px-3">
      {/* Header */}
      <section className="flex items-center justify-between p-5">
        <h1 className="text-4xl font-extrabold">Upload</h1>
        <div className="flex items-center gap-3">
          <Link
            href={""}
            className="flex items-center justify-center gap-x-2 rounded-xl bg-[#21527C] px-5 py-1.5 text-lg text-white"
          >
            <DocumentUpload size="20" />
            Upload
          </Link>
          <Link
            href={"/dashboard/contentLibrary/content"}
            className="flex items-center justify-center gap-x-2 rounded-xl bg-[#21527C] px-5 py-1.5 text-lg text-white"
          >
            <Layer size="20" />
            Contents
          </Link>
        </div>
      </section>
      {/* Content */}
      <section className="w-full rounded-lg bg-white p-3 shadow-sm">
        <div className="border-sky-500 grid h-full w-full justify-items-center gap-y-4 rounded-lg border-4 border-dashed py-2">
          <img src={UploadImg.src} alt="" />
          <p className="text-3xl">Drag and Drop Your File Here!</p>
          <p className="text-xl">
            Please <span className="font-bold">Upload</span> your files
          </p>
          <p className="text-xl">
            A max size should be <span className="font-bold">5MB</span>
          </p>
          <div className="flex gap-x-3">
            <button className="flex items-center gap-x-2 rounded-md bg-[#3B86A4] px-10 py-2 text-white">
              <DocumentUpload size="20" /> Upload a File
            </button>
            <button className="rounded-md border-2 border-[#3B86A4] bg-white px-10 py-2 text-[#3B86A4]">
              Enter Data Manually
            </button>
          </div>
        </div>
      </section>
      {/* Save */}
      <section className="mt-5 flex h-1/3 w-full justify-center gap-5 rounded-lg bg-white p-5 shadow-sm">
        <textarea
          name=""
          placeholder="Description..."
          className="m-3 h-full w-full basis-1/2 rounded-md border-2 p-2"
        />
        <div className="basis-1/2">
          <p className="font-semibold">
            Type of file <span className="text-red-700">*</span>
          </p>
          <div className="flex w-full rounded-md border border-neutral-200 pr-2">
            <select
              className="w-full basis-full rounded-md p-2 text-midnight placeholder-neutral-200 focus:outline-none"
              required
            >
              <option value="">Select Program</option>

              <option>PDF</option>
              <option>Gif</option>
              <option>3D</option>
              <option>Video</option>
              <option>Audio</option>
            </select>
          </div>
          <button className="text-md mt-4 self-end rounded-lg bg-gradient-to-t from-[#21527C] to-[#3B86A4] px-16 py-2 font-bold text-white">
            Save
          </button>
        </div>
      </section>
    </main>
  );
}
