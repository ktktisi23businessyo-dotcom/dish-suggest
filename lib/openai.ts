import OpenAI from 'openai'
import type { SuggestResponse } from '@/types'

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const GENRES = [
  '和食（煮物・焼き魚・味噌汁系）',
  '洋食（パスタ・グラタン・ハンバーグ系）',
  '中華（炒め物・餃子・チャーハン系）',
  '麺料理（ラーメン・うどん・そば・焼きそば系）',
  '丼もの（親子丼以外）',
  '鍋・汁物系',
  '揚げ物系（唐揚げ以外）',
  'カレー・シチュー系',
  '韓国料理系',
  'イタリアン・洋風系',
]

export async function suggestDish(
  liked: string[],
  disliked: string[],
  allergy: string[]
): Promise<string> {
  const likedText = liked.length > 0 ? liked.join('、') : 'なし'
  const dislikedText = disliked.length > 0 ? disliked.join('、') : 'なし'
  const allergyText = allergy.length > 0 ? allergy.join('、') : 'なし'

  const genre = GENRES[Math.floor(Math.random() * GENRES.length)]

  const prompt = `今日の夕食にする家庭料理を1つだけ提案してください。
今回のジャンル指定：【${genre}】

このジャンルの中から、具体的な料理名を1つ選んでください。

制約:
- アレルギー食材（絶対に使わない）: ${allergyText}
- 嫌いな食材（できるだけ避ける）: ${dislikedText}
- 好きな食材（参考程度、使わなくてもよい）: ${likedText}

料理名のみを返してください（説明不要）。ひらがな・カタカナ・漢字で答えてください。`

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 50,
    temperature: 1.0,
  })

  return response.choices[0]?.message?.content?.trim() ?? '肉じゃが'
}

export async function fetchRecipe(dishName: string): Promise<SuggestResponse> {
  const prompt = `「${dishName}」のレシピを以下のJSON形式で返してください。日本語で回答してください。
他の文字は一切含めず、JSONのみを返してください。

{
  "dish_name": "料理名",
  "ingredients": [{"name": "食材名", "amount": "分量"}],
  "steps": ["手順1", "手順2", "手順3"],
  "cooking_time": "○分",
  "servings": "○人前"
}`

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 800,
    temperature: 0.3,
    response_format: { type: 'json_object' },
  })

  const raw = response.choices[0]?.message?.content ?? '{}'
  try {
    return JSON.parse(raw) as SuggestResponse
  } catch {
    return { dish_name: dishName }
  }
}
