# 進捗管理表｜料理提案システム

最終更新: 2026-06-13

---

## Phase 0：プロジェクト初期化

| # | 作業内容 | 担当ファイル | 状態 |
|---|---------|------------|------|
| 0-1 | Next.js プロジェクト作成（TypeScript / Tailwind / App Router） | — | ✅ 完了 |
| 0-2 | Supabase SSR パッケージ追加（@supabase/ssr, @supabase/supabase-js） | package.json | ✅ 完了 |
| 0-3 | OpenAI SDK 追加（openai） | package.json | ✅ 完了 |
| 0-4 | shadcn/ui 初期化・コンポーネント追加 | components/ui/ | ✅ 完了 |
| 0-5 | 環境変数ファイル作成（.env.local） | .env.local | ✅ 完了（値は未設定） |
| 0-6 | Supabase クライアント作成（ブラウザ用・サーバー用） | lib/supabase/ | ✅ 完了 |
| 0-7 | OpenAI クライアント作成 | lib/openai.ts | ✅ 完了 |
| 0-8 | 認証ガード Middleware 作成 | middleware.ts | ✅ 完了 |
| 0-9 | 型定義作成 | types/index.ts | ✅ 完了 |
| 0-10 | **Supabase でテーブル・RLS 作成**（要手動実行） | supabase/schema.sql | ⬜ 未実施 |
| 0-11 | **.env.local に実際の値を設定**（要手動） | .env.local | ⬜ 未実施 |

---

## Phase MVP：コア機能

| # | 機能ID | 機能名 | 担当ファイル | 状態 |
|---|--------|--------|------------|------|
| M-1 | F-01 | ユーザー登録 | app/(auth)/register/page.tsx | ✅ 実装済 |
| M-2 | F-02 | ログイン | app/(auth)/login/page.tsx | ✅ 実装済 |
| M-3 | — | ログアウト | components/Header.tsx | ✅ 実装済 |
| M-4 | F-03 | 好きな食材の登録・編集 | app/(protected)/preferences/page.tsx | ✅ 実装済 |
| M-5 | F-04 | 嫌いな食材の登録・編集 | app/(protected)/preferences/page.tsx | ✅ 実装済 |
| M-6 | F-05 | アレルギーの登録・編集 | app/(protected)/preferences/page.tsx | ✅ 実装済 |
| M-7 | F-06 | 新規提案モード（AI提案） | app/(protected)/suggest/page.tsx + app/api/suggest/route.ts | ✅ 実装済 |
| M-8 | F-07 | 再シャッフル | app/(protected)/suggest/page.tsx | ✅ 実装済 |
| M-9 | F-08 | お気に入り登録（提案から） | app/(protected)/suggest/page.tsx | ✅ 実装済 |
| M-10 | F-09 | お気に入り直接登録 | app/(protected)/mypage/page.tsx | ✅ 実装済 |
| M-11 | F-10 | お気に入り一覧表示 | app/(protected)/mypage/page.tsx | ✅ 実装済 |
| M-12 | F-11 | お気に入りシャッフルモード | app/(protected)/suggest/page.tsx | ✅ 実装済 |
| M-13 | — | ルートリダイレクト（/ → /suggest） | app/page.tsx | ✅ 実装済 |
| M-14 | — | ヘッダーナビゲーション | components/Header.tsx | ✅ 実装済 |

**MVP 動作確認:** ⬜ 未実施（.env.local 設定後に実施）

---

## Phase v1.0：拡張機能

| # | 機能ID | 機能名 | 担当ファイル | 状態 |
|---|--------|--------|------------|------|
| V1-1 | F-12 | プロフィール編集（名前） | app/(protected)/mypage/page.tsx | ✅ 実装済 |
| V1-2 | F-13 | お気に入り削除 | app/(protected)/mypage/page.tsx | ✅ 実装済 |

**v1.0 動作確認:** ⬜ 未実施

---

## Phase v2.0：レシピ詳細

| # | 機能ID | 機能名 | 担当ファイル | 状態 |
|---|--------|--------|------------|------|
| V2-1 | F-14 | 食材リスト表示 | app/(protected)/suggest/page.tsx | ✅ 実装済 |
| V2-2 | F-15 | 買い物リスト表示 | app/(protected)/suggest/page.tsx | ✅ 実装済 |
| V2-3 | F-16 | 手順のステップ表示 | app/(protected)/suggest/page.tsx | ✅ 実装済 |
| V2-4 | F-17 | 調理時間表示 | app/(protected)/suggest/page.tsx | ✅ 実装済 |
| V2-5 | F-18 | 分量表示 | app/(protected)/suggest/page.tsx | ✅ 実装済 |
| V2-6 | F-19 | レシピ全体表示 | app/(protected)/suggest/page.tsx + app/api/recipe/route.ts | ✅ 実装済 |

**v2.0 動作確認:** ⬜ 未実施

---

## Phase Final：公開

| # | 作業内容 | 状態 | メモ |
|---|---------|------|------|
| F-1 | GitHub リポジトリ作成（公開） | ⬜ 未実施 | |
| F-2 | git init + 初回コミット | ⬜ 未実施 | |
| F-3 | GitHub にプッシュ | ⬜ 未実施 | |
| F-4 | Vercel にリポジトリをインポート | ⬜ 未実施 | |
| F-5 | Vercel に環境変数を設定 | ⬜ 未実施 | |
| F-6 | Vercel デプロイ・公開URL取得 | ⬜ 未実施 | |
| F-7 | README にスクリーンショット追加 | ⬜ 未実施 | デプロイ後 |

---

## 状態凡例

| 記号 | 意味 |
|------|------|
| ✅ | 完了 |
| 🔄 | 進行中 |
| ⬜ | 未実施 |
| ❌ | ブロック中・要対応 |
