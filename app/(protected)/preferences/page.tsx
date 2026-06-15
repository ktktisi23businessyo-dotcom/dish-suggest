'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import type { Preference, PreferenceType } from '@/types'

const tabConfig: { value: PreferenceType; label: string; emoji: string; color: string }[] = [
  { value: 'liked', label: '好きな食材', emoji: '😊', color: 'bg-green-100 text-green-700 hover:bg-green-200' },
  { value: 'disliked', label: '嫌いな食材', emoji: '😣', color: 'bg-red-100 text-red-700 hover:bg-red-200' },
  { value: 'allergy', label: 'アレルギー', emoji: '⚠️', color: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' },
]

export default function PreferencesPage() {
  const [preferences, setPreferences] = useState<Preference[]>([])
  const [input, setInput] = useState('')
  const [activeTab, setActiveTab] = useState<PreferenceType>('liked')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPreferences()
  }, [])

  async function loadPreferences() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data } = await supabase
      .from('preferences')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })

    setPreferences(data ?? [])
    setLoading(false)
  }

  async function handleAdd() {
    const trimmed = input.trim()
    if (!trimmed) return

    const exists = preferences.some(
      (p) => p.ingredient === trimmed && p.type === activeTab
    )
    if (exists) {
      toast.error('すでに登録されています')
      return
    }

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('preferences')
      .insert({ user_id: user.id, ingredient: trimmed, type: activeTab })
      .select()
      .single()

    if (error) {
      toast.error('追加に失敗しました')
    } else {
      setPreferences((prev) => [...prev, data])
      setInput('')
    }
  }

  async function handleDelete(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from('preferences').delete().eq('id', id)
    if (error) {
      toast.error('削除に失敗しました')
    } else {
      setPreferences((prev) => prev.filter((p) => p.id !== id))
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  if (loading) {
    return <div className="text-center py-20 text-gray-400">読み込み中...</div>
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-gray-800">好み設定</h1>
      <p className="text-sm text-gray-500">食材を登録すると、あなたに合った料理が提案されます</p>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as PreferenceType)}>
        <TabsList className="w-full">
          {tabConfig.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="flex-1">
              {tab.emoji} {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabConfig.map((tab) => {
          const items = preferences.filter((p) => p.type === tab.value)
          return (
            <TabsContent key={tab.value} value={tab.value}>
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-base">{tab.emoji} {tab.label}</CardTitle>
                  <CardDescription>
                    {tab.value === 'allergy' && 'アレルギー食材は提案から完全に除外されます'}
                    {tab.value === 'disliked' && '嫌いな食材を含む料理はできるだけ除外されます'}
                    {tab.value === 'liked' && '好きな食材を使った料理が優先して提案されます'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="食材名を入力（例：たまねぎ）"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                    <Button
                      onClick={handleAdd}
                      className="bg-orange-400 hover:bg-orange-500 text-white shrink-0"
                    >
                      追加
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 min-h-12">
                    {items.length === 0 ? (
                      <p className="text-sm text-gray-400">まだ登録されていません</p>
                    ) : (
                      items.map((item) => (
                        <Badge
                          key={item.id}
                          variant="secondary"
                          className={`${tab.color} cursor-pointer select-none text-sm px-3 py-1`}
                          onClick={() => handleDelete(item.id)}
                        >
                          {item.ingredient} ×
                        </Badge>
                      ))
                    )}
                  </div>
                  {items.length > 0 && (
                    <p className="text-xs text-gray-400">タップすると削除できます</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}
