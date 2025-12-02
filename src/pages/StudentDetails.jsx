import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useStudents from '../hooks/useStudents'


export default function StudentDetails(){
const { id } = useParams()
const navigate = useNavigate()
const { getStudentById } = useStudents()
const student = getStudentById(id)


if (!student) return (
<div className="p-6">
<div className="card">
<h3>Student not found</h3>
<div className="card-footer">
<button onClick={()=>navigate('/students')} className="btn">Back to list</button>
</div>
</div>
</div>
)


return (
<section className="page student-details">
<div className="card">
<div className="card-head">
<div className="avatar large">{student.name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}</div>
<div>
<h2>{student.name}</h2>
<p className="muted">{student.email}</p>
<p className="chip">{student.course}</p>
</div>
</div>
<div className="card-body">
<p className="muted">More info can go here — this demo uses mock data.</p>
</div>
<div className="card-footer">
<button onClick={()=>navigate('/students')} className="btn">Back to list</button>
</div>
</div>
</section>
)
}