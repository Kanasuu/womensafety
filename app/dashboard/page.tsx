import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { SafetyDashboard } from '@/components/dashboard/safety-dashboard'

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <SafetyDashboard />
    </DashboardLayout>
  )
}
