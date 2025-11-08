const users = new Map()

export function getUsers() {
  return users
}

export function addUser(email: string, user: any) {
  users.set(email, user)
}

export function getUser(email: string) {
  return users.get(email)
}

export function userExists(email: string) {
  return users.has(email)
}
