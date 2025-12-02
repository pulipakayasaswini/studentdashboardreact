import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'


const StudentsContext = createContext(null)


export function StudentsProvider({ children }){
const [students, setStudents] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(()=>{
setLoading(true)
fetch('https://jsonplaceholder.typicode.com/users')
.then(res=>{ if(!res.ok) throw new Error('Failed to fetch'); return res.json() })
.then(data=>{
const mapped = data.map(u=>({ id:String(u.id), name:u.name, email:u.email, course:'Computer Science' }))
setStudents(mapped)
setLoading(false)
}).catch(err=>{ setError(err.message||'Unknown error'); setLoading(false) })
},[])


const addStudent = useCallback(student => setStudents(prev=>[{...student, id:Date.now().toString()}, ...prev]), [])
const getStudentById = useCallback(id => students.find(s=>s.id===id), [students])


return (
<StudentsContext.Provider value={{ students, loading, error, addStudent, getStudentById }}>
{children}
</StudentsContext.Provider>
)
}


export const useStudentsContext = () => {
const ctx = useContext(StudentsContext)
if(!ctx) throw new Error('useStudentsContext must be used within StudentsProvider')
return ctx
}