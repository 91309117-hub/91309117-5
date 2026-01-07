import { BookOpen, Target, Users, TrendingUp, Settings, Lightbulb, Compass, Heart } from "lucide-react";

const ReflectionContent = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section - No Image, Gradient + Icon */}
      <div className="relative rounded-2xl overflow-hidden mb-12">
        <div className="aspect-[3/1] bg-gradient-to-br from-reflection via-emerald-500 to-teal-600 flex items-center justify-center relative">
          <BookOpen className="w-48 h-48 text-white/10 absolute" />
          <div className="relative z-10 text-center text-white p-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">企業管理學期總結</h2>
            <p className="text-lg text-white/90">從案例分析中汲取管理智慧</p>
          </div>
        </div>
      </div>

      {/* Four Management Functions */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">管理四大功能</h2>
        <p className="text-muted-foreground mb-6">
          透過本學期的課程學習，我深刻理解了管理的四大核心功能，
          並能將這些概念應用於分析真實企業案例：
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <FunctionCard
            icon={<Target className="w-6 h-6" />}
            title="規劃"
            description="設定目標、制定策略、分配資源"
          />
          <FunctionCard
            icon={<Settings className="w-6 h-6" />}
            title="組織"
            description="設計結構、分配職責、協調人力"
          />
          <FunctionCard
            icon={<Users className="w-6 h-6" />}
            title="領導"
            description="激勵員工、溝通願景、引導方向"
          />
          <FunctionCard
            icon={<TrendingUp className="w-6 h-6" />}
            title="控制"
            description="監督績效、修正偏差、確保目標"
          />
        </div>
      </div>

      {/* Key Insights - Two Cards */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">重點學習心得</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <InsightCard
            icon={<Lightbulb className="w-6 h-6" />}
            title="創新的重要性"
            content={
              <>
                <p className="mb-3">
                  台積電的案例讓我深刻體會到「持續創新」對企業生存的重要性。
                  在半導體產業中，技術落後意味著被淘汰。
                </p>
                <p>
                  台積電每年投入大量研發資源，持續突破製程極限，
                  這種對技術的執著追求，是其維持產業領先地位的關鍵。
                  創新不是選擇，而是生存的必要條件。
                </p>
              </>
            }
          />
          <InsightCard
            icon={<Compass className="w-6 h-6" />}
            title="策略定位的智慧"
            content={
              <>
                <p className="mb-3">
                  比較統一與鴻海的經營策略，我理解到「沒有萬用策略」這個道理。
                  統一選擇垂直整合與品牌經營，鴻海選擇規模經濟與代工專精。
                </p>
                <p>
                  兩家企業都很成功，但採取的是截然不同的策略路徑。
                  這讓我明白，策略的好壞取決於企業的資源、能力與市場定位，
                  而非某種「最佳實踐」的教條。
                </p>
              </>
            }
          />
        </div>
      </div>

      {/* Additional Perspectives */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">延伸思考</h2>
        <div className="space-y-4">
          <PerspectiveCard
            icon={<Heart className="w-5 h-5" />}
            title="以人為本"
            description="無論是台積電的工程師文化、統一的服務精神，還是鴻海的執行力，成功企業的背後都是人才的貢獻。管理的核心，終究是對人的尊重與激發。"
          />
          <PerspectiveCard
            icon={<Users className="w-5 h-5" />}
            title="組織文化的力量"
            description="每家企業都有獨特的組織文化，這種文化影響著員工的行為模式與決策方式。好的文化能凝聚共識、提升效率，是企業最難被模仿的競爭優勢。"
          />
          <PerspectiveCard
            icon={<TrendingUp className="w-5 h-5" />}
            title="團隊激勵的藝術"
            description="如何讓團隊成員願意為共同目標努力？這不只是薪酬制度的問題，更涉及使命感、成就感與歸屬感的建立。領導者的角色，是創造讓人願意貢獻的環境。"
          />
        </div>
      </div>

      {/* Conclusion Highlight */}
      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 rounded-r-xl p-6">
        <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-yellow-600" />
          總結
        </h3>
        <p className="text-foreground font-medium text-lg leading-relaxed">
          管理是一門科學，也是一門藝術。透過案例分析，我更能掌握企業運作的脈絡，
          理解策略選擇背後的權衡取捨，也體會到優秀管理者需要具備的多元能力。
          這學期的學習，為我未來的管理之路奠定了重要的基礎。
        </p>
      </div>
    </div>
  );
};

interface FunctionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FunctionCard = ({ icon, title, description }: FunctionCardProps) => (
  <div className="p-5 bg-card rounded-xl border border-border text-center hover-lift">
    <div className="w-12 h-12 rounded-full bg-reflection-light flex items-center justify-center text-reflection mx-auto mb-3">
      {icon}
    </div>
    <h3 className="font-bold text-foreground mb-2">{title}</h3>
    <p className="text-xs text-muted-foreground">{description}</p>
  </div>
);

interface InsightCardProps {
  icon: React.ReactNode;
  title: string;
  content: React.ReactNode;
}

const InsightCard = ({ icon, title, content }: InsightCardProps) => (
  <div className="p-6 bg-card rounded-xl border-2 border-reflection/20 shadow-sm">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 rounded-lg bg-reflection-light flex items-center justify-center text-reflection">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
    </div>
    <div className="text-muted-foreground text-sm leading-relaxed">
      {content}
    </div>
  </div>
);

interface PerspectiveCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const PerspectiveCard = ({ icon, title, description }: PerspectiveCardProps) => (
  <div className="flex gap-4 p-4 bg-card rounded-xl border border-border">
    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-reflection-light flex items-center justify-center text-reflection">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  </div>
);

export default ReflectionContent;
