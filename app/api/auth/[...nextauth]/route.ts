import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import type { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  // JWT sessions work great for a demo (no DB needed)
  session: { strategy: "jwt" },

  // Required for prod + recommended for dev
  secret: process.env.NEXTAUTH_SECRET,

  // Nice-to-have: avoids surprises if you later deploy
  // (NextAuth will also read NEXTAUTH_URL automatically)
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };