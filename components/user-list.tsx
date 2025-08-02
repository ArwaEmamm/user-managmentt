
// User list component - written by me for the challenge
// Author: Eng. [Your Name Here]
// Feel free to reach out if you have any feedback! 😊
"use client"

import type { User } from "@/types/user"
import { UserCard } from "@/components/user-card"
import { EmptyState } from "@/components/empty-state"
import { Users, Star } from "lucide-react"

// Props for the UserList component
interface UserListProps {
  users: User[]
  onEditUser: (userId: string) => void
}

// Main UserList function
export function UserList({ users, onEditUser }: UserListProps) {
  // If there are no users, show the empty state
  if (users.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="space-y-6">
      {/* Card with team info and user cards */}
      <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
        {/* Header with team name and stats */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-2xl">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">UPREPS Team Members</h2>
                <p className="text-white/90 mt-1">
                  {users.length} registered {users.length === 1 ? "member" : "members"} ✨
                </p>
              </div>
            </div>
            {/* Fun stars for a friendly touch */}
            <div className="flex items-center space-x-2">
              <Star className="h-6 w-6 text-yellow-300 fill-current" />
              <Star className="h-6 w-6 text-yellow-300 fill-current" />
              <Star className="h-6 w-6 text-yellow-300 fill-current" />
            </div>
          </div>
        </div>

        {/* List of user cards */}
        <div className="p-2">
          {users.map((user, index) => (
            <UserCard key={user.id} user={user} onEdit={() => onEditUser(user.id)} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}
