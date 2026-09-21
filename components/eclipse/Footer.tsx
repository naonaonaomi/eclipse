import Link from "next/link";
import { buildNavGroups } from "@/lib/eclipse/shared/navigation";
import { gameSite } from "@/lib/eclipse/shared/site";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

// フッターB：架空ゲーム世界（ロゴ＋ハンバーガーメニューと同じリンクを並べる）
type Props = {
  locale: Locale;
  dict: Dictionary;
};

export default function GameFooter({ locale, dict }: Props) {
  const navGroups = buildNavGroups(locale, dict);

  return (
    <footer className="border-t border-lime/20 bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <Link
            href={`/${locale}/eclipse`}
            className="text-lg font-bold tracking-[0.2em] text-black"
          >
            {gameSite.title}
          </Link>

          <div className="flex flex-wrap gap-x-16 gap-y-8">
            {navGroups.map((group, index) => (
              <ul key={index} className="flex flex-col gap-3 text-sm">
                {group.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-purple"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-black/20 pt-6 text-xs">
          <p>{gameSite.copyright}</p>
          <p className="mt-1">{dict.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
