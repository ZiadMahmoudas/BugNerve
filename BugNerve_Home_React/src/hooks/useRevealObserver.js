import { useEffect } from 'react'

export default function useRevealObserver(key = '') {
  useEffect(() => {
    let observer
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const frame = requestAnimationFrame(() => {
      if (media.matches || !('IntersectionObserver' in window)) return
      const nodes = [...document.querySelectorAll('[data-reveal]')]
      const isHome = node => Boolean(node.closest('.ed-home'))
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting) return
          target.classList.add(isHome(target) ? 'ed-entered' : 'is-visible')
          observer.unobserve(target)
        })
      }, { threshold: 0, rootMargin: '0px 0px -3% 0px' })
      nodes.forEach(node => {
        node.classList.add(isHome(node) ? 'bn-reveal-ready' : 'reveal-ready')
        observer.observe(node)
      })
    })
    return () => { cancelAnimationFrame(frame); observer?.disconnect() }
  }, [key])
}
