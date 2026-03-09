import { useState } from 'react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { useThemeStore } from '@/store/themeStore'
import { cn } from '@/utils/cn'
import { Camera, Sun, Moon, Monitor } from 'lucide-react'

type SettingsTab = 'profile' | 'notifications' | 'appearance'

const tabs: { label: string; value: SettingsTab }[] = [
  { label: 'Profile', value: 'profile' },
  { label: 'Notifications', value: 'notifications' },
  { label: 'Appearance', value: 'appearance' },
]

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200',
        enabled ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-700',
      )}
    >
      <span
        className={cn(
          'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200',
          enabled ? 'translate-x-5' : 'translate-x-0',
        )}
      />
    </button>
  )
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile')
  const { theme, setTheme } = useThemeStore()

  const [profile, setProfile] = useState({
    name: 'Alex Morgan',
    email: 'alex@nexus.io',
    bio: 'Senior Frontend Developer passionate about building beautiful, performant web applications.',
    timezone: 'America/New_York',
  })

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    weeklyDigest: true,
    securityAlerts: true,
  })

  return (
    <PageContainer>
      <PageHeader title="Settings" description="Manage your account preferences." />

      <div className="flex gap-1 rounded-lg bg-surface-secondary p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              'rounded-md px-4 py-1.5 text-sm font-medium transition-all duration-200',
              activeTab === tab.value
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <Card>
          <h3 className="text-base font-semibold text-text-primary mb-6">Profile Information</h3>
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <Avatar name={profile.name} size="lg" className="!h-20 !w-20 !text-xl" />
                <button className="absolute -bottom-1 -right-1 rounded-full bg-primary-600 p-1.5 text-white shadow-sm hover:bg-primary-700 transition-colors">
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="text-xs text-text-muted">Upload photo</p>
            </div>
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  id="name"
                  label="Full Name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
                <Input
                  id="email"
                  label="Email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-text-primary mb-1.5">
                  Bio
                </label>
                <textarea
                  id="bio"
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="block w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted transition-colors duration-200 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 resize-none"
                />
              </div>
              <Input
                id="timezone"
                label="Timezone"
                value={profile.timezone}
                onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
              />
              <div className="flex justify-end pt-2">
                <Button>Save Changes</Button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'notifications' && (
        <Card>
          <h3 className="text-base font-semibold text-text-primary mb-6">Notification Preferences</h3>
          <div className="space-y-6">
            {[
              { key: 'email' as const, label: 'Email Notifications', desc: 'Receive updates and alerts via email.' },
              { key: 'push' as const, label: 'Push Notifications', desc: 'Get notified in your browser.' },
              { key: 'sms' as const, label: 'SMS Notifications', desc: 'Receive critical alerts via text message.' },
              { key: 'weeklyDigest' as const, label: 'Weekly Digest', desc: 'Get a weekly summary of your activity.' },
              { key: 'securityAlerts' as const, label: 'Security Alerts', desc: 'Important security notifications about your account.' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-primary">{item.label}</p>
                  <p className="text-xs text-text-muted mt-0.5">{item.desc}</p>
                </div>
                <Toggle
                  enabled={notifications[item.key]}
                  onChange={(val) => setNotifications({ ...notifications, [item.key]: val })}
                />
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'appearance' && (
        <Card>
          <h3 className="text-base font-semibold text-text-primary mb-6">Appearance</h3>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-text-primary mb-3">Theme</p>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                {[
                  { value: 'light' as const, label: 'Light', icon: Sun },
                  { value: 'dark' as const, label: 'Dark', icon: Moon },
                  { value: 'system' as const, label: 'System', icon: Monitor },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      if (option.value === 'system') {
                        const pref = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
                        setTheme(pref)
                      } else {
                        setTheme(option.value)
                      }
                    }}
                    className={cn(
                      'flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all duration-200',
                      theme === option.value || (option.value === 'system' && false)
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                        : 'border-border hover:border-primary-200 dark:hover:border-primary-800',
                    )}
                  >
                    <option.icon className="h-5 w-5 text-text-secondary" />
                    <span className="text-sm font-medium text-text-primary">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-text-primary mb-3">Display Density</p>
              <div className="flex gap-3">
                {['Comfortable', 'Compact'].map((density) => (
                  <button
                    key={density}
                    className={cn(
                      'rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200',
                      density === 'Comfortable'
                        ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400'
                        : 'border-border text-text-secondary hover:border-primary-200',
                    )}
                  >
                    {density}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-w-xs">
              <Input id="language" label="Language" value="English" readOnly />
            </div>
          </div>
        </Card>
      )}
    </PageContainer>
  )
}
