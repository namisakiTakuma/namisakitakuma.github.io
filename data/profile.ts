export interface ProfileData {
  // アイコン（profileIcon）の代替テキスト
  iconAlt: string;
  about: string;
  interests: string[];
  skills: string[];
}

export type Locale = "ja" | "en";

// 連絡先のメールアドレス。bot に拾われないよう、@ を含む形ではどこにも書かない
// （表示は components/email-contact.tsx が肉球に置き換え、コピー時だけ組み立てる）
export const contactEmail = {
  user: "taku1899neko",
  domain: "gmail.com",
};

// 顔写真の代わりのアイコン。本人のキャラクター（紺の猫と、頭に座る相棒のハムスター）。
// 絵はこのサイトの外で作っていて、色と線をそろえる仕組みもそちらにある。切り取り方や動きを変えたいときは、絵を作る側に頼む
// （ここでは色を変えない・絵を足さない・縦横比を変えない・回転や反転をしない）
// 静止画は、動く版の最初のコマと同じ絵（ハムスターが跳ぶ分の余白をとって、広めに切り取ってある）
export const profileIcon = "/images/profile-icon.webp";
// 同じアイコンの動く版（9秒で1周、SVG の中の SMIL と CSS で動く）
export const profileIconLoop = "/images/profile-icon-loop.svg";
// Projects の詳細ページのインタビューのアイコン（同じく絵を作る側の絵）。
// 聞き手の側は相棒のハムスターだけ、答える側（本人）は猫だけ。2つを並べると、互いの方へ少し傾いている
export const interviewAskerIcon = "/images/interview-hamster.webp";
export const interviewAnswererIcon = "/images/interview-cat.webp";

export const profileDataByLocale: Record<Locale, ProfileData> = {
  ja: {
    iconAlt: "並崎 功真のアイコン（紺色の猫と、頭に座るハムスターのイラスト）",
    about: `ようこそ！まずはじめに、ちょっとだけ自己紹介を。

私は、ワクワクすることが大好きです。
もっと面白くできたら。もっと伝えることができたら。もっとみんなの負担を減らすことができたら。気がつけば、そんなワクワクを思い描いています。
そして、そんなワクワクを実現するために、しっかり考えて、動いて、形にしていく。それが私の強みです。
逆に弱みはというと、猫が大好きなのに猫アレルギーなところです笑

そんな私が、ワクワクを詰め込んでつくった作品たちです。
ここにある作品から、少しでもワクワクを感じてもらえたらうれしいです。`,
    interests: ["旅行", "登山", "ゲーム", "映画", "アニメ", "パズル", "筋トレ", "猫"],
    skills: [
      "自然言語処理",
      "UI/UX",
      "Web Development",
      "Software Engineering",
      "React",
      "TypeScript",
      "Python",
    ],
  },
  en: {
    iconAlt: "Takuma Namisaki's icon, an illustration of a navy cat with a hamster sitting on its head",
    about: `Welcome! First, a quick introduction.

I love things that get me excited.
What if this could be more fun? What if it could come across better? What if it could take more of the load off everyone? Before I know it, I am picturing exciting ideas like these.
And to make them real, I think them through, take action, and turn them into something tangible. That is my strength.
My weakness, on the other hand: I love cats, but I am allergic to them, haha.

These are the works I packed that excitement into.
I hope they give you a little of it too.`,
    interests: ["Travel", "Hiking", "Games", "Movies", "Anime", "Puzzles", "Working out", "Cats"],
    skills: [
      "Natural Language Processing",
      "UI/UX",
      "Web Development",
      "Software Engineering",
      "React",
      "TypeScript",
      "Python",
    ],
  },
};
