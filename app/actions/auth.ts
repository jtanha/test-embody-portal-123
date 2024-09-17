"use client"

import User, { Roles } from "@/components/models/UserModel";
import { AuthSessionType } from "@/components/providers/AuthProvider";
import { auth } from "@/firebase";
import { SigninFormSchema, SignupFormSchema } from "@/lib/definitions";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { UserRoundCheck } from "lucide-react";


export async function signup(formData: FormData) {
    try {
        // Validate form fields
        const validatedFields = SignupFormSchema.safeParse({
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            username: formData.get('username'),
            email: formData.get('email'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword'),
        })
        console.log(validatedFields.success);
        console.log(validatedFields.data);

        if (validatedFields.success) {

            const currentPassword = prompt("Please input your password again to confirm your account creation.");
            const currentEmail = auth.currentUser?.email

            const userCred = await createUserWithEmailAndPassword(auth, validatedFields.data.email, validatedFields.data.password)

            if (currentEmail != null) {
                await signInWithEmailAndPassword(auth, currentEmail, currentPassword!)
            }

            // Create an instance of the user
            const user = new User({
                uid: userCred.user.uid,
                email: userCred.user.email,
            })

            // Set the data
            user.name.first = validatedFields.data.firstName;
            user.name.last = validatedFields.data.lastName;
            user.role = Roles.user;

            await user.create();


        }
    } catch (error) {
        console.log(error);

    }
}

export function signinX(authContext: AuthSessionType) {
    return async function (formData: FormData) {
        try {
            // Validate form fields
            const validatedFields = SigninFormSchema.safeParse({
                email: formData.get('email'),
                password: formData.get('password'),
            })

            if (validatedFields.success) {
                console.log('Signing in with email and password...');
                const userCred = await authContext.loginUser(validatedFields.data.email, validatedFields.data.password)

                const user = await (new User({ uid: userCred.user.uid, email: userCred.user.email })).getInstance();

                return user.role;

            } else {
                console.log('Validation failed:', validatedFields.error);
            }
        } catch (error) {
            console.log('Error signing in:', error);
        }
    }
}
