"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  calculateCost, 
  calculateTokenCost, 
  formatCurrency, 
  type UsageMetrics, 
  type CostBreakdown 
} from "@/utils/costCalculator"
import { 
  Calculator, 
  TrendingDown, 
  TrendingUp, 
  DollarSign,
  Zap,
  Server,
  HardDrive,
  Wifi
} from "lucide-react"

interface CostEstimationCardProps {
  title?: string
  usage: UsageMetrics
  showComparison?: boolean
  className?: string
}

export function CostEstimationCard({ 
  title = "Cost Estimation", 
  usage, 
  showComparison = true,
  className = ""
}: CostEstimationCardProps) {
  const costBreakdown = calculateCost(usage)

  const getComponentIcon = (component: string) => {
    switch (component.toLowerCase()) {
      case 'gpu': return <Zap className="h-4 w-4 text-purple-500" />
      case 'cpu': return <Server className="h-4 w-4 text-blue-500" />
      case 'storage': return <HardDrive className="h-4 w-4 text-green-500" />
      case 'network': return <Wifi className="h-4 w-4 text-orange-500" />
      default: return <DollarSign className="h-4 w-4 text-neutral-500" />
    }
  }

  return (
    <Card className={`bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl card-hover ${className}`}>
      <CardHeader className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
        <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 flex items-center space-x-2">
          <Calculator className="h-5 w-5 text-blue-600" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 py-6">
        <div className="space-y-6">
          {/* Main Cost Display */}
          <div className="text-center space-y-2">
            <div className="text-responsive-4xl font-bold text-neutral-900 dark:text-neutral-100">
              {formatCurrency(costBreakdown.total)}
            </div>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {costBreakdown.explanation}
            </p>
          </div>

          {/* Cost Breakdown */}
          {costBreakdown.breakdown.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Cost Breakdown
              </h4>
              <div className="space-y-2">
                {costBreakdown.breakdown.map((item, index) => {
                  const component = item.split(' ')[0].toLowerCase()
                  return (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                      {getComponentIcon(component)}
                      <span className="text-sm text-neutral-700 dark:text-neutral-300 flex-1">
                        {item}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* OpenAI Comparison */}
          {showComparison && costBreakdown.comparison && (
            <div className="space-y-3 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-green-800 dark:text-green-200">
                  vs. Industry Standard
                </h4>
                <Badge variant="outline" className="text-green-700 border-green-300 bg-green-100 dark:text-green-300 dark:border-green-600 dark:bg-green-900/50">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  {costBreakdown.comparison.savingsPercentage.toFixed(1)}% savings
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-green-700 dark:text-green-300 font-medium">
                    DecentAI Cost
                  </p>
                  <p className="text-lg font-bold text-green-800 dark:text-green-200">
                    {formatCurrency(costBreakdown.total)}
                  </p>
                </div>
                <div>
                  <p className="text-green-700 dark:text-green-300 font-medium">
                    Industry Standard
                  </p>
                  <p className="text-lg font-bold text-green-800 dark:text-green-200">
                    {formatCurrency(costBreakdown.comparison.openAICost)}
                  </p>
                </div>
              </div>
              
              <div className="pt-2 border-t border-green-200 dark:border-green-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-700 dark:text-green-300">
                    Total Savings
                  </span>
                  <span className="text-lg font-bold text-green-800 dark:text-green-200">
                    {formatCurrency(costBreakdown.comparison.savings)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Resource Summary */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {costBreakdown.gpuCost > 0 && (
              <div className="text-center p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
                <Zap className="h-5 w-5 text-purple-600 dark:text-purple-400 mx-auto mb-1" />
                <p className="text-xs text-purple-700 dark:text-purple-300 font-medium">GPU</p>
                <p className="text-sm font-bold text-purple-800 dark:text-purple-200">
                  {formatCurrency(costBreakdown.gpuCost)}
                </p>
              </div>
            )}
            
            {costBreakdown.cpuCost > 0 && (
              <div className="text-center p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                <Server className="h-5 w-5 text-blue-600 dark:text-blue-400 mx-auto mb-1" />
                <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">CPU</p>
                <p className="text-sm font-bold text-blue-800 dark:text-blue-200">
                  {formatCurrency(costBreakdown.cpuCost)}
                </p>
              </div>
            )}
            
            {costBreakdown.storageCost > 0 && (
              <div className="text-center p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                <HardDrive className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto mb-1" />
                <p className="text-xs text-green-700 dark:text-green-300 font-medium">Storage</p>
                <p className="text-sm font-bold text-green-800 dark:text-green-200">
                  {formatCurrency(costBreakdown.storageCost)}
                </p>
              </div>
            )}
            
            {costBreakdown.networkCost > 0 && (
              <div className="text-center p-3 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
                <Wifi className="h-5 w-5 text-orange-600 dark:text-orange-400 mx-auto mb-1" />
                <p className="text-xs text-orange-700 dark:text-orange-300 font-medium">Network</p>
                <p className="text-sm font-bold text-orange-800 dark:text-orange-200">
                  {formatCurrency(costBreakdown.networkCost)}
                </p>
              </div>
            )}
            
            {costBreakdown.memoryCost > 0 && (
              <div className="text-center p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg">
                <Server className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mx-auto mb-1" />
                <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium">Memory</p>
                <p className="text-sm font-bold text-indigo-800 dark:text-indigo-200">
                  {formatCurrency(costBreakdown.memoryCost)}
                </p>
              </div>
            )}
            
            {costBreakdown.infrastructureCost > 0 && (
              <div className="text-center p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                <DollarSign className="h-5 w-5 text-neutral-600 dark:text-neutral-400 mx-auto mb-1" />
                <p className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">Infrastructure</p>
                <p className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
                  {formatCurrency(costBreakdown.infrastructureCost)}
                </p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface TokenCostCardProps {
  modelType: 'gpt4-turbo' | 'claude3-opus' | 'gemini-pro' | 'llama2-70b'
  tokens: number
  title?: string
  className?: string
}

export function TokenCostCard({ 
  modelType, 
  tokens, 
  title,
  className = ""
}: TokenCostCardProps) {
  const decentAICost = calculateTokenCost(modelType, tokens, true)
  const competitorCost = calculateTokenCost(modelType, tokens, false)
  
  const savings = competitorCost.cost - decentAICost.cost
  const savingsPercentage = (savings / competitorCost.cost) * 100

  return (
    <Card className={`bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl card-hover ${className}`}>
      <CardHeader className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
        <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 flex items-center space-x-2">
          <Zap className="h-5 w-5 text-purple-600" />
          <span>{title || `${modelType.toUpperCase()} Token Cost`}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 py-6">
        <div className="space-y-6">
          {/* Main Cost Display */}
          <div className="text-center space-y-2">
            <div className="text-responsive-4xl font-bold text-neutral-900 dark:text-neutral-100">
              {formatCurrency(decentAICost.cost, 4)}
            </div>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {decentAICost.explanation}
            </p>
          </div>

          {/* Comparison */}
          <div className="space-y-3 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-green-800 dark:text-green-200">
                Cost Comparison
              </h4>
              <Badge variant="outline" className="text-green-700 border-green-300 bg-green-100 dark:text-green-300 dark:border-green-600 dark:bg-green-900/50">
                <TrendingDown className="h-3 w-3 mr-1" />
                {savingsPercentage.toFixed(1)}% savings
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-green-700 dark:text-green-300 font-medium">
                  DecentAI
                </p>
                <p className="text-lg font-bold text-green-800 dark:text-green-200">
                  {formatCurrency(decentAICost.cost, 4)}
                </p>
              </div>
              <div>
                <p className="text-green-700 dark:text-green-300 font-medium">
                  Industry Standard
                </p>
                <p className="text-lg font-bold text-green-800 dark:text-green-200">
                  {formatCurrency(competitorCost.cost, 4)}
                </p>
              </div>
            </div>
            
            <div className="pt-2 border-t border-green-200 dark:border-green-700">
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-700 dark:text-green-300">
                  You Save
                </span>
                <span className="text-lg font-bold text-green-800 dark:text-green-200">
                  {formatCurrency(savings, 4)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
