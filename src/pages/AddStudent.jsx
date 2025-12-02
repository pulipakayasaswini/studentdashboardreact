import React, { useState, useCallback } from 'react'
import useStudents from '../hooks/useStudents'

export default function AddStudent() {
  const { addStudent } = useStudents()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = useCallback((e) => {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !course.trim()) {
      setError('All fields are required')
      return
    }

    addStudent({ name, email, course })
    setName('')
    setEmail('')
    setCourse('')
    setError('')
  }, [name, email, course, addStudent])

  return (
    <div className="page">
      <h2>Add Student</h2>
      <form className="card form" onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}

        <label>Name</label>
        <input type="text"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <label>Email</label>
        <input type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <label>Course</label>
        <input type="text"
          value={course}
          onChange={e => setCourse(e.target.value)}
        />

        <button type="submit" className="btn">Add Student</button>
      </form>
    </div>
  )
}
