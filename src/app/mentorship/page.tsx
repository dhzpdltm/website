import { Calendar, Video, Star } from "lucide-react";

export default function MentorshipPage() {
  const mentors = [
    {
      id: 1,
      name: "김민준 멘토",
      role: "Lead AI Engineer @ TechGiant",
      bio: "10년차 스태프 엔지니어. 머신러닝 파이프라인 최적화 및 대규모 언어 모델 서빙 경험이 풍부합니다.",
      expertise: ["LLM 서빙", "MLOps", "성능 최적화"],
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Minjun"
    },
    {
      id: 2,
      name: "이지윤 멘토",
      role: "AI Research Scientist",
      bio: "자연어 처리 및 멀티모달 AI 스페셜리스트. 글로벌 탑 티어 컨퍼런스 다수 논문 게재.",
      expertise: ["자연어 처리", "RAG", "프롬프트 엔지니어링"],
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jiyoon"
    },
    {
      id: 3,
      name: "박시우 멘토",
      role: "Founder & CTO @ AI Startup",
      bio: "생성형 AI 서비스 기획부터 배포까지 풀사이클 경험 제공. 프로덕트 관점의 개발을 멘토링합니다.",
      expertise: ["창업/프로덕트", "풀스택 AI", "LangChain"],
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Siwoo"
    }
  ];

  return (
    <div className="w-full flex-1 max-w-7xl mx-auto px-4 py-16">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          상위 1% 전문가와 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow">1:1 멘토링</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl">
          실제 글로벌 기업에서 활약 중인 시니어 엔지니어들에게 직접 질문하고 커리어의 방향성을 설계하세요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mentors.map((mentor) => (
          <div key={mentor.id} className="bg-card border border-card-border rounded-2xl p-6 hover:border-primary/50 transition-colors group">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-primary/20 overflow-hidden group-hover:border-primary transition-colors flex-shrink-0">
                <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{mentor.name}</h3>
                <p className="text-primary text-sm font-medium">{mentor.role}</p>
                <div className="flex items-center gap-1 text-slate-400 text-xs mt-1">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span>5.0 (120+ 리뷰)</span>
                </div>
              </div>
            </div>
            
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              "{mentor.bio}"
            </p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {mentor.expertise.map((skill, index) => (
                <span key={index} className="bg-background border border-white/5 text-slate-300 text-xs px-2 py-1 rounded-md">
                  {skill}
                </span>
              ))}
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white py-2.5 rounded-lg text-sm font-medium transition-colors">
                <Calendar className="w-4 h-4" /> 일정 보기
              </button>
              <button className="flex items-center justify-center bg-white/5 hover:bg-white/10 text-white p-2.5 rounded-lg transition-colors" aria-label="Intro Video">
                <Video className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
