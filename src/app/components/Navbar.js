"use client"

import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Function to close menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className="navbar">
      <div className="nav-content">
        
        {/* LEFT GROUP: Hamburger + Logo + Search (Visible on ALL devices) */}
        <div className="nav-left-group">
          
          {/* 1. Hamburger Button (Mobile Only via CSS) */}
          <button 
            className="hamburger-btn" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? (
              // Close Icon
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              // Hamburger Icon
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>

          {/* 2. Logo */}
          <Link href="/" className="logo" onClick={closeMenu}>
            eeeresources jntugv
          </Link>

          {/* 3. Search Icon (Visible Everywhere) */}
          {/* We point this to /resources so users can search from anywhere */}
          <Link 
            href="/resources" 
            onClick={closeMenu}
            aria-label="Search Website"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              color: '#003366', 
              marginLeft: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </Link>
        </div>

        {/* RIGHT GROUP: Desktop Links */}
        <div className="nav-links">
          <Link href="/resources">Subjects</Link>
          <Link href="/events">Events</Link>
          <Link href="/about">About</Link>
          <Link href="/admin/login" style={{ color: '#003366', fontWeight: '700' }}>Admin</Link>
        </div>

        {/* MOBILE DRAWER (Slides from Left) */}
        {isMenuOpen && (
          <>
            {/* Dark Overlay */}
            <div className="mobile-menu-overlay" onClick={closeMenu}></div>
            
            {/* Drawer Content */}
            <div className="mobile-menu-drawer">
              <Link href="/" className="mobile-link" onClick={closeMenu}>Home</Link>
              <Link href="/resources" className="mobile-link" onClick={closeMenu}>Subjects</Link>
              <Link href="/events" className="mobile-link" onClick={closeMenu}>Events</Link>
              <Link href="/about" className="mobile-link" onClick={closeMenu}>About</Link>
              <Link href="/admin/login" className="mobile-link" onClick={closeMenu} style={{ color: '#003366', fontWeight: '700' }}>Admin Login</Link>
            </div>
          </>
        )}

      </div>
    </nav>
  )
}
