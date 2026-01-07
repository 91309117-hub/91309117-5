import { Cpu, Shield, Users, TrendingUp, Award, Zap } from "lucide-react";

const TSMCContent = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Image */}
      <div className="relative rounded-2xl overflow-hidden mb-8 group">
        <div className="aspect-[2/1] bg-gradient-to-br from-tsmc via-blue-500 to-blue-600 flex items-center justify-center">
          <Cpu className="w-32 h-32 text-white/20" />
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
          台灣積體電路製造股份有限公司（TSMC）成立於 1987 年，是全球最大的專業積體電路製造服務公司。
          台積電首創「專業晶圓代工」商業模式，專注於製造客戶設計的晶片，不與客戶競爭，
          這種獨特的定位使其成為全球半導體產業不可或缺的合作夥伴。
        </p>
        <p className="text-muted-foreground leading-relaxed">
          從蘋果、高通到輝達，全球頂尖的晶片設計公司都仰賴台積電的先進製程技術。
          台積電的成功不僅改變了半導體產業的生態，更奠定了台灣在全球科技供應鏈中的關鍵地位。
        </p>
      </div>

      {/* Core Competencies */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">核心競爭力分析</h2>
        <div className="space-y-4">
          <CompetencyCard
            icon={<Zap className="w-6 h-6" />}
            title="技術領先"
            description="持續投資研發，率先量產 3 奈米製程，並積極開發 2 奈米技術。領先競爭對手至少 2-3 年的技術差距，使客戶願意支付溢價以取得最先進的製造能力。"
          />
          <CompetencyCard
            icon={<Award className="w-6 h-6" />}
            title="製造卓越"
            description="業界最高的晶圓良率與產能利用率。透過嚴格的品質控制與持續改善，台積電能在大量生產時維持極高的品質標準，這是其他競爭者難以複製的核心能力。"
          />
          <CompetencyCard
            icon={<Shield className="w-6 h-6" />}
            title="客戶信任"
            description="堅守「不與客戶競爭」的承諾，建立長期互信關係。客戶可以放心地將最敏感的晶片設計交給台積電製造，不必擔心智慧財產權外流或被競爭。"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <StatCard value="1987" label="成立年份" />
        <StatCard value="60%+" label="全球市佔率" />
        <StatCard value="3nm" label="最先進製程" />
        <StatCard value="500+" label="客戶數量" />
      </div>

      {/* Conclusion */}
      <div className="bg-tsmc-light border-l-4 border-tsmc rounded-r-xl p-6">
        <h3 className="text-lg font-bold text-foreground mb-3">結論</h3>
        <p className="text-muted-foreground">
          台積電的成功展現了「專注」與「技術創新」的力量。透過深耕晶圓代工領域，
          建立垂直分工的商業模式，台積電成為全球半導體產業的典範。
          其經驗告訴我們：在快速變化的產業中，專注核心能力並持續投資創新，
          是建立長期競爭優勢的關鍵。
        </p>
      </div>
    </div>
  );
};

interface CompetencyCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const CompetencyCard = ({ icon, title, description }: CompetencyCardProps) => (
  <div className="flex gap-4 p-5 bg-card rounded-xl border-l-4 border-tsmc shadow-sm">
    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-tsmc-light flex items-center justify-center text-tsmc">
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  </div>
);

interface StatCardProps {
  value: string;
  label: string;
}

const StatCard = ({ value, label }: StatCardProps) => (
  <div className="p-4 bg-card rounded-xl border border-border text-center">
    <div className="text-2xl font-bold text-tsmc mb-1">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);

export default TSMCContent;
