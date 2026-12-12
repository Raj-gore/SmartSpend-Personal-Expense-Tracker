
import api from '../api/axiosConfig'

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData)
  return response.data
}

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials)

  const token = response.data.accessToken

  localStorage.setItem('token', token)

  return response.data
}

export const logoutUser = () => {
  localStorage.removeItem('token')
}
