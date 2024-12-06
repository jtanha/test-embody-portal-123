"use client";

import { Dialog, DialogContent } from "@/components/Dialog";
import { Asset, AssetTypes } from "@/components/models/AssetModel";
import User from "@/components/models/UserModel";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import UploadImg from "@/public/assets/dashboard/SvgjsSvg1001.png";
import { where } from "firebase/firestore";
import { ref } from "firebase/storage";
import { CloseCircle, DocumentUpload, Layer, Verify } from "iconsax-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function page() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<User | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string | null>(null);
  const [title, setTitle] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<Boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [isCreated, setIsCreated] = useState<boolean>(false);
  const [userId, setUserId] = useState<string | null>(null);
  const session = useSession();
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setUserId(session?.data?.user?.id);
  }, [session]);

  useEffect(() => {
    const fetchUser = async () => {
      console.log(userId);
      const getUser = await User.query(where("id", "==", userId));
      console.log(getUser);

      setUser(getUser[0]);
    };

    if (userId) {
      fetchUser();
    }
  }, [userId]);

  // Handle photo upload
  const handleFileInput = (files: FileList | null) => {
    if (files && files[0]) {
      setFile(files[0]);
    }
  };

  // submission handler
  const handleFormSubmit = async () => {
    setIsLoading(true);
    if (!description || !fileType || fileType == "" || !file) {
      setIsLoading(false);
      setIsError(true);
      return;
    }
    try {
      const fileTitle = file.name.replaceAll(" ", "_");
      setUploading(true);
    
      const fileUrl = await FirebaseStorage.upload(file, `asset/${fileTitle}`);

      const asset = new Asset();
      asset.path = fileUrl;
      asset.owner = user.getDocumentReference();
      asset.fileFormat = fileType;
      asset.description = description;
      asset.type = AssetTypes[fileType.toLocaleLowerCase()];

      await asset.create();
      setIsCreated(true);
      setIsLoading(false);
    } catch (error) {
      console.log(error.message);
      setIsLoading(false);
      setIsError(true);
    }
  };

  return (
    <main className="w-full overflow-y-scroll px-3">
      {/* Error Dialog */}
      <Dialog open={isError}>
        <DialogContent className="-gap-y-3 grid h-1/3 w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <CloseCircle size={50} />
          </div>
          <h1 className="-mt-5 text-center text-2xl text-white">
            Please Complete Data for{" "}
            <span className="font-extrabold text-[#951818]">Upload File</span>
          </h1>
          <button
            onClick={() => setIsError(false)}
            className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Close <CloseCircle size={20} />
          </button>
        </DialogContent>
      </Dialog>

      {/* Dialog for Success*/}
      <Dialog open={isCreated}>
        <DialogContent className="-gap-y-3 grid h-1/3 w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <Verify size={50} />
          </div>
          <h1 className="-mt-3 text-center text-2xl text-white">
            Your File{" "}
            <span className="font-extrabold text-[#01C07D]">Uploaded</span>
          </h1>
          <Link
            href={"/dashboard/contentLibrary"}
            onClick={() => setIsCreated(false)}
            className="m-auto -mt-5 flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Ok <Verify size={20} />
          </Link>
        </DialogContent>
      </Dialog>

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
        <div className="grid h-full w-full justify-items-center gap-y-4 rounded-lg border-4 border-dashed border-[#3F87FD] py-2">
          {file ? (
            <div className="mt-4 p-4 border border-gray-300 rounded-lg w-full max-w-md">
            <p className="text-sm text-gray-700">
              <strong>File Name:</strong> {file.name}
            </p>
            <p className="text-sm text-gray-700">
              <strong>File Size:</strong> {(file.size / 1024).toFixed(2)} KB
            </p>
          </div>
          ) : (
            <img src={UploadImg.src} alt="" />
          )}
          <p className="text-3xl">Drag and Drop Your File Here!</p>
          <p className="text-xl">
            Please <span className="font-bold">Upload</span> your files
          </p>
          <p className="text-xl">
            A max size should be <span className="font-bold">5MB</span>
          </p>
          <div className="flex gap-x-3">
            <input
              type="file"
              ref={inputRef}
              className="hidden"
              onChange={(e) => handleFileInput(e.target.files)}
            />
            <button
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-x-2 rounded-md bg-[#3B86A4] px-10 py-2 text-white"
            >
              <DocumentUpload size="20" /> Upload a File
            </button>
            <button className="rounded-md border-2 border-[#3B86A4] bg-white px-10 py-2 text-[#3B86A4]">
              Enter Data Manually
            </button>
          </div>
        </div>
      </section>
      {/* Save */}
      <section className="mt-5 flex h-fit w-full justify-center gap-5 rounded-lg bg-white p-5 shadow-sm">
        <div className="basis-1/2">
          <div>
            <p className="font-semibold">
              Title <span className="text-red-700">*</span>
            </p>
            <input
              type="text"
              placeholder="Title..."
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md border-2 px-4 py-2 text-base placeholder:text-[#8C94A3]"
            />
          </div>
          <textarea
            name=""
            placeholder="Description..."
            className="my-3 h-[200px] w-full basis-1/2 rounded-md border-2 p-2"
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="grid basis-1/2">
          <div>
            <p className="font-semibold">
              Type of file <span className="text-red-700">*</span>
            </p>
            <div className="flex w-full rounded-md border-2 border-neutral-200 pr-2">
              <select
                className="w-full basis-full rounded-md px-3 py-2.5 text-midnight placeholder-neutral-200 focus:outline-none"
                required
                onChange={(e) => setFileType(e.target.value)}
              >
                <option value="">Select Program</option>

                <option>PDF</option>
                <option>Gif</option>
                <option>3D</option>
                <option>Video</option>
                <option>Audio</option>
              </select>
            </div>
          </div>
          <button
            onClick={handleFormSubmit}
            className="text-md mt-4 flex basis-full gap-x-2 place-self-end rounded-lg bg-gradient-to-t from-[#21527C] to-[#3B86A4] px-20 py-2 font-bold text-white"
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
                saving ...
              </>
            ) : (
              "Save"
            )}
          </button>
        </div>
      </section>
    </main>
  );
}
