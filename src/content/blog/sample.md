---
title: （見本）ブログの書き方
date: 2027-01-01
author: shoma
description: 記事の書き方の見本です。公開前に書き換えるか、このファイルを消してください。
draft: true
---

この記事は書き方の見本です。`draft: true` が付いているので、`npm run dev` で見たときだけ表示され、公開用のビルドには入りません。

## 記事の作り方

1. `src/content/blog/` に `好きな名前.md` のファイルを作ります。ファイル名がそのままURLになります（例: `hello.md` → `/blog/hello/`）。
2. 一番上の `---` で囲んだ部分に、タイトル、日付、書いた人を書きます。
3. その下に本文をMarkdownで書きます。

```md
---
title: 記事のタイトル
date: 2027-01-05
author: eri        # shoma か eri
description: 一覧やSNSで出る短い説明（なくても大丈夫）
cover: ./images/hello.jpg   # カバー画像（なくても大丈夫）
draft: true        # 書きかけのあいだだけ付ける
---
```

## 本文で使えるもの

- **太字**や[リンク](https://kastagnette.net/)
- 見出し、箇条書き、引用
- 画像: `![説明](./images/photo.jpg)`

> カバー画像がない記事には、自動でやわらかい色が付きます。

書き終わったら `draft: true` の行を消して、いつもどおり公開します。
