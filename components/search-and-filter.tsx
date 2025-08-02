"use client"

import { useUserStore } from "@/store/user-store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter } from "lucide-react"

export function SearchAndFilter() {
  const { searchTerm, roleFilter, setSearchTerm, setRoleFilter } = useUserStore()

  return (
    <div className="space-y-6">
      {/* UPREPS Stats Label */}
      <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">UPREPS Stats</h3>

      {/* Search Input */}
      <div className="space-y-3">
        <Label htmlFor="search" className="text-sm font-semibold text-gray-700 flex items-center">
          <Search className="h-4 w-4 mr-2 text-purple-500" />
          Search Members
        </Label>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-purple-400" />
          <Input
            id="search"
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 h-12 rounded-2xl border-2 border-purple-200 focus:border-purple-500 bg-white/80 backdrop-blur-sm transition-all duration-300"
          />
        </div>
      </div>

      {/* Role Filter */}
      <div className="space-y-3">
        <Label htmlFor="role-filter" className="text-sm font-semibold text-gray-700 flex items-center">
          <Filter className="h-4 w-4 mr-2 text-purple-500" />
          Filter by Role
        </Label>
        <div className="relative">
          <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-purple-400 z-10" />
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="pl-12 h-12 rounded-2xl border-2 border-purple-200 focus:border-purple-500 bg-white/80 backdrop-blur-sm transition-all duration-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-2 border-purple-200">
              <SelectItem value="all" className="py-3 rounded-xl">
                ✨ All Roles
              </SelectItem>
              <SelectItem value="admin" className="py-3 rounded-xl">
                👑 Admin
              </SelectItem>
              <SelectItem value="manager" className="py-3 rounded-xl">
                🛡️ Manager
              </SelectItem>
              <SelectItem value="user" className="py-3 rounded-xl">
                👤 User
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
