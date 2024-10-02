"use client"

import User, { Roles } from "@/components/models/UserModel";
import { AuthSessionType } from "@/components/providers/AuthProvider";
import { customFetch } from "@/components/providers/customFetch";
import { auth } from "@/firebase";
import { SigninFormSchema, SignupFormSchema } from "@/lib/definitions";
import { AxiosResponse } from "axios";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export async function anonymousSignup(formData: FormData) {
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

        if (validatedFields.success) {
            const userCred = await createUserWithEmailAndPassword(auth, validatedFields.data.email, validatedFields.data.password)

            // Create an instance of the user
            const user = new User({
                uid: userCred.user.uid,
                email: userCred.user.email,
            })

            // Set the data
            user.name.first = validatedFields.data.firstName;
            user.name.last = validatedFields.data.lastName;
            user.role = Roles.user;
            

            // Create the data in The embody Portal
            const portalResponse = await customFetch("/user", {
                firstName: user.name.first,
                lastName: user.name.last,
                email: user.email,
                role: user.role,
                password: validatedFields.data.password,
            })
            
            user.cmeId = portalResponse.uid

            await user.create();

            return true;
        }
    } catch (error) {
        console.log(error);
        return false;
    }
}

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

            return true;
        }
    } catch (error) {
        console.log(error);
        return false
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
