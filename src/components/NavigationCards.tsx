import { Cpu, Store, Factory, BookOpen, ArrowRight } from "lucide-react";
import { siteContent, PageContent } from "@/data/siteContent";

interface NavigationCardsProps {
  onNavigate: (pageId: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Store,
  Factory,
  BookOpen,
};

const colorMap: Record<string, { bg: string; border: string; icon: string; hover: string }> = {
  blue: {
    bg: "bg-tsmc-light",
    border: "border-tsmc/20",
    icon: "text-tsmc",
    hover: "hover:border-tsmc/50",
  },
  orange: {
    bg: "bg-uni-light",
    border: "border-uni/20",
    icon: "text-uni",
    hover: "hover:border-uni/50",
  },
  slate: {
    bg: "bg-foxconn-light",
    border: "border-foxconn/20",
    icon: "text-foxconn",
    hover: "hover:border-foxconn/50",
  },
  emerald: {
    bg: "bg-reflection-light",
    border: "border-reflection/20",
    icon: "text-reflection",
    hover: "hover:border-reflection/50",
  },
};

const NavigationCards = ({ onNavigate }: NavigationCardsProps) => {
  const { pages } = siteContent;

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            案例研究與心得
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            點擊下方卡片，深入了解各企業的經營策略與管理特色
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pages.map((page, index) => (
            <NavigationCard
              key={page.id}
              page={page}
              index={index}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface NavigationCardProps {
  page: PageContent;
  index: number;
  onNavigate: (pageId: string) => void;
}

const NavigationCard = ({ page, index, onNavigate }: NavigationCardProps) => {
  const Icon = iconMap[page.icon] || Cpu;
  const colors = colorMap[page.themeColor] || colorMap.blue;

  return (
    <button
      onClick={() => onNavigate(page.id)}
      className={`group relative w-full text-left p-6 rounded-2xl bg-card border-2 ${colors.border} ${colors.hover} hover-lift shadow-sm hover:shadow-xl transition-all duration-300 animate-fade-in cursor-pointer`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Icon Container */}
      <div className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
        <Icon className={`w-7 h-7 ${colors.icon}`} />
      </div>

      {/* Badge */}
      <div className="mb-3">
        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${colors.bg} ${colors.icon}`}>
          {page.isReflection ? "學習心得" : "企業案例"}
        </span>
      </div>

      {/* Title & Subtitle */}
      <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">
        {page.title}
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        {page.subtitle}
      </p>

      {/* CTA */}
      <div className={`flex items-center gap-2 text-sm font-medium ${colors.icon} transition-transform duration-300 group-hover:translate-x-1`}>
        <span>閱讀詳細內容</span>
        <ArrowRight className="w-4 h-4" />
      </div>
    </button>
  );
};

export default NavigationCards;
