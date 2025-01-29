import { Dialog, DialogContent } from "@/components/Dialog";
import { CloseCircle } from "iconsax-react";
import { Dispatch, SetStateAction } from "react";

interface UsersPageErrorDialogProps {
    isError: boolean;
    setIsError: Dispatch<SetStateAction<boolean>>;
}

export default function UsersPageErrorDialog({ isError, setIsError }: UsersPageErrorDialogProps) {
    return (
        <Dialog open={isError}>
            <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
                <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
                    <CloseCircle size={50} />
                </div>
                <h1 className="-mt-5 text-center text-2xl text-white">
                    There is a problem to{" "}
                    <span className="font-extrabold text-[#951818]">
                        Delete User
                    </span>
                </h1>
                <button
                    onClick={() => setIsError(false)}
                    className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
                >
                    Close <CloseCircle size={20} />
                </button>
            </DialogContent>
        </Dialog>
    );
}