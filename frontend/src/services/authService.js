
import api from '../api/axiosConfig'

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData)
  return response.data
}

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials)

  const userData = response.data

  localStorage.setItem('token', userData.accessToken)

  localStorage.setItem(
    'user',
    JSON.stringify({
      userId: userData.userId,
      name: userData.name,
      email: userData.email
    })
  )

  return userData
}

export const logoutUser = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export const getCurrentUser = () => {
  const user = localStorage.getItem('user')

  return user ? JSON.parse(user) : null
}
