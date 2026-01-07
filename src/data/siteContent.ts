export interface StudentInfo {
  class: string;
  studentId: string;
  name: string;
}

export interface PageContent {
  id: string;
  title: string;
  subtitle: string;
  themeColor: string;
  icon: string;
  isReflection: boolean;
}

export interface SiteContent {
  studentInfo: StudentInfo;
  pages: PageContent[];
}

export const siteContent: SiteContent = {
  studentInfo: {
    class: "企二甲",
    studentId: "91309117",
    name: "蕭仲翔",
  },
  pages: [
    {
      id: "tsmc",
      title: "台積電（TSMC）",
      subtitle: "全球晶圓代工龍頭",
      themeColor: "blue",
      icon: "Cpu",
      isReflection: false,
    },
    {
      id: "uni-president",
      title: "統一企業（Uni-President）",
      subtitle: "亞洲食品與零售巨擘",
      themeColor: "orange",
      icon: "Store",
      isReflection: false,
    },
    {
      id: "foxconn",
      title: "鴻海精密（Foxconn）",
      subtitle: "電子代工與全球供應鏈",
      themeColor: "slate",
      icon: "Factory",
      isReflection: false,
    },
    {
      id: "reflection",
      title: "學習心得與反思",
      subtitle: "企業管理學期總結",
      themeColor: "emerald",
      icon: "BookOpen",
      isReflection: true,
    },
  ],
};
