"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useUserStore } from "@/store/user-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Save, X, AlertCircle, Sparkles } from "lucide-react"

interface UserFormProps {
  userId?: string | null
  onClose: () => void
}

interface FormData {
  name: string
  email: string
  role: "admin" | "manager" | "user"
}

interface FormErrors {
  name?: string
  email?: string
  role?: string
}

export function UserForm({ userId, onClose }: UserFormProps) {
  const { users, addUser, updateUser } = useUserStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  // Initialize form data
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    role: "user",
  })

  // Load existing user data for editing
  useEffect(() => {
    if (userId) {
      const user = users.find((u) => u.id === userId)
      if (user) {
        setFormData({
          name: user.name,
          email: user.email,
          role: user.role,
        })
      }
    }
  }, [userId, users])

  // Form validation logic
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters"
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    } else {
      // Check for duplicate email (excluding current user when editing)
      const existingUser = users.find((u) => u.email.toLowerCase() === formData.email.toLowerCase() && u.id !== userId)
      if (existingUser) {
        newErrors.email = "This email is already registered"
      }
    }

    // Role validation
    if (!formData.role) {
      newErrors.role = "Please select a role"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate API call delay
    setTimeout(() => {
      if (userId) {
        // Update existing user
        updateUser(userId, formData)
      } else {
        // Create new user
        addUser(formData)
      }

      setIsSubmitting(false)
      onClose()
    }, 800)
  }

  // Handle input changes
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const editingUser = !!userId

  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardContent className="p-0">
        <h2 className="text-2xl font-bold">{editingUser ? "✨ Edit UPREPS Member" : "🚀 Add New UPREPS Member"}</h2>
        <p className="opacity-90 mt-2">
          {editingUser ? "Update member information for UPREPS team" : "Add a new member to the UPREPS team"}
        </p>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name Field */}
          <div className="space-y-3">
            <Label htmlFor="name" className="text-lg font-semibold text-gray-800 flex items-center">
              <Sparkles className="h-5 w-5 mr-2 text-purple-500" />
              Full Name *
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter full name"
              className={`h-14 text-lg rounded-2xl border-2 bg-white/80 backdrop-blur-sm ${
                errors.name ? "border-red-300 focus:border-red-500" : "border-purple-200 focus:border-purple-500"
              } transition-all duration-300`}
            />
            {errors.name && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-xl">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">{errors.name}</span>
              </div>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-3">
            <Label htmlFor="email" className="text-lg font-semibold text-gray-800 flex items-center">
              <Sparkles className="h-5 w-5 mr-2 text-purple-500" />
              Email Address *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter email address"
              className={`h-14 text-lg rounded-2xl border-2 bg-white/80 backdrop-blur-sm ${
                errors.email ? "border-red-300 focus:border-red-500" : "border-purple-200 focus:border-purple-500"
              } transition-all duration-300`}
            />
            {errors.email && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-xl">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">{errors.email}</span>
              </div>
            )}
          </div>

          {/* Role Field */}
          <div className="space-y-3">
            <Label htmlFor="role" className="text-lg font-semibold text-gray-800 flex items-center">
              <Sparkles className="h-5 w-5 mr-2 text-purple-500" />
              Role *
            </Label>
            <Select
              value={formData.role}
              onValueChange={(value: "admin" | "manager" | "user") => handleInputChange("role", value)}
            >
              <SelectTrigger
                className={`h-14 text-lg rounded-2xl border-2 bg-white/80 backdrop-blur-sm ${
                  errors.role ? "border-red-300 focus:border-red-500" : "border-purple-200 focus:border-purple-500"
                } transition-all duration-300`}
              >
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-2 border-purple-200">
                <SelectItem value="user" className="text-lg py-3 rounded-xl">
                  👤 User - Basic access
                </SelectItem>
                <SelectItem value="manager" className="text-lg py-3 rounded-xl">
                  🛡️ Manager - Team management
                </SelectItem>
                <SelectItem value="admin" className="text-lg py-3 rounded-xl">
                  👑 Admin - Full system access
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.role && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-xl">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">{errors.role}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4 pt-8">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="h-14 px-8 text-lg rounded-2xl border-2 border-gray-300 hover:border-gray-400 bg-white/80 backdrop-blur-sm transition-all duration-300"
            >
              <X className="h-5 w-5 mr-2" />
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-14 px-8 text-lg rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Save className="h-5 w-5 mr-2" />
              {isSubmitting ? "Saving..." : userId ? "Update Member" : "Add Member"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
