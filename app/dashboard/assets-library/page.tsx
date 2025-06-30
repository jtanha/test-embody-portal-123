"use client";

import { Dialog, DialogContent } from "@/components/Dialog";
import Loading from "@/components/Loading/Loading";
import { Asset } from "@/components/models/AssetModel";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { where } from "firebase/firestore";
import {
  ArrowLeft2,
  ArrowRight2,
  CloseCircle,
  DocumentUpload,
  Eye,
  Verify,
} from "iconsax-react";
import { SearchIcon } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AssetsPage() {
  const session = useSession();
  const [assetDocs, setAssetDocs] = useState<Asset[] | undefined>(undefined);
  const [isDelete, setIsDelete] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentAssets, setCurrentAssets] = useState<Asset[] | undefined>()
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1)


  const router = useRouter();

  useEffect(() => {
    const getAllAssets = async () => {
      if (session.status == "authenticated") {
        if (session.data.user.id != null || session.data.user.id != undefined) {
          const user = await new User({
            uid: session.data.user.id,
            email: session.data.user.email,
          }).getInstance();

          const assets = await Asset.query(
            where("owner", "==", user.getDocumentReference())
          );

          setAssetDocs(assets.values().toArray());
          setCurrentAssets(assets.values().toArray())
          setLoading(false);
        }
      }
    };
    getAllAssets();
  }, [session]);


  const numberOfPages = Math.ceil(assetDocs?.length / 8) || 1


  const assetNotif = (v) => {
    setSelectedAsset(v);
    setIsDelete(true);
  };

  const handlePreviosPage = () => {
    setCurrentPage(prevPage => {
      const newPage = prevPage - 1;
      setCurrentAssets(assetDocs.slice((newPage - 1) * 8, newPage * 8));
      return newPage;
    });
  };

  const handleNextPage = () => {
    setCurrentPage(prevPage => {
      const newPage = prevPage + 1;
      setCurrentAssets(assetDocs.slice((newPage - 1) * 8, newPage * 8));
      return newPage;
    });
  };

  const DeleteAsset = async () => {
    try {
      setIsDelete(false);
      setIsDeleting(true);

      await customFetch("/user/assets/delete", {
        userId: session?.data?.user?.uid,
        assetId: selectedAsset?.cmeAssetId,
      });

      const asset = new Asset(selectedAsset.aid);
      await asset.setData();
      await asset.delete();
      setIsSuccess(true);
      setIsDeleting(false);
    } catch (error) {
      setIsDeleting(false);
      setIsError(true);
    }
  };

  if (loading) {
    return <Loading />;
  }


  return (
    <main className="w-full">
      {/* Error Dialog */}
      <Dialog open={isDelete}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <CloseCircle size={50} />
          </div>
          <h1 className="-mt-5 text-center text-2xl text-white">
            Do you want to Delete this{" "}
            <span className="font-extrabold text-[#951818]">Asset File</span>?
          </h1>
          <button
            onClick={() => DeleteAsset()}
            className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#821111] py-3 text-white"
          >
            Yes <Verify size={20} />
          </button>
          <button
            onClick={() => setIsDelete(false)}
            className="m-auto -mt-5 flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            No <CloseCircle size={20} />
          </button>
        </DialogContent>
      </Dialog>
      {/* Uploading Dialog */}
      <Dialog open={isDeleting}>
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
          <h1 className="-mt-5 text-center text-2xl text-white">Deleting...</h1>
        </DialogContent>
      </Dialog>
      {/* Dialog for Success*/}
      <Dialog open={isSuccess}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <Verify size={50} />
          </div>
          <h1 className="-mt-3 text-center text-2xl text-white">
            Your File{" "}
            <span className="font-extrabold text-[#a21a1a]">Deleted</span>
          </h1>
          <button
            onClick={() => {
              setIsSuccess(false);
              window.location.reload();
            }}
            className="m-auto -mt-5 flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Ok <Verify size={20} />
          </button>
        </DialogContent>
      </Dialog>
      {/* unHandled Error Dialog */}
      <Dialog open={isError}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <CloseCircle size={50} />
          </div>
          <h1 className="-mt-5 text-center text-2xl text-white">
            There is a problem to{" "}
            <span className="font-extrabold text-[#951818]">Delete a File</span>
          </h1>
          <button
            onClick={() => setIsError(false)}
            className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Close <CloseCircle size={20} />
          </button>
        </DialogContent>
      </Dialog>
      {/* Header */}
      <section className="flex items-center justify-between p-5">
        <div className="flex flex-col">
          <h1 className="text-4xl font-extrabold">Asset Library</h1>
          <p className="text-sm">Access a curated collection of resources, tools, and materials to support and enhance your clinical education journey.</p>
        </div>
        <div className="mt-5 flex items-center gap-10 sm:mt-0">
          <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white p-2">
            <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
            <input
              type="text"
              placeholder="Search"
              className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={"/dashboard/assets-library/upload"}
              className="flex items-center justify-center gap-x-2 rounded-xl bg-[#21527C] px-5 py-1.5 text-lg text-white"
            >
              <DocumentUpload size="20" />
              Upload Asset
            </Link>
            {currentPage > 1 &&
              <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]" onClick={handlePreviosPage}>
                <ArrowLeft2 size={12} />
              </button>
            }
            <span className="self-center text-sm text-gray-600">{currentPage} of {numberOfPages}</span>
            {
              currentPage < numberOfPages && <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]" onClick={handleNextPage}>
                <ArrowRight2 size={12} />
              </button>
            }

          </div>
        </div>
      </section>
      {/* Content */}
      <section className="flex items-start justify-items-center gap-x-5">
        <section
          className={`grid w-full grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-2 overflow-y-auto overflow-x-hidden p-5`}
        >
          {currentAssets &&
            currentAssets.map((v, i) => (
              <div
                key={i}
                className="h-fit w-full rounded-2xl bg-white p-5 shadow-md"
              >
                <div className="mb-2 flex h-32 w-full items-center justify-center rounded-xl overflow-hidden object-contain border border-dashed border-[#3B86A4] text-4xl font-black text-[#3B86A4]">
                  {v.thumbnail ? <img src={v.thumbnail} /> : v.type}
                </div>
                <div className="flex justify-start p-2">
                  <div className="w-fit rounded-xl bg-[#3B86A433] px-3 py-1 text-xs text-[#3B86A4]">
                    {v.type}
                  </div>
                </div>
                <p className="text-lg font-semibold">{v.title}</p>
                <p className="text-sm font-medium">{v.description}</p>
                {/* <button className="mt-3 flex w-full items-center justify-center gap-x-2 rounded-xl bg-[#21527C] py-2 text-white">
                  <Eye size={20} />
                  View
                </button> */}
                <button
                  onClick={() => assetNotif(v)}
                  className="mt-3 flex w-full items-center justify-center gap-x-2 rounded-xl bg-[#a93f27] py-2 text-white"
                >
                  <CloseCircle size={20} />
                  Delete
                </button>
              </div>
            ))}
        </section>
      </section>
    </main>
  );
}
