
import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import './App.css'

// Pages
import Login from './pages/Login'
import Register from './pages/Register'
import Expenses from './pages/Expenses'
import Income from './pages/Income'
import Categories from './pages/Categories'
import Reports from './pages/Reports'

// Components
import ProtectedRoute from './components/ProtectedRoute'
import SummaryCard from './components/SummaryCard'
import Sidebar from './components/Sidebar'
import DashboardHeader from './components/DashboardHeader'
import RecentTransactions from './components/RecentTransactions'

// Services
import { getDashboardSummary } from './services/dashboardService'

// Dashboard
function Dashboard() {
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSummary = async () => {
      setLoading(true)
      setError('')

      try {
        const data = await getDashboardSummary()
        setSummary(data)
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load dashboard data. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchSummary()

    const handleFocus = () => {
      fetchSummary()
    }

    window.addEventListener('focus', handleFocus)

    return () => {
      window.removeEventListener('focus', handleFocus)
    }
  }, [])

  const formatCurrency = (amount) => {
    return `₹${Number(amount ?? 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`
  }

  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <DashboardHeader />

        {error && <p className="error-message">{error}</p>}

        <section className="summary">
          <SummaryCard
            title="Total Income"
            amount={
              loading ? 'Loading...' : formatCurrency(summary.totalIncome)
            }
          />

          <SummaryCard
            title="Total Expenses"
            amount={
              loading ? 'Loading...' : formatCurrency(summary.totalExpenses)
            }
          />

          <SummaryCard
            title="Available Balance"
            amount={
              loading ? 'Loading...' : formatCurrency(summary.balance)
            }
          />
        </section>

        <section className="summary">
          <SummaryCard
            title="Monthly Income"
            amount={
              loading ? 'Loading...' : formatCurrency(summary.monthlyIncome)
            }
          />

          <SummaryCard
            title="Monthly Expenses"
            amount={
              loading ? 'Loading...' : formatCurrency(summary.monthlyExpenses)
            }
          />
        </section>

        <RecentTransactions />
      </main>
    </div>
  )
}

// Expenses Page
function ExpensesPage() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Expenses />
      </main>
    </div>
  )
}

// Income Page
function IncomePage() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Income />
      </main>
    </div>
  )
}

// Categories Page
function CategoriesPage() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Categories />
      </main>
    </div>
  )
}

// Reports Page
function ReportsPage() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Reports />
      </main>
    </div>
  )
}

// Main App
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/expenses"
        element={
          <ProtectedRoute>
            <ExpensesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/income"
        element={
          <ProtectedRoute>
            <IncomePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/categories"
        element={
          <ProtectedRoute>
            <CategoriesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <ReportsPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
