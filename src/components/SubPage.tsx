import { useEffect } from "react";
import { Cpu, Store, Factory, BookOpen } from "lucide-react";
import SubPageHeader from "@/components/SubPageHeader";
import Footer from "@/components/Footer";
import TSMCContent from "@/components/content/TSMCContent";
import UniPresidentContent from "@/components/content/UniPresidentContent";
import FoxconnContent from "@/components/content/FoxconnContent";
import ReflectionContent from "@/components/content/ReflectionContent";
import { siteContent } from "@/data/siteContent";

interface SubPageProps {
  pageId: string;
  onBack: () => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Store,
  Factory,
  BookOpen,
};

const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
  blue: {
    bg: "bg-tsmc-light",
    text: "text-tsmc",
    badge: "bg-tsmc/10 text-tsmc",
  },
  orange: {
    bg: "bg-uni-light",
    text: "text-uni",
    badge: "bg-uni/10 text-uni",
  },
  slate: {
    bg: "bg-foxconn-light",
    text: "text-foxconn",
    badge: "bg-foxconn/10 text-foxconn",
  },
  emerald: {
    bg: "bg-reflection-light",
    text: "text-reflection",
    badge: "bg-reflection/10 text-reflection",
  },
};

const contentMap: Record<string, React.ComponentType> = {
  tsmc: TSMCContent,
  "uni-president": UniPresidentContent,
  foxconn: FoxconnContent,
  reflection: ReflectionContent,
};

const SubPage = ({ pageId, onBack }: SubPageProps) => {
  const page = siteContent.pages.find((p) => p.id === pageId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pageId]);

  if (!page) return null;

  const Icon = iconMap[page.icon] || Cpu;
  const colors = colorMap[page.themeColor] || colorMap.blue;
  const ContentComponent = contentMap[page.id];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SubPageHeader onBack={onBack} />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-muted to-background py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto animate-fade-in">
              {/* Badge */}
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-4 ${colors.badge}`}>
                <Icon className="w-4 h-4" />
                <span>{page.isReflection ? "學習心得" : "企業案例"}</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {page.title}
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-muted-foreground">
                {page.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {ContentComponent && <ContentComponent />}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SubPage;
