"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CostEstimationCard, TokenCostCard } from "@/components/cost-estimation-card"
import { getScenarioCosts, calculateROI, formatCurrency } from "@/utils/costCalculator"
import { 
  Calculator, 
  Zap, 
  TrendingUp,
  Lightbulb,
  Target
} from "lucide-react"

export default function CostCalculatorPage() {
  const [customUsage, setCustomUsage] = useState({
    gpuCount: 2,
    gpuHours: 24,
    cpuHours: 48,
    memoryGB: 64,
    storageGB: 200,
    networkGB: 50,
    duration: 24,
    requests: 10000,
    tokensProcessed: 500000
  })

  const [tokenCalculation, setTokenCalculation] = useState({
    modelType: 'gpt4-turbo' as const,
    tokens: 100000
  })

  const [roiCalculation, setROICalculation] = useState({
    currentMonthlyCost: 5000,
    implementationCost: 10000
  })

  const scenarios = getScenarioCosts()
  
  // Calculate DecentAI cost for ROI
  const decentAIMonthlyCost = roiCalculation.currentMonthlyCost * 0.28 // Assuming 72% savings
  const roi = calculateROI(
    roiCalculation.currentMonthlyCost,
    decentAIMonthlyCost,
    roiCalculation.implementationCost
  )

  const handleCustomUsageChange = (field: string, value: string) => {
    setCustomUsage(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }))
  }

  return (
    <DashboardLayout 
      title="Cost Calculator" 
      breadcrumbs={[{ label: "Tools" }, { label: "Cost Calculator" }]}
    >
      <div className="space-y-8">
        {/* Overview */}
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
          <CardContent className="px-8 py-8">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-blue-500 flex items-center justify-center">
                <Calculator className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  DecentAI Cost Calculator
                </h2>
                <p className="text-blue-700 dark:text-blue-300 mt-2">
                  Calculate and compare costs for AI workloads. Get detailed breakdowns, 
                  token pricing, and ROI analysis for switching to DecentAI.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Predefined Scenarios */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-purple-600" />
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              Common Scenarios
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {scenarios.map((scenario, index) => (
              <CostEstimationCard
                key={index}
                title={scenario.name}
                usage={scenario.usage}
                className="h-full"
              />
            ))}
          </div>
        </div>

        {/* Custom Calculator */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              Custom Cost Calculator
            </h2>
          </div>

