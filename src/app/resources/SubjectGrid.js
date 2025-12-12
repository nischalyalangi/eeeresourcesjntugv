"use client"

import Link from 'next/link'

function SubjectCard({ subject }) {
  const domain = subject.domain || 'General';

  // --- DYNAMIC COLORS ---
  // We pass these as CSS variables so the stylesheet can control visibility
  const themes = {
    'Circuits & Electronics':      { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' }, // Blue
    'Electrical Machines':         { bg: '#fffbeb', text: '#d97706', border: '#fde68a' }, // Amber
    'Power Systems':               { bg: '#fff1f2', text: '#e11d48', border: '#fecdd3' }, // Red
    'Control & Power Electronics': { bg: '#faf5ff', text: '#9333ea', border: '#e9d5ff' }, // Purple
    'Renewables & EVs':            { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' }, // Green
    'Computing & Instrumentation': { bg: '#f8fafc', text: '#475569', border: '#e2e8f0' }, // Slate
    'General':                     { bg: '#ffffff', text: '#333333', border: '#e5e7eb' }, // White
  };

  const style = themes[domain] || themes['General'];

  return (
    <Link 
      href={`/subjects/${subject.id}`}
      className="subject-card-item"
      style={{ 
        // Pass colors as variables
        '--theme-bg': style.bg,
        '--theme-border': style.border,
        '--theme-text': style.text,
      }}
    >
      <div style={{ flex: 1 }}>
        {/* Domain Label (Hidden on mobile via CSS) */}
        <span className="subject-domain-label" style={{ color: style.text }}>
          {domain}
        </span>
        
        <h3 className="subject-title">
          {subject.name}
        </h3>
      </div>

      {/* Right Arrow Icon */}
      <div className="subject-arrow-icon" style={{ color: style.text }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </div>
    </Link>
  )
}

export default function SubjectGrid({ subjects }) {
  return (
    <div className="subject-grid-container">
      {subjects.length > 0 ? (
        subjects.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} />
        ))
      ) : (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
          <p>No subjects found.</p>
        </div>
      )}
    </div>
  )
}
