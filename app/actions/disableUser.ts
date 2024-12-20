"use server"

async function disableUser(uid: string) {
    const res = await fetch("https://disableuser-sibk5zhata-uc.a.run.app", { method: "POST", body: JSON.stringify({ uid: uid }) });
    console.log(res);
}