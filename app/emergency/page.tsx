import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { EmergencyAlert } from '@/components/emergency/emergency-alert'

export default function EmergencyPage() {
  return (
    <DashboardLayout>
      <EmergencyAlert />
    </DashboardLayout>
  )
}
