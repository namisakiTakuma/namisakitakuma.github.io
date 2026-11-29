"use client";

import Image from "next/image";
import { interviewAnswererIcon, interviewAskerIcon } from "@/data/profile";
import { uiTextByLocale } from "@/data/ui-text";
import { useLocale } from "@/lib/locale";

// 詳細ページのインタビュー。対談記事のように、聞き手の問いを左に、本人の答えを右に分けて置き、両側にアイコンを付ける。
// 吹き出しや背景は使わない。答えの最初の行（一言目）だけ少し濃くする。
// 話し手の名前は見た目には出さず、読み上げのときだけ伝える
export function ProjectInterview({
  interview,
}: {
  interview: { q: string; a: string[] }[];
}) {
  const { locale } = useLocale();
  const t = uiTextByLocale[locale];

  return (
    <div className="space-y-10">
      {interview.map(({ q, a }) => (
        <div key={q} className="space-y-5">
          <div className="flex items-start gap-3 pr-[12%]">
            {/* 聞き手のアイコン（相棒のハムスター） */}
            <Image
              src={interviewAskerIcon}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full border border-neutral-200 bg-[#FDF9ED]"
            />
            <p className="pt-1.5 text-[15px] font-semibold leading-relaxed text-neutral-900">
              <span className="sr-only">{t.projectInterviewAsker}：</span>
              {q}
            </p>
          </div>
          <div className="flex items-start justify-end gap-3 pl-[12%]">
            <div className="space-y-2 pt-1.5 text-[15px] leading-relaxed text-neutral-700">
              {a.map((line, i) => (
                <p
                  key={i}
                  className={
                    i === 0 ? "font-medium text-neutral-900" : undefined
                  }
                >
                  {i === 0 && (
                    <span className="sr-only">
                      {t.projectInterviewAnswerer}：
                    </span>
                  )}
                  {line}
                </p>
              ))}
            </div>
            {/* 答える側（本人）のアイコン（猫だけ） */}
            <Image
              src={interviewAnswererIcon}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full border border-neutral-200 bg-[#FDF9ED]"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
