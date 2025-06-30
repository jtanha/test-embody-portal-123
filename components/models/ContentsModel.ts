import { AssetTypes } from "./AssetModel";

export enum ContentCategories {
    NotSpecified = "notSpecified",
    Brain = "brain",
    Liver = "liver",
    Heart = "heart",
    Kidney = "kidney",
    Pancreas = "pancreas",
    Stomach = "stomach",
}

export interface ContentData {
    cid: string;
    title: string;
    description: string;
    dimention: AssetTypes;
    price: string;
    discount: string;
    category: ContentCategories;
    thumbnailUrls: string[];
    createdAt: number;
    updatedAt: number;
    isPurchased: boolean;
}

export interface ContentsResponse {
    message: string;
    status: boolean;
    apikey: string;
    data: {
        contents: ContentData[];
        total: number;
    };
}