
import { useEffect, useState } from 'react'
import { getExpenses } from '../services/expenseService'
import { getIncomes } from '../services/incomeService'

function RecentTransactions() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const [expenses, incomes] = await Promise.all([
          getExpenses(),
          getIncomes()
        ])

        const combinedTransactions = [
          ...expenses.map((expense) => ({
            id: `expense-${expense.id}`,
            description: expense.description,
            category: expense.category,
            amount: expense.amount,
            date: expense.expenseDate,
            type: 'Expense'
          })),

          ...incomes.map((income) => ({
            id: `income-${income.id}`,
            description: income.description,
            category: income.category,
            amount: income.amount,
            date: income.incomeDate,
            type: 'Income'
          }))
        ]

        combinedTransactions.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        )

        setTransactions(combinedTransactions.slice(0, 5))
      } catch (err) {
        console.error('Transactions API error:', err)
        setError('Unable to load recent transactions.')
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()
  }, [])

  const formatCurrency = (amount) => {
    return `₹${Number(amount).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`
  }

  return (
    <section className="transactions">
      <h2>Recent Transactions</h2>

      {loading && <p>Loading transactions...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && transactions.length === 0 && (
        <p>No transactions found. Add your first transaction!</p>
      )}

      {!loading && !error && transactions.length > 0 && (
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <div className="transaction-item" key={transaction.id}>
              <div className="transaction-details">
                <h3>{transaction.description}</h3>
                <p>
                  {transaction.category} • {transaction.date}
                </p>
              </div>

              <div
                className={`transaction-amount ${
                  transaction.type === 'Income' ? 'income' : 'expense'
                }`}
              >
                <span>
                  {transaction.type === 'Income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </span>
                <small>{transaction.type}</small>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default RecentTransactions
