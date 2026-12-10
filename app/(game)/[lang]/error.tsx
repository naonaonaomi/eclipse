// ゲーム側のエラーページ。表示中に問題が起きたときに出す

"use client";

import StatusScreen from "@/components/eclipse/status/StatusScreen";

export default function GameError({ unstable_retry }: {
  error: Error & { digest?: string };
  unstable_retry: () => void; // ページを読み込み直す
}) {
  return (
    <StatusScreen
      kind="error"
      onRetry={unstable_retry}
    />
  );
}
