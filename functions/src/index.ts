import {Request, Response} from "express";
import {getFirestore} from "firebase-admin/firestore";

export const apikeyRotationCheck =
async (request: Request, response: Response) => {
  const apikey = request.body.apikey;

  if (apikey === undefined) {
    throw new Error("Missing apikey");
  }

  const storedApikey = await getFirestore()
    .collection("apikeys")
    .doc("current")
    .get();

  const storedApikeyValue = storedApikey.data()?.apikey;

  if (apikey != storedApikeyValue) {
    // update the API key in the database
    await getFirestore()
      .collection("apikeys")
      .doc("current")
      .set({apikey: apikey});

    // return the new API key in the response
    response.json({
      message: "API key got updated up-to-date",
      code: 1,
    });
  } else {
    // return a success response if the API key is already up-to-date
    response.json({
      message: "API key is not changed",
      code: 2,
    });
  }
};
