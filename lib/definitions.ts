// src/lib/definitions.ts
import { z } from 'zod';

export const BaseSignupFormSchema = z.object({
  firstName: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters long.' })
    .trim(),
  lastName: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters long.' })
    .trim(),
  username: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters long.' })
    .trim(),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z
    .string()
    .min(8, { message: 'Be at least 8 characters long' })
    .trim(),
  confirmPassword: z
    .string()
    .min(8, { message: 'Be at least 8 characters long' })
    .trim(),
  country: z.string().min(1, { message: 'Please select a country.' }).trim(),
  city: z.string().min(1, { message: 'Please select a city.' }).trim().optional(),
  npi: z.string().length(10, { message: 'Please enter a valid NPI.' }).trim().optional(),
  graduationyear: z.string().length(4, { message: 'Please enter a valid year.' }).trim().optional(),
  credentials: z.string().trim().optional(), // optional برای سازگاری با orgFields
  practicesetting: z.string().trim().optional(),
  medicalspecialties: z.string().trim().optional(),
  career: z.string().trim().optional(),
  state: z.string().min(1, { message: 'Please select a state.' }).trim().optional(),
  experience: z.string().min(1, { message: 'Please select a experience.' }).trim().optional(),
  organization: z.string().min(1, { message: 'Please select a organization.' }).trim().optional(),
  ypractice: z.string().min(1, { message: 'Please select a years of practice.' }).trim().optional(),
  title: z.string().min(1, { message: 'Please select a title.' }).trim().optional(),
  phoneNumber: z.string().min(10, { message: 'Phone number should be 10 numbers' }).trim().optional(),
});

export const SignupFormSchema = BaseSignupFormSchema.refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  }
);

export const SigninFormSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { message: 'Be at least 8 characters long' })
    .trim(),
});

export type FormState =
  | {
      errors?: {
        firstName?: string[];
        lastName?: string[];
        username?: string[];
        email?: string[];
        password?: string[];
        confirmPassword?: string[];
        country?: string[];
        city?: string[];
        npi?: string[];
        graduationyear?: string[];
        credentials?: string[];
        practicesetting?: string[];
        medicalspecialties?: string[];
        career?: string[];
        state?: string[];
        experience?: string[];
        organization?: string[];
        ypractice?: string[];
        title?: string[];
        phoneNumber?: string[];
      };
      message?: string;
    }
  | undefined;