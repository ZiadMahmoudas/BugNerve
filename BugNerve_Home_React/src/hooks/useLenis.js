import { useEffect } from 'react'
import Lenis from 'lenis'

export default function useLenis() {
  useEffect(() => {
    // Keep touch gestures native; desktop wheel smoothing remains enabled.
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
    })

    window.__bnLenis = lenis
    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const onAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]')
      if (!anchor || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return
      let target
      try { target = document.getElementById(decodeURIComponent(href.slice(1))) } catch { return }
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target, { offset: -88 })
    }

    document.addEventListener('click', onAnchorClick)
    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', onAnchorClick)
      if (window.__bnLenis === lenis) delete window.__bnLenis
      lenis.destroy()
    }
  }, [])
}
