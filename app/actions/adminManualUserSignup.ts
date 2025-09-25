// src/app/actions/adminManualUserSignup.ts
"use server";

import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { SignupFormSchema } from "@/lib/definitions";
import { makeInitialUpperCase } from "@/lib/utils";
import axios from "axios";

/** فقط پراپرتی‌های تعریف‌شده (و غیر خالی) رو نگه می‌داره */
function pickDefined<T extends Record<string, any>>(obj: T) {
  const out: Record<string, any> = {};
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (v !== undefined && v !== null && v !== "") out[k] = v;
  }
  return out;
}

export const adminManualUserSignup = async (formData: FormData) => {
  try {
    // 1) اعتبارسنجی فیلدهای فرم (همون اسکیما فعلی خودت)
    const validatedFields = SignupFormSchema.safeParse({
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),

      country: formData.get("country"),
      state: formData.get("state"),
      city: formData.get("city") || undefined,
      title: formData.get("title") || undefined,
      phoneNumber: formData.get("phoneNumber") || undefined,

      credentials: formData.get("credentials"),
      practicesetting: formData.get("practicesetting"),
      medicalspecialties: formData.get("medicalspecialties"),
      career: formData.get("career"),
      experience: formData.get("experience"),
      organization: formData.get("organization"),
      ypractice: formData.get("ypractice"),

      npi: formData.get("npi") || undefined,
      graduationyear: formData.get("graduationyear") || undefined,
    });

    if (!validatedFields.success) {
      // می‌تونی اینجا لاگ بزنی یا خطا برگردونی
      return;
    }

    // 2) ساخت یوزر در سرویس Firebase Admin (Cloud Run endpoint خودت)
    const userCred = await axios.post(
      "https://createuser-26swrpkl2a-uc.a.run.app",
      {
        email: validatedFields.data.email,
        password: validatedFields.data.password,
      }
    );

    if (!userCred.data.userRecord) {
      throw new Error("User creation failed");
    }

    const userCredData: { uid: string; email: string } = userCred.data.userRecord;

    // 3) اینستنس User محلی (Firestore)
    const user = new User({
      uid: userCredData.uid,
      email: userCredData.email,
    });

    // 4) ست کردن فیلدهای ثابت
    user.name.first = makeInitialUpperCase(validatedFields.data.firstName);
    user.name.last = makeInitialUpperCase(validatedFields.data.lastName);
    user.username = validatedFields.data.username;
    user.role = Roles.user;

    user.country = validatedFields.data.country;
    user.city = validatedFields.data.city ?? null;
    user.title = validatedFields.data.title ?? null;
    user.phoneNumber = validatedFields.data.phoneNumber ?? null;

    // 5) ساخت یوزر در پورتال EmbodyXR و گرفتن cmeId
    const portalResponse = await customFetch("/user", {
      firstName: user.name.first,
      lastName: user.name.last,
      email: user.email,
      role: user.role,
      password: validatedFields.data.password,
    });

    user.cmeId = portalResponse.uid;

    // 6) فیلدهای سازمانی (داینامیک) را داخل orgFields ذخیره کن
    // هر چه قبلا به صورت جدا می‌نشستی، حالا اینجا تجمیع می‌شن
    const orgFields = pickDefined({
      credentials: validatedFields.data.credentials,
      practicesetting: validatedFields.data.practicesetting,
      medicalspecialties: validatedFields.data.medicalspecialties,
      career: validatedFields.data.career,
      state: validatedFields.data.state,
      experience: validatedFields.data.experience,
      organization: validatedFields.data.organization,
      ypractice: validatedFields.data.ypractice,
      npi: validatedFields.data.npi,
      graduationyear: validatedFields.data.graduationyear,
    });

    user.orgFields = orgFields;

    // 7) ذخیره در Firestore
    await user.create();

    return;
  } catch (error) {
    console.log(error);
    return;
  }
};

export default adminManualUserSignup;
