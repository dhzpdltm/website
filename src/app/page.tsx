import Link from "next/link";
import { ArrowRight, BrainCircuit, Code, Rocket } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative py-24 md:py-32 overflow-hidden flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 top-[-20%] bottom-[-20%] w-full h-[140%] z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background opacity-50"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-8 flex flex-col items-center">
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary-glow backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary-glow mr-2 animate-pulse"></span>
            신규 강의: 고급 LLM 통합 및 활용
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
            AI를 마스터하고. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-glow to-primary">
              미래를 설계하세요.
            </span>
          </h1>
          
          <p className="max-w-2xl text-lg md:text-xl text-slate-300 shadow-sm leading-relaxed">
            차세대 AI 애플리케이션을 구축하는 개발자 커뮤니티에 합류하세요. 업계 전문가로부터 배우고 실전 경험을 쌓으세요.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link 
              href="/courses" 
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary-hover hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all duration-300"
            >
              강의 둘러보기
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              href="/syllabus" 
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border border-white/10 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
            >
              커리큘럼 보기
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="w-full max-w-7xl mx-auto px-4 py-24 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-2xl bg-card border border-card-border hover:border-primary/50 transition-colors group">
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-glow mb-6 group-hover:scale-110 transition-transform">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">깊이 있는 이해</h3>
          <p className="text-slate-400 leading-relaxed">
            단순한 API 사용을 넘어 트랜스포머 모델과 벡터 데이터베이스의 핵심 원리를 완벽하게 파악하세요.
          </p>
        </div>
        
        <div className="p-8 rounded-2xl bg-card border border-card-border hover:border-primary/50 transition-colors group">
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-glow mb-6 group-hover:scale-110 transition-transform">
            <Code className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">실전 코딩</h3>
          <p className="text-slate-400 leading-relaxed">
            최신 기술 스택을 활용하여 5개의 실제 프로덕션 수준 AI 애플리케이션을 직접 구축합니다.
          </p>
        </div>
        
        <div className="p-8 rounded-2xl bg-card border border-card-border hover:border-primary/50 transition-colors group">
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-glow mb-6 group-hover:scale-110 transition-transform">
            <Rocket className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">빠른 출시</h3>
          <p className="text-slate-400 leading-relaxed">
            프로덕트 배포 전략, 최적화 기법, 그리고 성공을 위한 프롬프트 엔지니어링의 비밀을 소개합니다.
          </p>
        </div>
      </section>
    </div>
  );
}
