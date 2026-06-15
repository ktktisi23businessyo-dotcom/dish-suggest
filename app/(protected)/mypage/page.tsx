'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import type { Favorite, Profile } from '@/types'

export default function MyPage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [favorites, setFavorites] = useState<Favorite[]>([])
  const [newDish, setNewDish] = useState('')
  const [name, setName] = useState('')
  const [nameLoading, setNameLoading] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const [{ data: profileData }, { data: favData }] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).single(),
      supabase.from('favorites').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
    ])

    setProfile(profileData)
    setName(profileData?.name ?? '')
    setFavorites(favData ?? [])
    setLoading(false)
  }

  async function handleSaveName() {
    setNameLoading(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { error } = await supabase
      .from('profiles')
      .upsert({ id: user.id, name: name.trim() || null })

    if (error) {
      toast.error('保存に失敗しました')
    } else {
      toast.success('プロフィールを更新しました')
      setProfile((prev) => prev ? { ...prev, name: name.trim() || null } : null)
    }
    setNameLoading(false)
  }

  async function handleAddFavorite() {
    const trimmed = newDish.trim()
    if (!trimmed) return

    const exists = favorites.some((f) => f.dish_name === trimmed)
    if (exists) {
      toast.error('すでに登録されています')
      return
    }

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('favorites')
      .insert({ user_id: user.id, dish_name: trimmed })
      .select()
      .single()

    if (error) {
      toast.error('追加に失敗しました')
    } else {
      setFavorites((prev) => [data, ...prev])
      setNewDish('')
      toast.success(`「${trimmed}」を追加しました`)
    }
  }

  async function handleDeleteFavorite(id: string, dishName: string) {
    const supabase = createClient()
    const { error } = await supabase.from('favorites').delete().eq('id', id)
    if (error) {
      toast.error('削除に失敗しました')
    } else {
      setFavorites((prev) => prev.filter((f) => f.id !== id))
      toast.success(`「${dishName}」を削除しました`)
    }
  }

  if (loading) {
    return <div className="text-center py-20 text-gray-400">読み込み中...</div>
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-800">マイページ</h1>

      {/* プロフィール編集 */}
      <Card className="border-orange-100">
        <CardHeader>
          <CardTitle className="text-base">👤 プロフィール</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="name">名前</Label>
            <div className="flex gap-2">
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="名前を入力"
              />
              <Button
                onClick={handleSaveName}
                disabled={nameLoading}
                className="bg-orange-400 hover:bg-orange-500 text-white shrink-0"
              >
                保存
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* お気に入り */}
      <Card className="border-orange-100">
        <CardHeader>
          <CardTitle className="text-base">❤️ お気に入り料理（{favorites.length}件）</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 直接追加フォーム */}
          <div className="flex gap-2">
            <Input
              placeholder="料理名を直接追加（例：カレーライス）"
              value={newDish}
              onChange={(e) => setNewDish(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddFavorite()}
            />
            <Button
              onClick={handleAddFavorite}
              className="bg-orange-400 hover:bg-orange-500 text-white shrink-0"
            >
              追加
            </Button>
          </div>

          {/* 一覧 */}
          {favorites.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <p className="text-3xl mb-2">🍽️</p>
              <p>お気に入りがまだありません</p>
              <p className="text-sm">料理提案画面で ❤️ を押して追加しましょう</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {favorites.map((fav) => (
                <li key={fav.id} className="flex items-center justify-between py-3">
                  <span className="text-gray-800 font-medium">{fav.dish_name}</span>
                  <button
                    onClick={() => handleDeleteFavorite(fav.id, fav.dish_name)}
                    className="text-gray-300 hover:text-red-400 transition-colors text-lg px-2"
                    aria-label="削除"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
