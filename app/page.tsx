
// Main page code - written by me for the challenge
// Author: Eng. [Your Name Here]
// If you have any feedback or suggestions, let me know! 😊
"use client"

import { useState } from "react"
import { UserList } from "@/components/user-list"
import { UserForm } from "@/components/user-form"
import { SearchAndFilter } from "@/components/search-and-filter"
import { useUserStore } from "@/store/user-store"
import { Button } from "@/components/ui/button"
import { Plus, Users, Sparkles } from "lucide-react"

export default function HomePage() {
  // State variables - for showing the form or editing a user
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState<string | null>(null)
  // Get user data from the store
  const { users, searchTerm, roleFilter } = useUserStore()

  // Filter users based on search or role
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  // Function to add a new user
  const handleAddUser = () => {
    setEditingUser(null)
    setShowForm(true)
  }

  // Function to edit user data
  const handleEditUser = (userId: string) => {
    setEditingUser(userId)
    setShowForm(true)
  }

  // Function to close the form
  const handleCloseForm = () => {
    setShowForm(false)
    setEditingUser(null)
  }

  // Main page layout - tried to make it neat and stylish
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 relative">
      {/* Animated background for a nice look */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-indigo-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header - challenge name and details */}
      <div className="relative bg-white/90 backdrop-blur-lg shadow-2xl border-b border-purple-100 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-indigo-600 p-4 rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2">
                  <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight">
                  UPREPS Challenge
                </h1>
                <p className="text-gray-700 font-medium text-lg">User Management System - Technical Assessment</p>
              </div>
            </div>
            <Button
              onClick={handleAddUser}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 rounded-2xl px-8 py-4 text-lg font-semibold flex items-center gap-2"
            >
              <Plus className="h-6 w-6" />
              Add New Member
            </Button>
          </div>
        </div>
      </div>

      {/* Main content - search, stats, and user list */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
          {/* Sidebar - search and filter */}
          <div className="xl:col-span-1">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-purple-100 p-10 sticky top-10 transition-shadow duration-300 hover:shadow-3xl">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl mx-auto mb-5 flex items-center justify-center shadow-lg">
                  <Sparkles className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Search & Filter</h2>
                <p className="text-gray-600 text-base mt-2">Find your team members</p>
              </div>

              <SearchAndFilter />

              {/* Team statistics */}
              <div className="mt-10 pt-8 border-t border-purple-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Team Stats</h3>
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg transition-transform duration-300 hover:scale-105">
                    <div className="text-center">
                      <div className="text-3xl font-extrabold">{users.length}</div>
                      <div className="text-base opacity-90">Total Members</div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-6 text-white shadow-lg transition-transform duration-300 hover:scale-105">
                    <div className="text-center">
                      <div className="text-3xl font-extrabold">{filteredUsers.length}</div>
                      <div className="text-base opacity-90">Filtered Results</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Area for user list or form */}
          <div className="xl:col-span-4">
            {showForm ? (
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-3xl border border-purple-100 overflow-hidden transition-shadow duration-300 hover:shadow-4xl">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-10 text-white">
                  <h2 className="text-3xl font-extrabold">{editingUser ? "✨ Edit Team Member" : "🚀 Add New Member"}</h2>
                  <p className="opacity-90 mt-3 text-lg">
                    {editingUser ? "Update member information below" : "Fill in the details to add a new team member"}
                  </p>
                </div>
                <div className="p-10">
                  <UserForm userId={editingUser} onClose={handleCloseForm} />
                </div>
              </div>
            ) : (
              <div className="transition-shadow duration-300 hover:shadow-3xl">
                <UserList users={filteredUsers} onEditUser={handleEditUser} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
