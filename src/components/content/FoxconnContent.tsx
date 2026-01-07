import { Factory, Zap, Globe, Car, Cpu, HeartPulse, Bot } from "lucide-react";

const FoxconnContent = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Image */}
      <div className="relative rounded-2xl overflow-hidden mb-8 group">
        <div className="aspect-[2/1] bg-gradient-to-br from-foxconn via-slate-600 to-slate-700 flex items-center justify-center">
          <Factory className="w-32 h-32 text-white/20" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white/80 text-sm">
          圖說：示意圖
        </div>
      </div>

      {/* Introduction */}
      <div className="prose prose-lg max-w-none mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-4">企業簡介</h2>
        <p className="text-muted-foreground leading-relaxed">
          鴻海精密工業股份有限公司（Foxconn）成立於 1974 年，
          是全球最大的電子製造服務（EMS）公司。創辦人郭台銘以「模具」起家，
          逐步發展成為橫跨電子代工、零組件製造、雲端運算的科技巨擘。
        </p>
        <p className="text-muted-foreground leading-relaxed">
          鴻海獨創的 eCMMS（機光電垂直整合服務模式），整合了機構件、
          電子元件、光學模組到系統組裝的完整製造能力，
          使其能為品牌客戶提供一站式的製造解決方案。
        </p>
      </div>

      {/* Business Model Features */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">經營模式特色</h2>
        <div className="space-y-4">
          <FeatureCard
            icon={<Globe className="w-6 h-6" />}
            title="規模經濟"
            description="全球超過 80 萬員工，遍布中國、越南、印度、墨西哥等地的製造基地。龐大的生產規模帶來成本優勢，使鴻海能以極具競爭力的價格承接訂單。"
          />
          <FeatureCard
            icon={<Zap className="w-6 h-6" />}
            title="速度管理"
            description="「速度、品質、成本」是鴻海的核心競爭力。從接單到量產的極短時程，搭配嚴格的執行紀律，使鴻海能快速回應市場需求與客戶要求。"
          />
          <FeatureCard
            icon={<Cpu className="w-6 h-6" />}
            title="3+3 轉型策略"
            description="面對代工產業的挑戰，鴻海積極布局「電動車、數位健康、機器人」三大新興產業，結合「人工智慧、半導體、新世代通訊」三大核心技術。"
          />
        </div>
      </div>

      {/* 3+3 Strategy */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">3+3 轉型藍圖</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-card rounded-xl border border-border">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-foxconn text-white flex items-center justify-center text-sm">3</span>
              新興產業
            </h3>
            <div className="space-y-3">
              <TransformItem icon={<Car className="w-5 h-5" />} title="電動車" desc="MIH 開放平台" />
              <TransformItem icon={<HeartPulse className="w-5 h-5" />} title="數位健康" desc="智慧醫療解決方案" />
              <TransformItem icon={<Bot className="w-5 h-5" />} title="機器人" desc="工業與服務機器人" />
            </div>
          </div>
          <div className="p-6 bg-card rounded-xl border border-border">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-foxconn text-white flex items-center justify-center text-sm">3</span>
              核心技術
            </h3>
            <div className="space-y-3">
              <TransformItem icon={<Cpu className="w-5 h-5" />} title="人工智慧" desc="AI 研發與應用" />
              <TransformItem icon={<Cpu className="w-5 h-5" />} title="半導體" desc="IC 設計與封裝" />
              <TransformItem icon={<Globe className="w-5 h-5" />} title="新世代通訊" desc="5G/6G 技術" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <StatCard value="1974" label="成立年份" />
        <StatCard value="80萬+" label="全球員工" />
        <StatCard value="$6兆" label="年營收(台幣)" />
        <StatCard value="20+" label="製造據點" />
      </div>

      {/* Conclusion */}
      <div className="bg-foxconn-light border-l-4 border-foxconn rounded-r-xl p-6">
        <h3 className="text-lg font-bold text-foreground mb-3">結論</h3>
        <p className="text-muted-foreground">
          鴻海的成功展現了「供應鏈管理」與「規模經濟」的力量。
          然而，面對代工產業利潤率下滑與地緣政治風險，
          鴻海正積極轉型，從「製造的鴻海」邁向「科技的鴻海」。
          其經驗告訴我們：即使是產業龍頭，也必須持續自我革新，
          才能在變動的環境中保持競爭優勢。
        </p>
      </div>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
  <div className="flex gap-4 p-5 bg-card rounded-xl border-l-4 border-foxconn shadow-sm">
    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-foxconn-light flex items-center justify-center text-foxconn">
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  </div>
);

interface TransformItemProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const TransformItem = ({ icon, title, desc }: TransformItemProps) => (
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-lg bg-foxconn-light flex items-center justify-center text-foxconn">
      {icon}
    </div>
    <div>
      <div className="font-medium text-foreground text-sm">{title}</div>
      <div className="text-xs text-muted-foreground">{desc}</div>
    </div>
  </div>
);

interface StatCardProps {
  value: string;
  label: string;
}

const StatCard = ({ value, label }: StatCardProps) => (
  <div className="p-4 bg-card rounded-xl border border-border text-center">
    <div className="text-2xl font-bold text-foxconn mb-1">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);

export default FoxconnContent;
