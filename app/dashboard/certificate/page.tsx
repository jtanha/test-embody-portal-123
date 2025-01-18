"use client";

import SearchIcon from "@/components/icons/SearchIcon";
import { CertificateModel } from "@/components/models/CertificateModel";
import { customFetch } from "@/components/providers/customFetch";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const CerteficatePage = () => {
  const [videoActivityCertificates, setVideoActivityCertificates] = useState<
    CertificateModel[] | null
  >(null);
  const [activityCertificates, setActivityCertificates] = useState<
    CertificateModel[] | null
  >(null);

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [certificatesPerPage] = useState(5);

  // Get the session
  const session = useSession();

  // get the user id eather from session or search params
  let userId: null | string;
  const userIdParams = useSearchParams().get("userId")

  if (userIdParams != null)
    userId = userIdParams
  else
    userId = session?.data?.user?.uid


  useEffect(() => {
    const getCertificates = async () => {
      const fetchResult = await customFetch("/certificates/user", {
        userId: userId,
      });
      const activityCertificates =
        fetchResult.activity_certificates as CertificateModel[];
      const videoActivityCertificates =
        fetchResult.video_activity_certificates as CertificateModel[];
      setVideoActivityCertificates(videoActivityCertificates);
      setActivityCertificates(activityCertificates);
      setLoading(false);
    };
    userId !== null && getCertificates();
  }, [userId]);

  // Handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  // Filtered certificates based on search term
  const filteredCertificates = activityCertificates?.filter((certificate) =>
    certificate.activity_name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastCertificate = currentPage * certificatesPerPage;
  const indexOfFirstCertificate = indexOfLastCertificate - certificatesPerPage;
  const currentCertificates =
    filteredCertificates?.slice(indexOfFirstCertificate, indexOfLastCertificate) || [];

  const totalPages = Math.ceil(
    (filteredCertificates?.length || 0) / certificatesPerPage
  );

  // Handle pagination click
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <main className="flex h-dvh w-full flex-col gap-6 p-10">
      {/* Header */}
      <div className="flex flex-wrap justify-between sm:flex-nowrap">
        <div className="flex flex-col">
          <h2 className="text-[2rem] font-bold">Download Certificate ! ✨</h2>
          <p className="text-sm">Access and save your certificates of achievement and credit.</p>
        </div>
        <div className="flex items-center gap-16">
          <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white p-2">
            <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
            />
          </div>
          <div className="flex gap-3 items-center">
            <button
              onClick={handlePreviousPage}
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]"
              disabled={currentPage === 1}
            >
              <ArrowLeft2 size={12} />
            </button>
            <span className=" text-sm">{currentPage} of {totalPages}</span>
            <button
              onClick={handleNextPage}
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]"
              disabled={currentPage === totalPages}
            >
              <ArrowRight2 size={12} />
            </button>
          </div>
        </div>
      </div>
      {/* Content */}
      {loading ? (
        <div className="flex h-screen w-full items-center justify-center">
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
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
          {currentCertificates.map((k, index) => (
            <div
              key={index}
              className="space-y-2 rounded-xl border-2 border-pink-300 bg-white p-4 shadow-xl"
            >
              <p className="">
                {k.activity_name != "All" ? k.activity_name : k.program_name}
              </p>
              <p className="text-xs text-stone-600">
                ID: {k.certificate_number}
              </p>
              <hr />
              <div className="flex items-center justify-between">
                <p className="text-sm">
                  <b>Type:</b> {k.activity_name != "All" ? "Activity" : "Program"}
                </p>
                <button className="flex max-h-8 items-center gap-3 rounded-lg bg-abyss px-4 text-fog drop-shadow-mild md:h-12">
                  <Link
                    className="flex w-full items-center"
                    href={
                      "/dashboard/certificate/" +
                      "activity" +
                      "~~" +
                      k.certificate_number
                    }
                  >
                    <span className="text-nowrap text-sm font-semibold">
                      View
                    </span>
                  </Link>
                </button>
              </div>
            </div>
          ))}
        </ul>
      )}
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense>
      <CerteficatePage />
    </Suspense>
  )
}
