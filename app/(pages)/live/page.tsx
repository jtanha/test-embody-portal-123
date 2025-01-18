"use client";

import HDivider from "@/components/HDivider";
import Image from "next/image";

import LiveStreamPlayer from "@/components/LiveVideo/StartLiveStream";
import Loading from "@/components/Loading/Loading";
import LiveVideo, { LiveVideoData } from "@/components/models/LiveVideo";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { ScrollArea } from "@/components/ui/scroll-area";
import avatar from "@/public/assets/avatars/jamal.png";
import Video_Png from "@/public/assets/live/Video.png";
import { useEffect, useState } from "react";

export default function LivePage() {
  const [loading, setLoading] = useState(true);
  const [fetchLive, setFetchLive] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [data, setData] = useState({
    playbackId: "",
    creator: {
      firstName: "",
      lastName: "",
      profile: null,
    },
    title: "",
    description: "",
  });

  useEffect(() => {
    const createStream = async () => {
      await customFetch("/livestream", {})
        .then((res) => {
          setData(res.livestream);
        })
        .catch((err) => console.log(err.message))
        .finally(() => {
          setLoading(false);
        })
        .finally(() => {
          setFetchLive(true);
        });
    };
    createStream();
  }, []);

  const [activeLiveVideos, setActiveLiveVideos] = useState<LiveVideoData | null>(null);

  useEffect(() => {
    const liveVideoStream = async () => {
      const live = await LiveVideo.query(); // Assuming LiveVideo.query fetches the data
      const liveVideosArray = live.values().toArray();

      // Filter videos based on the current time
      const currentTime = new Date();
      const activeVideos = liveVideosArray.filter((video: LiveVideoData) => {
        const startTime = video.startTime.toDate(); // Convert Timestamp to Date
        const endTime = video.endTime.toDate(); // Convert Timestamp to Date
        return currentTime >= startTime && currentTime <= endTime;
      });

      setActiveLiveVideos(activeVideos[0]);
    };

    if (fetchLive) {
      liveVideoStream();
    }
  }, [fetchLive]);

  useEffect(() => {
    const fetchUser = async () => {
      if (activeLiveVideos) {
        const getUser = (await User.query()).values().toArray();
        setUser(getUser.find((user) => user.uid === activeLiveVideos.hostId));
      }
    };

    fetchUser();
  }, [activeLiveVideos]);

  const calculateOffset = (startTime) => {
    const currentTime = new Date().getTime(); // Current time in milliseconds
    const startTimeMs = new Date(startTime).getTime(); // Convert startTime to milliseconds

    if (isNaN(startTimeMs)) {
      console.error("Invalid startTime provided");
      return 0; // Default offset
    }

    const offset = (currentTime - startTimeMs) / 1000; // Offset in seconds
    return offset > 0 ? offset : 0; // Ensure offset is not negative
  };

  if (loading) return <Loading />;

  return (
    <main className="mx-[8.5%] flex flex-col gap-4 px-4 py-12 md:gap-6 md:px-8 md:py-16 lg:flex-row">
      {/* Video */}
      {data.playbackId !== "" ? (
        <section className="flex w-full flex-col gap-4 md:gap-6">
          {/* Video */}
          <LiveStreamPlayer
            playId={data.playbackId}
            type="stream"
            startTimeOffset={""}
          />

          {/* Details */}
          <section className="space-y-3.5 md:space-y-4.5">
            <div className="flex flex-col gap-2 md:gap-6">
              <h1 className="font-alexandria text-base/6 font-bold md:text-xl/8 lg:text-2xl">
                {data.title || "Live Stream Not Found"}
              </h1>
              {/* Person */}
              <div className="flex justify-between gap-4">
                {/* Persona */}
                <div className="flex gap-3">
                  <Image
                    src={
                      data.creator.profile && data.creator.profile !== ""
                        ? data.creator.profile
                        : avatar
                    }
                    alt="avatar"
                    className="size-10 rounded-full"
                  />
                  <div className="space-y-px">
                    <strong className="text-sm font-bold text-abyss">
                      {data?.creator.firstName + " " + data?.creator.lastName}
                    </strong>
                    <p className="text-xs text-zinc-900/90">Teacher</p>
                  </div>
                </div>
                {/* Rating */}
                <div className="flex gap-1 self-start md:gap-4">
                  {/* Viewer */}
                  <div className="flex items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5 fill-sea md:size-6"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM15.61 8.34C16.68 8.34 17.54 9.2 17.54 10.27C17.54 11.34 16.68 12.2 15.61 12.2C14.54 12.2 13.68 11.34 13.68 10.27C13.67 9.2 14.54 8.34 15.61 8.34ZM11.97 9.12C11.97 7.82 10.91 6.76 9.61 6.76C8.3 6.76 7.25 7.81 7.25 9.12C7.25 10.42 8.31 11.48 9.61 11.48C10.91 11.48 11.97 10.42 11.97 9.12ZM9.61 15.89V19.64C7.21 18.89 5.31 17.04 4.47 14.68C5.52 13.56 8.14 12.99 9.61 12.99C10.14 12.99 10.81 13.07 11.51 13.21C9.87 14.08 9.61 15.23 9.61 15.89ZM11.21 19.96C11.47 19.99 11.73 20 12 20C15.39 20 18.28 17.88 19.45 14.91C18.53 14.15 16.68 13.76 15.61 13.76C14.15 13.76 11.21 14.47 11.21 15.89V19.96Z"
                        fillRule="evenodd"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-xs text-zinc-900/60 md:text-sm">
                      2.3k
                    </span>
                  </div>
                  {/* Comments */}
                  <div className="flex items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5 fill-sea md:size-6"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM6 14V11.53L12.88 4.65C13.08 4.45 13.39 4.45 13.59 4.65L15.36 6.42C15.56 6.62 15.56 6.93 15.36 7.13L8.47 14H6ZM10.5 14H17C17.55 14 18 13.55 18 13C18 12.45 17.55 12 17 12H12.5L10.5 14Z"
                        fillRule="evenodd"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm text-zinc-900/60 md:text-sm">
                      1.4k
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <HDivider className="hidden lg:block" />
            {/* About */}
            <div className="flex flex-col items-start gap-2 lg:gap-4">
              <h2 className="text-base/5 font-bold">About Course</h2>
              <p className="text-xs/6 text-zinc-900/60 lg:text-base/8">
                {data.description}
              </p>
            </div>
          </section>
        </section>
      ) : activeLiveVideos ? (
        <section className="flex w-full flex-col gap-4 md:gap-6">
          {/* Video */}
          <LiveStreamPlayer
            playId={activeLiveVideos.streamId}
            type="asset"
            startTimeOffset={calculateOffset(
              activeLiveVideos.startTime.toDate()
            )}
          />

          {/* Details */}
          <section className="space-y-3.5 md:space-y-4.5">
            <div className="flex flex-col gap-2 md:gap-6">
              <h1 className="font-alexandria text-base/6 font-bold md:text-xl/8 lg:text-2xl">
                {activeLiveVideos.title || "Live Stream Not Found"}
              </h1>
              {/* Person */}
              <div className="flex justify-between gap-4">
                {/* Persona */}
                <div className="flex gap-3">
                  <Image
                    src={user?.profile ? user?.profile : avatar}
                    alt="avatar"
                    className="size-10 rounded-full"
                  />
                  <div className="space-y-px">
                    <strong className="text-sm font-bold text-abyss">
                      {user?.name?.first + " " + user?.name?.last}
                    </strong>
                    <p className="text-xs text-zinc-900/90">Teacher</p>
                  </div>
                </div>
                {/* Rating */}
                <div className="flex gap-1 self-start md:gap-4">
                  {/* Viewer */}
                  <div className="flex items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5 fill-sea md:size-6"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM15.61 8.34C16.68 8.34 17.54 9.2 17.54 10.27C17.54 11.34 16.68 12.2 15.61 12.2C14.54 12.2 13.68 11.34 13.68 10.27C13.67 9.2 14.54 8.34 15.61 8.34ZM11.97 9.12C11.97 7.82 10.91 6.76 9.61 6.76C8.3 6.76 7.25 7.81 7.25 9.12C7.25 10.42 8.31 11.48 9.61 11.48C10.91 11.48 11.97 10.42 11.97 9.12ZM9.61 15.89V19.64C7.21 18.89 5.31 17.04 4.47 14.68C5.52 13.56 8.14 12.99 9.61 12.99C10.14 12.99 10.81 13.07 11.51 13.21C9.87 14.08 9.61 15.23 9.61 15.89ZM11.21 19.96C11.47 19.99 11.73 20 12 20C15.39 20 18.28 17.88 19.45 14.91C18.53 14.15 16.68 13.76 15.61 13.76C14.15 13.76 11.21 14.47 11.21 15.89V19.96Z"
                        fillRule="evenodd"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-xs text-zinc-900/60 md:text-sm">
                      2.3k
                    </span>
                  </div>
                  {/* Comments */}
                  <div className="flex items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5 fill-sea md:size-6"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM6 14V11.53L12.88 4.65C13.08 4.45 13.39 4.45 13.59 4.65L15.36 6.42C15.56 6.62 15.56 6.93 15.36 7.13L8.47 14H6ZM10.5 14H17C17.55 14 18 13.55 18 13C18 12.45 17.55 12 17 12H12.5L10.5 14Z"
                        fillRule="evenodd"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm text-zinc-900/60 md:text-sm">
                      1.4k
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <HDivider className="hidden lg:block" />
            {/* About */}
            <div className="flex flex-col items-start gap-2 lg:gap-4">
              <h2 className="text-base/5 font-bold">About Course</h2>
              <p className="text-xs/6 text-zinc-900/60 lg:text-base/8">
                {activeLiveVideos.description}
              </p>
            </div>
          </section>
        </section>
      ) : (
        <section className="flex w-full justify-center">
          <div className="relative flex justify-center">
            <img
              src={Video_Png.src}
              alt="Live Program"
              className="h-auto w-full"
            />
            {/* <h1 className="absolute bottom-20 z-10 bg-opacity-50 p-4 text-2xl font-bold text-[#5194AF]">
              Oops! There’s nothing live at the moment.
            </h1> */}
            <p className="absolute bottom-20 z-10 bg-opacity-50 p-4 text-2xl font-bold text-white">
              There’s nothing live right now, but exciting new sessions are on the way. Check back soon to join in!
            </p>
          </div>
        </section>
      )}

      {/* Chat */}
      <section className="gradient-sky-coral border-gradient-to-t hidden h-[58%] w-full flex-col rounded-2xl bg-white lg:max-w-xs">
        {/* Header */}
        <div className="flex flex-col p-2.5 ps-4">
          <h3 className="text-base/4 font-bold">Live Chat Webinar</h3>
          <p className="font-sans text-xs/4 text-sea">{241} Active users</p>
        </div>
        {/* Body */}
        <ScrollArea className="[&>[data-radix-scroll-area-viewport]>div]:h-fulls h-[400px]">
          {/* <div className=""> */}
          <ol className="me-px flex h-full flex-col justify-end">
            {Array.from({ length: 90 }).map((_, index) => (
              <li key={index} className="flex gap-2 p-2">
                <Image
                  src={avatar}
                  alt="avatar"
                  className="h-9 w-9 rounded-full"
                />
                <div className="text-[0.625rem] leading-4">
                  <strong className="font-bold">Crystal Moon</strong>
                  <p className="max-w-60 text-wrap text-zinc-900/90">
                    @Addison rae yow you&#39;re not alone, me too here
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </ScrollArea>
        {/* Send message */}
        <div className="px-2 py-6">
          <div className="mx-2 flex items-center justify-between rounded-xl bg-sky p-0.5 ps-4">
            <input
              type="text"
              placeholder="Ask Something..."
              className="bg-transparent text-sm text-white placeholder:text-fog/90 focus:outline-none"
            />
            <button className="rounded-lg p-1.5">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 fill-fog"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M3.67909 20.4L21.1265 12.92C21.9364 12.57 21.9364 11.43 21.1265 11.08L3.67909 3.60002C3.01919 3.31002 2.2893 3.80002 2.2893 4.51002L2.2793 9.12002C2.2793 9.62002 2.64924 10.05 3.14917 10.11L17.2771 12L3.14917 13.88C2.64924 13.95 2.2793 14.38 2.2793 14.88L2.2893 19.49C2.2893 20.2 3.01919 20.69 3.67909 20.4V20.4Z" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
