// 公開先のURL。末尾の / は付けない
// NEXT_PUBLIC_SITE_URL がなければ Vercel の本番ドメイン、それもなければ開発用のURLを使う
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");
