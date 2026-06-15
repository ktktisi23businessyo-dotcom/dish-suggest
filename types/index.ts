export type PreferenceType = 'liked' | 'disliked' | 'allergy'

export interface Profile {
  id: string
  name: string | null
  created_at: string
}

export interface Preference {
  id: string
  user_id: string
  ingredient: string
  type: PreferenceType
  created_at: string
}

export interface Favorite {
  id: string
  user_id: string
  dish_name: string
  created_at: string
}

export interface SuggestResponse {
  dish_name: string
  ingredients?: { name: string; amount: string }[]
  steps?: string[]
  cooking_time?: string
  servings?: string
}
