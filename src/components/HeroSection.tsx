import { GraduationCap, User, Hash, Users } from "lucide-react";
import { siteContent } from "@/data/siteContent";

const HeroSection = () => {
  const { studentInfo } = siteContent;

  return (
    <section className="relative min-h-[60vh] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-tsmc/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-uni/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-reflection/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm mb-8 animate-fade-in">
            <GraduationCap className="w-4 h-4" />
            <span>企業管理系個人網站</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            企業案例分析
            <br />
            <span className="bg-gradient-to-r from-white via-white/90 to-white/80 bg-clip-text text-transparent">
              與學習歷程檔案
            </span>
          </h1>

          <p className="text-lg text-white/70 mb-12 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            深入探索台灣頂尖企業的經營策略與管理智慧
          </p>

          {/* Student Info Card */}
          <div className="inline-block glass-card p-6 md:p-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex flex-col sm:flex-row items-center gap-6 text-white">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-tsmc to-reflection flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-center sm:text-left">
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <Users className="w-4 h-4 text-white/60" />
                  <div>
                    <div className="text-xs text-white/60 uppercase tracking-wider">班級</div>
                    <div className="font-semibold">{studentInfo.class}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <Hash className="w-4 h-4 text-white/60" />
                  <div>
                    <div className="text-xs text-white/60 uppercase tracking-wider">學號</div>
                    <div className="font-semibold">{studentInfo.studentId}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <User className="w-4 h-4 text-white/60" />
                  <div>
                    <div className="text-xs text-white/60 uppercase tracking-wider">姓名</div>
                    <div className="font-semibold text-lg">{studentInfo.name}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
