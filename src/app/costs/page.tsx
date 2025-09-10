"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'
import { DollarSign, Zap, Clock, TrendingDown, Activity } from "lucide-react"
import { CostEstimationCard } from "@/components/cost-estimation-card"

// Sample data for cost comparison
const costComparisonData = [
  { model: 'GPT-4 Turbo', ourCost: 0.012, openaiCost: 0.03 },
  { model: 'GPT-4', ourCost: 0.018, openaiCost: 0.06 },
  { model: 'Claude-3 Opus', ourCost: 0.015, openaiCost: 0.075 },
  { model: 'Claude-3 Sonnet', ourCost: 0.008, openaiCost: 0.015 },
  { model: 'Gemini Pro', ourCost: 0.005, openaiCost: 0.0125 },
]

export default function CostsPage() {
  const costMetrics = [
    {
      title: "Estimated Cost Range",
      value: "$2,847 - $3,200",
      subtitle: "Monthly projection",
      icon: DollarSign,
    },
    {
      title: "Cost/Token (Our Model)",
      value: "$0.0085",
      subtitle: "Per 1K tokens",
      icon: TrendingDown,
    },
    {
      title: "Cost/Token (OpenAI)",
      value: "$0.0300",
      subtitle: "Per 1K tokens",
      icon: DollarSign,
    },
    {
      title: "Energy Consumption",
      value: "1,247 kWh",
      subtitle: "This month",
      icon: Zap,
    },
    {
      title: "Instance Usage Time",
      value: "672 hrs",
      subtitle: "Active compute hours",
      icon: Clock,
    },
  ]

  return (
    <DashboardLayout 
      title="Cost Metrics" 
      breadcrumbs={[{ label: "Analytics", href: "/analytics" }, { label: "Costs" }]}
    >
      <div className="space-y-8">
        {/* Cost Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {costMetrics.map((metric) => (
            <Card 
              key={metric.title} 
              className="relative bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden"
            >
              <CardContent className="px-8 py-10">
                {/* Icon in top-right corner */}
                <div className="absolute top-6 right-6">
                  <metric.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                
                {/* Centered content */}
                <div className="text-center space-y-3">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    {metric.title}
                  </p>
                  <p className="text-4xl font-bold text-neutral-900 dark:text-neutral-100">
                    {metric.value}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {metric.subtitle}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cost Comparison Section */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
              Cost Comparison
            </h2>
            <p className="text-muted-foreground">
              Our platform vs industry standard pricing per 1K tokens
            </p>
          </div>

          <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl">
            <CardContent className="px-8 py-8">
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={costComparisonData} 
                    layout="horizontal"
                    margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
                  >
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke="#f3f4f6" 
                      className="dark:stroke-neutral-800"
                    />
                    <XAxis 
                      type="number"
                      stroke="#9ca3af"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `$${value}`}
                    />
                    <YAxis 
                      type="category"
                      dataKey="model" 
                      stroke="#9ca3af"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      width={70}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid #e5e7eb',
                        borderRadius: '12px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        fontSize: '14px',
                      }}
                      formatter={(value: any, name: string) => [
                        `$${value.toFixed(4)}`, 
                        name === 'ourCost' ? 'Our Cost' : 'OpenAI Cost'
                      ]}
                      labelFormatter={(label) => `${label}`}
                    />
                    <Bar 
                      dataKey="ourCost" 
                      fill="#7e1b6f"
                      radius={[0, 6, 6, 0]}
                      name="ourCost"
                    />
                    <Bar 
                      dataKey="openaiCost" 
                      fill="#9ca3af"
                      radius={[0, 6, 6, 0]}
                      name="openaiCost"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              {/* Legend */}
              <div className="flex justify-center items-center space-x-8 mt-6">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded-sm bg-[#7e1b6f]"></div>
                  <span className="text-sm text-muted-foreground">Our Platform</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded-sm bg-[#9ca3af]"></div>
                  <span className="text-sm text-muted-foreground">Industry Standard</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cost Savings Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800 rounded-xl">
            <CardContent className="px-6 py-8 text-center">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-green-500 dark:bg-green-600 mx-auto flex items-center justify-center">
                  <TrendingDown className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-800 dark:text-green-200">
                    71.7%
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    Average cost savings
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800 rounded-xl">
            <CardContent className="px-6 py-8 text-center">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-blue-500 dark:bg-blue-600 mx-auto flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-800 dark:text-blue-200">
                    $47,230
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Total saved this year
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800 rounded-xl">
            <CardContent className="px-6 py-8 text-center">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-purple-500 dark:bg-purple-600 mx-auto flex items-center justify-center">
                  <Activity className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-800 dark:text-purple-200">
                    98.2%
                  </p>
                  <p className="text-sm text-purple-700 dark:text-purple-300">
                    Cost efficiency score
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Cost Breakdown */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl">
          <CardContent className="px-8 py-8">
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Monthly Cost Breakdown
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Detailed analysis of operational expenses
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                    Compute Costs
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">GPU Instances</span>
                      <span className="text-sm font-medium">$1,847</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">CPU Processing</span>
                      <span className="text-sm font-medium">$423</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">Memory Usage</span>
                      <span className="text-sm font-medium">$287</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Subtotal</span>
                        <span className="text-sm font-semibold">$2,557</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                    Infrastructure
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">Storage</span>
                      <span className="text-sm font-medium">$156</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">Network Transfer</span>
                      <span className="text-sm font-medium">$89</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">Monitoring</span>
                      <span className="text-sm font-medium">$45</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Subtotal</span>
                        <span className="text-sm font-semibold">$290</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                    Total Monthly Cost
                  </span>
                  <span className="text-2xl font-bold text-[#7e1b6f]">
                    $2,847
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Cost Estimation Example */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
            Live Cost Estimation
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CostEstimationCard
              title="Current Production Workload"
              usage={{
                gpuCount: 2,
                gpuHours: 24,
                cpuHours: 48,
                memoryGB: 128,
                storageGB: 500,
                networkGB: 100,
                duration: 24,
                requests: 50000,
                tokensProcessed: 2500000
              }}
            />
            <CostEstimationCard
              title="High-Scale Enterprise"
              usage={{
                gpuCount: 8,
                gpuHours: 192,
                cpuHours: 384,
                memoryGB: 512,
                storageGB: 2000,
                networkGB: 1000,
                duration: 24,
                requests: 500000,
                tokensProcessed: 25000000
              }}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
