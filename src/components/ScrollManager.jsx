// src/components/ScrollManager.jsx
import { useEffect } from 'react'
import { useLocation } from 'react-router'

export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // wait a frame so the home page has rendered
      requestAnimationFrame(() =>
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      )
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}
