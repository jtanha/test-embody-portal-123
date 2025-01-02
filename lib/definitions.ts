import { z } from 'zod'

export const SignupFormSchema = z.object({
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
  email: z.string().email({ message: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { message: 'Be at least 8 characters long' })
    // .regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
    // .regex(/[0-9]/, { message: 'Contain at least one number.' })
    // .regex(/[^a-zA-Z0-9]/, {
    //   message: 'Contain at least one special character.',
    // })
    .trim(),
  confirmPassword: z
    .string()
    .min(8, { message: 'Be at least 8 characters long' })
    // .regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
    // .regex(/[0-9]/, { message: 'Contain at least one number.' })
    // .regex(/[^a-zA-Z0-9]/, {
    //   message: 'Contain at least one special character.',
    // })
    .trim(),
  country: z.string().min(1, { message: 'Please select a country.' }).trim(),
  city: z.string().min(1, { message: 'Please select a city.' }).trim(),
  npi: z.string().length(10, { message: 'Please enter a valid NPI.' }).trim(),
  graduationyear: z.string().length(4, { message: 'Please enter a valid year.' }).trim(),
  credentials: z.string().trim(),
  practicesetting: z.string().trim(),
  medicalspecialties: z.string().trim(),
  career: z.string().trim(),
  state: z.string().min(1, { message: 'Please select a state.' }).trim(),
  experience: z.string().min(1, { message: 'Please select a experience.' }).trim(),
  organization: z.string().min(1, { message: 'Please select a organization.' }).trim(),
  ypractice: z.string().min(1, { message: 'Please select a years of practice.' }).trim(),
  title: z.string().min(1, { message: 'Please select a title.' }).trim(),
  phoneNumber: z.string().min(10, { message: 'Please select a phoneNumber.' }).trim(),
})

export const SigninFormSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { message: 'Be at least 8 characters long' })
    // .regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
    // .regex(/[0-9]/, { message: 'Contain at least one number.' })
    // .regex(/[^a-zA-Z0-9]/, {message: 'Contain at least one special character.',})
    .trim(),
})

export type FormState =
  | {
    errors?: {
      firstName?: string[]
      lastName?: string[]

      username?: string[]
      email?: string[]
      password?: string[]
      confirmPassword?: string[]
    }
    message?: string
  }
  | undefined