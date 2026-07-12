import { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"

const googleClientId = process.env.GOOGLE_CLIENT_ID || ""
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET || ""
const hasGoogleCreds = !!(googleClientId && googleClientSecret)

export const authOptions: NextAuthOptions = {
  providers: [
    // Real Google OAuth — only active when credentials are configured
    ...(hasGoogleCreds
      ? [
          GoogleProvider({
            clientId: googleClientId,
            clientSecret: googleClientSecret,
            authorization: {
              params: {
                prompt: "select_account",
                access_type: "offline",
                response_type: "code",
              },
            },
          }),
        ]
      : []),
    // Email fallback provider (always available)
    CredentialsProvider({
      id: "google-signin",
      name: "Email Sign-In",
      credentials: {
        email: { label: "Email Address", type: "email", placeholder: "you@gmail.com" },
        name: { label: "Display Name", type: "text", placeholder: "John Doe" },
      },
      async authorize(credentials) {
        if (!credentials?.email) return null

        const email = credentials.email.toLowerCase().trim()
        const name = credentials.name || email.split("@")[0]
        const id = `user_${Buffer.from(email).toString("base64url")}`

        // Try to save to database (works when DB is connected)
        try {
          const { db } = await import("@/lib/db")
          let user = await db.user.findUnique({ where: { email } })

          if (!user) {
            user = await db.user.create({
              data: {
                email,
                name,
                googleId: `google_${Buffer.from(email).toString("base64url")}`,
                firebaseUid: `firebase_${Date.now()}_${Math.random().toString(36).slice(2)}`,
              },
            })
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name || user.email,
            image: user.image,
          }
        } catch {
          // Database not available — return user from memory (works without DB)
          return {
            id,
            email,
            name,
          }
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
        token.email = user.email
        if (account?.provider === "google") {
          token.provider = "google"
          token.accessToken = account.access_token
        }
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as Record<string, unknown>).id = token.id
        session.user.email = token.email as string
      }
      return session
    },
    async signIn({ user, account }) {
      if (account?.provider === "google" && user?.email) {
        try {
          const { db } = await import("@/lib/db")
          const email = user.email.toLowerCase()
          await db.user.upsert({
            where: { email },
            update: {
              name: user.name || email,
              image: user.image,
              googleId: account.providerAccountId,
            },
            create: {
              email,
              name: user.name || email,
              image: user.image,
              googleId: account.providerAccountId,
              firebaseUid: `firebase_${Date.now()}_${Math.random().toString(36).slice(2)}`,
            },
          })
        } catch {
          // Database not available — continue without saving
        }
      }
      return true
    },
  },
  pages: {
    signIn: "/",
  },
  cookies: {
    sessionToken: {
      name: `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: false,
      },
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}