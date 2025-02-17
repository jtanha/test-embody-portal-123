"use client";

import User, { Roles } from "@/components/models/UserModel";
import { AuthSessionType } from "@/components/providers/AuthProvider";
import { customFetch } from "@/components/providers/customFetch";
import { auth } from "@/firebase";
import { SigninFormSchema, SignupFormSchema } from "@/lib/definitions";
import axios from "axios";
import { error } from "console";
import { createUserWithEmailAndPassword } from "firebase/auth";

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
    const validatedFields = SignupFormSchema.safeParse({
      firstName: data.firstName,
      lastName: data.lastName,
      username: data.username,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
      country: data.country,
      npi: data.npi,
      credentials: data.credentials,
      practicesetting: data.practicesetting,
      medicalspecialties: data.medicalspecialties,
      career: data.career,
      state: data.state,
      experience: data.experience,
      organization: data.organization,
      ypractice: data.ypractice,

      // Conditionally include optional fields
      ...(data.city !== "" && { city: data.city }),
      ...(data.npi !== "" && { npi: data.npi }),
      ...(data.title !== "" && { title: data.title }),
      ...(data.phoneNumber !== "" && { phoneNumber: data.phoneNumber }),
      ...(data.graduationyear !== "" && { graduationyear: data.graduationyear }),
    });


    if (validatedFields) {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        validatedFields.data.email,
        validatedFields.data.password
      );

      // If the user wasent created successfully return an error
      if (userCred.user == undefined) {
        signupResponse.error = new Error("Failed to create user");

        const deleteUserResponse = await axios.post("https://deleteuser-sibk5zhata-uc.a.run.app", { uid: userCred.user.uid });

        if (deleteUserResponse.data.status == true) {
          signupResponse.message = "User cleaned up from CME";
          console.log("User cleaned up from CME");

          return signupResponse;
        }
      }

      // Set the user's uid for later deletion
      tempUid = userCred.user.uid

      // Create an instance of the user
      const user = new User({
        uid: userCred.user.uid,
        email: userCred.user.email,
      });

      // Set the data
      user.name.first = validatedFields.data.firstName;
      user.name.last = validatedFields.data.lastName;
      user.role = Roles.user;
      user.username = validatedFields.data.username;
      user.country = validatedFields.data.country;
      user.credentials = validatedFields.data.credentials;
      user.practicesetting = validatedFields.data.practicesetting;
      user.medicalspecialties = validatedFields.data.medicalspecialties;
      user.career = validatedFields.data.career;
      user.state = validatedFields.data.state;
      user.experience = validatedFields.data.experience;
      user.organization = validatedFields.data.organization;
      user.ypractice = validatedFields.data.ypractice;
      user.graduationyear = validatedFields.data.graduationyear ?? null;
      user.phoneNumber = validatedFields.data.phoneNumber ?? null;
      user.npi = validatedFields.data.npi ?? null;
      user.city = validatedFields.data.city ?? null;
      user.title = validatedFields.data.title ?? null;

      // Create the data in The embody Portal
      const portalResponse = (await customFetch("/userV2", {
        firstName: user.name.first,
        lastName: user.name.last,
        email: user.email,
        role: user.role,
        password: validatedFields.data.password,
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
      
      user.cmeId = portalResponse.data.uid;
      
      await user.create();
      
      signupResponse.message = "User created successfully";
      return signupResponse;
    }
  } catch (error) {
    console.log(error);
    
    signupResponse.error = new Error("Failed to create user");
    
    
    // Cleanup the user
    const deleteUserResponse = await axios.post("https://deleteuser-sibk5zhata-uc.a.run.app", { uid: tempUid });
    if (deleteUserResponse.data.status == true) {
      console.log("User cleaned up from CME in error catch");
      signupResponse.message = "User cleaned up from CME in error catch";
    }
    signupResponse.error = error;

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
