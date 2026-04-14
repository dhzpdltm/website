import { Sparkles, Target, Zap, Globe } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="w-full flex-1 max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-20 space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-4">
          <Sparkles className="w-8 h-8 text-primary-glow" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
          우리의 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow">미션</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          AI Masterclass는 실전 역량을 갖춘 100만 명의 AI 빌더를 양성하여, 인공지능이 이끄는 새로운 시대를 가장 앞서 준비합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-white/5">
        <div className="flex flex-col items-center text-center space-y-4 p-4">
          <Target className="w-10 h-10 text-primary mb-2" />
          <h3 className="text-2xl font-bold text-white">현업 중심</h3>
          <p className="text-slate-400">
            이론에 그치지 않고 당장 현장에 투입 가능한 프로덕션 레벨의 기술 스택을 전수합니다.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4 p-4">
          <Zap className="w-10 h-10 text-primary mb-2" />
          <h3 className="text-2xl font-bold text-white">빠른 적응력</h3>
          <p className="text-slate-400">
            하루가 다르게 변하는 AI 씬에서 가장 빠르게 트렌드를 캐치하고 코멘터리합니다.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4 p-4">
          <Globe className="w-10 h-10 text-primary mb-2" />
          <h3 className="text-2xl font-bold text-white">글로벌 네트워크</h3>
          <p className="text-slate-400">
            국내를 넘어 실리콘밸리 엔지니어들과의 생생한 멘토링 네트워크를 연결합니다.
          </p>
        </div>
      </div>
      
      <div className="mt-20 bg-card border border-card-border rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
        <h2 className="text-3xl font-bold text-white mb-4 relative z-10">지금 바로 혁신에 동참하세요</h2>
        <p className="text-slate-300 mb-8 max-w-xl mx-auto relative z-10">
          단순한 사용자가 아닌 시대를 이끄는 크리에이터가 될 시간입니다. 고민할 시간에 코드를 작성하세요.
        </p>
        <Link href="/courses" className="inline-block relative z-10 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]">
          클래스 구경하기
        </Link>
      </div>
    </div>
  );
}
