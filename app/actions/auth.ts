// src/app/actions/auth.ts
import User, { Roles } from "@/components/models/UserModel";
import { BaseSignupFormSchema, SigninFormSchema } from "@/lib/definitions";
import { makeInitialUpperCase } from "@/lib/utils";
import { customFetch } from "@/components/providers/customFetch";
import { auth } from "@/firebase";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import axios from "axios";
import { ZodError } from "zod";
import { z } from "zod";
import { AuthSessionType } from "@/components/providers/AuthProvider";

interface signupInterface {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  country: string;
  city?: string;
  title?: string;
  phoneNumber?: string;
  orgFields?: Record<string, any>;
}

export interface SignupResponseInterface {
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

const UpdatedSignupFormSchema = BaseSignupFormSchema.extend({
  orgFields: z.record(z.any()).optional(),
});

export async function anonymousSignup(data: signupInterface) {
  const signupResponse: SignupResponseInterface = {
    success: false,
    message: "Unknown Error happened"
  };

  let tempUid = "";

  try {
    const validatedFields = UpdatedSignupFormSchema.parse({
      firstName: data.firstName,
      lastName: data.lastName,
      username: data.username,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
      country: data.country,
      city: data.city,
      title: data.title,
      phoneNumber: data.phoneNumber,
      orgFields: data.orgFields,
    });

    const userCred = await createUserWithEmailAndPassword(
      auth,
      validatedFields.email,
      validatedFields.password
    );

    tempUid = userCred.user.uid;

    const user = new User({
      uid: userCred.user.uid,
      email: userCred.user.email,
    });

    user.name.first = makeInitialUpperCase(validatedFields.firstName);
    user.name.last = makeInitialUpperCase(validatedFields.lastName);
    user.role = Roles.user;
    user.username = validatedFields.username;
    user.country = validatedFields.country;
    user.city = validatedFields.city ?? null;
    user.title = validatedFields.title ?? null;
    user.phoneNumber = validatedFields.phoneNumber ?? null;
    user.orgFields = validatedFields.orgFields ?? {};

    const portalResponse = (await customFetch("/userV2", {
      firstName: user.name.first,
      lastName: user.name.last,
      email: user.email,
      role: user.role,
      password: validatedFields.password,
    })) as EmbodyXRCMESignUpUserV2Response;

    if (portalResponse.status == false) {
      signupResponse.error = new Error(portalResponse.message);

      const deleteUserResponse = await axios.post("https://deleteuser-sibk5zhata-uc.a.run.app", { uid: userCred.user.uid });

      if (deleteUserResponse.data.status == true) {
        signupResponse.message = "User cleaned up from CME due to an error from EmbodyXR";
        console.log("User cleaned up from CME due to an error from EmbodyXR");
        return signupResponse;
      }
    }

    user.cmeId = portalResponse.data.uid;

    await user.create();

    signupResponse.message = "User created successfully";
    signupResponse.success = true;

    await sendEmailVerification(userCred.user);

    return signupResponse;
  } catch (error) {
    if (error instanceof ZodError) {
      signupResponse.error = error;
      signupResponse.message = error.errors[0].message;
    } else {
      signupResponse.error = error as Error;
      signupResponse.message = (error as Error).message;
    }

    if (tempUid !== "") {
      const deleteUserResponse = await axios.post("https://deleteuser-sibk5zhata-uc.a.run.app", { uid: tempUid });
      if (deleteUserResponse.data.status == true) {
        console.log("User cleaned up from CME in error catch");
        signupResponse.message = "User cleaned up from CME in error catch";
      }
    }

    return signupResponse;
  }
}

export function signinX(authContext: AuthSessionType) {
  return async function (formData: FormData) {
    try {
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