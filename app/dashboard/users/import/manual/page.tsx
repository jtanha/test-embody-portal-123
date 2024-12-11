import Field from "@/components/form/Field";
import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { SignupFormSchema } from "@/lib/definitions";
import axios from "axios";
import { redirect } from "next/navigation";

export default function SignupPage() {

  const signup = async (formData: FormData) => {
    'use server'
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

        const userCred = await axios.post("https://createuser-sibk5zhata-uc.a.run.app", {
          email: validatedFields.data.email,
          password: validatedFields.data.password,
        })

        if (userCred.data.userRecord == undefined) {
          throw new Error("User creation failed");
        }

        const userCredData: { uid: string, email: string } = userCred.data.userRecord

        // Create an instance of the user
        const user = new User({
          uid: userCredData.uid,
          email: userCredData.email,
        })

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
        })

        user.cmeId = portalResponse.uid

        await user.create();

      }
    } catch (error) {
      console.log(error);
    }
    
    redirect("/admin/users");
  }


  return (
    <section className="rounded-lg bg-white p-4">
      <form action={signup}

        className="flex flex-col gap-4">

        <div className="flex flex-col gap-4">
          {/* Full Name & */}
          <div id="fullName" className="flex flex-wrap sm:flex-nowrap grow items-end gap-4">
            <Field
              id="firstName"
              name="firstName"
              type="text"
              title="First Name"
              placeholder="First name"
              className="rounded-lg"
            />
            <Field
              id="lastName"
              name="lastName"
              type="text"
              placeholder="Last name"
              className="rounded-lg"
            />
          </div>

          {/* Username */}
          <Field
            id="username"
            name="username"
            type="text"
            title="Username"
            placeholder="Username"
            autoComplete="username"
            className="rounded-lg"
          />

          {/* Email */}
          <Field
            id="email"
            name="email"
            type="email"
            title="Email"
            placeholder="Email address"
            autoComplete="email"
            className="rounded-lg"
          />

          {/* Password */}
          <div className="flex flex-col gap-4 md:flex-row">
            <Field
              type="password"
              id="password"
              name="password"
              title="Password"
              placeholder="Password"
              className="rounded-lg"
            />
            <Field
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              title="Confirm Password"
              placeholder="Confirm password"
              className="rounded-lg"
            />
          </div>
        </div>
        <div className="flex grow flex-col items-start justify-end gap-6 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="gradient-abyss-sea flex h-12 items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-gradient-to-t px-6 font-semibold text-white drop-shadow-mild"
          >
            <span className="block">Create</span>
          </button>
        </div>
      </form>
    </section>
  );
}
