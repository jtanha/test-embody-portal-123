"use client";

import { Dialog, DialogContent } from "@/components/Dialog";
import { UploadImageIcon } from "@/components/icons/UploadImageIcon";
import LiveVideo from "@/components/models/LiveVideo";
import MuxUploader from "@mux/mux-uploader-react";
import { Timestamp } from "firebase/firestore";
import { Add, CloseCircle, CloseSquare, Verify } from "iconsax-react";
import moment from "moment";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export default function Page() {
  // State variables for form fields, modals, and upload progress
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDatetime, setStartDatetime] = useState("");
  const [endDatetime, setEndDatetime] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  const fileInputRef = useRef(null);

  const [uploadUrl, setUploadUrl] = useState("");
  const [asset, setAsset] = useState<any | null>(null);
  const [isShow, setIsShow] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [askCreate, setAskCreate] = useState<boolean>(false);
  const [isCreated, setIsCreated] = useState<boolean>(false);
  const [isBug, setIsBug] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);

  const session = useSession();

  // Fetch the upload URL on component mount
  useEffect(() => {
    const fetchUploadUrl = async () => {
      try {
        const response = await fetch("/api/upload-video", { method: "POST" });

        if (response.ok) {
          const data = await response.json();
          setUploadUrl(data.url);
          setAsset(data);
        } else {
          console.error(
            `Failed to fetch upload URL. Status: ${response.status}`
          );
        }
      } catch (error) {
        console.error("Error fetching upload URL:", error);
      }
    };

    fetchUploadUrl();
  }, []);

  // Handle file drop for previewing the uploaded file
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  // Toggle file input modal
  const handleButtonClick = () => {
    fileInputRef.current?.click();
    setIsShow(!isShow);
  };

  // Validate input fields and show confirmation dialog
  const handleCreate = (e) => {
    e.preventDefault();

    if (
      title === "" ||
      description === "" ||
      startDatetime === "" ||
      endDatetime === "" ||
      !asset
    ) {
      setIsError(true);
    } else {
      setAskCreate(true);
    }
  };

  // Submit the live event to the backend
  const handleSchedule = async () => {
    setIsLoading(true);
    setAskCreate(false);
    setUploading(true);
    try {
      const response = await fetch("/api/create-live", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: asset.id,
        }),
      });

      const data = await response.json();

      const liveVideo = new LiveVideo(data.asset_id);
      liveVideo.assetId = data.asset_id;
      liveVideo.title = title;
      liveVideo.description = description;
      liveVideo.startTime = Timestamp.fromMillis(
        moment(startDatetime).valueOf()
      );
      liveVideo.endTime = Timestamp.fromMillis(moment(endDatetime).valueOf());
      liveVideo.recordedVideoUrl = asset.url;
      liveVideo.status = "idle";
      liveVideo.hostId = session?.data?.user?.id;

      await liveVideo.create();
      setIsCreated(true);
    } catch (error) {
      console.error(error);
      setIsBug(true);
    } finally {
      setUploading(false);
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full px-8">
      {/* Error Dialog */}
      <Dialog open={isError}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <CloseCircle size={50} />
          </div>
          <h1 className="-mt-5 text-center text-2xl text-white">
            Please Complete Data for{" "}
            <span className="font-extrabold text-[#951818]">
              Live Video Event
            </span>
          </h1>
          <button
            onClick={() => setIsError(false)}
            className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Close <CloseCircle size={20} />
          </button>
        </DialogContent>
      </Dialog>
      {/* Ask To Create Event Dialog */}
      <Dialog open={askCreate}>
        <DialogContent className="-gap-y-3 grid h-1/2 w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <Add size={42} />
          </div>
          <h1 className="text-center text-2xl text-white">
            Create Live Event ?
          </h1>
          <p className="text-center text-sm text-white">
            You have scheduled an event titled
            <span className="font-extrabold text-red-700">{title}</span> on{" "}
            <span className="font-extrabold text-red-700">
              {startDatetime.split("T")[0]}
            </span>
            , at{" "}
            <span className="font-extrabold text-red-700">
              {endDatetime.split("T")[1]}
            </span>{" "}
            with{" "}
          </p>
          <button
            onClick={handleSchedule}
            className="m-auto flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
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
                saving...
              </>
            ) : (
              <div className="flex cursor-pointer items-center justify-center gap-x-2">
                Yes <Verify size={20} />
              </div>
            )}
          </button>
          <button
            onClick={() => setAskCreate(false)}
            className="m-auto -mt-5 flex cursor-pointer items-center justify-center gap-x-2 rounded-md bg-transparent text-white"
          >
            No <CloseSquare size={20} />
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
            Your Event{" "}
            <span className="font-extrabold text-[#01C07D]">Created</span>
          </h1>
          <Link
            href={"/dashboard/live-event"}
            onClick={() => setIsCreated(false)}
            className="m-auto -mt-5 flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Ok <Verify size={20} />
          </Link>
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
            <span className="font-extrabold text-[#951818]">
              Create Live Event
            </span>
          </h1>
          <button
            onClick={() => setIsBug(false)}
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
      <h2 className="mb-10 mt-12 text-2xl font-semibold text-midnight md:mt-19 md:text-3xl lg:text-5xl">
        Live Event
      </h2>
      <div className="rounded-lg bg-white">
        <form
          className="px-4 py-5"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="mb-8 flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-neutral-200 px-4 py-6 text-center transition hover:border-[#0EA5E9]"
          >
            <label htmlFor="imageUpload" className="h-full w-full">
              {!preview ? (
                <div className="flex flex-col items-center justify-center">
                  <UploadImageIcon />
                  <div>
                    <label htmlFor="imageUpload">
                      <button
                        type="button"
                        onClick={handleButtonClick}
                        className="mt-3 font-medium text-[#0EA5E9]"
                      >
                        Click to upload
                      </button>
                    </label>
                    <span className="font mb-2 mt-1 font-medium text-gray-500">
                      {" "}
                      or drag and drop
                    </span>

                    <p className="mt-1 text-base text-gray-400">
                      MP4 less than 20MB
                    </p>
                  </div>
                </div>
              ) : (
                <div className="w-full">
                  <img
                    src={preview}
                    alt="Preview"
                    className="mx-auto max-h-40 rounded-md"
                  />
                  <p className="mt-2 text-gray-500">Drag and drop to replace</p>
                </div>
              )}
            </label>
            {uploadUrl ? (
              <MuxUploader
                className={`${isShow ? "" : "hidden"} mt-3 w-1/3`}
                ref={fileInputRef}
                endpoint={uploadUrl}
                onError={(error) => console.error("Upload error:", error)}
              />
            ) : (
              <p>Loading upload URL...</p>
            )}
          </div>

          <div className="mb-8 flex flex-col">
            <label htmlFor="title" className="mb-1 text-sm text-midnight">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Title"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
              required
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-8 flex flex-col">
            <label
              htmlFor="startDateAndTime"
              className="mb-1 text-sm text-midnight"
            >
              Start Date/Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="date1"
              name="startDateAndTime"
              placeholder="11/28/2024"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-200 focus:outline-none"
              required
              onChange={(e) => setStartDatetime(e.target.value)}
            />
          </div>

          <div className="mb-8 flex flex-col">
            <label htmlFor="time" className="mb-1 text-sm text-midnight">
              End Date/Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="date2"
              name="time"
              placeholder="10:00 AM"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-200 focus:outline-none"
              required
              onChange={(e) => setEndDatetime(e.target.value)}
            />
          </div>

          <div className="mb-8 flex flex-col">
            <label htmlFor="description" className="mb-1 text-sm text-midnight">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Description"
              className="h-[145px] resize-none rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
              required
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleCreate}
              className={`flex rounded-md bg-gradient-to-b from-sea to-abyss px-14 py-2 text-white md:px-20 ${
                isLoading ? "justify-center bg-gray-400" : ""
              }`}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
