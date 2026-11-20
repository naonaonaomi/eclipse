// セクションの四隅にかぎ形を置く、明るい地のセクション用の背景の飾り

import styles from "./CornerBrackets.module.css";

export default function CornerBrackets() {
  return (
    <span
      className={styles["brackets"]}
      aria-hidden="true"
    />
  );
}
