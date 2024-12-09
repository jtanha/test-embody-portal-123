"use client";

import { Asset } from "@/components/models/AssetModel";
import User from "@/components/models/UserModel";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import { where } from "firebase/firestore";
import {
  ArrowLeft2,
  ArrowRight2,
  DocumentUpload,
  Eye,
} from "iconsax-react";
import { SearchIcon } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AssetsPage() {

  const session = useSession()
  const [assetDocs, setAssetDocs] = useState<Asset[] | undefined>(undefined)

  useEffect(() => {

    const getAllAssets = async () => {
      if (session.status == "authenticated") {
        if (session.data.user.id != null || session.data.user.id != undefined) {
          const user = await (new User({ uid: session.data.user.id, email: session.data.user.email })).getInstance()

          const assets = await Asset.query(where("owner", "==", user.getDocumentReference()))
          setAssetDocs(assets.values().toArray());
          
        }
      }
    }

    getAllAssets();

  }, [session]);

  return (
    <main className="w-full">
      {/* Header */}
      <section className="flex items-center justify-between p-5">
        <h1 className="text-4xl font-extrabold">Assets Library</h1>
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
        <section className={`grid w-full grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-2 overflow-y-auto overflow-x-hidden p-5`}>
          {assetDocs && assetDocs.map(
            (v, i) => (
              <div key={i} className="h-fit w-full rounded-2xl bg-white p-5 shadow-md">
                {/* <img
                  src={"#"}
                  alt={v.title}
                  className="w-full rounded-xl"
                /> */}
                <div className="h-32 rounded-xl border mb-2 border-[#3B86A4] border-dashed w-full text-4xl font-black text-[#3B86A4] flex items-center justify-center">
                  {v.type}
                </div>
                <div className="flex justify-start p-2">
                  <div className="w-fit rounded-xl bg-[#3B86A433] px-3 py-1 text-xs text-[#3B86A4]">
                    {v.type}
                  </div>
                </div>
                <p className="text-lg font-semibold">{v.title}</p>
                <p className="text-sm font-medium">{v.description}</p>
                <button className="mt-3 flex w-full items-center justify-center gap-x-2 rounded-xl bg-[#21527C] py-2 text-white">
                  <Eye size={20} />
                  View
                </button>
              </div>
            )
          )}
        </section>
      </section>
    </main>
  );
}
