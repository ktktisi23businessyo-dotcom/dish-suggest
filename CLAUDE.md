# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # 開発サーバー起動（http://localhost:3000）
npm run build    # 本番ビルド
npm run lint     # ESLint 実行
npx tsc --noEmit # 型チェックのみ（テストの代わりに使う）
```

## Architecture

**Next.js 16 App Router** + **Supabase**（認証・DB）+ **OpenAI gpt-4o-mini**（料理提案・レシピ）

### ルートグループ構成

```
app/
  (auth)/       # 未ログインでアクセス可能（login, register）
  (protected)/  # middleware でログイン必須に保護（suggest, preferences, mypage）
  api/
    suggest/    # POST: OpenAI で料理名を1件提案
    recipe/     # POST: OpenAI でレシピ詳細を JSON 返却
```

`middleware.ts` がすべてのリクエストを捕捉し、未認証なら `/login` へ、認証済みが `/login` or `/register` へ来たら `/suggest` へリダイレクトする。

### Supabase クライアントの使い分け

- **`lib/supabase/client.ts`** → `'use client'` コンポーネント内で `createClient()` を呼ぶ
- **`lib/supabase/server.ts`** → Server Component・Route Handler 内で `await createClient()` を呼ぶ（cookies が async のため await 必須）

### データフロー

- **好み設定**（preferences）・**お気に入り**（favorites）・**プロフィール**（profiles）はすべてクライアントコンポーネントが Supabase JS クライアントを直接呼ぶ
- **AI 料理提案**は `/api/suggest` Route Handler 経由（OpenAI キーをサーバーに閉じるため）
- **レシピ詳細**は `/api/recipe` Route Handler 経由、取得後はコンポーネントの state にキャッシュ（再押しで API 再呼び出しなし）

### DB スキーマ（Supabase PostgreSQL）

| テーブル | 主キー | 主なカラム |
|---------|--------|----------|
| `profiles` | `id` (= auth.users.id) | `name TEXT` |
| `preferences` | `uuid` | `user_id`, `ingredient TEXT`, `type ('liked'/'disliked'/'allergy')` |
| `favorites` | `uuid` | `user_id`, `dish_name TEXT` |

全テーブルに RLS 設定済み（`auth.uid() = user_id` で自分のレコードのみ操作可能）。  
スキーマ変更は `supabase/schema.sql` を編集してから Supabase SQL Editor で手動実行。

### 型定義

`types/index.ts` に `Profile` / `Preference` / `Favorite` / `SuggestResponse` を集約。Supabase の戻り値にキャストして使う。

### UI

shadcn/ui（Radix ベース）+ Tailwind CSS v4。トースト通知は `sonner` を使用（`toast.success/error/info()`）。カラーテーマはオレンジ系（`bg-orange-400` がプライマリ）。

## 環境変数

`.env.local` に以下が必要（`.gitignore` 済み）:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
```

Vercel にデプロイする場合はダッシュボードの Environment Variables にも同じ値を設定する。
