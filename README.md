<h1 align="center">
  Kastagnette.net
</h1>

## 🚀 Quick start

Requires Node.js 26 (see `.nvmrc`).

1.  **Start developing.**

    ```shell
    npm install
    npm run dev
    ```

1.  **Build.**

    ```shell
    npm run build
    ```

1.  **Deploy.**

    ```shell
    npm run deploy
    ```

## ✍️ ブログの書き方

記事は `src/content/blog/` に Markdown ファイルを1つ足すと増えます。ファイル名がそのまま URL になります（`hello.md` → `/blog/hello/`）。

```md
---
title: 記事のタイトル
date: 2027-01-05
author: shoma          # shoma か eri
description: 一覧や SNS で出る短い説明（なくても可）
cover: ./images/hello.jpg   # カバー画像（なくても可。ないときは自動で色が付きます）
draft: true            # 書きかけのあいだだけ付ける。npm run dev でだけ表示されます
---

ここから本文を Markdown で書きます。
```

画像は `src/content/blog/images/` に置きます。書き方の見本は `src/content/blog/sample.md`（下書き）です。
書き終わったら `draft: true` を消して、`npm run deploy` で公開します。
