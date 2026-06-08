import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const TOKEN_KEY = 'app_token'

interface User {
  name: string
  email: string
  role: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

const tokens: Record<string, User> = {
  'admin-token-123': { name: 'Admin User', email: 'admin@example.com', role: 'admin' },
  'client-token-456': { name: 'Client User', email: 'client@example.com', role: 'client' },
}

function loadSession(): AuthState {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token && tokens[token]) {
    return { user: tokens[token], token, isAuthenticated: true }
  }
  return { user: null, token: null, isAuthenticated: false }
}

const initialState: AuthState = loadSession()

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginWithToken: (state, action: PayloadAction<string>) => {
      const token = action.payload
      const user = tokens[token]
      if (user) {
        localStorage.setItem(TOKEN_KEY, token)
        state.user = user
        state.token = token
        state.isAuthenticated = true
      }
    },
    logout: (state) => {
      localStorage.removeItem(TOKEN_KEY)
      state.user = null
      state.token = null
      state.isAuthenticated = false
    },
  },
})

export { tokens }
export const { loginWithToken, logout } = authSlice.actions
export default authSlice.reducer
