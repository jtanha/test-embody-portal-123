import NextAuth, { DefaultSession, User } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { SigninFormSchema } from "./lib/definitions"
import UserModel, { Roles } from "./components/models/UserModel"
import { browserLocalPersistence, setPersistence, signInWithEmailAndPassword } from "firebase/auth"
import { auth as firebaseAuth } from "./firebase"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {

    interface User {
        role: Roles
        uid: string
    }

    interface Session {
        user: {
            role: Roles
            uid: string
        } & DefaultSession["user"]

    }
}

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `auth`, when using JWT sessions */
    interface JWT {
        role: Roles
        id?: string
        uid: string
    }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    debug: true,
    pages: {
        signIn: "/signin",
    },
    trustHost: true,
    providers: [

        Credentials({
            // You can specify which fields should be submitted, by adding keys to the `credentials` object.
            // e.g. domain, username, password, 2FA token, etc.
            credentials: {
                email: {},
                password: {},
            },

            authorize: async (credentials) => {
                let user: User | null = null

                if (!user) {
                    return null;
                  }
                  
                  
                  

                const validatedFields = SigninFormSchema.safeParse(credentials)
                if (!validatedFields.success) {
                    return null;
                  }

                if (validatedFields.success) {

                    // Login the user
                    await setPersistence(firebaseAuth, browserLocalPersistence);
                    const userCred = await signInWithEmailAndPassword(firebaseAuth, validatedFields.data.email, validatedFields.data.password);

                    const userData = await (new UserModel({ uid: userCred.user.uid, email: userCred.user.email })).getInstance();

                    user = {
                        email: userData.email,
                        name: userData.name.first + " " + userData.name.last,
                        id: userData.cmeId!,
                        role: userData.role,
                        uid: userCred.user.uid
                    }

                    return user;

                } else {
                    console.log('Validation failed:', validatedFields.error);
                }



                if (!user) {
                    // No user found, so this is their first attempt to login
                    // meaning this is also the place you could do registration
                    throw new Error("User not found.")
                }

                // return user object with their profile data
                return user
            },

        }),
    ],
    callbacks: {
        jwt({ user, token }) {

            if (user) {
                token.role = user.role;
                token.id = user.id;
                token.uid = user.uid;
            }

            return token;
        },

        session({ token, session }) {
            return {
                ...session,
                user: {
                    ...session.user,
                    id: token.id,
                    role: token.role,
                    uid: token.uid
                }
            }
        }
    }

})
