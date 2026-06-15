# 🍳 今日の一品 - 料理提案アプリ

「今日何を作ろうか」という毎日の悩みを AI が解決する料理提案アプリです。

## スクリーンショット

| ログイン | 料理提案・レシピ |
|---------|--------------|
| ![ログイン](./public/screenshots/login.png) | ![料理提案](./public/screenshots/recipe.png) |

| 好み設定 | マイページ |
|---------|---------|
| ![好み設定](./public/screenshots/preferences.png) | ![マイページ](./public/screenshots/mypage.png) |

## 機能

| 機能 | 説明 |
|------|------|
| 🤖 AI 料理提案 | 好み・嫌い・アレルギーを考慮して料理を1件提案 |
| 🔀 シャッフル | 気に入らない場合は再提案 |
| ❤️ お気に入り | 気に入った料理をワンタップで登録 |
| 📝 直接登録 | 提案を経由せず料理名を直接登録 |
| 🎲 お気に入りシャッフル | 登録済みの料理からランダムに提案 |
| 📋 レシピ表示 | 食材・手順・調理時間・分量を表示 |
| ⚙️ 好み設定 | 好き・嫌い・アレルギー食材の管理 |

## 技術スタック

- **フレームワーク**: [Next.js 16](https://nextjs.org/) (App Router)
- **言語**: TypeScript
- **認証 / DB**: [Supabase](https://supabase.com/) (Auth + PostgreSQL)
- **AI**: [OpenAI API](https://platform.openai.com/) (gpt-4o-mini)
- **スタイリング**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **デプロイ**: [Vercel](https://vercel.com/)

## セットアップ

### 1. リポジトリをクローン

```bash
git clone <your-repo-url>
cd <repo-name>
npm install
```

### 2. Supabase プロジェクトを作成

1. [supabase.com](https://supabase.com) でプロジェクトを作成
2. SQL Editor で `supabase/schema.sql` の内容を実行

### 3. 環境変数を設定

`.env.local` を作成:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
```

### 4. 開発サーバーを起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開く

## Vercel デプロイ

1. GitHub にプッシュ
2. [Vercel](https://vercel.com) でリポジトリをインポート
3. 環境変数を Vercel ダッシュボードに設定
4. デプロイ完了 🎉

## ライセンス

MIT
