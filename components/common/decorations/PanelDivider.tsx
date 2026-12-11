// 機械パネルの継ぎ目のような、段差のある区切り

import styles from "./PanelDivider.module.css";

export default function PanelDivider({ color = "white", flip = false, inverted = false, grid = false }: {
  color?: "white" | "black" | "paper"; // 区切りの色。paper は NEWS の紙の色
  flip?: boolean;                      // 左右を反転するか
  inverted?: boolean;                  // 凸を凹にするか
  grid?: boolean;                      // 方眼を重ねるか
}) {
  return (
    <div
      className={styles.divider}
      data-color={color}
      data-flip={flip}
      data-inverted={inverted}
      data-grid={grid}
      aria-hidden="true"
    />
  );
}
