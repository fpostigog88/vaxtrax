import { useEffect, useState } from 'react'
import { Settings, Bell, Mail, Smartphone, Globe } from 'lucide-react'
import { getSettings, updateSettings, subscribePush } from '../services/api'
import type { NotificationSettings } from '../types'

export function SettingsPage() {
  const [settings, setSettings] = useState<NotificationSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [pushSupported, setPushSupported] = useState(false)
  const [pushSubscribed, setPushSubscribed] = useState(false)

  useEffect(() => {
    loadSettings()
    setPushSupported('serviceWorker' in navigator && 'PushManager' in window)
  }, [])

  const loadSettings = async () => {
    try {
      const data = await getSettings()
      setSettings(data)
    } catch (err) {
      console.error('Failed to load settings', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    const form = e.currentTarget
    const formData = new FormData(form)
    const newSettings: Partial<NotificationSettings> = {
      emailEnabled: formData.get('emailEnabled') === 'on',
      smsEnabled: formData.get('smsEnabled') === 'on',
      pushEnabled: formData.get('pushEnabled') === 'on',
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      daysBefore: (formData.get('daysBefore') as string).split(',').map(Number).filter(Boolean)
    }
    try {
      const updated = await updateSettings(newSettings)
      setSettings(updated)
      alert('Settings saved')
    } catch (err) {
      alert('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  const subscribePushNotifications = async () => {
    try {
      const registration = await navigator.serviceWorker.ready
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(import.meta.env.VITE_VAPID_PUBLIC_KEY || '')
      })
      await subscribePush(subscription.toJSON())
      setPushSubscribed(true)
      alert('Push notifications enabled')
    } catch (err) {
      alert('Failed to enable push notifications')
    }
  }

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>
  if (!settings) return <div className="text-center py-12 text-gray-500">Failed to load settings</div>

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
        <Settings className="w-6 h-6 text-sky-500" />
        Settings
      </h1>

      <form onSubmit={handleSave} className="card space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notification Channels
          </h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input type="checkbox" name="emailEnabled" defaultChecked={settings.emailEnabled} className="w-4 h-4" />
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="font-medium text-gray-900">Email Notifications</p>
                <p className="text-sm text-gray-500">Send reminders to your email address</p>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input type="checkbox" name="smsEnabled" defaultChecked={settings.smsEnabled} className="w-4 h-4" />
              <Smartphone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="font-medium text-gray-900">SMS Notifications</p>
                <p className="text-sm text-gray-500">Requires Twilio configuration on server</p>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input type="checkbox" name="pushEnabled" defaultChecked={settings.pushEnabled} className="w-4 h-4" />
              <Globe className="w-5 h-5 text-gray-400" />
              <div>
                <p className="font-medium text-gray-900">Push Notifications</p>
                <p className="text-sm text-gray-500">Browser push notifications (requires HTTPS)</p>
              </div>
            </label>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Email Address</label>
              <input name="email" type="email" className="input" defaultValue={settings.email || ''} placeholder="you@example.com" />
            </div>
            <div>
              <label className="label">Phone Number</label>
              <input name="phone" type="tel" className="input" defaultValue={settings.phone || ''} placeholder="+1234567890" />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Reminder Schedule</h2>
          <div>
            <label className="label">Days Before Due Date (comma-separated)</label>
            <input
              name="daysBefore"
              className="input"
              defaultValue={settings.daysBefore?.join(',') || '7,1'}
              placeholder="7,1"
            />
            <p className="text-sm text-gray-500 mt-1">Example: "7,1" means notify 7 days and 1 day before due</p>
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>

      {pushSupported && !pushSubscribed && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-2">Enable Browser Push</h3>
          <p className="text-sm text-gray-500 mb-3">Get instant notifications on your device</p>
          <button onClick={subscribePushNotifications} className="btn-secondary text-sm">
            Subscribe to Push
          </button>
        </div>
      )}
    </div>
  )
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)
  const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}
