
import {Request, Response} from "express";
import {getFirestore} from "firebase-admin/firestore";
import {onRequest} from "firebase-functions/v2/https";
import {initializeApp} from "firebase-admin/app";
import {getAuth} from "firebase-admin/auth";
import {MailtrapClient} from "mailtrap";
import {onDocumentCreated} from "firebase-functions/v2/firestore";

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
  }
);


// export const sendWelcomeEmailOnSignUp = onDocumentCreated(
//   "users/{userId}",
//   async (doc) => {
//     const TOKEN = "bd5d9e6837742c057e4ab8157c653864";

//     const firstName = await doc.data?.data().name.first;
//     const recieverEmail = await doc.data?.data().email;

//     const client = new MailtrapClient({
//       token: TOKEN,
//     });

//     const sender = {
//       email: "info@embodyxr.com",
//       name: "EmbodyXR",
//     };
//     const recipients = [
//       {
//         email: recieverEmail,
//       },
//     ];

//     client
//       .send({
//         from: sender,
//         to: recipients,
//         template_uuid: "5587af00-13dd-45b4-a174-cc21ca73ef78",
//         template_variables: {
//           "firstName": firstName,
//         },
//       })
//       .then(console.log, console.error);
//   }
// );


export const sendSupportEmail = onDocumentCreated(
  "/email",
  async (doc) => {
    const TOKEN = "bd5d9e6837742c057e4ab8157c653864";

    const firstName = await doc.data?.data().name.first;
    const recieverEmail = await doc.data?.data().email;
    const text = await doc.data?.data().text;
    const subject = await doc.data?.data().subject;

    const client = new MailtrapClient({
      token: TOKEN,
    });

    const sender = {
      email: "info@embodyxr.com",
      name: "EmbodyXR",
    };
    const recipients = [
      {
        email: recieverEmail,
      },
    ];

    client
      .send({
        from: sender,
        to: recipients,
        text,
        subject,
        template_uuid: "e1cbb31c-eb00-4d0e-bbc6-7923f8418dfb",
        template_variables: {
          "company_info_name": "EmbodyXR",
          "name": firstName,
          "company_info_address": "118 Bay Lane Centerville, MA 02632, USA",
          "company_info_city": "Boston",
          "company_info_zip_code": "Test_Company_info_zip_code",
          "company_info_country": "USA",
        },
      })
      .then(console.log, console.error);
  }
);

export const getUsersCount = onRequest(
  {cors: true}, async (request: Request, response: Response) => {
    if (request.method != "GET") {
      throw new Error("Only GET requests are allowed");
    }

    const userSnapshot = await getFirestore().collection("users").get();

    response.json({
      message: "Success",
      size: userSnapshot.size,
    });
  }
);


export const disableUser = onRequest(
  {cors: true}, async (request: Request, response: Response) => {
    if (request.method != "POST") {
      throw new Error("Only POST requests are allowed");
    }

    if (request.body.uid === undefined) {
      response.json({
        message: "Wrong Request Body.",
        status: false,
      });
    }

    await getAuth().updateUser(request.body.uid, {disabled: true});

    response.json({
      message: "Success",
      status: true,
    });
  }
);


export const deleteUser = onRequest(
  {cors: true}, async (request: Request, response: Response) => {
    if (request.method != "POST") {
      throw new Error("Only POST requests are allowed");
    }

    if (request.body.uid === undefined) {
      response.json({
        message: "Wrong Request Body.",
        status: false,
      });
    }

    await getAuth().deleteUser(request.body.uid);

    response.json({
      message: "User Deleted Successfully!",
      status: true,
    });
  }
);
