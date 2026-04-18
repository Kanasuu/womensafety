import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { AccountSettings } from '@/components/settings/account-settings'

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <AccountSettings />
    </DashboardLayout>
  )
}
