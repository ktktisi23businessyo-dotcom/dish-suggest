'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

const navItems = [
  { href: '/suggest', label: '提案' },
  { href: '/preferences', label: '好み設定' },
  { href: '/mypage', label: 'マイページ' },
]

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    toast.success('ログアウトしました')
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-orange-100 shadow-sm">
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/suggest" className="text-xl font-bold text-orange-500">
          🍳 今日の一品
        </Link>
        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                pathname === item.href
                  ? 'bg-orange-100 text-orange-700'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="ml-1 text-gray-500 hover:text-red-500"
          >
            ログアウト
          </Button>
        </nav>
      </div>
    </header>
  )
}
