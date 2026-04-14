import Link from 'next/link';
import { Sparkles, Mail, MessageSquare, Globe } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-white/5 py-12 text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4 group">
            <Sparkles className="w-5 h-5 text-primary group-hover:text-primary-glow transition-colors" />
            <span className="font-bold text-lg text-white">AI Masterclass</span>
          </Link>
          <p className="text-slate-400 mb-6 max-w-xs">
            최첨단 AI 기술과 멘토링으로 차세대 개발자의 성장을 돕습니다.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Mail">
              <Mail className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Discord">
              <MessageSquare className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Website">
              <Globe className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">플랫폼</h3>
          <ul className="space-y-3">
            <li><Link href="/courses" className="text-slate-400 hover:text-primary-glow transition-colors">모든 강의</Link></li>
            <li><Link href="/mentorship" className="text-slate-400 hover:text-primary-glow transition-colors">멘토</Link></li>
            <li><Link href="/pricing" className="text-slate-400 hover:text-primary-glow transition-colors">요금 안내</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">회사 소개</h3>
          <ul className="space-y-3">
            <li><Link href="/about" className="text-slate-400 hover:text-primary-glow transition-colors">소개</Link></li>
            <li><Link href="/blog" className="text-slate-400 hover:text-primary-glow transition-colors">블로그</Link></li>
            <li><Link href="/careers" className="text-slate-400 hover:text-primary-glow transition-colors">채용 정보</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">법적 고지</h3>
          <ul className="space-y-3">
            <li><Link href="/terms" className="text-slate-400 hover:text-primary-glow transition-colors">이용 약관</Link></li>
            <li><Link href="/privacy" className="text-slate-400 hover:text-primary-glow transition-colors">개인정보 처리방침</Link></li>
            <li><Link href="/contact" className="text-slate-400 hover:text-primary-glow transition-colors">문의하기</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center">
        <p className="text-slate-500">
          © {currentYear} AI Masterclass. 모든 권리 보유.
        </p>
      </div>
    </footer>
  );
}
