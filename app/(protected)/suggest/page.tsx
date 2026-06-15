'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { toast } from 'sonner'
import type { SuggestResponse } from '@/types'

type Mode = 'new' | 'favorite'

export default function SuggestPage() {
  const [mode, setMode] = useState<Mode>('new')
  const [result, setResult] = useState<SuggestResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [recipeLoading, setRecipeLoading] = useState(false)
  const [showRecipe, setShowRecipe] = useState(false)

  async function handleSuggest() {
    setLoading(true)
    setResult(null)
    setShowRecipe(false)

    if (mode === 'new') {
      const res = await fetch('/api/suggest', { method: 'POST' })
      const data = await res.json()
      if (data.dish_name) {
        setResult({ dish_name: data.dish_name })
      } else {
        toast.error('提案の取得に失敗しました')
      }
    } else {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: favorites } = await supabase
        .from('favorites')
        .select('id, dish_name')
        .eq('user_id', user.id)

      if (!favorites || favorites.length === 0) {
        toast.error('お気に入りがまだ登録されていません。先に料理を登録してください。')
        setLoading(false)
        return
      }

      const random = favorites[Math.floor(Math.random() * favorites.length)]
      setResult({ dish_name: random.dish_name })
    }

    setLoading(false)
  }

  async function handleFavorite() {
    if (!result?.dish_name) return
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: existing } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', user.id)
      .eq('dish_name', result.dish_name)
      .single()

    if (existing) {
      toast.info('すでにお気に入りに登録されています')
      return
    }

    const { error } = await supabase
      .from('favorites')
      .insert({ user_id: user.id, dish_name: result.dish_name })
    if (error) {
      toast.error('登録に失敗しました')
    } else {
      toast.success(`「${result.dish_name}」をお気に入りに追加しました！`)
    }
  }

  async function handleLoadRecipe() {
    if (!result?.dish_name) return
    if (result.ingredients) {
      setShowRecipe((prev) => !prev)
      return
    }

    setRecipeLoading(true)
    const res = await fetch('/api/recipe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dish_name: result.dish_name }),
    })
    const data = await res.json()
    setResult(data)
    setShowRecipe(true)
    setRecipeLoading(false)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-2xl font-bold text-gray-800">今日の料理を決めよう</h1>

      {/* モード切替 */}
      <div className="flex bg-white rounded-full p-1 shadow-sm border border-orange-100 w-full max-w-xs">
        <button
          onClick={() => { setMode('new'); setResult(null); setShowRecipe(false) }}
          className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${
            mode === 'new' ? 'bg-orange-400 text-white shadow' : 'text-gray-500'
          }`}
        >
          新規提案
        </button>
        <button
          onClick={() => { setMode('favorite'); setResult(null); setShowRecipe(false) }}
          className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${
            mode === 'favorite' ? 'bg-orange-400 text-white shadow' : 'text-gray-500'
          }`}
        >
          お気に入りから
        </button>
      </div>

      {/* 提案カード */}
      {result ? (
        <Card className="w-full shadow-md border-orange-100">
          <CardContent className="pt-8 pb-8 flex flex-col items-center gap-6">
            <p className="text-sm text-gray-400">今日の一品</p>
            <p className="text-3xl font-bold text-gray-800 text-center">{result.dish_name}</p>

            <div className="flex gap-3 w-full">
              <Button
                variant="outline"
                className="flex-1 border-orange-200 text-orange-600 hover:bg-orange-50"
                onClick={handleFavorite}
                disabled={mode === 'favorite'}
              >
                ❤️ お気に入り
              </Button>
              <Button
                className="flex-1 bg-orange-400 hover:bg-orange-500 text-white"
                onClick={handleSuggest}
                disabled={loading}
              >
                🔀 シャッフル
              </Button>
            </div>

            {/* レシピ表示ボタン */}
            <Button
              variant="ghost"
              className="text-orange-500 hover:text-orange-600 hover:bg-orange-50 w-full"
              onClick={handleLoadRecipe}
              disabled={recipeLoading}
            >
              {recipeLoading ? 'レシピを取得中...' : showRecipe ? '▲ レシピを閉じる' : '📋 レシピを見る'}
            </Button>

            {/* レシピ詳細 */}
            {showRecipe && result.ingredients && (
              <div className="w-full space-y-4 border-t border-orange-100 pt-4">
                <div className="flex gap-4 text-sm text-gray-500">
                  {result.cooking_time && (
                    <span>⏱ {result.cooking_time}</span>
                  )}
                  {result.servings && (
                    <span>👥 {result.servings}</span>
                  )}
                </div>

                <div>
                  <h3 className="font-bold text-gray-700 mb-2">🛒 食材</h3>
                  <ul className="space-y-1">
                    {result.ingredients.map((ing, i) => (
                      <li key={i} className="flex justify-between text-sm">
                        <span className="text-gray-700">{ing.name}</span>
                        <span className="text-gray-400">{ing.amount}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {result.steps && (
                  <div>
                    <h3 className="font-bold text-gray-700 mb-2">👨‍🍳 作り方</h3>
                    <ol className="space-y-2">
                      {result.steps.map((step, i) => (
                        <li key={i} className="flex gap-3 text-sm">
                          <span className="shrink-0 w-6 h-6 rounded-full bg-orange-400 text-white flex items-center justify-center text-xs font-bold">
                            {i + 1}
                          </span>
                          <span className="text-gray-700 leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            )}

            {mode === 'favorite' && (
              <p className="text-xs text-gray-400">お気に入りから提案された料理です</p>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="w-full shadow-md border-orange-100">
          <CardContent className="pt-12 pb-12 flex flex-col items-center gap-4">
            <p className="text-6xl">🍽️</p>
            <p className="text-gray-500 text-center">
              {mode === 'new'
                ? 'ボタンを押して今日の料理を決めよう'
                : 'お気に入りの中からランダムに提案します'}
            </p>
            <Button
              size="lg"
              className="mt-2 bg-orange-400 hover:bg-orange-500 text-white px-8"
              onClick={handleSuggest}
              disabled={loading}
            >
              {loading ? '考え中...' : '提案してもらう'}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
