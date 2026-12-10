import type { NextConfig } from "next";

// 全ページに付けるセキュリティ用のHTTPヘッダー
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },                           // ファイルの種類を勝手に推測させない
  { key: "X-Frame-Options", value: "SAMEORIGIN" },                               // ほかのサイトの枠内に表示させない
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },          // 外部サイトへはドメインだけを伝える
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }, // 使わない機能を止める
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"], // 対応ブラウザには、より軽い AVIF で配信する
    qualities: [75, 90],                    // <Image> の quality に指定できる値。HEROは90を使う
  },
  experimental: {
    globalNotFound: true, // app/global-not-found.tsx を、どのページにも当てはまらないURLの404に使う
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
