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
import { useState, useMemo, useEffect } from 'react';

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
    const [search, setSearch] = useState('');
    const [categories, setCategories] = useState<string[]>([]);
    const [category, setCategory] = useState('');

    // Filter contents by title (case-insensitive)
    const filteredContents = useMemo(() => {
        if (!search) return contents;
        return contents.filter(content =>
            content.title.toLowerCase().includes(search.toLowerCase())
        );
    }, [contents, search]);

    const filteredContentsByCategory = useMemo(() => {
        if (!category) return filteredContents;
        return filteredContents.filter(content => content.category === category);
    }, [filteredContents, category]);

    useEffect(() => {
        setCategories(contents.map(content => content.category));
    }, [contents]);



    if (isLoading) {
        return (
            <div className="flex items-center justify-center w-full min-h-screen">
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
            <header className="flex flex-col lg:flex-row justify-between items-center mb-12">
                <h1 className="text-2xl font-bold mb-4 lg:mb-0">Content Provider</h1>
                <section className="flex flex-col lg:flex-row gap-8">
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full md:w-1/2 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex flex-col lg:flex-row gap-4">
                        <span className='text-sm text-gray-500'>Filter by Category:</span>
                        <select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">All Categories</option>
                            {categories.map(category => (
                                <option key={category} value={category}>{category}</option>
                            ))}
                        </select>
                    </div>
                </section>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredContentsByCategory.map((content) => (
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
