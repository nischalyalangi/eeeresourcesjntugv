import { supabase } from '../../lib/supabase'
import Link from 'next/link'
import SubjectGrid from './SubjectGrid'

export const revalidate = 0 

export default async function ResourcesPage({ searchParams }) {
  const resolvedParams = await searchParams
  const query = resolvedParams?.q || ''

  let subjects = []
  let error = null

  // 1. Fetch Subjects
  let dbQuery = supabase
    .from('subjects')
    .select('id, name, level, domain')
    .order('name', { ascending: true })

  // 2. Filter if searching
  if (query) {
    dbQuery = dbQuery.ilike('name', `%${query}%`)
  }

  const result = await dbQuery
  subjects = result.data
  error = result.error

  if (error) return <div className="container" style={{paddingTop: '2rem'}}>Error loading data.</div>

  // --- DOMAINS LIST ---
  const domains = [
    "Circuits & Electronics",
    "Electrical Machines",
    "Power Systems",
    "Control & Power Electronics",
    "Renewables & EVs",
    "Computing & Instrumentation",
    "General"
  ]

  return (
    <main className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/" style={{ 
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: '40px', height: '40px', borderRadius: '50%',
          backgroundColor: 'white', border: '1px solid #e5e7eb',
          color: '#374151', marginBottom: '1.5rem',
          boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
          textDecoration: 'none'
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </Link>
        
        <h1 style={{ fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', fontWeight: '800', color: '#111827', marginBottom: '0.5rem' }}>
          {query ? `Results for "${query}"` : "Academic Resources"}
        </h1>
        <p style={{ color: '#4b5563', fontSize: '1.1rem', maxWidth: '600px' }}>
          {query ? `Found ${subjects.length} matches.` : "Select a subject to view notes and materials."}
        </p>
      </div>

      {/* --- CONTENT DISPLAY --- */}
      
      {query ? (
        // SEARCH MODE: Show Flat Grid
        <SubjectGrid subjects={subjects} />
      ) : (
        // BROWSE MODE: Show Categorized Sections
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {domains.map(domain => {
            // Filter subjects for this domain
            const domainSubjects = subjects.filter(s => (s.domain || 'General') === domain)
            
            if (domainSubjects.length === 0) return null 

            return (
              <div key={domain}>
                {/* Domain Heading */}
                <h2 style={{ 
                  fontSize: '1.25rem', fontWeight: '700', color: '#0f172a', 
                  marginBottom: '1rem', paddingLeft: '8px', 
                  borderLeft: '4px solid #003366' 
                }}>
                  {domain}
                </h2>
                <SubjectGrid subjects={domainSubjects} />
              </div>
            )
          })}
        </div>
      )}

    </main>
  )
}
