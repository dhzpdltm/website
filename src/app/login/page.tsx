import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-24 px-4 bg-background z-10 relative">
      <div className="w-full max-w-md space-y-8 bg-card border border-card-border p-8 rounded-2xl shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-[64px]"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-glow/20 rounded-full blur-[64px]"></div>
        
        <div className="relative text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 text-primary hover:text-primary-glow transition-colors">
            <Sparkles className="w-6 h-6" />
            <span className="font-bold text-xl text-white">AI Masterclass</span>
          </Link>
          <h2 className="text-3xl font-extrabold text-white mb-2">계정에 로그인</h2>
          <p className="text-slate-400 text-sm">기능 체험을 위해 테스트 계정으로 접속됩니다.</p>
        </div>

        <form className="relative space-y-6" action={async () => {
          "use server"
          await signIn("credentials", { redirectTo: "/" });
        }}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="email">이메일 주소</label>
              <input id="email" name="email" type="email" placeholder="test@aimaster.com" className="w-full bg-background border border-card-border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="password">비밀번호</label>
              <input id="password" name="password" type="password" placeholder="••••••••" className="w-full bg-background border border-card-border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-400 cursor-pointer hover:text-white transition-colors">
              <input type="checkbox" className="rounded bg-background border-card-border text-primary focus:ring-primary focus:ring-offset-background" />
              <span>로그인 상태 유지</span>
            </label>
            <a href="#" className="font-medium text-primary hover:text-primary-glow transition-colors">비밀번호 찾기</a>
          </div>

          <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-4 py-3 rounded-lg font-bold transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]">
            테스트 로그인 계속하기 <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="relative text-center text-sm text-slate-400">
          계정이 없으신가요?{" "}
          <a href="#" className="font-medium text-primary-glow hover:text-white transition-colors">
            회원가입
          </a>
        </p>
      </div>
    </div>
  );
}
