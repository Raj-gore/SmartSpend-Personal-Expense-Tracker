
import { NavLink, useNavigate } from 'react-router-dom'
import { logoutUser } from '../services/authService'

function Sidebar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <h2>SmartSpend</h2>

      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/expenses">Expenses</NavLink>
        <NavLink to="/income">Income</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/reports">Reports</NavLink>
      </nav>

      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  )
}

export default Sidebar
