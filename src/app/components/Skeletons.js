export function SubjectSkeleton() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="skeleton" style={{ height: '80px', borderRadius: '12px' }}></div>
      ))}
    </div>
  )
}

export function FileSkeleton() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
      {[1, 2, 3, 4].map((i) => (
        <div key={i} style={{ height: '180px', borderRadius: '12px', background: 'white', border: '1px solid #eee' }}>
          <div className="skeleton" style={{ height: '60%', width: '100%', borderRadius: '12px 12px 0 0' }}></div>
          <div style={{ padding: '1rem' }}>
            <div className="skeleton" style={{ height: '15px', width: '80%', marginBottom: '8px' }}></div>
            <div className="skeleton" style={{ height: '10px', width: '40%' }}></div>
          </div>
        </div>
      ))}
    </div>
  )
}
```

**Step 3: Use it in `src/app/admin/manage/page.js` (Example)**

Instead of `if (loading) return <p>Loading...</p>`, you import and use the skeleton.

* **Import:** `import { FileSkeleton } from '../../components/Skeletons'`
* **Usage:**
    ```javascript
    // Inside the return...
    {loading ? <FileSkeleton /> : (
       // ... your existing list code ...
    )}
