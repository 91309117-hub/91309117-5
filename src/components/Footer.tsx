import { GraduationCap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white/80 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            <span className="font-medium">企業管理個人學習網</span>
          </div>
          <p className="text-sm text-white/60 text-center">
            © 2025 企業管理系個人學習網。Designed for Learning.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
