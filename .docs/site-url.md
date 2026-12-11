# 公開先 URL の設定

次のどちらかに当てはまるときだけ行う。

- Vercel 以外に公開する。
- Vercel で、自動で選ばれるドメインとは別のドメインを正規の URL にしたい。

## やること

1. 環境変数 `NEXT_PUBLIC_SITE_URL` に公開先の URL を設定する。例: `https://example.com`
2. ビルドし直す。
3. 本番の HTML で `<link rel="canonical">` と `og:image` が本番ドメインで始まることを確かめる。
4. `/sitemap.xml` と `/robots.txt` の URL も本番ドメインであることを確かめる。

URL を決めている場所: `lib/constants/site.ts`
