import {
  Award,
  Briefcase,
  Code,
  FlaskConical,
  Newspaper,
  User,
  type LucideIcon,
} from "lucide-react";

export type Locale = "ja" | "en";

// 見出し・ボタン・ラベルなど、画面の文言
export interface UiText {
  nav: Array<{ name: string; href: string; icon: LucideIcon }>;
  profileHeadline: string;
  cmiruProfile: string;
  aboutTitle: string;
  researchTitle: string;
  researchOngoing: string;
  interestsTitle: string;
  skillsTitle: string;
  careerTitle: string;
  publicationTitle: string;
  articleTitle: string;
  projectTitle: string;
  projectStatusOngoing: string;
  projectProblemLabel: string;
  projectTriggerLabel: string;
  // 始まりを、本人に聞く対話で見せるときの見出し
  projectInterviewLabel: string;
  projectFeaturesLabel: string;
  projectTechPointsLabel: string;
  projectRoleLabel: string;
  projectResultLabel: string;
  // プロジェクトの札の先頭に出す、誰と作ったか
  projectTeamSolo: string;
  projectTeamCmiru: string;
  // インタビューの吹き出しの話し手（画面の読み上げ用。見た目には出さない）
  projectInterviewAsker: string;
  projectInterviewAnswerer: string;
  projectMore: string;
  // 詳細ページを作らず、外のページを直接開くカードの案内
  projectVisitSite: string;
  backToProjects: string;
  projectAppPage: string;
  projectPrev: string;
  projectNext: string;
  publicationLinkFallback: string;
  articleSource: string;
  articleDate: string;
  articleHeading: string;
  articleSummary: string;
  readArticle: string;
  openMenu: string;
  closeMenu: string;
  email: { copy: string; copied: string; hint: string };
  // 見つからないページ（app/not-found.tsx）
  notFound: { title: string; text: string; back: string; imageAlt: string };
}

const nav: UiText["nav"] = [
  { name: "About", href: "/#about", icon: User },
  { name: "Research", href: "/#research", icon: FlaskConical },
  { name: "Career", href: "/#career", icon: Briefcase },
  { name: "Publications", href: "/#publications", icon: Award },
  { name: "Projects", href: "/#projects", icon: Code },
  { name: "Articles", href: "/#articles", icon: Newspaper },
];

export const uiTextByLocale: Record<Locale, UiText> = {
  ja: {
    nav,
    profileHeadline:
      "大阪公立大学 情報学研究科 修士1年\n株式会社Cmiru 共同創業者・エンジニア",
    cmiruProfile: "Cmiru Profile",
    aboutTitle: "About Me",
    researchTitle: "Research",
    researchOngoing: "研究中",
    interestsTitle: "Interests",
    skillsTitle: "Skills",
    careerTitle: "Career",
    publicationTitle: "Publications & Awards",
    articleTitle: "Articles & Blog",
    projectTitle: "Projects",
    projectStatusOngoing: "進行中",
    projectProblemLabel: "背景課題",
    projectTriggerLabel: "きっかけ",
    projectInterviewLabel: "インタビュー",
    projectFeaturesLabel: "できること",
    projectTechPointsLabel: "技術の見どころ",
    projectRoleLabel: "担当",
    projectResultLabel: "結果",
    projectTeamSolo: "個人",
    projectTeamCmiru: "チーム（シーみる）",
    projectInterviewAsker: "聞き手",
    projectInterviewAnswerer: "並崎",
    projectMore: "詳しく見る",
    projectVisitSite: "サイトを見る",
    backToProjects: "Projects 一覧に戻る",
    projectAppPage: "紹介ページ",
    projectPrev: "前のプロジェクト",
    projectNext: "次のプロジェクト",
    publicationLinkFallback: "リンク",
    articleSource: "Cmiru Blog",
    articleDate: "2025.10",
    articleHeading: "GitHub Spec-kitの内部動作から学ぶ、仕様駆動開発（SDD）",
    articleSummary:
      "GitHub CopilotのようなAIツールを活用しつつ、どのように仕様を中心においた開発サイクルを回していくかについての考察。",
    readArticle: "記事を読む",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    email: {
      copy: "コピー",
      copied: "コピーしました",
      hint: "🐾 を @ に置き換えてください",
    },
    notFound: {
      title: "ページが見つかりませんでした",
      text: "地図を広げて探してみましたが、ここには何もないようです。",
      back: "トップに戻る",
      imageAlt: "地図を広げて、のぞきこんでいる猫",
    },
  },
  en: {
    nav,
    profileHeadline:
      "M1, Graduate School of Informatics, Osaka Metropolitan University\nCo-founder & Engineer at Cmiru Inc.",
    cmiruProfile: "Cmiru Profile",
    aboutTitle: "About Me",
    researchTitle: "Research",
    researchOngoing: "Ongoing",
    interestsTitle: "Interests",
    skillsTitle: "Skills",
    careerTitle: "Career",
    publicationTitle: "Publications & Awards",
    articleTitle: "Articles & Blog",
    projectTitle: "Projects",
    projectStatusOngoing: "In Progress",
    projectProblemLabel: "Problem",
    projectTriggerLabel: "How It Started",
    projectInterviewLabel: "Interview",
    projectFeaturesLabel: "What It Does",
    projectTechPointsLabel: "Technical Highlights",
    projectRoleLabel: "My Role",
    projectResultLabel: "Result",
    projectTeamSolo: "Personal",
    projectTeamCmiru: "Team (CMIRU)",
    projectInterviewAsker: "Interviewer",
    projectInterviewAnswerer: "Takuma",
    projectMore: "Details",
    projectVisitSite: "Visit Site",
    backToProjects: "Back to Projects",
    projectAppPage: "Product page",
    projectPrev: "Previous project",
    projectNext: "Next project",
    publicationLinkFallback: "Link",
    articleSource: "Cmiru Blog",
    articleDate: "2025.10",
    articleHeading:
      "Learning Specification-Driven Development (SDD) from the Internals of GitHub Spec-kit",
    articleSummary:
      "A practical discussion on how to run a specification-centered development cycle while leveraging AI tools such as GitHub Copilot.",
    readArticle: "Read Article",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    email: {
      copy: "Copy",
      copied: "Copied",
      hint: "Replace 🐾 with @",
    },
    notFound: {
      title: "Page not found",
      text: "We spread out the map and looked, but there's nothing here.",
      back: "Back to top",
      imageAlt: "A cat peering at an unfolded map",
    },
  },
};
