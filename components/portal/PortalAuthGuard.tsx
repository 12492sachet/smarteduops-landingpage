'use client'

import { useEffect, ReactNode } from 'react'
import { usePathname } from 'next/navigation'

type PortalRole = 'parents' | 'teachers' | 'students'

interface PortalAuthGuardProps {
  children: ReactNode
  /** Expected portal role for this section; if user has different portal_role they get sent to login. */
  expectedRole: PortalRole
}

export default function PortalAuthGuard({ children, expectedRole }: PortalAuthGuardProps) {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return
    const token = localStorage.getItem('token')
    const portalRole = localStorage.getItem('portal_role')
    const loginPath = '/portal/login'
    const returnUrl = pathname ? `${loginPath}?returnUrl=${encodeURIComponent(pathname)}&role=${encodeURIComponent(expectedRole)}` : `${loginPath}?role=${encodeURIComponent(expectedRole)}`

    if (!token) {
      window.location.href = returnUrl
      return
    }
    if (portalRole && portalRole !== expectedRole) {
      window.location.href = returnUrl
    }
  }, [pathname, expectedRole])

  return <>{children}</>
}
