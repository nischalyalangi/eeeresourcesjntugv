"use client"

import { useState, useEffect } from 'react'
import { supabase } from '../../../lib/supabase'
import Link from 'next/link'

const CATEGORIES = ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5", "Textbooks", "Lab Manuals", "Previous Papers"]

export default function ManageFiles() {
  const [files, setFiles] = useState([])
  const [subjects, setSubjects] = useState([]) 
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  
  // View State (Grid or List)
  const [viewMode, setViewMode] = useState('list') 

  const [deleting, setDeleting] = useState(null)
  const [editingId, setEditingId] = useState(null) 
  const [editForm, setEditForm] = useState({}) 

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    setLoading(true)
    const { data: fileData } = await supabase.from('resources').select('*, subjects(name)').order('created_at', { ascending: false })
    const { data: subjectData } = await supabase.from('subjects').select('id, name').order('name')

    if (fileData) setFiles(fileData)
    if (subjectData) setSubjects(subjectData)
    setLoading(false)
  }

  // ... (Edit/Delete Logic remains same) ...
  const startEditing = (file) => {
    setEditingId(file.id)
    setEditForm({ file_name: file.file_name, category: file.category || CATEGORIES[0], subject_id: file.subject_id })
  }

  const saveChanges = async () => {
    try {
      const { error } = await supabase.from('resources').update({
          file_name: editForm.file_name, category: editForm.category, subject_id: editForm.subject_id
        }).eq('id', editingId)
      if (error) throw error
      setFiles(files.map(f => f.id === editingId ? { ...f, ...editForm, subjects: { name: subjects.find(s => s.id == editForm.subject_id)?.name } } : f))
      setEditingId(null) 
      alert("Updated!")
    } catch (error) { alert("Error: " + error.message) }
  }

  async function handleDelete(fileId, filePath) {
    if (!confirm("Delete this file?")) return
    setDeleting(fileId)
    try {
      const relativePath = filePath.split('/resources/')[1]
      if (relativePath) await supabase.storage.from('resources').remove([decodeURIComponent(relativePath)])
      const { error } = await supabase.from('resources').delete().eq('id', fileId)
      if (error) throw error
      setFiles(files.filter(f => f.id !== fileId))
    } catch (error) { alert("Error: " + error.message) } 
    finally { setDeleting(null) }
  }

  // 1. Filter files first
  const filteredFiles = files.filter(file => 
    file.file_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    file.subjects?.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // 2. Group files by Subject Name
  const groupedFiles = filteredFiles.reduce((acc, file) => {
    const subjectName = file.subjects?.name || "Uncategorized"
    if (!acc[subjectName]) acc[subjectName] = []
    acc[subjectName].push(file)
    return acc
  }, {})

  // Sort subjects alphabetically for display
  const sortedSubjectNames = Object.keys(groupedFiles).sort()

  return (
    <main className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      
      {/* Header with View Toggles */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#003366', margin: 0 }}>Manage Files</h1>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>{filteredFiles.length} files found</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* View Toggles */}
          <div style={{ display: 'flex', background: 'white', borderRadius: '8px', border: '1px solid #ddd', padding: '2px' }}>
            <button 
              onClick={() => setViewMode('list')}
              style={{ padding: '6px', borderRadius: '6px', border: 'none', cursor: 'pointer', background: viewMode === 'list' ? '#eff6ff' : 'transparent', color: viewMode === 'list' ? '#2563eb' : '#666' }}
              title="List View"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </button>
            <button 
              onClick={() => setViewMode('grid')}
              style={{ padding: '6px', borderRadius: '6px', border: 'none', cursor: 'pointer', background: viewMode === 'grid' ? '#eff6ff' : 'transparent', color: viewMode === 'grid' ? '#2563eb' : '#666' }}
              title="Grid View"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </button>
          </div>
          
          <Link href="/admin" className="btn btn-outline" style={{fontSize: '0.85rem', padding: '0.5rem 1rem'}}>Dashboard</Link>
        </div>
      </div>

      <input 
        type="text" 
        placeholder="Search..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: '100%', padding: '0.8rem', marginBottom: '1.5rem',
          borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem'
        }}
      />

      {loading ? <p>Loading...</p> : (
        <div>
          {sortedSubjectNames.length === 0 ? (
            <p style={{textAlign: 'center', color: '#888'}}>No files found.</p>
          ) : (
            sortedSubjectNames.map(subjectName => (
              <div key={subjectName} style={{ marginBottom: '2.5rem' }}>
                {/* Subject Heading */}
                <h2 style={{ 
                  fontSize: '1.2rem', fontWeight: '700', color: '#003366', 
                  borderBottom: '2px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem',
                  display: 'flex', alignItems: 'center', gap: '8px'
                }}>
                  {subjectName}
                  <span style={{ fontSize: '0.8rem', backgroundColor: '#eff6ff', color: '#2563eb', padding: '2px 8px', borderRadius: '12px' }}>
                    {groupedFiles[subjectName].length}
                  </span>
                </h2>

                {/* Files Grid/List */}
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(250px, 1fr))' : '1fr',
                  gap: '1rem' 
                }}>
                  {groupedFiles[subjectName].map(file => (
                    <div key={file.id} style={{ 
                      background: 'white', 
                      padding: viewMode === 'grid' ? '1.5rem' : '1rem', 
                      borderRadius: '12px', 
                      border: '1px solid #e5e7eb',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                    }}>
                      
                      {editingId === file.id ? (
                        // --- EDIT MODE ---
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                          <h3 style={{fontSize:'0.85rem', fontWeight:'700', color:'#003366', textTransform:'uppercase'}}>Editing</h3>
                          <input type="text" value={editForm.file_name} onChange={(e) => setEditForm({...editForm, file_name: e.target.value})} style={{ width: '100%', padding: '0.6rem', border: '1px solid #003366', borderRadius: '6px' }} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <select value={editForm.subject_id} onChange={(e) => setEditForm({...editForm, subject_id: e.target.value})} style={{ width: '100%', padding: '0.6rem', border: '1px solid #ccc', borderRadius: '6px' }}>{subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
                            <select value={editForm.category} onChange={(e) => setEditForm({...editForm, category: e.target.value})} style={{ width: '100%', padding: '0.6rem', border: '1px solid #ccc', borderRadius: '6px' }}>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select>
                          </div>
                          <div style={{ display: 'flex', gap: '8px', marginTop: '0.5rem' }}>
                            <button onClick={saveChanges} className="btn btn-primary" style={{backgroundColor: '#16a34a', border:'none', flex: 1, padding:'0.5rem'}}>Save</button>
                            <button onClick={() => setEditingId(null)} className="btn btn-outline" style={{background:'white', flex: 1, padding:'0.5rem'}}>Cancel</button>
                          </div>
                        </div>
                      ) : (
                        // --- VIEW MODE ---
                        <div style={{ 
                          display: 'flex', 
                          flexDirection: viewMode === 'grid' ? 'column' : 'row', 
                          flexWrap: 'wrap', 
                          gap: '1rem', 
                          alignItems: viewMode === 'grid' ? 'flex-start' : 'center', 
                          justifyContent: 'space-between' 
                        }}>
                          
                          <div style={{ flex: '1 1 auto', overflow: 'hidden', minWidth: '0' }}>
                            <div style={{ fontWeight: '600', color: '#1f2937', fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {file.file_name}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                              <span style={{fontWeight:'600', color:'#4b5563'}}>{file.category}</span>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '6px', flexShrink: 0, width: viewMode === 'grid' ? '100%' : 'auto' }}>
                            <button onClick={() => startEditing(file)} className="btn" style={{ backgroundColor: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', padding: '0.3rem 0.7rem', fontSize: '0.8rem', borderRadius: '6px', flex: viewMode==='grid'?1:0 }}>Edit</button>
                            <button onClick={() => handleDelete(file.id, file.file_url)} disabled={deleting === file.id} className="btn" style={{ backgroundColor: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca', padding: '0.3rem 0.7rem', fontSize: '0.8rem', borderRadius: '6px', flex: viewMode==='grid'?1:0 }}>{deleting === file.id ? '...' : 'Delete'}</button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </main>
  )
}
