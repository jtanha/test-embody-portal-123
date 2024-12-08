"use client";

import * as Slider from "@radix-ui/react-slider";
import {
  ArrowLeft2,
  ArrowRight2,
  DocumentUpload,
  Eye,
  Layer,
  Setting4,
  Setting5,
} from "iconsax-react";
import { SearchIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ContentPage() {
  const [isFilter, setIsFilter] = useState(false);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="flex items-center justify-between p-5">
        <h1 className="text-4xl font-extrabold">Content Library</h1>
        <div className="mt-5 flex items-center gap-10 sm:mt-0">
          <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white p-2">
            <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
            <input
              type="text"
              placeholder="Search"
              className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
            />
          </div>
          <button
            onClick={() => setIsFilter(!isFilter)}
            className="flex items-center justify-center gap-x-2 rounded-xl bg-[#193F60] px-5 py-1.5 text-lg text-white"
          >
            <Setting5 size="20" />
            Filter
          </button>
          <div className="flex items-center gap-3">
            <Link
              href={"/dashboard/contentLibrary/upload"}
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
            <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]">
              <ArrowLeft2 size={12} />
            </button>
            <span className="self-center text-sm text-gray-600">1 of 1</span>
            <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]">
              <ArrowRight2 size={12} />
            </button>
          </div>
        </div>
      </section>
      {/* Content */}
      <section className="flex gap-x-5 items-start justify-items-center">
        <section
          className={`grid ${isFilter ? "w-3/4" : "w-full"} grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-2 overflow-y-auto overflow-x-hidden p-5`}
        >
          {["1", "2", "3", "4", "1", "2", "3", "4", , "1", "2", "3", "4"].map(
            (v, i) => (
              <div key={i} className="h-fit w-full rounded-2xl bg-white p-5 shadow-md">
                <img
                  src="https://s3-alpha-sig.figma.com/img/3195/bf1e/1fab0be703906409cb781cfbfc47b67b?Expires=1734307200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=CmbzxYyapYjQVP1X1uBa~Jrz6g6K-lIiQIdoN1BpWLGLCk-myDP1~boiiWEu41-e9Ws8Dqfy~d3b1GyWPNso6nquU9qGKigQKyt6Ggoizvqy~4OrptzdgDOzyXtbTm~dgTa~ntnHN4aAFURnrxISTmKIV94--hjA~aS7iRffIjX~Be-Bcqnkr1AORCow5RjQUfAUki9E4e2jKZD5egMwyOXeEgMxUstvUPFED-0-7ETOTTpIKDOhmbvIqC0w4PrruBGYDeFN-vMN4bzi0TftuAS3XUcZTc4wnYChWYVnaGxb0jSMWp8gciCRuK3BvmlEGJmSl8-DObShU3lpSlGvaQ__"
                  alt="content"
                  className="w-full rounded-xl"
                />
                <div className="flex justify-start p-2">
                  <div className="w-fit rounded-xl bg-[#3B86A433] px-3 py-1 text-xs text-[#3B86A4]">
                    3D
                  </div>
                </div>
                <p className="text-lg font-semibold">Alzheimer</p>
                <p className="text-sm font-medium">Best Of The Best</p>
                <button className="mt-3 flex w-full items-center justify-center gap-x-2 rounded-xl bg-[#21527C] py-2 text-white">
                  <Eye size={20} />
                  View
                </button>
              </div>
            )
          )}
        </section>
        {isFilter ? (
          <div className="animate-fadeIn -ml-5 mt-5 h-fit w-1/4 rounded-3xl border-2 border-[#21527C] bg-white p-5 shadow-md">
            <div className="flex items-center justify-start gap-x-3 text-lg font-bold text-[#21527C]">
              <Setting4 size={32} />
              Filter
            </div>
            <div className="mt-5 flex h-[38px] items-center gap-2 rounded-xl border border-[#272727] bg-white p-5">
              <input
                type="text"
                placeholder="Search"
                className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
              />
              <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
            </div>
            <p className="mt-3 text-lg font-bold text-[#21527C]">Type:</p>
            <div className="flex items-center justify-between px-5">
              <div className="flex items-center gap-x-2 text-[#21527C]">
                <input type="checkbox" />
                3D
              </div>
              <div className="flex items-center gap-x-2 text-[#1e4a70]">
                <input type="checkbox" />
                2D
              </div>
              <div className="flex items-center gap-x-2 text-[#21527C]">
                <input type="checkbox" className="rounded-full" />
                Gif
              </div>
            </div>
            <hr className="my-2" />
            <p className="mt-3 text-lg font-bold text-[#21527C]">Categories:</p>
            <div className="text-[#21527C]">
              <div className="flex items-center gap-x-2 text-[#21527C]">
                <input type="checkbox" className="rounded-full" />
                All Products
              </div>
              <div className="flex items-center gap-x-2 text-[#21527C]">
                <input type="checkbox" className="rounded-full" />
                Brain
              </div>
              <div className="flex items-center gap-x-2 text-[#21527C]">
                <input type="checkbox" className="rounded-full" />
                Heart
              </div>
              <div className="flex items-center gap-x-2 text-[#21527C]">
                <input type="checkbox" className="rounded-full" />
                Mental
              </div>
              <div className="flex items-center gap-x-2 text-[#21527C]">
                <input type="checkbox" className="rounded-full" />
                Kidney
              </div>
              <div className="flex items-center gap-x-2 text-[#21527C]">
                <input type="checkbox" className="rounded-full" />
                MRI
              </div>
            </div>
            <hr className="my-2" />
            <p className="mt-3 text-lg font-bold text-[#21527C]">
              Price filter
            </p>
            <div className="flex items-center gap-x-2 text-[#21527C]">
              <input type="checkbox" className="rounded-full" />
              Free
            </div>
            <div>
              <Slider.Root
                className="relative flex h-5 w-full touch-none select-none items-center"
                defaultValue={[50]}
                max={100}
                step={1}
              >
                <Slider.Track className="relative h-[3px] grow rounded-full bg-[#21527C]">
                  <Slider.Range className="absolute h-full rounded-full bg-[#21527C]" />
                </Slider.Track>
                <Slider.Thumb
                  className="shadow-blackA4 hover:bg-violet3 focus:shadow-blackA5 block size-5 rounded-[10px] bg-[#21527C] shadow-[0_2px_10px] focus:shadow-[0_0_0_5px] focus:outline-none"
                  aria-label="Volume"
                />
              </Slider.Root>
            </div>
            <div className="flex items-center justify-between text-xs">
              <p>
                <span className="font-bold text-[#21527C]">50$</span> from
              </p>
              <p>
                to <span className="font-bold text-[#21527C]">150$</span>
              </p>
            </div>
            <hr className="my-2" />

            <div className="flex justify-center">
              <button className="text-md mt-4 rounded-lg bg-gradient-to-t from-[#232323] to-[#21527C] px-10 py-2 font-bold text-white">
                Supply
              </button>
            </div>
          </div>
        ) : (
          ""
        )}
      </section>
    </div>
  );
}
