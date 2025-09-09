"use client";

import { bahnschrift, BrushScriptMT } from "@/app/fonts";
import DownloadIcon from "@/components/icons/DownloadIcon";
import { customFetch } from "@/components/providers/customFetch";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { makeInitialUpperCase } from "@/lib/utils";
import certBG from "@/public/assets/pictures/certificate/icon.png";
import { useToPng } from "@hugocxl/react-to-image";
import Image from "next/image";
import { useEffect, useState } from "react";

function CarouselSize() {
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-sm"
    >
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <div>
                <div className="flex aspect-square items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{index + 1}</span>
                </div>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

interface CertificateInterface {
  activity_name: string;
  certificate_number: string;
  program_name: string;
  name: {
    first: string;
    last: string;
  };
  date: string;
}

export default function CerteficateIDPage({
  params,
}: {
  params: { certificateID: string };
}) {
  const [_, convert, ref] = useToPng<HTMLDivElement>({
    quality: 0.8,
    onSuccess: (data) => {
      const link = document.createElement("a");
      link.download = "my-image-name.jpeg";
      link.href = data;
      link.click();
    },
  });

  const certType = params.certificateID.split("~~")[0];
  const certId = params.certificateID.split("~~")[1];

  const [certificate, setCertificate] = useState<
    undefined | CertificateInterface
  >(undefined);

  useEffect(() => {
    const getCertData = async () => {
      const cert = (
        await customFetch(`/certificate`, {
          CertificateID: certId,
          CertificateType: certType,
        })
      ).certificate as CertificateInterface;
      cert.name.first = makeInitialUpperCase(cert.name.first);
      cert.name.last = makeInitialUpperCase(cert.name.last);
      setCertificate(cert);
    };

    getCertData();
  }, []);

  return (
    <main className="flex h-dvh w-full flex-col gap-6 p-10">
      {/* Header */}
      <div className="flex flex-wrap justify-between sm:flex-nowrap">
        <h2 className="text-[1.5rem] font-bold sm:text-[2rem]">
          Claim your Certificate ! ✨
        </h2>
        <div className="flex w-2/3 items-center gap-6 sm:w-full">
          <button
            onClick={convert}
            className="flex h-10 w-48 items-center justify-center gap-3 rounded-lg bg-coral px-2 text-fog drop-shadow-mild md:h-12"
          >
            <span className="text-nowrap text-sm font-semibold">Download</span>
            <DownloadIcon className="size-5 fill-fog" />
          </button>
          <button className="flex h-10 w-48 items-center justify-center gap-3 rounded-lg bg-abyss px-2 text-fog drop-shadow-mild md:h-12">
            <span className="text-nowrap text-sm font-semibold">
              Link To LinkedIn
            </span>
            <svg
              viewBox="0 0 20 20"
              className="size-5 fill-fog"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M15.8333 2.5C16.2754 2.5 16.6993 2.67559 17.0118 2.98816C17.3244 3.30072 17.5 3.72464 17.5 4.16667V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V4.16667C2.5 3.72464 2.67559 3.30072 2.98816 2.98816C3.30072 2.67559 3.72464 2.5 4.16667 2.5H15.8333ZM15.4167 15.4167V11C15.4167 10.2795 15.1304 9.5885 14.621 9.07903C14.1115 8.56955 13.4205 8.28333 12.7 8.28333C11.9917 8.28333 11.1667 8.71667 10.7667 9.36667V8.44167H8.44167V15.4167H10.7667V11.3083C10.7667 10.6667 11.2833 10.1417 11.925 10.1417C12.2344 10.1417 12.5312 10.2646 12.75 10.4834C12.9688 10.7022 13.0917 10.9989 13.0917 11.3083V15.4167H15.4167ZM5.73333 7.13333C6.10464 7.13333 6.46073 6.98583 6.72328 6.72328C6.98583 6.46073 7.13333 6.10464 7.13333 5.73333C7.13333 4.95833 6.50833 4.325 5.73333 4.325C5.35982 4.325 5.0016 4.47338 4.73749 4.73749C4.47338 5.0016 4.325 5.35982 4.325 5.73333C4.325 6.50833 4.95833 7.13333 5.73333 7.13333ZM6.89167 15.4167V8.44167H4.58333V15.4167H6.89167Z" />
            </svg>
          </button>
        </div>
      </div>
      {/* Content */}
      <div className="flex h-fit w-full flex-col justify-center overflow-x-scroll xl:h-full xl:items-center">
        <div
          ref={ref}
          className="relative max-h-[700px] min-h-[700px] min-w-[1300px] max-w-[1300px] bg-white"
        >
          {certificate ? (
            <CertificateComp certificate={certificate} />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-xl text-gray-500">Loading certificate...</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

const CertificateComp = ({
  certificate,
}: {
  certificate: CertificateInterface;
}) => {
  return (
    <div className="absolute left-0 top-0 h-full w-full bg-white px-[76px] py-[120px]">
      <Image className="absolute bottom-0 right-0 z-0" src={certBG} alt={""} />
      <span className="absolute right-4 top-2 text-stone-500">
        {certificate?.certificate_number}
      </span>
      <div className="relative z-10 max-w-[75%]">
        <h1
          className={`text-7xl font-extrabold text-abyss ${bahnschrift.className}`}
        >
          Certificate
        </h1>
        <h2
          className={
            "mt-1 text-3xl font-semibold text-coral " + bahnschrift.className
          }
        >
          OF APPRECIATION
        </h2>
        <h1
          className={
            "text-3xl font-semibold text-abyss " + bahnschrift.className
          }
        >
          <span className={"font-bold text-coral " + bahnschrift.className}>
            {certificate?.program_name}
          </span>
          / {certificate?.activity_name}
        </h1>
        <p className="mt-8 text-sm font-bold text-gray-700">
          THIS CERTIFICATE IS PROUDLY PRESENTED TO
        </p>
        <h1
          className={`mt-7 border-b pb-5 text-7xl ${BrushScriptMT.className}`}
        >
          {certificate?.name?.first} {certificate?.name?.last}
        </h1>
        <p className="mt-5 text-lg font-normal text-gray-700">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nobis
          doloremque deleniti dignissimos aliquam aperiam odio, mollitia,
          maiores, voluptatibus iusto eius cum expedita et illo! Harum, eum.
          Aperiam illo id nesciunt.
        </p>
        <div className="mt-10 flex max-w-[75%] items-center justify-between p-5">
          <div className="flex w-[210px] flex-col items-center justify-center gap-1">
            <p className="text-2xl font-bold">{certificate.date}</p>
            <span className="block h-[2px] w-full bg-gray-700"></span>
            <p className="text-xl font-bold text-gray-700">Date</p>
          </div>
          <div className="flex w-[210px] flex-col items-center justify-center gap-1">
            <p className="text-2xl font-bold">{"signature"}</p>
            <span className="block h-[2px] w-full bg-gray-700"></span>
            <p className="text-xl font-bold text-gray-700">Signature</p>
          </div>
        </div>
      </div>
    </div>
  );
};
