'use client'

import { alexandria, inter } from "@/app/fonts";
import { ImportUsersWithCSVIcon } from "@/components/icons/ImportUsersWithCSVIcon";
import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import axios from "axios";
import { CheckIcon, CircleCheckBigIcon } from "lucide-react";
import { useRef, useState } from "react";

export default function QuizResultsPage() {

  const inputRef = useRef(undefined);
  const [importStatus, setImportStatus] = useState<boolean>(false);

  const uploadFile = async (e: any) => {
    const file: File = e.target.files[0];
    e.target.disable = true;
    const text = await file.text();

    const linesWithExtraRows = text.split('\n');
    const lines = linesWithExtraRows.slice(0, linesWithExtraRows.length - 1);
    const users = lines.map((line) => {
      const values = line.split(',');
      return {
        firstName: values[0],
        lastName: values[1],
        email: values[2],
        password: values[3],
        role: values[4],
        username: values[5]
      };
    })

    console.log(users);

    for (const user of users) {
      const userCred = await axios.post("https://createuser-sibk5zhata-uc.a.run.app", {
        email: user.email,
        password: user.password,
      })

      if (userCred.data.userRecord == undefined) {
        throw new Error("User creation failed");
      }

      const userCredData: { uid: string, email: string } = userCred.data.userRecord

      // Create an instance of the user
      const userModel = new User({
        uid: userCredData.uid,
        email: userCredData.email,
      })

      // Set the data
      userModel.name.first = user.firstName;
      userModel.name.last = user.lastName;
      userModel.username = user.username;
      userModel.role = Roles.user;

      // Create the data in The embody Portal
      const portalResponse = await customFetch("/user", {
        firstName: userModel.name.first,
        lastName: userModel.name.last,
        email: userModel.email,
        role: userModel.role,
        password: user.password,
      })

      userModel.cmeId = portalResponse.uid

      await userModel.create();
    }

    setImportStatus(true);

  }

  const uploadButtonController = () => {
    if (inputRef.current !== undefined) {
      inputRef.current.click();
    }
  }

  return (
    <main className="flex max-h-dvh w-full flex-col gap-6 overflow-scroll px-4 pb-8 pt-6 md:p-8 lg:p-10">
      <section className="w-full bg-white rounded-lg p-4">
        {!importStatus ?
          <button
            onClick={uploadButtonController}
            className=" border-4 border-dashed border-[#3F87FD] w-full rounded-lg h-[64vh] flex items-center justify-center flex-col space-y-8">
            <ImportUsersWithCSVIcon />
            <h2 className={" text-4xl " + alexandria.className}>Drag and Drop Your File Here!</h2>
            <div className={" flex flex-col items-center text-2xl " + inter.className}>
              <span className="">Please upload <b>CSV</b> file</span>
              <span className="">maximum upload size: <b>5MB</b></span>
            </div>
            <input type="file" className="hidden" ref={inputRef} onInput={uploadFile} accept="text/csv" />
          </button>
          : 
          <div className="w-full rounded-lg h-[64vh] flex items-center justify-center flex-col">
            <CircleCheckBigIcon width={300} height={300} color="#3F87"/>
          </div>
          }

      </section>
    </main>
  );
}
