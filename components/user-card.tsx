"use client"

import type { User } from "@/types/user"
import { useUserStore } from "@/store/user-store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Mail, UserIcon, Crown, Shield, UserIcon as UserIconLucide } from "lucide-react"
import { useState } from "react"

interface UserCardProps {
  user: User
  onEdit: () => void
  index: number
}

export function UserCard({ user, onEdit, index }: UserCardProps) {
  const { deleteUser } = useUserStore()
  const [isDeleting, setIsDeleting] = useState(false)

  // Handle user deletion with confirmation
  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to remove ${user.name} from the team? 🥺`)) {
      setIsDeleting(true)
      // Simulate async operation
      setTimeout(() => {
        deleteUser(user.id)
        setIsDeleting(false)
      }, 500)
    }
  }

  // Get role styling and icon
  const getRoleConfig = (role: string) => {
    switch (role) {
      case "admin":
        return {
          color: "bg-gradient-to-r from-red-500 to-pink-500 text-white border-0",
          icon: Crown,
          label: "👑 Admin",
        }
      case "manager":
        return {
          color: "bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0",
          icon: Shield,
          label: "🛡️ Manager",
        }
      case "user":
        return {
          color: "bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0",
          icon: UserIconLucide,
          label: "👤 User",
        }
      default:
        return {
          color: "bg-gray-100 text-gray-800 border-gray-200",
          icon: UserIconLucide,
          label: "User",
        }
    }
  }

  const roleConfig = getRoleConfig(user.role)
  const RoleIcon = roleConfig.icon

  // Generate gradient based on index for variety
  const gradients = [
    "from-purple-500 to-pink-500",
    "from-blue-500 to-indigo-500",
    "from-green-500 to-emerald-500",
    "from-orange-500 to-red-500",
    "from-teal-500 to-cyan-500",
  ]
  const avatarGradient = gradients[index % gradients.length]

  return (
    <div className="m-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/50 hover:scale-[1.02] group">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-5">
            {/* Enhanced User Avatar */}
            <div className="relative">
              <div
                className={`bg-gradient-to-br ${avatarGradient} p-4 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300`}
              >
                <UserIcon className="h-8 w-8 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-lg">
                <RoleIcon className="h-4 w-4 text-gray-600" />
              </div>
            </div>

            {/* User Information */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-xl font-bold text-gray-900 truncate group-hover:text-purple-600 transition-colors">
                  {user.name}
                </h3>
                <Badge className={`${roleConfig.color} font-semibold px-3 py-1 rounded-full shadow-md`}>
                  {roleConfig.label}
                </Badge>
              </div>

              <div className="flex items-center text-gray-600 mb-2">
                <div className="bg-purple-100 p-2 rounded-lg mr-3">
                  <Mail className="h-4 w-4 text-purple-600" />
                </div>
                <span className="text-sm font-medium truncate">{user.email}</span>
              </div>

              <div className="flex items-center text-xs text-gray-500">
                <span className="bg-gray-100 px-3 py-1 rounded-full">
                  ✨ Joined{" "}
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={onEdit}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 hover:from-purple-600 hover:to-pink-600 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white border-0 hover:from-red-600 hover:to-pink-600 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {isDeleting ? "Removing..." : "Remove"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
