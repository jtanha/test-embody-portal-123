"use server"

import axios from "axios";

export async function disableUser(uid: string) {
    const res = await axios.post("https://disableuser-sibk5zhata-uc.a.run.app", { uid: uid });
    console.log(res.data);
}