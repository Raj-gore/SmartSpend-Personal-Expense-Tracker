
import api from '../api/axiosConfig'

// Get all expenses
export const getExpenses = async () => {
  const response = await api.get('/expenses')
  return response.data
}

// Add expense
export const addExpense = async (expenseData) => {
  const response = await api.post('/expenses', expenseData)
  return response.data
}

// Update expense
export const updateExpense = async (id, expenseData) => {
  const response = await api.put(`/expenses/${id}`, expenseData)
  return response.data
}

// Delete expense
export const deleteExpense = async (id) => {
  await api.delete(`/expenses/${id}`)
}

// Get expense totals grouped by category
export const getExpenseCategorySummary = async () => {
  const response = await api.get('/expenses/category-summary')
  return response.data
}

// Get daily expense totals within a date range
export const getDailyExpenseSummary = async (startDate, endDate) => {
  const response = await api.get('/expenses/daily-summary', {
    params: {
      startDate,
      endDate
    }
  })

  return response.data
}
