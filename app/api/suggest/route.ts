import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { suggestDish } from '@/lib/openai'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: preferences } = await supabase
    .from('preferences')
    .select('ingredient, type')
    .eq('user_id', user.id)

  const liked = preferences?.filter((p) => p.type === 'liked').map((p) => p.ingredient) ?? []
  const disliked = preferences?.filter((p) => p.type === 'disliked').map((p) => p.ingredient) ?? []
  const allergy = preferences?.filter((p) => p.type === 'allergy').map((p) => p.ingredient) ?? []

  const dishName = await suggestDish(liked, disliked, allergy)

  return NextResponse.json({ dish_name: dishName })
}
