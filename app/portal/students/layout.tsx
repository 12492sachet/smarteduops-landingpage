import '@/components/sneat/css/core.css'
import '@/components/sneat/css/theme-default.css'
import '@/components/sneat/css/pages/page-account-settings.css'
import '@/components/sneat/css/pages/page-auth.css'
import '@/components/sneat/css/pages/page-icons.css'
import '@/components/sneat/css/pages/page-misc.css'
import '@/components/sneat/css/demo.css'
import '@/components/sneat/css/main.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import DelightPortalLayout from '@/components/portal/DelightPortalLayout'
import PortalAuthGuard from '@/components/portal/PortalAuthGuard'
import { delightStudentSidebarData } from '@/lib/data/delight-portal-sidebar'
import { delightHeaderData } from '@/lib/data/delight-header-mock'

export default function StudentsPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalAuthGuard expectedRole="students">
      <DelightPortalLayout
        sidebarData={delightStudentSidebarData}
        portalBase="/portal/students"
        headerData={{ ...delightHeaderData, user: { ...delightHeaderData.user, role: 'Student' } }}
      >
        {children}
      </DelightPortalLayout>
    </PortalAuthGuard>
  )
}
