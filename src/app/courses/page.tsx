import { Clock, Users, Star, ArrowRight } from "lucide-react";

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      title: "고급 LLM 활용 및 미세조정(Fine-Tuning)",
      description: "오픈소스 모델을 로컬 환경에서 미세조정하는 방법과 실전 프로덕션 적용 기법을 다룹니다.",
      level: "심화",
      duration: "10주 과정",
      students: "1,200+",
      rating: "4.9",
      price: "₩450,000"
    },
    {
      id: 2,
      title: "자율 AI 에이전트(Agentic AI) 구축하기",
      description: "LangChain과 LlamaIndex를 활용하여 스스로 판단하고 행동하는 자율 에이전트를 설계합니다.",
      level: "중급",
      duration: "8주 과정",
      students: "2,500+",
      rating: "4.8",
      price: "₩350,000"
    },
    {
      id: 3,
      title: "벡터 데이터베이스 완벽 가이드",
      description: "RAG(검색 증강 생성) 시스템의 핵심인 Pinecone, Milvus 등 벡터 DB의 구조와 최적화 전략.",
      level: "기초",
      duration: "6주 과정",
      students: "3,800+",
      rating: "4.7",
      price: "₩280,000"
    }
  ];

  return (
    <div className="w-full flex-1 max-w-7xl mx-auto px-4 py-16">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          미래를 이끌어갈 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow">프리미엄 강의</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl">
          가장 최신의 인공지능 스택을 현업 최고 수준의 커리큘럼으로 배울 수 있습니다. 실습 프로젝트 기반으로 즉각적인 실무 투입 역량을 배양하세요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-card border border-card-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors group flex flex-col">
            <div className="h-48 bg-gradient-to-br from-background to-primary/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 group-hover:scale-110 transition-transform duration-500"></div>
              {/* Badge */}
              <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm border border-card-border px-3 py-1 rounded-full text-xs font-semibold text-primary-glow">
                {course.level}
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
              <p className="text-slate-400 text-sm mb-6 flex-1 line-clamp-3">{course.description}</p>
              
              <div className="grid grid-cols-3 gap-2 mb-6 text-slate-300 text-sm border-y border-white/5 py-4">
                <div className="flex flex-col items-center gap-1">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-xs">{course.duration}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-xs">{course.students}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Star className="w-4 h-4 text-primary" />
                  <span className="text-xs">{course.rating}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-bold text-white">{course.price}</span>
                <button className="flex items-center gap-2 bg-primary/10 text-primary hover:bg-primary hover:text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  수강 신청 <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
