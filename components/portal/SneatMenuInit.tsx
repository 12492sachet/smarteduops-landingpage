'use client'

import { useEffect } from 'react'

export default function SneatMenuInit() {
  useEffect(() => {
    const errorHandler = (event: ErrorEvent) => {
      const msg = (event.error?.message || event.message || '').toString()
      const stack = (event.error?.stack || '').toString()
      if (
        msg.includes('destroy') ||
        msg.includes('Cannot read properties of undefined') ||
        stack.includes('menu.js') ||
        stack.includes('manageScroll')
      ) {
        event.preventDefault()
        event.stopPropagation()
        return true
      }
      return false
    }
    const rejectionHandler = (event: PromiseRejectionEvent) => {
      const reason = String(event.reason?.message || event.reason || '')
      if (reason.includes('destroy') || reason.includes('menu.js')) {
        event.preventDefault()
        return true
      }
      return false
    }
    window.addEventListener('error', errorHandler)
    window.addEventListener('unhandledrejection', rejectionHandler)

    const scripts = ['/assets/js/config.js', '/assets/js/helpers.js', '/assets/js/menu.js', '/assets/js/main_sneat.js']
    const loadScript = (src: string) =>
      new Promise<void>((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve()
        const script = document.createElement('script')
        script.src = src
        script.async = true
        script.onload = () => resolve()
        script.onerror = () => reject(new Error(`Failed to load ${src}`))
        document.head.appendChild(script)
      })

    const init = async () => {
      try {
        for (const src of scripts) await loadScript(src)
        const check = () => {
          if ((window as any).TemplateCustomizer?.init) (window as any).TemplateCustomizer.init()
          else setTimeout(check, 50)
        }
        check()
      } catch (err) {
        console.error(err)
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
    else init()

    return () => {
      window.removeEventListener('error', errorHandler)
      window.removeEventListener('unhandledrejection', rejectionHandler)
    }
  }, [])
  return null
}
