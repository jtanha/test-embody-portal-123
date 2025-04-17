import NextAuth, { DefaultSession, User } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { SigninFormSchema } from "./lib/definitions"
import UserModel, { Roles } from "./components/models/UserModel"
import { browserLocalPersistence, setPersistence, signInWithEmailAndPassword } from "firebase/auth"
import { auth as firebaseAuth } from "./firebase"
import { JWT } from "next-auth/jwt"
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import AppleProvider from "next-auth/providers/apple";

// export interface NextAuthUser {
//     role: Roles
//     isEmailVerified: boolean
//     uid: string
//     email: string
//     name: string
//     image: string
// }

declare module "next-auth" {

    interface User {
        role: Roles
        isEmailVerified: boolean
        uid: string
    }

    interface Session {
        user: {
            role: Roles
            uid: string
            isEmailVerified: boolean
        } & DefaultSession["user"]

    }
}

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `auth`, when using JWT sessions */
    interface JWT {
        role: Roles
        id?: string
        uid: string
        isEmailVerified: boolean
    }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    pages: {
        signIn: "/signin",
        error: "/error",
    },
    trustHost: true,
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        FacebookProvider({
            clientId: process.env.FACEBOOK_CLIENT_ID!,
            clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
        }),
        AppleProvider({
            clientId: process.env.APPLE_CLIENT_ID!,
            clientSecret: process.env.APPLE_CLIENT_SECRET!,
        }),
        Credentials({
            // You can specify which fields should be submitted, by adding keys to the `credentials` object.
            // e.g. domain, username, password, 2FA token, etc.
            credentials: {
                email: {},
                password: {},
            },

            authorize: async (credentials) => {
                try {
                    let user: User | null = null

                    const validatedFields = SigninFormSchema.safeParse(credentials)

                    if (validatedFields.success) {


                        // Login the user
                        const userCred = await signInWithEmailAndPassword(firebaseAuth, validatedFields.data.email, validatedFields.data.password);

                        const userData = await (new UserModel({ uid: userCred.user.uid, email: userCred.user.email })).getInstance();
                        
                        user = {
                            email: userData.email,
                            name: userData.name.first + " " + userData.name.last,
                            id: userData.uid,
                            role: userData.role,
                            uid: userData.cmeId!,
                            image: userData.profile,
                            isEmailVerified: userCred.user.emailVerified,
                        }

                        return user;


                    }


                    if (!user) {
                        // No user found, so this is their first attempt to login
                        // meaning this is also the place you could do registration
                        throw new Error("Local: Inputs not in check with rules.")
                    }

                    // return user object with their profile data
                    return user

                } catch (error) {
                    const err = error as Error
                    throw new Error(err.message);
                }
            },

        }),
    ],
    callbacks: {
        jwt({ user, token }) {

            if (user) {
                token.role = user.role;
                token.id = user.id;
                token.uid = user.uid;
                token.picture = user.image;
                token.isEmailVerified = user.isEmailVerified;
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
                    uid: token.uid,
                    image: token.picture,
                    isEmailVerified: token.isEmailVerified
                }
            }
        },

        authorized: async ({ auth }) => {
            // Logged in users are authenticated, otherwise redirect to login pagec
            const e = (!!auth)
            return e
        },
    }

})
