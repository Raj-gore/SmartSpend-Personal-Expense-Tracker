
import { useEffect, useState } from 'react'
import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory
} from '../services/categoryService'

function Categories() {
  const [categories, setCategories] = useState([])

  const [formData, setFormData] = useState({
    name: '',
    type: 'EXPENSE'
  })

  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchCategories = async () => {
    try {
      const data = await getCategories()
      setCategories(data)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load categories.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'EXPENSE'
    })
    setEditingId(null)
  }

  const handleEdit = (category) => {
    setEditingId(category.id)

    setFormData({
      name: category.name,
      type: category.type
    })

    setError('')
    setSuccess('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const categoryData = {
        name: formData.name.trim(),
        type: formData.type
      }

      if (editingId !== null) {
        await updateCategory(editingId, categoryData)
        setSuccess('Category updated successfully.')
      } else {
        await addCategory(categoryData)
        setSuccess('Category added successfully.')
      }

      resetForm()
      await fetchCategories()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to save category.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this category?'
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    try {
      await deleteCategory(id)

      if (editingId === id) {
        resetForm()
      }

      setSuccess('Category deleted successfully.')
      await fetchCategories()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete category.'
      )
    }
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Categories</h1>
        <p>Organize your income and expenses.</p>
      </div>

      <form className="expense-form" onSubmit={handleSubmit}>
        <h2>
          {editingId !== null ? 'Edit Category' : 'Add New Category'}
        </h2>

        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}

        <div className="form-grid">
          <div className="form-group">
            <label>Category Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Food, Travel, Salary"
              maxLength={50}
              required
            />
          </div>

          <div className="form-group">
            <label>Category Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving
              ? 'Saving...'
              : editingId !== null
                ? 'Update Category'
                : 'Add Category'}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="delete-button"
              onClick={resetForm}
              disabled={saving}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <section className="expense-table-section">
        <h2>All Categories</h2>

        {loading && <p>Loading categories...</p>}

        {!loading && categories.length === 0 && (
          <p>No categories found. Add your first category!</p>
        )}

        {!loading && categories.length > 0 && (
          <div className="table-wrapper">
            <table className="expense-table">
              <thead>
                <tr>
                  <th>Category Name</th>
                  <th>Type</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.name}</td>
                    <td>{category.type}</td>
                    <td>
                    <button
                        type="button"
                        className="edit-button"
                        onClick={() => handleEdit(category)}
                        >
                        Edit
                    </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(category.id)}
                      >
                        Delete
                      </button>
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

export default Categories
