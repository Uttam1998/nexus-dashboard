import { useState } from 'react'
import { Bell, Sun, Moon, Menu } from 'lucide-react'
import { SearchInput } from './SearchInput'
import { AvatarDropdown } from './AvatarDropdown'
import { useThemeStore } from '@/store/themeStore'
import { useSidebarStore } from '@/store/sidebarStore'

export function Navbar() {
  const [search, setSearch] = useState('')
  const { theme, toggleTheme } = useThemeStore()
  const { setMobileOpen } = useSidebarStore()

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-text-secondary hover:bg-surface-hover md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search anything..."
          className="w-64 hidden sm:block"
        />
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-text-secondary hover:bg-surface-hover transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </button>

        <button
          className="relative rounded-lg p-2 text-text-secondary hover:bg-surface-hover transition-colors"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500" />
          </span>
        </button>

        <AvatarDropdown />
      </div>
    </header>
  )
}
