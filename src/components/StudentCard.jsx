import React from 'react'


const StudentCard = React.memo(function StudentCard({ student, onView }){
return (
<article className="card">
<div className="card-head">
<div className="avatar">{student.name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}</div>
<div>
<h3 className="card-title">{student.name}</h3>
<p className="muted">{student.email}</p>
</div>
</div>
<div className="card-body">
<div className="chip">{student.course}</div>
</div>
<div className="card-footer">
<button onClick={()=>onView(student.id)} className="btn btn-primary">View Details</button>
</div>
</article>
)
})


export default StudentCard