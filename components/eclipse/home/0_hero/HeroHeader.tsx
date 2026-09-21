"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";
import styles from "./Hero.module.css";
export default function HeroHeader({ locale, dict }: {
    locale: Locale;
    dict: Pick<Dictionary, "common">;
}) {
    const [open, setOpen] = useState(false);
    const toggleRef = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (!open)
            return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
                toggleRef.current?.focus();
            }
        };
        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [open]);
    return (
        <>
            <header className={styles["header"]}>
                <Link
                    className={styles["brand"]}
                    href="#top"
                    aria-label="ECLIPSE GHOST AWAKENING トップ"
                >
                    <span>
                        E C L<span className={styles["star"]}></span>P S E
                    </span>
                    <small>GHOST AWAKENING</small>
                </Link>

                <nav
                    className={styles["desktop-nav"]}
                    aria-label="メインナビゲーション"
                >
                    <Link className={styles["active"]} href="#top">
                        TOP
                    </Link>
                    <Link href={localePath(locale, "/eclipse/story")}>ABOUT</Link>
                    <Link href={localePath(locale, "/eclipse/characters")}>CHARACTERS</Link>
                    <Link href={localePath(locale, "/eclipse/dlc")}>DLC</Link>
                    <Link href={localePath(locale, "/eclipse/news")}>NEWS</Link>
                    <Link href={localePath(locale, "/eclipse/movie")}>MEDIA</Link>
                    <Link href={localePath(locale, "/eclipse/products")}>BUY</Link>
                </nav>

                <div className={styles["utilities"]}>
                    <span
                        className={styles["language"]}
                        aria-label={dict.common.language}
                    >
                        <span className={styles["globe"]}>◎</span>{" "}
                        {locale === "ja" ? "JP" : localeMeta[locale].short}
                        <span className={styles["chevron"]}></span>
                    </span>
                    <button
                        className={styles["menu-toggle"]}
                        type="button"
                        ref={toggleRef}
                        onClick={() => setOpen(value => !value)}
                        aria-label={open ? dict.common.closeMenu : dict.common.openMenu}
                        aria-expanded={open}
                        aria-controls="menu"
                    >
                        <i></i>
                        <i></i>
                        <i></i>
                    </button>
                </div>
            </header>

            <nav
                className={styles["menu"]}
                id="menu"
                aria-label="モバイルナビゲーション"
                hidden={!open}
                onClick={() => setOpen(false)}
            >
                <Link href="#top">TOP</Link>
                <Link href={localePath(locale, "/eclipse/story")}>ABOUT</Link>
                <Link href={localePath(locale, "/eclipse/characters")}>CHARACTERS</Link>
                <Link href={localePath(locale, "/eclipse/dlc")}>DLC</Link>
                <Link href={localePath(locale, "/eclipse/news")}>NEWS</Link>
                <Link href={localePath(locale, "/eclipse/movie")}>MEDIA</Link>
                <Link href={localePath(locale, "/eclipse/products")}>BUY</Link>

                <div className={styles.menuLanguages}>
                    {locales.map(target => (
                        <Link
                            key={target}
                            href={localePath(target, "/eclipse")}
                            lang={target}
                            aria-current={target === locale ? "true" : undefined}
                        >
                            {localeMeta[target].label}
                        </Link>
                    ))}
                </div>
            </nav>
        </>
    );
}
