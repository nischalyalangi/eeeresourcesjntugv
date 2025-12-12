"use client"

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function HeroSearch() {
  const [term, setTerm] = useState('')
  const router = useRouter()
  const inputRef = useRef(null)

  // --- TYPEWRITER STATE ---
  const [placeholder, setPlaceholder] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)

  const subjects = [
    "Electrical Machines", 
    "Power Electronics", 
    "Power Systems", 
    "Digital Circuits",
    "Control Systems",
    "Network Analysis"
  ]

  // --- TYPEWRITER LOGIC ---
  useEffect(() => {
    const handleType = () => {
      const i = loopNum % subjects.length
      const fullText = subjects[i]

      setPlaceholder(isDeleting 
        ? fullText.substring(0, placeholder.length - 1) 
        : fullText.substring(0, placeholder.length + 1)
      )

      setTypingSpeed(isDeleting ? 50 : 100)

      if (!isDeleting && placeholder === fullText) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && placeholder === '') {
        setIsDeleting(false)
        setLoopNum(loopNum + 1)
      }
    }

    const timer = setTimeout(handleType, typingSpeed)
    return () => clearTimeout(timer)
  }, [placeholder, isDeleting, loopNum, typingSpeed])

  const handleSearch = (e) => {
    e.preventDefault()
    if (!term.trim()) return
    router.push(`/resources?q=${encodeURIComponent(term)}`)
  }

  return (
    <div style={{
      width: '100%',
      padding: '3rem 1rem 4rem 1rem', 
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      background: 'linear-gradient(to bottom, #f8f9fa, #eef2ff)', 
      marginBottom: '2rem',
      borderRadius: '0 0 24px 24px',
    }}>
      
      {/* Heading */}
      <h1 style={{ 
        fontSize: 'clamp(1.8rem, 5vw, 3rem)', 
        fontWeight: '800', 
        color: '#111827', 
        marginBottom: '1.5rem',
        lineHeight: 1.2,
        maxWidth: '800px'
      }}>
        Hello, What Do You Want To <br/>
        <span style={{ color: '#003366' }}>Learn Today?</span>
      </h1>

      {/* Search Bar */}
      <form 
        onSubmit={handleSearch}
        style={{
          width: '100%',
          maxWidth: '600px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          marginBottom: '2rem'
        }}
      >
        <div style={{
          position: 'absolute',
          left: '1.2rem',
          color: '#6b7280',
          pointerEvents: 'none'
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </div>

        <input 
          ref={inputRef}
          type="text" 
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder={`Search "${placeholder}"...`}
          style={{
            width: '100%',
            padding: '1rem 1rem 1rem 3rem',
            fontSize: '1rem',
            borderRadius: '50px',
            border: '1px solid #d1d5db',
            backgroundColor: 'white',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
            outline: 'none',
            color: '#1f2937',
            transition: 'all 0.2s ease'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#003366'
            e.target.style.boxShadow = '0 0 0 3px rgba(0, 51, 102, 0.1)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#d1d5db'
            e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
          }}
        />
      </form>

    </div>
  )
}