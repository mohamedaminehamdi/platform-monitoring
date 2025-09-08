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

