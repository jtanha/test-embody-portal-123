
"use client";

import { cn } from "@/lib/utils";
import React from "react";

type IconProps = React.HTMLAttributes<SVGElement>;

export function ClockIcon({ className }: IconProps) {
    return (
        <svg width="25" height="24" className={className} viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.5 21C17.4706 21 21.5 16.9706 21.5 12C21.5 7.02944 17.4706 3 12.5 3C7.52944 3 3.5 7.02944 3.5 12C3.5 16.9706 7.52944 21 12.5 21Z" stroke="#A1A5B3" strokeWidth="1.5" strokeMiterlimit="10" />
            <path d="M12.5 6.75V12H17.75" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    );
}

export function BaseLineMergeIcon({ className }: IconProps) {
    return (
        <svg width="25" height="24" className={className} viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.4998 20.41L18.9098 19L15.4998 15.59L14.0898 17L17.4998 20.41ZM7.99984 8H11.4998V13.59L6.08984 19L7.49984 20.41L13.4998 14.41V8H16.9998L12.4998 3.5L7.99984 8Z" fill="#A1A5B2" />
        </svg>
    );
}

export function CategoryLightIcon({ className }: IconProps) {
    return (
        <svg width="25" height="24" className={className} viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.5 10C19.1569 10 20.5 8.65685 20.5 7C20.5 5.34315 19.1569 4 17.5 4C15.8431 4 14.5 5.34315 14.5 7C14.5 8.65685 15.8431 10 17.5 10Z" stroke="#A1A5B2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7.5 20C9.15685 20 10.5 18.6569 10.5 17C10.5 15.3431 9.15685 14 7.5 14C5.84315 14 4.5 15.3431 4.5 17C4.5 18.6569 5.84315 20 7.5 20Z" stroke="#A1A5B2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14.5 14H20.5V19C20.5 19.2652 20.3946 19.5196 20.2071 19.7071C20.0196 19.8946 19.7652 20 19.5 20H15.5C15.2348 20 14.9804 19.8946 14.7929 19.7071C14.6054 19.5196 14.5 19.2652 14.5 19V14ZM4.5 4H10.5V9C10.5 9.26522 10.3946 9.51957 10.2071 9.70711C10.0196 9.89464 9.76522 10 9.5 10H5.5C5.23478 10 4.98043 9.89464 4.79289 9.70711C4.60536 9.51957 4.5 9.26522 4.5 9V4Z" stroke="#A1A5B2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function BarChartIcon({ className }: IconProps) {
    return (
        <svg width="24" height="24" className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 20V10" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 20V4" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 20V16" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function UsersIcon({ className }: IconProps) {
    return (
        <svg width="24" height="24" className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.25 15C10.9424 15 13.125 12.8174 13.125 10.125C13.125 7.43261 10.9424 5.25 8.25 5.25C5.55761 5.25 3.375 7.43261 3.375 10.125C3.375 12.8174 5.55761 15 8.25 15Z" stroke="#A1A5B3" strokeWidth="1.5" strokeMiterlimit="10" />
            <path d="M14.5703 5.43173C15.2408 5.24281 15.9441 5.19978 16.6326 5.30552C17.3212 5.41126 17.9791 5.66333 18.562 6.04475C19.1449 6.42616 19.6393 6.92807 20.012 7.51666C20.3846 8.10525 20.6268 8.76685 20.7221 9.45692C20.8175 10.147 20.764 10.8495 20.565 11.5171C20.366 12.1847 20.0263 12.8019 19.5687 13.3272C19.1111 13.8524 18.5463 14.2735 17.9123 14.5621C17.2782 14.8507 16.5897 15.0001 15.8931 15.0001" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M1.5 18.5059C2.26138 17.4229 3.27215 16.539 4.44698 15.9288C5.62182 15.3186 6.92623 15.0001 8.25008 15C9.57393 14.9999 10.8784 15.3184 12.0532 15.9285C13.2281 16.5386 14.239 17.4225 15.0004 18.5054" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.8926 15C17.2166 14.999 18.5213 15.3171 19.6962 15.9273C20.8712 16.5375 21.8819 17.4218 22.6426 18.5054" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function LanguageIcon({ className }: IconProps) {
    return (
        <svg width="24" height="24" className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.5 10.5H16.5" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10.5 13.5H16.5" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M19.5 3.75H4.5C4.08579 3.75 3.75 4.08579 3.75 4.5V19.5C3.75 19.9142 4.08579 20.25 4.5 20.25H19.5C19.9142 20.25 20.25 19.9142 20.25 19.5V4.5C20.25 4.08579 19.9142 3.75 19.5 3.75Z" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7.5 3.75V20.25" stroke="#A1A5B3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function GameIcon({ className }: IconProps) {
    return (
        <svg width="24" height="24" className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.9062 5.796L12.0234 7.46943L9.12844 5.796L12.0234 4.12256L14.9062 5.796ZM19.2975 8.33615L16.4025 10.0096L19.2975 11.683L22.1803 10.0096L19.2975 8.33615ZM5.49797 12.1162L8.39297 13.7896L11.2758 12.1162L8.39297 10.4427L5.49797 12.1162ZM12.038 8.33943L9.14297 10.0129L12.038 11.6863L14.9208 10.0129L12.038 8.33943ZM1.45312 13.986L4.35938 15.659V12.3308L1.45312 10.6597V13.9879V13.986ZM18.9375 12.7672L16.0312 14.4402V17.7655L18.9375 16.094V12.7672ZM8.38547 6.23287L5.49047 7.90631L8.38547 9.57975L11.2683 7.90631L8.38547 6.23287ZM5.10938 16.0926L8.01562 17.7655V14.4402L5.10938 12.7672V16.0954V16.0926ZM15.6755 10.4465L12.7805 12.1199L15.6755 13.7933L18.5583 12.1199L15.6755 10.4465ZM11.6719 16.5496L8.76562 14.8762V18.2043L11.6719 19.8777V16.5496ZM15.2812 14.8776L12.4219 16.5496V19.8749L15.2812 18.2033V14.8776ZM15.6595 6.22912L12.7645 7.90256L15.6595 9.576L18.5423 7.90256L15.6595 6.22912ZM4.75641 8.33615L1.86094 10.0096L4.75594 11.683L7.63875 10.0096L4.75641 8.33615ZM22.5469 10.6672L19.6875 12.3388V15.6641L22.5469 13.9926V10.6672ZM9.13547 14.2265L12.0305 15.8999L14.9133 14.2265L12.0305 12.553L9.13547 14.2265Z" fill="#A1A5B2" />
        </svg>
    );
}

export function TrophyIcon({ className }: IconProps) {
    return (
        <svg width="24" height="24" className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.25 5.25V10.4153C5.25 14.1372 8.227 17.2222 11.9488 17.2498C12.8395 17.2566 13.7228 17.087 14.5476 16.7508C15.3725 16.4146 16.1226 15.9185 16.7548 15.291C17.3871 14.6636 17.8889 13.9172 18.2313 13.0949C18.5737 12.2727 18.75 11.3907 18.75 10.5V5.25C18.75 5.05109 18.671 4.86032 18.5303 4.71967C18.3897 4.57902 18.1989 4.5 18 4.5H6C5.80109 4.5 5.61032 4.57902 5.46967 4.71967C5.32902 4.86032 5.25 5.05109 5.25 5.25Z" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 21H15" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 17.25V21" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18.582 12H19.4993C20.295 12 21.058 11.6839 21.6206 11.1213C22.1832 10.5587 22.4993 9.79565 22.4993 9V7.5C22.4993 7.30109 22.4203 7.11032 22.2796 6.96967C22.139 6.82902 21.9482 6.75 21.7493 6.75H18.7493" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5.43432 12H4.48828C3.69263 12 2.92957 11.6839 2.36696 11.1213C1.80435 10.5587 1.48828 9.79565 1.48828 9V7.5C1.48828 7.30109 1.5673 7.11032 1.70795 6.96967C1.8486 6.82902 2.03937 6.75 2.23828 6.75H5.23828" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}


export function NotepadIcon({ className }: IconProps) {
    return (
        <svg width="24" height="24" className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12.0005H15" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 15.0005H15" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5.25 3.75049H18.75C18.9489 3.75049 19.1397 3.82951 19.2803 3.97016C19.421 4.11081 19.5 4.30158 19.5 4.50049V18.7505C19.5 19.3472 19.2629 19.9195 18.841 20.3415C18.419 20.7634 17.8467 21.0005 17.25 21.0005H6.75C6.15326 21.0005 5.58097 20.7634 5.15901 20.3415C4.73705 19.9195 4.5 19.3472 4.5 18.7505V4.50049C4.5 4.30158 4.57902 4.11081 4.71967 3.97016C4.86032 3.82951 5.05109 3.75049 5.25 3.75049Z" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7.5 2.25049V5.25049" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 2.25049V5.25049" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16.5 2.25049V5.25049" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    );
}

export function StackIcon({ className }: IconProps) {
    return (
        <svg width="24" height="24" className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 16.5L12 21.75L21 16.5" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 12L12 17.25L21 12" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 7.5L12 12.75L21 7.5L12 2.25L3 7.5Z" stroke="#3B86A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}



export function CopyIcon({ className }: IconProps) {
    return (
        <svg width="24" height="24" className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.75 15.7495H20.25V3.74951H8.25V8.24951" stroke="#4E5566" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.75 8.24951H3.75V20.2495H15.75V8.24951Z" stroke="#4E5566" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}