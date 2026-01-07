import { Store, ShoppingBag, Heart, TrendingUp, Building2, Users } from "lucide-react";

const UniPresidentContent = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Image */}
      <div className="relative rounded-2xl overflow-hidden mb-8 group">
        <div className="aspect-[2/1] bg-gradient-to-br from-uni via-orange-400 to-amber-500 flex items-center justify-center">
          <Store className="w-32 h-32 text-white/20" />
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
          統一企業成立於 1967 年，從一家麵粉與飼料工廠起家，如今已發展成為涵蓋食品製造、
          便利商店、百貨零售、物流運輸、生技醫藥等多元領域的大型企業集團。
        </p>
        <p className="text-muted-foreground leading-relaxed">
          旗下 7-ELEVEN 便利商店遍布台灣各地，成為台灣人日常生活不可或缺的一部分。
          統一企業的成功，在於其從「製造」到「通路」的垂直整合策略，
          以及對消費者生活型態的深刻洞察。
        </p>
      </div>

      {/* Management Strategies */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">管理策略分析</h2>
        <div className="space-y-4">
          <StrategyCard
            icon={<Building2 className="w-6 h-6" />}
            title="垂直整合策略"
            description="從原料供應、食品製造、物流配送到零售通路，統一企業建立了完整的價值鏈控制。這種垂直整合不僅降低成本，更確保品質一致性與供應穩定性。"
          />
          <StrategyCard
            icon={<Heart className="w-6 h-6" />}
            title="生活型態行銷"
            description="7-ELEVEN 不只是便利商店，更是「生活服務中心」。從繳費、取貨、列印到咖啡，不斷擴展服務範圍，深度嵌入消費者的日常生活軌跡。"
          />
          <StrategyCard
            icon={<ShoppingBag className="w-6 h-6" />}
            title="品牌護城河"
            description="統一茶裏王、統一麵、瑞穗鮮乳等經典品牌，透過長期經營建立消費者認同。這些品牌資產形成難以撼動的市場地位，是企業最珍貴的無形資產。"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <StatCard value="1967" label="成立年份" />
        <StatCard value="6,700+" label="7-ELEVEN 店數" />
        <StatCard value="100+" label="自有品牌數" />
        <StatCard value="亞洲" label="業務範圍" />
      </div>

      {/* Business Ecosystem */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">多角化經營版圖</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <EcosystemCard title="食品製造" items={["泡麵", "飲料", "乳品", "烘焙"]} />
          <EcosystemCard title="零售通路" items={["7-ELEVEN", "康是美", "統一時代"]} />
          <EcosystemCard title="餐飲服務" items={["星巴克", "Mister Donut", "21 世紀"]} />
          <EcosystemCard title="物流運輸" items={["統一速達", "宅急便"]} />
          <EcosystemCard title="生技健康" items={["統一藥品", "保健食品"]} />
          <EcosystemCard title="流通金融" items={["icash", "OPEN 錢包"]} />
        </div>
      </div>

      {/* Conclusion */}
      <div className="bg-uni-light border-l-4 border-uni rounded-r-xl p-6">
        <h3 className="text-lg font-bold text-foreground mb-3">結論</h3>
        <p className="text-muted-foreground">
          統一企業的成功展現了「通路為王」與「品牌整合」的力量。
          透過垂直整合與多角化經營，統一建立了難以撼動的競爭優勢。
          其經驗告訴我們：在消費品產業中，掌握通路並持續創新服務，
          是建立長期客戶關係與市場地位的關鍵。
        </p>
      </div>
    </div>
  );
};

interface StrategyCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const StrategyCard = ({ icon, title, description }: StrategyCardProps) => (
  <div className="flex gap-4 p-5 bg-card rounded-xl border-l-4 border-uni shadow-sm">
    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-uni-light flex items-center justify-center text-uni">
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
    <div className="text-2xl font-bold text-uni mb-1">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);

interface EcosystemCardProps {
  title: string;
  items: string[];
}

const EcosystemCard = ({ title, items }: EcosystemCardProps) => (
  <div className="p-4 bg-card rounded-xl border border-border">
    <h4 className="font-semibold text-foreground mb-2">{title}</h4>
    <ul className="space-y-1">
      {items.map((item, index) => (
        <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-uni" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default UniPresidentContent;
