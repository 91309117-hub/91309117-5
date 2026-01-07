import { Home, GraduationCap } from "lucide-react";

interface SubPageHeaderProps {
  onBack: () => void;
}

const SubPageHeader = ({ onBack }: SubPageHeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 text-foreground">
            <GraduationCap className="w-5 h-5" />
            <span className="font-semibold">企業管理個人網</span>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>返回首頁</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default SubPageHeader;
