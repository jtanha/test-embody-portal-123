"use server";

import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { SignupFormSchema } from "@/lib/definitions";
import axios from "axios";

export const adminManualUserSignup = async (formData: FormData) => {
    try {
        // Validate form fields
        const validatedFields = SignupFormSchema.safeParse({
            firstName: formData.get("firstName"),
            lastName: formData.get("lastName"),
            username: formData.get("username"),
            email: formData.get("email"),
            password: formData.get("password"),
            confirmPassword: formData.get("confirmPassword"),
            country: formData.get("country"),
            city: formData.get("city"),
            npi: formData.get("npi"),
            graduationyear: formData.get("graduationyear"),
            credentials: formData.get("credentials"),
            practicesetting: formData.get("practicesetting"),
            medicalspecialties: formData.get("medicalspecialties"),
            career: formData.get("career"),
            state: formData.get("state"),
            experience: formData.get("experience"),
            organization: formData.get("organization"),
            ypractice: formData.get("ypractice"),
            phoneNumber: formData.get("phoneNumber"),
            title: formData.get("title"),
        });

        if (validatedFields.success) {
            const userCred = await axios.post(
                "https://createuser-sibk5zhata-uc.a.run.app",
                {
                    email: validatedFields.data.email,
                    password: validatedFields.data.password,
                }
            );

            if (userCred.data.userRecord == undefined) {
                throw new Error("User creation failed");
            }

            const userCredData: { uid: string; email: string } =
                userCred.data.userRecord;

            // Create an instance of the user
            const user = new User({
                uid: userCredData.uid,
                email: userCredData.email,
            });

            // Set the data
            user.name.first = validatedFields.data.firstName;
            user.name.last = validatedFields.data.lastName;
            user.username = validatedFields.data.username;
            user.role = Roles.user;

            // Create the data in The embody Portal
            const portalResponse = await customFetch("/user", {
                firstName: user.name.first,
                lastName: user.name.last,
                email: user.email,
                role: user.role,
                password: validatedFields.data.password,
            });

            user.cmeId = portalResponse.uid;
            user.career = validatedFields.data.career;
            user.city = validatedFields.data.city;
            user.country = validatedFields.data.country;
            user.credentials = validatedFields.data.credentials;
            user.experience = validatedFields.data.experience;
            user.graduationyear = validatedFields.data.graduationyear;
            user.medicalspecialties = validatedFields.data.medicalspecialties;
            user.npi = validatedFields.data.npi;
            user.organization = validatedFields.data.organization;
            user.practicesetting = validatedFields.data.practicesetting;
            user.state = validatedFields.data.state;
            user.ypractice = validatedFields.data.ypractice;
            user.phoneNumber = validatedFields.data.phoneNumber;
            user.title = validatedFields.data.title;

            await user.create();

            return;
        }
    } catch (error) {
        console.log(error);

        return;
    }
};

export default adminManualUserSignup;