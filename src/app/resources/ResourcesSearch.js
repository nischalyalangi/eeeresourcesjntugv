"use client"

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function ResourcesSearch() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  // Initialize with the URL query if it exists
  const [term, setTerm] = useState(searchParams.get('q') || '')

  // Sync internal state if URL changes (e.g. back button)
  useEffect(() => {
    setTerm(searchParams.get('q') || '')
  }, [searchParams])

  // Handle typing with a debounce (delay)
  useEffect(() => {
    // Wait 500ms after user stops typing before updating URL
    const delayDebounceFn = setTimeout(() => {
      if (term.trim() === '') {
        router.push('/resources')
      } else {
        router.push(`/resources?q=${encodeURIComponent(term)}`)
      }
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [term, router])

  return (
    <div style={{ marginBottom: '2rem', position: 'relative', maxWidth: '100%' }}>
      <input
        type="text"
        placeholder="Filter subjects..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '1rem 1rem 1rem 3rem',
          borderRadius: '12px',
          border: '1px solid #e5e7eb',
          backgroundColor: 'white',
          boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
          outline: 'none',
          fontSize: '1rem',
          color: '#1f2937',
          transition: 'border-color 0.2s'
        }}
        onFocus={(e) => e.target.style.borderColor = '#003366'}
        onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
      />
      
      {/* Search Icon inside input */}
      <div style={{
        position: 'absolute',
        left: '1rem',
        top: '50%',
        transform: 'translateY(-50%)',
        color: '#9ca3af',
        pointerEvents: 'none'
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
      </div>
    </div>
  )
}