import Link from 'next/link';
import { Sparkles, Menu, Search } from 'lucide-react';
import { auth, signOut } from "@/auth";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <Sparkles className="w-6 h-6 text-primary group-hover:text-primary-glow transition-colors" />
              <span className="font-bold text-xl tracking-tight text-white group-hover:text-primary-glow transition-colors">
                AI Masterclass
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/courses" className="text-sm font-medium text-foreground hover:text-white transition-colors">강의</Link>
            <Link href="/mentorship" className="text-sm font-medium text-foreground hover:text-white transition-colors">멘토링</Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-white transition-colors">소개</Link>
            
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
              <button className="text-foreground hover:text-white transition-colors" aria-label="Search">
                <Search className="w-5 h-5" />
              </button>
              
              {session ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-300 hidden sm:block">
                    <strong className="text-primary-glow">{session.user?.name}</strong>님
                  </span>
                  <form action={async () => {
                    "use server"
                    await signOut();
                  }}>
                    <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                      로그아웃
                    </button>
                  </form>
                </div>
              ) : (
                <>
                  <Link 
                    href="/login" 
                    className="text-sm font-medium text-foreground hover:text-white transition-colors"
                  >
                    로그인
                  </Link>
                  <Link 
                    href="/login" 
                    className="px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-hover hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300"
                  >
                    시작하기
                  </Link>
                </>
              )}
            </div>
          </div>
          
          <div className="md:hidden flex items-center">
            <button className="text-foreground hover:text-white transition-colors" aria-label="Menu">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
