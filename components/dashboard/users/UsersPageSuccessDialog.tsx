import { Dialog, DialogContent } from "@/components/Dialog";
import User from "@/components/models/UserModel";
import { Verify } from "iconsax-react";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

interface UsersPageSuccessDialogProps 
{
    isDeleted: boolean;
    setIsDeleted: Dispatch<SetStateAction<boolean>>;
    deleteduser: User;
}

export default function UsersPageSuccessDialog({isDeleted, setIsDeleted, deleteduser}: UsersPageSuccessDialogProps) {
    return (
        <Dialog open={isDeleted}>
            <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
                <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
                    <Verify size={50} />
                </div>
                <h1 className="-mt-3 text-center text-2xl text-white">
                    {deleteduser?.name.first + " " + deleteduser?.name.last}{" "}
                    <span className="font-extrabold text-[#01C07D]">Deleted</span>
                </h1>
                <Link
                    href={"/dashboard/users"}
                    onClick={() => setIsDeleted(false)}
                    className="m-auto -mt-5 flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
                >
                    Ok <Verify size={20} />
                </Link>
            </DialogContent>
        </Dialog>
    );
}