import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import '../styles/layout.css'

export default function Layout({ children }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="layout">
      <Navbar scrolled={scrolled} />
      <main className="layout-main">{children}</main>
    </div>
  )
}
