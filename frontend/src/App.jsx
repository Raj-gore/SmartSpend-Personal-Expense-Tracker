
import './App.css'
import SummaryCard from './components/SummaryCard'
import Sidebar from './components/Sidebar'
import DashboardHeader from './components/DashboardHeader'
import RecentTransactions from './components/RecentTransactions'

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <DashboardHeader />
        <section className="summary">
          <SummaryCard title="Total Income" amount="₹0.00" />
          <SummaryCard title="Total Expenses" amount="₹0.00" />
          <SummaryCard title="Available Balance" amount="₹0.00" />
        </section>
        <RecentTransactions />
      </main>
    </div>
  )
}

export default App
