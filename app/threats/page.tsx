import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { ThreatDetection } from '@/components/threats/threat-detection'

export default function ThreatsPage() {
  return (
    <DashboardLayout>
      <ThreatDetection />
    </DashboardLayout>
  )
}
