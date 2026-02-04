import PortalLayout from '@/components/portal/PortalLayout'
import { schoolPortalMenu } from '@/lib/data/portal-sidebar-data'

export default function SchoolPortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <PortalLayout menuItems={schoolPortalMenu} portalTitle="School Admin" role="school">
      {children}
    </PortalLayout>
  )
}
