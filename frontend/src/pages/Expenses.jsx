
import { useEffect, useState } from 'react'
import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense
} from '../services/expenseService'

function Expenses() {
  const [expenses, setExpenses] = useState([])
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: '',
    expenseDate: new Date().toISOString().split('T')[0]
  })

  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchExpenses = async () => {
    try {
      const data = await getExpenses()
      setExpenses(data)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load expenses.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchExpenses()
  }, [])

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }

  const resetForm = () => {
    setFormData({
      amount: '',
      description: '',
      category: '',
      expenseDate: new Date().toISOString().split('T')[0]
    })
    setEditingId(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const expenseData = {
        ...formData,
        amount: Number(formData.amount)
      }

      if (editingId) {
        await updateExpense(editingId, expenseData)
        setSuccess('Expense updated successfully.')
      } else {
        await addExpense(expenseData)
        setSuccess('Expense added successfully.')
      }

      resetForm()
      await fetchExpenses()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to save expense.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (expense) => {
    setEditingId(expense.id)
    setFormData({
      amount: expense.amount,
      description: expense.description,
      category: expense.category,
      expenseDate: expense.expenseDate
    })
    setError('')
    setSuccess('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this expense?'
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    try {
      await deleteExpense(id)
      setSuccess('Expense deleted successfully.')

      if (editingId === id) {
        resetForm()
      }

      await fetchExpenses()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete expense.'
      )
    }
  }

  const formatCurrency = (amount) => {
    return `₹${Number(amount).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Expenses</h1>
        <p>Manage and track your daily expenses.</p>
      </div>

      <form className="expense-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Expense' : 'Add New Expense'}</h2>

        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}

        <div className="form-grid">
          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="e.g. Grocery shopping"
              maxLength={255}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Food"
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="expenseDate"
              value={formData.expenseDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving
              ? 'Saving...'
              : editingId
                ? 'Update Expense'
                : 'Add Expense'}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-button"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <section className="expense-table-section">
        <h2>All Expenses</h2>

        {loading && <p>Loading expenses...</p>}

        {!loading && expenses.length === 0 && (
          <p>No expenses found. Add your first expense!</p>
        )}

        {!loading && expenses.length > 0 && (
          <div className="table-wrapper">
            <table className="expense-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {expenses.map((expense) => (
                  <tr key={expense.id}>
                    <td>{expense.description}</td>
                    <td>{expense.category}</td>
                    <td>{expense.expenseDate}</td>
                    <td>{formatCurrency(expense.amount)}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="edit-button"
                          onClick={() => handleEdit(expense)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() => handleDelete(expense.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default Expenses
