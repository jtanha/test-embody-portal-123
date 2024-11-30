"use client";

import User, { Roles } from "@/components/models/UserModel";
import { AuthSessionType } from "@/components/providers/AuthProvider";
import { customFetch } from "@/components/providers/customFetch";
import { auth } from "@/firebase";
import { SigninFormSchema, SignupFormSchema } from "@/lib/definitions";
import { createUserWithEmailAndPassword } from "firebase/auth";

export async function anonymousSignup(data: any) {

  try {
    // Validate form fields
    // const validatedFields = SignupFormSchema.safeParse({
    //   firstName: formData.get("firstName"),
    //   lastName: formData.get("lastName"),
    //   username: formData.get("username"),
    //   email: formData.get("email"),
    //   password: formData.get("password"),
    //   confirmPassword: formData.get("confirmPassword"),
    //   country: formData.get("country"),
    //   city: formData.get("city"),
    //   npi: formzData.get("npi"),
    //   graduationyear: formData.get("graduationyear"),
    //   credentials: formData.get("credentials"),
    //   practicesetting: formData.get("practicesetting"),
    //   medicalspecialties: formData.get("medicalspecialties"),
    //   career: formData.get("career"),
    //   state: formData.get("state"),
    // });
    const validatedFields = data;

    
    
    if (validatedFields) {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        validatedFields.email,
        validatedFields.password
      );
      
      console.log("1");
      

      // Create an instance of the user
      const user = new User({
        uid: userCred.user.uid,
        email: userCred.user.email,
      });

      console.log("2");
      

      // Set the data
      user.name.first = validatedFields.firstName;
      user.name.last = validatedFields.lastName;
      user.role = Roles.user;
      user.username = validatedFields.username;
      user.country = validatedFields.country;
      user.city = validatedFields.city;
      user.npi = validatedFields.npi;
      user.graduationyear = validatedFields.graduationyear;
      user.credentials = validatedFields.credentials;
      user.practicesetting = validatedFields.practicesetting;
      user.medicalspecialties = validatedFields.medicalspecialties;
      user.career = validatedFields.career;
      user.state = validatedFields.state;
      console.log("3");
      

      // Create the data in The embody Portal
      const portalResponse = await customFetch("/user", {
        firstName: user.name.first,
        lastName: user.name.last,
        email: user.email,
        role: user.role,
        password: validatedFields.password,
      });
      console.log("4");
      

      user.cmeId = portalResponse.uid;

      await user.create();
      
      return "true";
    }
  } catch (error) {
    console.log(error.message);
    
    return new Error(error.message);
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
