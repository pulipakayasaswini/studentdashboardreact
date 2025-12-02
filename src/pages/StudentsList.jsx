import React, { useMemo, useState, useCallback } from 'react'
import useStudents from '../hooks/useStudents'
import StudentCard from '../components/StudentCard'
import StudentCardClass from '../components/StudentCardClass'
import { useNavigate } from 'react-router-dom'

export default function StudentsList() {
  const { students = [], loading, error } = useStudents()   
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const onView = useCallback(id => navigate(`/students/${id}`), [navigate])

  const filtered = useMemo(() => {
    if (!Array.isArray(students)) return []  
    const term = q.trim().toLowerCase()
    if (!term) return students
    return students.filter(
      s =>
        s.name?.toLowerCase().includes(term) ||   
        s.email?.toLowerCase().includes(term)
    )
  }, [students, q])

  if (loading) return <div className="p-6">Loading students...</div>
  if (error) return <div className="p-6 error">Error: {error}</div>

  return (
    <section className="page students-list">
      <div className="toolbar">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search by name or email"
          className="input"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty">No students found.</div>
      ) : (
        <div className="grid">
          {filtered.map((s, idx) =>
            idx === 0 ? (
              <StudentCardClass key={s.id} student={s} onView={onView} />
            ) : (
              <StudentCard key={s.id} student={s} onView={onView} />
            )
          )}
        </div>
      )}
    </section>
  )
}
