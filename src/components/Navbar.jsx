import React from 'react'
import { Link, useLocation } from 'react-router-dom'


export default function Navbar(){
const loc = useLocation()
return (
<header className="nav-root">
<div className="nav-inner">
<div className="brand">Student Dashboard</div>
<nav className="nav-links">
<Link className={loc.pathname === '/' ? 'active' : ''} to="/">Home</Link>
<Link className={loc.pathname.startsWith('/students') ? 'active' : ''} to="/students">Students</Link>
<Link className={loc.pathname === '/add' ? 'active' : ''} to="/add">Add Student</Link>
</nav>
</div>
</header>
)
}