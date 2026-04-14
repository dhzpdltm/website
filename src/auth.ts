import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "테스트 계정",
      credentials: {
        email: { label: "이메일", type: "email", placeholder: "test@example.com" },
        password: { label: "비밀번호", type: "password" }
      },
      async authorize(credentials) {
        // 어떠한 입력이라도 항상 테스트 유저(AI Master)로 로그인 성공.
        return { 
          id: "1", 
          name: "AI Master", 
          email: credentials?.email as string || "test@aimaster.com",
          image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
        };
      }
    })
  ],
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: "jwt",
  },
});
