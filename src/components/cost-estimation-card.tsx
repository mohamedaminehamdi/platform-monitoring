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

