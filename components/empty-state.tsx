"use client"

import { Users, Plus, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmptyState() {
  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50">
      <div className="text-center py-16 px-8">
        <div className="relative mx-auto w-32 h-32 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center w-full h-full shadow-2xl">
            <Users className="h-16 w-16 text-white" />
          </div>
          <div className="absolute -top-2 -right-2">
            <Sparkles className="h-8 w-8 text-yellow-400 animate-pulse" />
          </div>
        </div>

        <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
          No UPREPS Members Found
        </h3>
        <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto leading-relaxed">
          No members match your search criteria. Try adjusting your filters or add your first UPREPS team member! ✨
        </p>
        <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl px-8 py-4 text-lg">
          <Plus className="h-6 w-6 mr-3" />
          Add First UPREPS Member
        </Button>
      </div>
    </div>
  )
}
