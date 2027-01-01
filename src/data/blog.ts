import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

// 下書き（draft: true）は npm run dev では見えて、公開用のビルドには入りません。
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const formatDate = (d: Date) =>
  `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;

// カバー画像がない記事には、記事ごとに決まったやわらかい色を付けます。
const palettes = [
  "from-[#dfe8e1] to-[#c9d6cd]",
  "from-[#efe3d6] to-[#e2cfbb]",
  "from-[#e4e2ee] to-[#d0cde0]",
  "from-[#f0e6c8] to-[#e3d3a6]",
];
export function fallbackCover(id: string) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return palettes[h % palettes.length];
}
