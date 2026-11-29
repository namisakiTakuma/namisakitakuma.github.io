"use client";

import { useLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

// プロジェクトのタグ（企画の側から見たもの）。枠やアイコンは使わず、小さな文字を「・」でつないで1行で出す。
// 一覧のカードと詳細ページの両方で使う
export function ProjectTags({
  tags,
  className,
}: {
  tags: string[];
  className?: string;
}) {
  const { locale } = useLocale();
  if (tags.length === 0) return null;

  return (
    <p className={cn("text-xs leading-relaxed text-neutral-500", className)}>
      {/* タグの途中では折り返さない */}
      {tags.map((tag, i) => (
        <span key={tag}>
          {i > 0 && (locale === "ja" ? "・" : " · ")}
          <span className="whitespace-nowrap">{tag}</span>
        </span>
      ))}
    </p>
  );
}
