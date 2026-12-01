// HEROセクションの購入ボタン。押すと製品ページへ移動する

import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { productsPath } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";
import styles from "./Hero.module.css";

export default function HeroBuyButton({ locale, label }: {
  locale: Locale;
  label: string; // ボタンに出す文字
}) {
  return (
    <Link
      className={`relative flex h-[8.7vw] min-w-[58vw] shrink-0 items-center justify-center bg-lime px-[8vw] text-[3.1vw] font-bold tracking-[.8vw] text-black [clip-path:polygon(10%_0,100%_0,90%_100%,0_100%)] ${styles["buy-link"]}
        desktop:h-[3vw] desktop:min-w-[16vw] desktop:px-[2.8vw] desktop:text-[1.1vw] desktop:tracking-[.23vw]`}
      href={localePath(locale, productsPath)}
    >
      {label}
      <MdOutlineKeyboardArrowRight
        className="absolute right-[7vw] h-[5.5vw] w-[5.5vw] desktop:right-[1.6vw] desktop:h-[1.8vw] desktop:w-[1.8vw]"
        aria-hidden="true"
      />
    </Link>
  );
}
