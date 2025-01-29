import User from "@/components/models/UserModel";
import { Monitor, Profile2User, ProfileTick } from "iconsax-react";

interface UsersPageHeaderProps {
    userCount: number
    activeUsersLength: number
    deletedUsersCount: number
}

export default function UsersPageHeader({ userCount, activeUsersLength, deletedUsersCount }: UsersPageHeaderProps) {
    return (
        <section className="self-center rounded-3xl bg-white px-12 py-8 shadow-md">
            <div className="flex flex-wrap gap-y-5 sm:flex-nowrap sm:gap-12 sm:gap-y-0">
                <div className="flex gap-5">
                    <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-bl from-[#9ACBEC]/40 to-[#9ACBEC]/10">
                        <Profile2User className="size-10 text-coral" />
                    </div>
                    <div className="gap-1.5">
                        <h3 className="text-[#ACACAC]">Total Users</h3>
                        <strong className="text-4xl font-semibold">
                            {userCount}
                        </strong>
                    </div>
                </div>
                <div className="h-20 w-px bg-[#F0F0F0]" />
                <div className="flex gap-5">
                    <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-bl from-[#9ACBEC]/40 to-[#9ACBEC]/10">
                        <ProfileTick className="size-10 text-coral" />
                    </div>
                    <div className="gap-1.5">
                        <h3 className="text-[#ACACAC]">Active Users</h3>
                        <strong className="text-4xl font-semibold">
                            {activeUsersLength}
                        </strong>
                    </div>
                </div>
                <div className="h-20 w-px bg-[#F0F0F0]" />

                <div className="flex gap-5">
                    <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-bl from-[#9ACBEC]/40 to-[#9ACBEC]/10">
                        <Monitor className="size-10 text-coral" />
                    </div>
                    <div className="gap-1.5">
                        <h3 className="text-[#ACACAC]">Deleted Users</h3>
                        <strong className="text-4xl font-semibold">{deletedUsersCount}</strong>
                    </div>
                </div>
            </div>
        </section>
    );
}