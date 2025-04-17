"use client";

import User, { Roles } from "@/components/models/UserModel";
import { AuthSessionType } from "@/components/providers/AuthProvider";
import { customFetch } from "@/components/providers/customFetch";
import { auth } from "@/firebase";
import { SigninFormSchema, SignupFormSchema } from "@/lib/definitions";
import { makeInitialUpperCase } from "@/lib/utils";
import axios from "axios";
import { error } from "console";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { ZodError } from "zod";

interface signupInterface {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  country: string;
  city: string;
  npi: string;
  graduationyear: string;
  credentials: string;
  practicesetting: string;
  medicalspecialties: string;
  career: string;
  state: string;
  experience: string;
  organization: string;
  ypractice: string;
  title: string;
  phoneNumber: string;
}


export interface SignupResponseIntereface {
  success: boolean;
  error?: Error;
  message: string;
}

interface EmbodyXRCMESignUpUserV2Response {
  message: string;
  apikey?: string;
  status: boolean;
  data?: any;
}

export async function anonymousSignup(data: signupInterface) {

  const signupResponse: SignupResponseIntereface = {
    success: false,
    message: "Unkown Error happened"
  }

  // Save user's uid for later delete
  let tempUid = "";

  try {

    // Validate form fields
    const validatedFields = SignupFormSchema.parse({
      firstName: data.firstName,
      lastName: data.lastName,
      username: data.username,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
      country: data.country,
      credentials: data.credentials,
      practicesetting: data.practicesetting,
      medicalspecialties: data.medicalspecialties,
      career: data.career,
      state: data.state,
      experience: data.experience,
      organization: data.organization,
      ypractice: data.ypractice,

      // Conditionally include optional fields
      city: data.city,
      npi: data.npi,
      title: data.title,
      phoneNumber: data.phoneNumber,
      graduationyear: data.graduationyear,
    });

    if (validatedFields) {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        validatedFields.email,
        validatedFields.password
      );


      // Set the user's uid for later deletion
      tempUid = userCred.user.uid

      // Create an instance of the user
      const user = new User({
        uid: userCred.user.uid,
        email: userCred.user.email,
      });

      // Set the data
      user.name.first = makeInitialUpperCase(validatedFields.firstName);
      user.name.last = makeInitialUpperCase(validatedFields.lastName);
      user.role = Roles.user;
      user.username = validatedFields.username;
      user.country = validatedFields.country;
      user.credentials = validatedFields.credentials;
      user.practicesetting = validatedFields.practicesetting;
      user.medicalspecialties = validatedFields.medicalspecialties;
      user.career = validatedFields.career;
      user.state = validatedFields.state;
      user.experience = validatedFields.experience;
      user.organization = validatedFields.organization;
      user.ypractice = validatedFields.ypractice;
      user.graduationyear = validatedFields.graduationyear ?? null;
      user.phoneNumber = validatedFields.phoneNumber ?? null;
      user.npi = validatedFields.npi ?? null;
      user.city = validatedFields.city ?? null;
      user.title = validatedFields.title ?? null;

      // Create the data in The embody Portal
      const portalResponse = (await customFetch("/userV2", {
        firstName: user.name.first,
        lastName: user.name.last,
        email: user.email,
        role: user.role,
        password: validatedFields.password,
      })) as EmbodyXRCMESignUpUserV2Response;

      // If the user wasent created successfully in EmbodyXR return an error
      if (portalResponse.status == false) {
        signupResponse.error = new Error(portalResponse.message);

        const deleteUserResponse = await axios.post("https://deleteuser-sibk5zhata-uc.a.run.app", { uid: userCred.user.uid });

        if (deleteUserResponse.data.status == true) {
          signupResponse.message = "User cleaned up from CME due to an error from EmbodyXR";
          console.log("User cleaned up from CME due to an error from EmbodyXR");

          return signupResponse;
        }
      }

      // Set CME ID
      user.cmeId = portalResponse.data.uid;

      // Create the user
      await user.create();

      // Set the response
      signupResponse.message = "User created successfully";
      signupResponse.success = true

      // Send verification email
      await sendEmailVerification(userCred.user);

      return signupResponse;
    }
  } catch (error) {
    if (error instanceof ZodError) {
      signupResponse.error = error
      signupResponse.message = error.errors[0].message
    }
    else {
      signupResponse.error = error
      signupResponse.message = error.message
    }

    // Cleanup the user if the user was created
    if (tempUid !== "") {
      const deleteUserResponse = await axios.post("https://deleteuser-sibk5zhata-uc.a.run.app", { uid: tempUid });
      if (deleteUserResponse.data.status == true) {
        console.log("User cleaned up from CME in error catch");
        signupResponse.message = "User cleaned up from CME in error catch";
      }
      signupResponse.error = error;
    }

    return signupResponse;
  }
}

export function signinX(authContext: AuthSessionType) {
  return async function (formData: FormData) {
    try {
      // Validate form fields
      const validatedFields = SigninFormSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
      });

      if (validatedFields.success) {
        const userCred = await authContext.loginUser(
          validatedFields.data.email,
          validatedFields.data.password
        );

        const user = await new User({
          uid: userCred.user.uid,
          email: userCred.user.email,
        }).getInstance();

        return user.role;
      } else {
        console.log("Validation failed:", validatedFields.error);
      }
    } catch (error) {
      console.log("Error signing in:", error);
    }
  };
}
