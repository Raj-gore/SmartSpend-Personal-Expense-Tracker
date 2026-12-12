
import api from '../api/axiosConfig'

export const getDashboardSummary = async () => {
  const response = await api.get('/dashboard/summary')
  return response.data
}

export const getMonthlyReport = async (year) => {
  const response = await api.get('/dashboard/monthly', {
    params: { year }
  })
  return response.data
}
