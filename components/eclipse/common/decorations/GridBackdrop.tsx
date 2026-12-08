// セクションの背景に敷く方眼の飾り。position を持つセクションの直下に置く

import styles from "./GridBackdrop.module.css";

export default function GridBackdrop({ tone = "black", fade, desktopOnly = false }: {
  tone?: "black" | "lime";           // 線の色
  fade: "none" | "center" | "edges"; // 薄くして消す場所。none は消さない
  desktopOnly?: boolean;             // PCだけに出すか
}) {
  return (
    <span
      className={styles["grid"]}
      data-tone={tone}
      data-fade={fade}
      data-desktop-only={desktopOnly}
      aria-hidden="true"
    />
  );
}
