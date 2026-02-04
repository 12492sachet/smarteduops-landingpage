'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { clearPortalAuth } from '@/lib/api'

export default function PortalLogoutPage() {
  const router = useRouter()

  useEffect(() => {
    clearPortalAuth()
    router.replace('/portal')
  }, [router])

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <p className="text-muted">Signing out...</p>
    </div>
  )
}
