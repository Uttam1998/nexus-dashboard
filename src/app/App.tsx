import { useEffect } from 'react'
import { Providers } from './providers'
import { useThemeStore } from '@/store/themeStore'

export default function App() {
  const { theme } = useThemeStore()

  useEffect(() => {
    document.documentElement.className = theme
  }, [theme])

  return <Providers />
}
