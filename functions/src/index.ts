
import {Request, Response} from "express";
import {getFirestore} from "firebase-admin/firestore";
import {onRequest} from "firebase-functions/v2/https";
import {initializeApp} from "firebase-admin/app";
import {getAuth} from "firebase-admin/auth";

initializeApp();

export const apikeyRotationCheck = onRequest(
  {cors: true}, async (request: Request, response: Response) => {
    if (request.method != "POST") {
      throw new Error("Only POST requests are allowed");
    }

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
  }
);

export const createUser = onRequest(
  {cors: true}, async (request: Request, response: Response) => {
    if (request.method != "POST") {
      throw new Error("Only POST requests are allowed");
    }

    const email = request.body.email;
    const password = request.body.password;

    if (email === undefined || password === undefined) {
      throw new Error("Missing email or password");
      response.send("Missing email or password");
    }

    const userRecord = await getAuth()
      .createUser({email: email, password: password});

    response.json({
      userRecord: userRecord,
    });
  });
