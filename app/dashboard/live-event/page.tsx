"use client";

import { UploadImageIcon } from "@/components/icons/UploadImageIcon";
import MuxUploader from "@mux/mux-uploader-react";
import { useCallback, useEffect, useRef, useState } from "react";

export default function Page() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDatetime, setStartDatetime] = useState("");
  const [endDatetime, setEndDatetime] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  const [message, setMessage] = useState("");

  const fileInputRef = useRef(null);

  const [uploadUrl, setUploadUrl] = useState("");
  const [asset, setAsset] = useState<any>(null);
  const [isShow, setIsShow] = useState(false);
  const [playbackId, setPlaybackId] = useState(null);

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

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
    setIsShow(!isShow);
  };

  const handleSchedule = async (e) => {
    e.preventDefault();

    try {

      console.log(asset);
      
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

      if (response.ok) {
        setMessage(`Live stream "${name}" scheduled successfully!`);
        console.log("Scheduled Stream:", data);
      } else {
        throw new Error(data.error || "Failed to schedule the live stream.");
      }
    } catch (error) {
      setMessage("Error scheduling live stream. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="w-full px-8">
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
                className={`${isShow ? "" : "hidden"}`}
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
              onClick={handleSchedule}
              className="flex rounded-md bg-gradient-to-b from-sea to-abyss px-14 py-2 text-white md:px-20"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
