// 機械パネルの継ぎ目のような、段差のある区切り。セクションと同じ色で、セクションの縁から外へ出っ張る
// セクションの最初の子に置くと上の縁に、最後の子に置くと下の縁に付く

import styles from "./PanelDivider.module.css";

export default function PanelDivider({ color = "white", flip = false, inverted = false }: {
  color?: "white" | "black" | "paper"; // 区切りの色。付けるセクションの背景色に合わせる。paper は NEWS の紙の色
  flip?: boolean;                      // 左右を反転するか。反転しないと段差が右寄りになる
  inverted?: boolean;                  // 凸を凹にするか。出っ張りだった所がセクション側へへこむ
}) {
  return (
    <div
      className={styles.divider}
      data-color={color}
      data-flip={flip}
      data-inverted={inverted}
      aria-hidden="true"
    />
  );
}
