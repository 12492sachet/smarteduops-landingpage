'use client'

import type { SidebarData } from '@/types/sidebar'
import type { HeaderData } from '@/types/sneatHeader'
import DelightVendorInit from './DelightVendorInit'
import SneatMenuInit from './SneatMenuInit'
import DelightSidebar from './DelightSidebar'
import DelightHeader from './DelightHeader'

interface DelightPortalLayoutProps {
  children: React.ReactNode
  sidebarData: SidebarData
  portalBase: string
  headerData?: HeaderData
}

const defaultHeader: HeaderData = {
  user: { name: 'User', role: 'Portal', avatar: '/assets/img/person/person-f-5.webp', status: 'online' },
  notifications: { billing: 0 },
  github: { url: '#', label: '' },
}

export default function DelightPortalLayout({
  children,
  sidebarData,
  portalBase,
  headerData = defaultHeader,
}: DelightPortalLayoutProps) {
  return (
    <div className="bgg-body px-1 py-1">
      <SneatMenuInit />
      <DelightVendorInit />
      <div className="layout-wrapper layout-content-navbar">
        <div className="layout-container">
          <DelightSidebar sidebarData={sidebarData} />
          <div className="layout-page">
            <DelightHeader headerData={headerData} portalBase={portalBase} />
            <div className="content-wrapper">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
