"use client"

import { useState, useEffect } from 'react'
import { supabase } from '../../../lib/supabase'
import Link from 'next/link'

const CATEGORIES = ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5", "Textbooks", "Lab Manuals", "Previous Papers"]

export default function AdminUpload() {
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)
  
  const [selectedSubject, setSelectedSubject] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0])
  const [selectedFiles, setSelectedFiles] = useState([]) // Changed to array for multiple files
  
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function fetchSubjects() {
      const { data } = await supabase.from('subjects').select('id, name').order('name')
      if (data) {
        setSubjects(data)
        if (data.length > 0) setSelectedSubject(data[0].id)
      }
      setLoading(false)
    }
    fetchSubjects()
  }, [])

  const sanitize = (name) => name.replace(/[^a-z0-9]/gi, '_').toLowerCase()

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 5) {
      alert("You can only upload up to 5 files at a time.")
      // Reset input
      e.target.value = ""
      setSelectedFiles([])
    } else {
      setSelectedFiles(files)
    }
  }

  const handleUpload = async (e) => {
    e.preventDefault()
    if (selectedFiles.length === 0 || !selectedSubject) {
      setMessage('Please select a subject and at least one file.')
      return
    }

    setUploading(true)
    setMessage('Starting upload...')

    try {
      const subjectName = subjects.find(s => s.id == selectedSubject)?.name || 'unknown'
      let successCount = 0

      // Loop through all selected files
      for (const file of selectedFiles) {
        const fileExt = file.name.split('.').pop()
        const storageName = `${sanitize(file.name.split('.')[0])}_${Date.now()}.${fileExt}`
        const storagePath = `${sanitize(subjectName)}/${sanitize(selectedCategory)}/${storageName}`

        // 1. Upload to Storage
        const { error: uploadError } = await supabase.storage
          .from('resources')
          .upload(storagePath, file)

        if (uploadError) throw uploadError

        // 2. Get URL
        const { data: urlData } = supabase.storage
          .from('resources')
          .getPublicUrl(storagePath)

        // 3. Save to DB
        const { error: dbError } = await supabase
          .from('resources')
          .insert({
            file_name: file.name,
            file_url: urlData.publicUrl,
            file_type: fileExt,
            subject_id: selectedSubject,
            category: selectedCategory
          })

        if (dbError) throw dbError
        successCount++
      }

      setMessage(`✅ Success! Uploaded ${successCount} files.`)
      setSelectedFiles([])
      document.getElementById('file-upload').value = ''

    } catch (error) {
      setMessage(`❌ Error: ${error.message}`)
    } finally {
      setUploading(false)
    }
  }

  if (loading) return <div className="container" style={{paddingTop:'3rem'}}>Loading...</div>

  return (
    <main className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#003366', marginBottom: '0.5rem' }}>
            Bulk Upload
          </h1>
          <p style={{ color: '#6b7280' }}>Add up to 5 files at once to a folder.</p>
        </div>
        <Link href="/admin" className="btn btn-outline">Back to Dashboard</Link>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', padding: '2.5rem', borderRadius: '16px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
        
        <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151' }}>Select Subject</label>
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '1rem', outline: 'none' }}
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151' }}>Category (Folder)</label>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '1rem', outline: 'none' }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151' }}>
              Choose Files (Max 5)
            </label>
            <input
              id="file-upload"
              type="file"
              multiple // <--- Enables multiple selection
              accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.png"
              onChange={handleFileChange}
              style={{ width: '100%', padding: '0.8rem', background: '#f9fafb', border: '1px solid #d1d5db', borderRadius: '8px' }}
            />
            {selectedFiles.length > 0 && (
              <p style={{fontSize: '0.85rem', color: '#003366', marginTop: '0.5rem'}}>
                Selected: {selectedFiles.length} files
              </p>
            )}
          </div>
          
          <button 
            type="submit" 
            disabled={uploading}
            className="btn"
            style={{ 
              marginTop: '1rem', width: '100%', padding: '1rem', fontSize: '1rem', fontWeight: '700',
              backgroundColor: '#003366', color: 'white', opacity: uploading ? 0.7 : 1,
              cursor: uploading ? 'not-allowed' : 'pointer'
            }}
          >
            {uploading ? 'Uploading...' : 'Upload All'}
          </button>
          
          {message && (
            <div style={{ 
              padding: '1rem', borderRadius: '8px', marginTop: '1rem', textAlign: 'center', fontWeight: '500',
              backgroundColor: message.includes('Error') ? '#fef2f2' : '#f0fdf4',
              color: message.includes('Error') ? '#dc2626' : '#16a34a',
              border: `1px solid ${message.includes('Error') ? '#fecaca' : '#bbf7d0'}`
            }}>
              {message}
            </div>
          )}
        </form>
      </div>
    </main>
  )
}
