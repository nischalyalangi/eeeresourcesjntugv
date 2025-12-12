"use client"

import { useState, useEffect, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function NavbarSearch() {
  const [term, setTerm] = useState('')
  const [isOpen, setIsOpen] = useState(false) // Toggle search bar
  const router = useRouter()
  const searchParams = useSearchParams()
  const inputRef = useRef(null)

  // Sync input with URL (if you are already on the results page)
  useEffect(() => {
    setTerm(searchParams.get('q') || '')
  }, [searchParams])

  // Focus the input automatically when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSearch = (e) => {
    e.preventDefault()
    setIsOpen(false) // Close the bar after searching
    
    if (!term.trim()) {
      router.push('/resources')
    } else {
      router.push(`/resources?q=${encodeURIComponent(term)}`)
    }
  }

  return (
    <>
      {/* 1. The Search Icon (Visible when search is CLOSED) */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          aria-label="Open Search"
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            color: '#003366', 
            display: 'flex', 
            alignItems: 'center', 
            marginLeft: '0.5rem',
            padding: '5px'
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
        </button>
      )}

      {/* 2. The Search Overlay (Visible when search is OPEN) */}
      {/* This covers the logo temporarily so you have space to type */}
      {isOpen && (
        <form 
          onSubmit={handleSearch}
          style={{
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%',
            backgroundColor: 'white', 
            zIndex: 100, 
            display: 'flex', 
            alignItems: 'center', 
            padding: '0 1rem'
          }}
        >
          <input 
            ref={inputRef}
            type="text" 
            placeholder="Search subjects..." 
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            style={{
              flex: 1, 
              padding: '0.5rem 1rem', 
              borderRadius: '50px',
              border: '1px solid #ced4da', 
              fontSize: '1rem', 
              outline: 'none',
              color: '#333'
            }}
          />
          
          {/* Close Button (X) */}
          <button 
            type="button"
            onClick={() => setIsOpen(false)}
            style={{ 
              marginLeft: '10px', 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              color: '#666',
              padding: '5px'
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </form>
      )}
    </>
  )
}
