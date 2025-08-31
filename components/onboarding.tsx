"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { ArrowLeft, ArrowRight } from "lucide-react"

export default function OnboardingClient() {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    university: "",
    department: "",
    level: "",
    areaOfInterest: "",
    goals: "",
    experience: "",
  })

  const totalSteps = 4

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.fullName.trim() && formData.university.trim() && formData.department.trim()
      case 2:
        return formData.level && formData.areaOfInterest.trim()
      case 3:
        return formData.goals.trim()
      case 4:
        return formData.experience
      default:
        return false
    }
  }

  const saveStep = async (final = false) => {
    await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        onboardingData: formData,
        onboardingCompleted: final,
      }),
    })
  }

  const nextStep = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 800))

    if (step < totalSteps) {
      await saveStep()
      setStep(step + 1)
    } else {
      await saveStep(true)
      window.location.href = "/dashboard"
    }

    setIsLoading(false)
  }

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-purple-600 to-purple-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/onboarding-hero.png')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          <div className="max-w-md text-center space-y-6">
            <h2 className="text-3xl font-bold">Welcome to Your Journey</h2>
            <p className="text-lg text-blue-100">
              Let's set up your profile to create a personalized experience tailored just for you.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-blue-200">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span>Secure & Private</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 lg:w-1/2 bg-gray-50 flex flex-col">
        <div className="flex-1 p-8 lg:p-12">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              {step > 1 && (
                <button
                  onClick={prevStep}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  disabled={isLoading}
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
              )}
              <div className="text-sm text-gray-500 font-medium">
                {step}/{totalSteps}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Form Content */}
          <div className="max-w-lg">
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">Let's get started! 👋</h1>
                  <p className="text-lg text-gray-600">Tell us a bit about yourself to personalize your experience.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <Input
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">University / Institution</label>
                    <Input
                      placeholder="Your university or institution"
                      value={formData.university}
                      onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                      className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Course / Department</label>
                    <Input
                      placeholder="Your course or department"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Academic Background */}
            {step === 2 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">Academic Background 🎓</h1>
                  <p className="text-lg text-gray-600">Help us understand your educational journey.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Level of Study</label>
                    <Select onValueChange={(val) => setFormData({ ...formData, level: val })}>
                      <SelectTrigger className="h-12 text-base border-gray-300">
                        <SelectValue placeholder="Select your level of study" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Undergraduate">Undergraduate</SelectItem>
                        <SelectItem value="Masters">Masters</SelectItem>
                        <SelectItem value="PhD">PhD</SelectItem>
                        <SelectItem value="Postdoc">Postdoc</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Area of Interest</label>
                    <Input
                      placeholder="e.g. AI, IoT, FinTech, Biotechnology"
                      value={formData.areaOfInterest}
                      onChange={(e) => setFormData({ ...formData, areaOfInterest: e.target.value })}
                      className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Goals & Interests */}
            {step === 3 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">Your Goals 🎯</h1>
                  <p className="text-lg text-gray-600">What drives your passion and ambitions?</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">What are your main goals?</label>
                  <textarea
                    placeholder="Tell us about your academic or career goals..."
                    value={formData.goals}
                    onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                    className="w-full h-32 px-4 py-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Experience Level */}
            {step === 4 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">Almost Done! ✨</h1>
                  <p className="text-lg text-gray-600">Help us personalize your experience level.</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                  <Select onValueChange={(val) => setFormData({ ...formData, experience: val })}>
                    <SelectTrigger className="h-12 text-base border-gray-300">
                      <SelectValue placeholder="Select your experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner - Just getting started</SelectItem>
                      <SelectItem value="Intermediate">Intermediate - Some experience</SelectItem>
                      <SelectItem value="Advanced">Advanced - Highly experienced</SelectItem>
                      <SelectItem value="Expert">Expert - Industry professional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800">
                    🎉 Perfect! We'll use this information to create a personalized experience just for you.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="border-t bg-white p-8 lg:p-12">
          <div className="max-w-lg flex items-center justify-between">
            <button
              className="text-gray-500 hover:text-gray-700 transition-colors text-sm font-medium"
              disabled={isLoading}
            >
              Skip
            </button>

            <Button
              onClick={nextStep}
              disabled={isLoading || !isStepValid()}
              className="h-12 px-8 bg-purple-600 hover:bg-purple-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <span>{step === totalSteps ? "Complete Setup" : "Next"}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </Button>
          </div>

          <div className="max-w-lg mt-4">
            <p className="text-xs text-gray-500 text-center">
              Need some help? <button className="text-blue-600 hover:underline">Click here</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
