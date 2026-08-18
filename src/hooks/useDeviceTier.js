import { useEffect, useState } from 'react'

/**
 * Reports how much motion/3D this device should be asked to do.
 * `tier` is one of 'off' | 'low' | 'high'.
 *   off  -> prefers-reduced-motion, or no WebGL: render the static fallback
 *   low  -> small screens / low core count: fewer particles, no mouse parallax
 *   high -> everything on
 */
export function useDeviceTier() {
  const [tier, setTier] = useState('low')

  useEffect(() => {
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const smallQuery = window.matchMedia('(max-width: 767px)')

    const hasWebGL = () => {
      try {
        const canvas = document.createElement('canvas')
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        )
      } catch {
        return false
      }
    }

    const compute = () => {
      if (reduceQuery.matches || !hasWebGL()) return setTier('off')
      const cores = navigator.hardwareConcurrency || 4
      if (smallQuery.matches || cores <= 4) return setTier('low')
      return setTier('high')
    }

    compute()
    reduceQuery.addEventListener('change', compute)
    smallQuery.addEventListener('change', compute)
    return () => {
      reduceQuery.removeEventListener('change', compute)
      smallQuery.removeEventListener('change', compute)
    }
  }, [])

  return tier
}
