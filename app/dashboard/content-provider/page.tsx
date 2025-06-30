'use client';

import { useQuery } from '@tanstack/react-query';
import { ContentData, ContentCategories, ContentsResponse } from '@/components/models/ContentsModel';
import { customFetch } from '@/components/providers/customFetch';
import Image from 'next/image';
import Loading from '../loading';
import { useSession } from 'next-auth/react';
import { Asset } from '@/components/models/AssetModel';
import { User } from '@/components/models/UserModel';
import { useRouter } from 'next/navigation';

// Custom hook for fetching contents
const useContents = () => {
    const session = useSession();
    return useQuery({
        queryKey: ['contents'],
        queryFn: async (): Promise<ContentData[]> => {
            const response = await customFetch('/contents?userId=' + session.data?.user?.uid) as ContentsResponse;
            return response?.data?.contents || [];
        },
        enabled: !!session.data?.user?.uid
    });
};

export default function ContentProviderPage() {
    const { data: contents = [], isLoading, error } = useContents();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loading />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-red-500 text-xl">Error: {error.message}</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Content Provider Dashboard</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {contents.map((content) => (
                    <ContentCard key={content.cid} content={content} />
                ))}
            </div>
        </div>
    );
}

function ContentCard({ content }: { content: ContentData }) {
    const router = useRouter();
    const session = useSession(); // Get the session

    const handlePurchase = async () => {
        // Add free content to assets
        const purchaseResponse = await customFetch('/contents/purchase', {
            contentId: content.cid,
            userId: session.data?.user?.uid
        });

        let user = new User({ uid: session.data?.user?.id, email: session.data?.user?.email });
        user = await user.getInstance()

        const asset = new Asset();
        asset.path = "";
        asset.title = content.title;
        asset.owner = user.getDocumentReference();
        asset.fileFormat = purchaseResponse.data.fileFormat;
        asset.description = content.description;
        asset.cmeAssetId = purchaseResponse.data.asset;
        asset.thumbnail = content.thumbnailUrls[0];
        asset.type = content.dimention

        await asset.create();

        router.push('/dashboard/assets-library');

    };

    return (
        <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                {content.thumbnailUrls && content.thumbnailUrls.length > 0 ? (
                    <Image
                        src={content.thumbnailUrls[0]}
                        alt={content.title}
                        fill
                        className="object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-400">No thumbnail</span>
                    </div>
                )}
            </div>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{content.category}</span>
            </div>
            <h2 className="text-xl font-semibold">{content.title}</h2>
            <p className="text-gray-600 mt-2 line-clamp-2">{content.description}</p>
            <div className="mt-4 flex justify-between items-center">
                <div className="text-right">
                    {parseInt(content.discount) > 0 ? (
                        <div>
                            <span className="line-through text-gray-400">${content.price}</span>
                            <span className="ml-2 font-bold text-green-600">
                                ${(parseFloat(content.price) * (1 - parseInt(content.discount) / 100)).toFixed(2)}
                            </span>
                        </div>
                    ) : (
                        <span className="font-bold">${content.price}</span>
                    )}
                </div>
            </div>
            <div className="mt-4">
                {
                    !content.isPurchased ? (
                        <>
                            {content.price === "0" ? (
                                <div className="space-y-2">
                                    <div className="text-green-600 font-semibold text-center">
                                        This content is free!
                                    </div>
                                    <button
                                        onClick={handlePurchase}
                                        className="w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                                    >
                                        Add to My Assets
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={handlePurchase}
                                    className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                                >
                                    Buy Now
                                </button>
                            )}
                        </>
                    ) :
                        (
                            <div className="space-y-2 text-center text-gray-500">
                                You have already purchased this content
                            </div>
                        )
                }

            </div>
        </div>
    );
}
