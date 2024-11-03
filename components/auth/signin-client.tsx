// "use server";

// import { auth, signIn } from "@/auth";
// import OAuth from "@/components/auth/OAuth";
// import Checkbox from "@/components/form/Checkbox";
// import Field from "@/components/form/Field";
// import HDivider from "@/components/HDivider";
// import ArrowIcon from "@/components/icons/ArrowIcon";
// import { Status } from "@/lib/Status";
// import neon_xray from "@/public/assets/auth/neon-xray.jpg";
// import Image from "next/image";
// import { redirect } from "next/navigation";

// interface SignInPageProps {
//   status?: Status;
//   open?: boolean;
// }

// // استایل‌های ساده برای دیالوگ
// const dialogStyle = {
//   position: "fixed" as const,
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: "rgba(0, 0, 0, 0.5)",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
// };

// const dialogContentStyle = {
//   backgroundColor: "white",
//   padding: "20px",
//   borderRadius: "8px",
//   width: "300px",
//   textAlign: "center" as const,
// };

// export default async function SignIn({ status, open }: SignInPageProps) {
//   status = Status.Default;

//   const session = await auth();

//   async function handleSign(
//     formData: FormData,
//     status: Status,
//     open: SignInPageProps
//   ) {
//     "use server"; // Reset status on each attempt

//     try {
//       await signIn("credentials", {
//         redirect: false, // Disable redirect for handling response manually
//         email: formData.get("email"),
//         password: formData.get("password"),
//       });

//       status = Status.Ok;
//     } catch (err) {
//       // Get Error
//       const errorText = err.cause?.err?.toString().split(":")[2].trim();
//       let errorMessage = errorText.slice(7, -2);
//       // Check Error Type
//       if (errorMessage == "auth/invalid-credential") {
//         status = Status.WrongPass;
//         open = true;
//       } else if (errorMessage == "auth/email-already-exists") {
//         status = Status.ExistEmail;
//       }
//       console.log("Open:" + open);
//     }
//   }

//   if (session != null) {
//     if (session.user?.role == "admin") {
//       redirect("/admin");
//     } else if (session.user?.role == "user") {
//       redirect("/dashboard");
//     }
//   }

//   return (
//     <div className="flex">
//       {/* نمایش پیام هشدار به صورت سرور-رندر */}
//       {open && (
//         <div style={dialogStyle}>
//           <div style={dialogContentStyle}>
//             <p>{"sdfsddsd,dfl;,df;ld"}</p>
//           </div>
//         </div>
//       )}
//       <aside className="relative hidden h-full w-7/12 overflow-clip rounded-ee-2xl lg:block">
//         <Image
//           alt="Neon skeleton x-ray"
//           src={neon_xray}
//           fill
//           priority
//           quality={75}
//           placeholder="blur"
//           sizes="(min-width: 1024px) 33vw, 0vw"
//           className="object-cover object-left"
//         />
//       </aside>
//       <main className="flex h-full w-full justify-center px-16 py-8">
//         <div className="flex max-w-full flex-col gap-10">
//           <h2 className="hidden text-center font-alexandria text-4xl/[2.75rem] font-bold sm:block">
//             Sign in to your account
//           </h2>

//           <form action={handleSign} className="flex flex-col gap-6">
//             {session?.user?.role}
//             <div className="flex flex-col gap-4">
//               {/* Email */}
//               <Field
//                 id="email"
//                 name="email"
//                 type="text"
//                 title="Email address"
//                 autoComplete="email"
//                 placeholder="Email address"
//               />
//               {/* Password */}
//               <div className="flex flex-col gap-4 md:flex-row">
//                 <Field
//                   type="password"
//                   id="password"
//                   name="password"
//                   title="Password"
//                   placeholder="Password"
//                 />
//               </div>
//               {open && (
//                 <div className="font-bold text-red-600">Wrong Password</div>
//               )}
//             </div>
//             <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
//               <Checkbox id="termsOfService" name="termsOfService">
//                 Remember me
//               </Checkbox>
//               <button
//                 type="submit"
//                 className="flex h-12 items-center justify-center gap-3 self-end whitespace-nowrap rounded-2xl bg-coral px-6 font-semibold text-white drop-shadow-mild"
//               >
//                 <span className="hidden sm:block">Sign In</span>
//                 <ArrowIcon className="h-6 w-6" />
//               </button>
//             </div>
//           </form>

//           <div className="flex flex-col gap-6">
//             <HDivider>Sign in with</HDivider>
//             <OAuth />
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }
