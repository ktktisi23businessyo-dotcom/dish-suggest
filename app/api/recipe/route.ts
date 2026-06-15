import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { fetchRecipe } from '@/lib/openai'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { dish_name } = await request.json()
  if (!dish_name) {
    return NextResponse.json({ error: 'dish_name is required' }, { status: 400 })
  }

  const recipe = await fetchRecipe(dish_name)
  return NextResponse.json(recipe)
}
