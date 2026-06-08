interface User {
  email: string
  password: string
  token: string
}

const users: User[] = [
  { email: 'admin@example.com', password: 'admin123', token: 'admin-token-123' },
  { email: 'client@example.com', password: 'client123', token: 'client-token-456' },
]

export async function loginRequest(email: string, password: string): Promise<{ accessToken: string }> {
  await new Promise((r) => setTimeout(r, 800))

  const user = users.find((u) => u.email === email && u.password === password)
  if (!user) {
    throw new Error('Invalid email or password')
  }

  return { accessToken: user.token }
}
