// エラーページ。表示中に問題が起きたときに出す

"use client";

import StatusScreen from "@/components/status/StatusScreen";

export default function GameError() {
  return <StatusScreen kind="error" />;
}
