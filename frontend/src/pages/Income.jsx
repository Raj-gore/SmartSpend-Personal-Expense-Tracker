
import { useEffect, useState } from 'react'
import {
  getIncomes,
  addIncome,
  updateIncome,
  deleteIncome
} from '../services/incomeService'

function Income() {
  const [incomes, setIncomes] = useState([])
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: '',
    incomeDate: new Date().toISOString().split('T')[0]
  })

  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchIncomes = async () => {
    try {
      const data = await getIncomes()
      setIncomes(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load income.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchIncomes()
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
      incomeDate: new Date().toISOString().split('T')[0]
    })
    setEditingId(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const incomeData = {
        ...formData,
        amount: Number(formData.amount)
      }

      if (editingId) {
        await updateIncome(editingId, incomeData)
        setSuccess('Income updated successfully.')
      } else {
        await addIncome(incomeData)
        setSuccess('Income added successfully.')
      }

      resetForm()
      await fetchIncomes()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save income.')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (income) => {
    setEditingId(income.id)
    setFormData({
      amount: income.amount,
      description: income.description,
      category: income.category,
      incomeDate: income.incomeDate
    })
    setError('')
    setSuccess('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this income?'
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    try {
      await deleteIncome(id)
      setSuccess('Income deleted successfully.')

      if (editingId === id) {
        resetForm()
      }

      await fetchIncomes()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete income.')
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
        <h1>Income</h1>
        <p>Manage and track your income sources.</p>
      </div>

      <form className="expense-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Income' : 'Add New Income'}</h2>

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
              placeholder="e.g. Monthly Salary"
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
              placeholder="e.g. Salary"
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="incomeDate"
              value={formData.incomeDate}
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
                ? 'Update Income'
                : 'Add Income'}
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
        <h2>All Income</h2>

        {loading && <p>Loading income...</p>}

        {!loading && incomes.length === 0 && (
          <p>No income found. Add your first income!</p>
        )}

        {!loading && incomes.length > 0 && (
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
                {incomes.map((income) => (
                  <tr key={income.id}>
                    <td>{income.description}</td>
                    <td>{income.category}</td>
                    <td>{income.incomeDate}</td>
                    <td>{formatCurrency(income.amount)}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="edit-button"
                          onClick={() => handleEdit(income)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() => handleDelete(income.id)}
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

export default Income
