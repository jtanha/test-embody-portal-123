"use server";

import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { SignupFormSchema } from "@/lib/definitions";
import { makeInitialUpperCase } from "@/lib/utils";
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
            credentials: formData.get("credentials"),
            practicesetting: formData.get("practicesetting"),
            medicalspecialties: formData.get("medicalspecialties"),
            career: formData.get("career"),
            state: formData.get("state"),
            experience: formData.get("experience"),
            organization: formData.get("organization"),
            ypractice: formData.get("ypractice"),

            // Conditionally include optional fields
            ...(formData.get("city") !== "" && { city: formData.get("city") }),
            ...(formData.get("npi") !== "" && { npi: formData.get("npi") }),
            ...(formData.get("title") !== "" && { title: formData.get("title") }),
            ...(formData.get("phoneNumber") !== "" && { phoneNumber: formData.get("phoneNumber") }),
            ...(formData.get("graduationyear") !== "" && { graduationyear: formData.get("graduationyear") }),
        });

        if (validatedFields.success) {
            const userCred = await axios.post(
                "https://createuser-26swrpkl2a-uc.a.run.app",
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
            user.name.first = makeInitialUpperCase(validatedFields.data.firstName);
            user.name.last = makeInitialUpperCase(validatedFields.data.lastName);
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
            user.country = validatedFields.data.country;
            user.credentials = validatedFields.data.credentials;
            user.experience = validatedFields.data.experience;
            user.medicalspecialties = validatedFields.data.medicalspecialties;
            user.organization = validatedFields.data.organization;
            user.practicesetting = validatedFields.data.practicesetting;
            user.state = validatedFields.data.state;
            user.ypractice = validatedFields.data.ypractice;

            user.city = validatedFields.data.city ?? null;
            user.graduationyear = validatedFields.data.graduationyear ?? null;
            user.npi = validatedFields.data.npi ?? null;
            user.phoneNumber = validatedFields.data.phoneNumber ?? null;
            user.title = validatedFields.data.title ?? null;

            await user.create();

            return;
        }
    } catch (error) {
        console.log(error);

        return;
    }
};

export default adminManualUserSignup;