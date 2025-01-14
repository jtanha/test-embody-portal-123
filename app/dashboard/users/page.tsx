"use client";

import { disableUser } from "@/app/actions/disableUser";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/Dialog";
import ChevronIcon from "@/components/icons/ChevronIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import Loading from "@/components/Loading/Loading";
import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import {
  ClipboardText,
  CloseCircle,
  Monitor,
  Profile2User,
  ProfileTick,
  Verify,
} from "iconsax-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState<User[] | undefined>(undefined);
  const [usersActivityCount, setUsersActivityCount] = useState<number[]>([]);
  const [deleteduser, setDeleteduser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage] = useState(8);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState("Newest");
  const [userRole, setUserRole] = useState<Roles | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleted, setIsDeleted] = useState(false);
  const [isBug, setIsBug] = useState(false);

  const [activeUsersLength, setActiveUsersLength] = useState<number>(0);
  const [deletedUsersLength, setDeletedUsersLength] = useState<number>(0);

  // Get the session
  const session = useSession();

  useEffect(() => {
    setUserRole(session?.data?.user?.role);
  }, [session]);

  // Filter news based on search query
  const filteredUsers = users?.filter((user) =>
    user?.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const usersInDatabase = async () => {
      const usersDb = await User.query();
      const userActivities: number[] = []; 

      // Get activities count for each user
      for (const user of usersDb.values()) {
        let temp = await user.getActivities()
        userActivities.push(temp);
      }

      setUsers(usersDb.values().toArray());
      setUsersActivityCount(userActivities);

      let tempDeletedUsers = 0;
      for (const user of usersDb.values()) {
        if (user.isDeleted == true) {
          tempDeletedUsers += 1;
        }
      }
      setDeletedUsersLength(tempDeletedUsers);
      setActiveUsersLength(usersDb.size - tempDeletedUsers);

      setLoading(false);
    };

    usersInDatabase();
  }, []);

  const totalEntries = filteredUsers ? filteredUsers.length : 0;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = filteredUsers?.slice(
    indexOfFirstEntry,
    indexOfLastEntry
  );

  const userRoleChangeHandler = async (user: User, role: Roles) => {
    user.role = role;
    const response = await customFetch("/user/update/role", {
      role: role,
      userId: user.cmeId,
    });
    await user.mergeWithDB();
  };

  const handleDelete = async (user: User) => {
    try {
      const response = await customFetch("/user/delete", {
        uid: user.cmeId,
      });

      await disableUser(user.uid);
      await user.delete();

      const updatedUsers = users?.filter((u) => u.cmeId !== user.cmeId);
      setUsers(updatedUsers);
      setDeleteduser(user);
      setIsDeleted(true);

    }
    catch (error) {
      console.log(error.message);
      setIsBug(true);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <main className="flex max-h-dvh w-full flex-col gap-6 overflow-scroll px-4 pb-8 pt-6 md:p-8 lg:p-10">
      {/* Dialog for Success*/}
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
      {/* unHandled Error Dialog */}
      <Dialog open={isBug}>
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
            onClick={() => setIsBug(false)}
            className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Close <CloseCircle size={20} />
          </button>
        </DialogContent>
      </Dialog>
      {/* Header */}
      <section className="self-center rounded-3xl bg-white px-12 py-8 shadow-md">
        <div className="flex flex-wrap gap-y-5 sm:flex-nowrap sm:gap-12 sm:gap-y-0">
          <div className="flex gap-5">
            <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-bl from-[#9ACBEC]/40 to-[#9ACBEC]/10">
              <Profile2User className="size-10 text-coral" />
            </div>
            <div className="gap-1.5">
              <h3 className="text-[#ACACAC]">Total Users</h3>
              <strong className="text-4xl font-semibold">
                {users ? users.length - 1 : 0}
              </strong>
              <div className="flex items-center gap-2.5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#00AC4F"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 17L10 5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.16699 10.0001L10.0003 4.16675L15.8337 10.0001"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <small className="flex items-center">
                  {/* <span className="font-bold text-[#00AC4F]">16%</span> this
                  month */}
                </small>
              </div>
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
                {activeUsersLength - 1}
              </strong>
              <div className="flex items-center gap-2.5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#D0004B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10 3L10 15" />
                  <path d="M15.833 9.99992L9.99967 15.8333L4.16634 9.99992" />
                </svg>

                <small className="flex items-center">
                  {/* <span className="font-bold text-[#D0004B]">1%</span> this
                  month */}
                </small>
              </div>
            </div>
          </div>
          <div className="h-20 w-px bg-[#F0F0F0]" />

          <div className="flex gap-5">
            <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-bl from-[#9ACBEC]/40 to-[#9ACBEC]/10">
              <Monitor className="size-10 text-coral" />
            </div>
            <div className="gap-1.5">
              <h3 className="text-[#ACACAC]">Deleted Users</h3>
              <strong className="text-4xl font-semibold">{deletedUsersLength}</strong>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col gap-11 rounded-3xl bg-white px-11 py-12 shadow-sm">
        <div className="flex flex-wrap items-center justify-between sm:flex-nowrap">
          <div className="flex flex-col gap-4">
            <h1 className="font-alexandria text-2xl font-bold text-abyss">
              All Users
            </h1>

            {userRole == "admin" ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg border border-sea p-2.5 pe-8">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    className="fill-none stroke-sea"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.99996 4.79175V15.2084M15.2083 10.0001H4.79163"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="uppercase text-sea">New User</span>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="font-midnight mt-2 rounded-lg border bg-white py-2 shadow-md">
                  <DropdownMenuItem className="flex h-10 items-center">
                    <Link
                      href="/dashboard/users/import/csv"
                      className="px-3 py-2 leading-6"
                    >
                      Importing by a CSV file
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex h-10 items-center">
                    <Link
                      href="/dashboard/users/import/manual"
                      className="px-3 py-2 leading-6"
                    >
                      Entering manually
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              ""
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-y-3 sm:mt-0 sm:flex-nowrap sm:gap-16 sm:gap-y-0">
            <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-fog p-2">
              <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="w-full bg-transparent text-base placeholder:text-[#8C94A3] focus:outline-none"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex gap-4 rounded-lg bg-fog px-4 py-2.5">
                <p className="text-[#7E7E7E]">
                  Sort by :{" "}
                  <span className="font-semibold text-midnight">{sortBy}</span>
                </p>
                <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
              </DropdownMenuTrigger>

              <DropdownMenuContent className="font-midnight mt-2 w-36 rounded-lg border bg-white shadow-md">
                <DropdownMenuItem
                  className="px-3 py-2"
                  onSelect={() => {
                    if (sortBy == "Newest") {
                      // setSortBy("Newest");
                    } else {
                      setSortBy("Newest");
                      setUsers(users.reverse());
                    }
                  }}
                >
                  Newest
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="px-3 py-2"
                  onSelect={() => {
                    if (sortBy !== "Oldest") {
                      setSortBy("Oldest");
                      setUsers(users.reverse());
                    }
                  }}
                >
                  Oldest
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="overflow-x-scroll">
          <table className="w-full divide-y-2">
            <thead>
              <tr className="[&>th]:font-semibold [&>th]:text-[#757575]">
                <th>Full Name</th>
                <th>Role</th>
                <th>Username</th>
                <th>Activies</th>
                <th>Email</th>
                <th>Country</th>
                <th>Status</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody className="divide-y-2">
              {currentEntries?.map((row, Y) => (
                <tr key={Y} className="h-20 text-center">
                  <td>{row.name.first + " " + row.name.last}</td>
                  <td>
                    {userRole == Roles.admin ? (
                      <Select
                        onValueChange={(e) =>
                          userRoleChangeHandler(row, e as Roles)
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder={row.role} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={Roles.faculty}>
                            Faculty
                          </SelectItem>
                          <SelectItem value={Roles.mlr}>MLR</SelectItem>
                          <SelectItem value={Roles.observer}>
                            Observer
                          </SelectItem>
                          <SelectItem value={Roles.user}>
                            User
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      row.role
                    )}
                  </td>
                  <td>{row.username}</td>
                  <td>{usersActivityCount[Y]}</td>
                  <td>{row.email}</td>
                  <td>{row?.country ? row.country : "N-A"}</td>
                  <td>
                    <button
                      data-active={!row.isDeleted}
                      className="w-20 rounded-lg border border-[#F14747] bg-[#F14747]/30 px-3 py-1 data-[active=true]:border-[#2FD74A] data-[active=true]:bg-[#2FD74A]/30"
                    >
                      {!row.isDeleted ? "Active" : "Inactive"}
                    </button>
                  </td>
                  {userRole == "admin" || userRole == "faculty" ? (
                    <td>
                      <Link
                        href={`/dashboard/results?userId=${row.cmeId}`}
                        className="block w-max rounded-lg border border-[#CED4DA] bg-white p-2.5"
                      >
                        <ClipboardText className="size-5 text-[#FF8A65]" />
                      </Link>
                    </td>
                  ) : (
                    ""
                  )}
                  {userRole == "admin" ? (
                    <td>
                      <Dialog>
                        <DialogTrigger className="size-10 rounded-lg border border-[#CED4DA] bg-white p-2.5">
                          <svg
                            viewBox="0 0 20 20"
                            className="size-5 fill-none stroke-[#212529]"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M5.62484 6.45825L6.3258 14.5193C6.40069 15.3806 7.12169 16.0416 7.9862 16.0416H12.0135C12.878 16.0416 13.599 15.3806 13.6738 14.5193L14.3748 6.45825M8.12484 6.24992V5.62492C8.12484 4.70444 8.871 3.95825 9.7915 3.95825H10.2082C11.1287 3.95825 11.8748 4.70444 11.8748 5.62492V6.24992M4.1665 6.45825H15.8332"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </DialogTrigger>
                        <DialogContent className="gap-9 p-8">
                          <DialogHeader className="gap-4">
                            <DialogTitle className="text-center">
                              Are you sure you want to delete this account?
                            </DialogTitle>
                            <DialogDescription className="text-center">
                              Note: Please note that deleting your account is
                              permanent and cannot be undone. All your data,
                              including personal information and history, will
                              be permanently removed. If you have any concerns
                              or need assistance, please contact our support
                              team before proceeding.
                            </DialogDescription>
                          </DialogHeader>
                          <DialogFooter className="gap-6 px-4">
                            <DialogClose className="flex grow items-center justify-center gap-2 rounded-xl bg-sea px-5 py-3.5">
                              <svg
                                viewBox="0 0 21 20"
                                className="size-5 fill-none stroke-fog"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M14.875 5.625L6.125 14.375M6.125 5.625L14.875 14.375"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span className="text-sm/6 font-medium uppercase text-fog">
                                Cancel
                              </span>
                            </DialogClose>
                            <DialogClose
                              onClick={() => handleDelete(row)}
                              className="flex grow items-center justify-center gap-2 rounded-xl border-2 border-midnight px-5 py-3.5"
                            >
                              <svg
                                viewBox="0 0 20 20"
                                className="size-5 fill-none stroke-midnight"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M5.62484 6.45825L6.3258 14.5193C6.40069 15.3806 7.12169 16.0416 7.9862 16.0416H12.0135C12.878 16.0416 13.599 15.3806 13.6738 14.5193L14.3748 6.45825M8.12484 6.24992V5.62492C8.12484 4.70444 8.871 3.95825 9.7915 3.95825H10.2082C11.1287 3.95825 11.8748 4.70444 11.8748 5.62492V6.24992M4.1665 6.45825H15.8332"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span className="text-sm/6 font-medium uppercase">
                                Delete !
                              </span>
                            </DialogClose>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </td>
                  ) : (
                    ""
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-[#B5B7C0]">
            Showing data 1 to 8 of 256K entries
          </p>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="group flex size-6 items-center justify-center rounded-md hover:bg-sea/60 active:bg-sea active:text-fog"
            >
              {" "}
              <span className="font-poppins text-sm text-black">&lt;</span>
            </button>

            <div className="flex gap-3">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={cn(
                      "flex size-6 items-center justify-center rounded-md bg-transparent",
                      "text-center text-sm font-medium",
                      "hover:bg-sea/60 active:bg-sea active:text-fog",
                      currentPage === page && "bg-sea text-fog"
                    )}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="group flex size-6 items-center justify-center rounded-md hover:bg-sea/60 active:bg-sea"
            >
              <span className="font-poppins text-sm text-black">&gt;</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
