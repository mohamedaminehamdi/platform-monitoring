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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
              <CardHeader className="px-6 py-4">
                <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Configure Your Workload
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Enter your resource requirements to get a detailed cost estimate
                </p>
              </CardHeader>
              <CardContent className="px-6 py-4">
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="gpuCount">GPU Count</Label>
                      <Input
                        id="gpuCount"
                        type="number"
                        value={customUsage.gpuCount}
                        onChange={(e) => handleCustomUsageChange('gpuCount', e.target.value)}
                        min="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gpuHours">GPU Hours</Label>
                      <Input
                        id="gpuHours"
                        type="number"
                        value={customUsage.gpuHours}
                        onChange={(e) => handleCustomUsageChange('gpuHours', e.target.value)}
                        min="0"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cpuHours">CPU Hours</Label>
                      <Input
                        id="cpuHours"
                        type="number"
                        value={customUsage.cpuHours}
                        onChange={(e) => handleCustomUsageChange('cpuHours', e.target.value)}
                        min="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="memoryGB">Memory (GB)</Label>
                      <Input
                        id="memoryGB"
                        type="number"
                        value={customUsage.memoryGB}
                        onChange={(e) => handleCustomUsageChange('memoryGB', e.target.value)}
                        min="0"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="storageGB">Storage (GB)</Label>
                      <Input
                        id="storageGB"
                        type="number"
                        value={customUsage.storageGB}
                        onChange={(e) => handleCustomUsageChange('storageGB', e.target.value)}
                        min="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="networkGB">Network (GB)</Label>
                      <Input
                        id="networkGB"
                        type="number"
                        value={customUsage.networkGB}
                        onChange={(e) => handleCustomUsageChange('networkGB', e.target.value)}
                        min="0"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration (hours)</Label>
                      <Input
                        id="duration"
                        type="number"
                        value={customUsage.duration}
                        onChange={(e) => handleCustomUsageChange('duration', e.target.value)}
                        min="1"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tokensProcessed">Tokens Processed</Label>
                      <Input
                        id="tokensProcessed"
                        type="number"
                        value={customUsage.tokensProcessed}
                        onChange={(e) => handleCustomUsageChange('tokensProcessed', e.target.value)}
                        min="0"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cost Result */}
            <CostEstimationCard
              title="Your Custom Estimate"
              usage={customUsage}
              showComparison={true}
            />
          </div>
        </div>

        {/* Token Cost Calculator */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-purple-600" />
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              Token Cost Calculator
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Token Input */}
            <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
              <CardHeader className="px-6 py-4">
                <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Token Pricing
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Compare token costs across different AI models
                </p>
              </CardHeader>
              <CardContent className="px-6 py-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="modelType">Model Type</Label>
                    <Select 
                      value={tokenCalculation.modelType} 
                      onValueChange={(value: any) => setTokenCalculation(prev => ({ ...prev, modelType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gpt4-turbo">GPT-4 Turbo</SelectItem>
                        <SelectItem value="claude3-opus">Claude-3 Opus</SelectItem>
                        <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
                        <SelectItem value="llama2-70b">LLaMA-2 70B</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tokens">Number of Tokens</Label>
                    <Input
                      id="tokens"
                      type="number"
                      value={tokenCalculation.tokens}
                      onChange={(e) => setTokenCalculation(prev => ({ 
                        ...prev, 
                        tokens: parseInt(e.target.value) || 0 
                      }))}
                      min="1"
                      placeholder="100000"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Token Cost Result */}
            <TokenCostCard
              modelType={tokenCalculation.modelType}
              tokens={tokenCalculation.tokens}
            />
          </div>
        </div>

        {/* ROI Calculator */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              ROI Calculator
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* ROI Input */}
            <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
              <CardHeader className="px-6 py-4">
                <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Current Costs
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Calculate your return on investment for switching to DecentAI
                </p>
              </CardHeader>
              <CardContent className="px-6 py-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentCost">Current Monthly AI Cost</Label>
                    <Input
                      id="currentCost"
                      type="number"
                      value={roiCalculation.currentMonthlyCost}
                      onChange={(e) => setROICalculation(prev => ({ 
                        ...prev, 
                        currentMonthlyCost: parseFloat(e.target.value) || 0 
                      }))}
                      min="0"
                      placeholder="5000"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="implementationCost">Implementation Cost (Optional)</Label>
                    <Input
                      id="implementationCost"
                      type="number"
                      value={roiCalculation.implementationCost}
                      onChange={(e) => setROICalculation(prev => ({ 
                        ...prev, 
                        implementationCost: parseFloat(e.target.value) || 0 
                      }))}
                      min="0"
                      placeholder="10000"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* ROI Results */}
            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
              <CardHeader className="px-6 py-4">
                <CardTitle className="text-lg font-semibold text-green-800 dark:text-green-200">
                  ROI Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-4">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-800 dark:text-green-200">
                      {roi.roi === Infinity ? '∞' : `${roi.roi.toFixed(0)}%`}
                    </div>
                    <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                      Annual ROI
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
                      <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                        Monthly Savings
                      </p>
                      <p className="text-lg font-bold text-green-800 dark:text-green-200">
                        {formatCurrency(roi.monthlySavings)}
                      </p>
                    </div>
                    <div className="text-center p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
                      <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                        Annual Savings
                      </p>
                      <p className="text-lg font-bold text-green-800 dark:text-green-200">
                        {formatCurrency(roi.annualSavings)}
                      </p>
                    </div>
                  </div>

                  {roi.paybackPeriod > 0 && (
                    <div className="text-center p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
                      <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                        Payback Period
                      </p>
                      <p className="text-lg font-bold text-green-800 dark:text-green-200">
                        {roi.paybackPeriod.toFixed(1)} months
                      </p>
                    </div>
                  )}

                  <p className="text-sm text-green-700 dark:text-green-300 text-center">
                    {roi.explanation}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Cost Optimization Tips */}
        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900 border-yellow-200 dark:border-yellow-800">
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 flex items-center space-x-2">
              <Lightbulb className="h-5 w-5" />
              <span>Cost Optimization Tips</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-yellow-800 dark:text-yellow-200">
                  Resource Optimization
                </h4>
                <ul className="space-y-2 text-sm text-yellow-700 dark:text-yellow-300">
                  <li>• Right-size GPU instances based on actual usage</li>
                  <li>• Use auto-scaling to handle variable workloads</li>
                  <li>• Implement request batching for better throughput</li>
                  <li>• Monitor and optimize memory usage patterns</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium text-yellow-800 dark:text-yellow-200">
                  Cost Management
                </h4>
                <ul className="space-y-2 text-sm text-yellow-700 dark:text-yellow-300">
                  <li>• Set up cost alerts and budgets</li>
                  <li>• Use spot instances for non-critical workloads</li>
                  <li>• Implement caching to reduce API calls</li>
                  <li>• Regular cost reviews and optimization</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
