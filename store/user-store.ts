import { create } from "zustand"
import type { User } from "@/types/user"

interface UserStore {
  users: User[]
  searchTerm: string
  roleFilter: "all" | "admin" | "manager" | "user"

  // Actions
  addUser: (userData: Omit<User, "id" | "createdAt">) => void
  updateUser: (id: string, userData: Partial<Omit<User, "id" | "createdAt">>) => void
  deleteUser: (id: string) => void
  setSearchTerm: (term: string) => void
  setRoleFilter: (filter: "all" | "admin" | "manager" | "user") => void
}

// Mock data for initial state
const initialUsers: User[] = [
  {
    id: "1",
    name: "Arwa Hassan",
    email: "arwa.hassan@company.com",
    role: "admin",
    createdAt: new Date("2024-01-15").toISOString(),
  },
  {
    id: "2",
    name: "Emam Mohamed",
    email: "emam.mohamed@company.com",
    role: "manager",
    createdAt: new Date("2024-01-20").toISOString(),
  },
  {
    id: "3",
    name: "Ali Mahmoud",
    email: "ali.mahmoud@company.com",
    role: "user",
    createdAt: new Date("2024-02-01").toISOString(),
  },
  {
    id: "4",
    name: "Ahmed Khaled",
    email: "ahmed.khaled@company.com",
    role: "user",
    createdAt: new Date("2024-02-05").toISOString(),
  },
  {
    id: "5",
    name: "Mustafa Ali",
    email: "mustafa.ali@company.com",
    role: "manager",
    createdAt: new Date("2024-02-10").toISOString(),
  },
]

export const useUserStore = create<UserStore>((set) => ({
  users: initialUsers,
  searchTerm: "",
  roleFilter: "all",

  // Add a new user to the store
  addUser: (userData) =>
    set((state) => ({
      users: [
        ...state.users,
        {
          ...userData,
          id: Date.now().toString(), // Simple ID generation for demo
          createdAt: new Date().toISOString(),
        },
      ],
    })),

  // Update an existing user
  updateUser: (id, userData) =>
    set((state) => ({
      users: state.users.map((user) => (user.id === id ? { ...user, ...userData } : user)),
    })),

  // Delete a user from the store
  deleteUser: (id) =>
    set((state) => ({
      users: state.users.filter((user) => user.id !== id),
    })),

  // Update search term for filtering
  setSearchTerm: (term) => set({ searchTerm: term }),

  // Update role filter
  setRoleFilter: (filter) => set({ roleFilter: filter }),
}))
