"use client";

import { Dialog, DialogContent } from "@/components/Dialog";
import { Asset, AssetTypes } from "@/components/models/AssetModel";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import UploadImg from "@/public/assets/dashboard/SvgjsSvg1001.png";
import { CloseCircle, DocumentUpload, Layer, Verify } from "iconsax-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from 'uuid';

interface CreateAssetsResponseModel {
  apikey: string;
  asset: string;
  message: string;
}

const getAssetType = (fileType: string | null): AssetTypes | undefined => {
  if (!fileType) return undefined;
  const normalizedType = fileType.toLowerCase();
  switch (normalizedType) {
    case "pdf":
      return AssetTypes.PDF;
    case "gif":
      return AssetTypes.GIF;
    case "3d":
      return AssetTypes.ThreeDimentionalModel;
    case "video":
      return AssetTypes.Video;
    case "audio":
      return AssetTypes.Audio;
    case "photo":
      return AssetTypes.Photo;
    default:
      return undefined;
  }
};

export default function UploadAssetPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<User | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string | null>(null);
  const [title, setTitle] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<Boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [isBug, setIsBug] = useState<boolean>(false);
  const [isCreated, setIsCreated] = useState<boolean>(false);
  const [userId, setUserId] = useState<string | null>(null);
  const session = useSession();
  const [file, setFile] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [CMEUserId, setCMEUserId] = useState<string | null>(null);

  useEffect(() => {
    setUserId(session?.data?.user?.id);
    setCMEUserId(session?.data?.user?.uid);
  }, [session]);

  useEffect(() => {
    const fetchUser = async () => {
      const getUser = new User({ uid: userId, email: session.data.user.email });
      const user1 = await getUser.getInstance();

      setUser(user1);
    };

    if (userId) {
      fetchUser();
    }
  }, [userId]);

  // Handle file upload
  const handleFileInput = (files: FileList | null) => {
    if (files && files[0]) {
      setFile(files[0]);
    }
  };

  // Handle thumbnail upload
  const handleThumbnailInput = (files: FileList | null) => {
    if (files && files[0]) {
      setThumbnail(files[0]);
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
      if (userId != null) {

        const fileTitle = file.name.replaceAll(" ", "_");
        const uniqueFileTitle = `${fileTitle}-${uuidv4()}`;
        const uniquethumbnailTitle = `${uuidv4()}`;
        setUploading(true);

        const fileReference = await FirebaseStorage.upload(file, `/users/${user.uid}/assets/${uniqueFileTitle}`);
        const fileDownloadLink = await FirebaseStorage.getDownloadLinkFromReference(fileReference);

        const thumbnailReference = await FirebaseStorage.upload(thumbnail, `/users/${user.uid}/assets/${uniquethumbnailTitle}`);
        const thumbnailDownloadLink = await FirebaseStorage.getDownloadLinkFromReference(thumbnailReference);

        const createAssetsResponse = (await customFetch("/user/assets/add", {
          userId: CMEUserId,
          title: title,
          description: description,
          fileFormat: file.type,
          path: fileDownloadLink,
          thumbnail: thumbnailDownloadLink,
          type: getAssetType(fileType),
        })) as CreateAssetsResponseModel

        const asset = new Asset();
        asset.path = fileReference.fullPath;
        asset.title = title;
        asset.owner = user.getDocumentReference();
        asset.fileFormat = file.type;
        asset.description = description;
        asset.cmeAssetId = createAssetsResponse.asset;
        asset.thumbnail = thumbnailDownloadLink;

        const assetType = getAssetType(fileType);
        if (assetType) {
          asset.type = assetType;
        } else {
          setIsBug(true);
        }

        await asset.create();
        setIsCreated(true);
      }
    } catch (error) {
      console.log(error.message);
      setIsBug(true);
    } finally {
      setIsLoading(false);
      setUploading(false);
    }
  };

  return (
    <main className="w-full overflow-y-scroll px-3">
      {/* Error Dialog */}
      <Dialog open={isError}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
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

      {/* Uploading Dialog */}
      <Dialog open={uploading}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
            >
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke="#4fa1f0"
                stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="314"
                stroke-dashoffset="314"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="314;0"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle
                cx="60"
                cy="60"
                r="40"
                stroke="#93dbe9"
                stroke-width="6"
                stroke-linecap="round"
                stroke-dasharray="251"
                stroke-dashoffset="251"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="251;0"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle
                cx="60"
                cy="60"
                r="30"
                stroke="#e6a23c"
                stroke-width="4"
                stroke-linecap="round"
                stroke-dasharray="188"
                stroke-dashoffset="188"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="188;0"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>
          </div>
          <h1 className="-mt-5 text-center text-2xl text-white">
            Uploading...
          </h1>
        </DialogContent>
      </Dialog>

      {/* unHandled Error Dialog */}
      <Dialog open={isBug}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <CloseCircle size={50} />
          </div>
          <h1 className="-mt-5 text-center text-2xl text-white">
            There is a problem to{" "}
            <span className="font-extrabold text-[#951818]">Upload a File</span>
          </h1>
          <button
            onClick={() => setIsBug(false)}
            className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Close <CloseCircle size={20} />
          </button>
        </DialogContent>
      </Dialog>

      {/* Dialog for Success*/}
      <Dialog open={isCreated}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <Verify size={50} />
          </div>
          <h1 className="-mt-3 text-center text-2xl text-white">
            Your File{" "}
            <span className="font-extrabold text-[#01C07D]">Uploaded</span>
          </h1>
          <Link
            href={"/dashboard/assets-library"}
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
      <section className="w-full rounded-lg bg-white p-3 shadow-sm space-y-4">
        {/* Thumbnail */}
        <div className="grid h-full w-full justify-items-center gap-y-4 rounded-lg border-4 border-dashed border-[#3F87FD] py-2">
          {thumbnail ? (
            <div className="mt-4 w-full max-w-md rounded-lg border border-gray-300 p-4">
              <p className="text-sm text-gray-700">
                <strong>File Name:</strong> {thumbnail.name}
              </p>
              <p className="text-sm text-gray-700">
                <strong>File Size:</strong> {(thumbnail.size / 1024).toFixed(2)} KB
              </p>
            </div>
          ) : (
            <h2 className="text-4xl">Thumbnail</h2>
          )}
          <p className="text-3xl">Drag and Drop Your thumbanil Here!</p>
          <p className="text-xl">
            Please <span className="font-bold">Upload</span> your thumbnail
          </p>
          <p className="text-xl">
            A max size should be <span className="font-bold">2MB</span>
          </p>
          <div className="flex gap-x-3">
            <input
              type="file"
              ref={thumbnailInputRef}
              className="hidden"
              accept="image/*"
              onChange={(e) => handleThumbnailInput(e.target.files)}
            />
            <button
              onClick={() => thumbnailInputRef.current?.click()}
              className="flex items-center gap-x-2 rounded-md bg-[#3B86A4] px-10 py-2 text-white"
            >
              <DocumentUpload size="20" /> Upload a thumbnail
            </button>
          </div>
        </div>

        {/* File */}
        <div className="grid h-full w-full justify-items-center gap-y-4 rounded-lg border-4 border-dashed border-[#3F87FD] py-2">
          {file ? (
            <div className="mt-4 w-full max-w-md rounded-lg border border-gray-300 p-4">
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
            A max size should be <span className="font-bold">250MB</span>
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
                <option>Photo</option>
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
