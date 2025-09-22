"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'
import { Activity, Clock, AlertTriangle, Cpu, Server } from "lucide-react"

// Sample data for charts
const latencyData = [
  { time: '00:00', latency: 245 },
  { time: '04:00', latency: 189 },
  { time: '08:00', latency: 267 },
  { time: '12:00', latency: 198 },
  { time: '16:00', latency: 234 },
  { time: '20:00', latency: 156 },
  { time: '24:00', latency: 223 },
]

const modelRequestData = [
  { model: 'GPT-4', requests: 45600 },
  { model: 'Claude-3', requests: 38200 },
  { model: 'Gemini', requests: 29800 },
  { model: 'LLaMA-2', requests: 22400 },
  { model: 'PaLM', requests: 18900 },
]

export default function PerformancePage() {
  const performanceMetrics = [
    {
      title: "Total Requests",
      value: "2,847,392",
      subtitle: "Last 24 hours",
      change: "+12.5%",
      changeType: "positive" as const,
      icon: Activity,
    },
    {
      title: "Average Latency",
      value: "234ms",
      subtitle: "Response time",
      change: "-15ms",
      changeType: "positive" as const,
      icon: Clock,
    },
    {
      title: "Error Rate",
      value: "0.23%",
      subtitle: "Failed requests",
      change: "-0.05%",
      changeType: "positive" as const,
      icon: AlertTriangle,
    },
    {
      title: "Resource Utilization",
      value: "67%",
      subtitle: "CPU/GPU average",
      change: "+3%",
      changeType: "neutral" as const,
      icon: Cpu,
    },
    {
      title: "Uptime",
      value: "99.98%",
      subtitle: "Last 30 days",
      change: "+0.02%",
      changeType: "positive" as const,
      icon: Server,
    },
  ]

  return (
    <DashboardLayout 
      title="Performance Metrics" 
      breadcrumbs={[{ label: "Analytics", href: "/analytics" }, { label: "Performance" }]}
    >
      <div className="space-y-6">
        {/* Performance Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {performanceMetrics.slice(0, 4).map((metric) => (
            <Card 
              key={metric.title} 
              className="relative overflow-hidden bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-950 dark:to-neutral-900 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg"
            >
              <CardContent className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {metric.title}
                    </p>
                    <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mt-2">
                      {metric.value}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {metric.subtitle}
                    </p>
                    <p className={`text-sm mt-2 ${
                      metric.changeType === "positive" 
                        ? "text-green-600 dark:text-green-400" 
                        : metric.changeType === "negative"
                        ? "text-red-600 dark:text-red-400"
                        : "text-neutral-600 dark:text-neutral-400"
                    }`}>
                      {metric.change} from yesterday
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 flex items-center justify-center">
                    <metric.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Uptime Card - Full Width */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <Card className="relative overflow-hidden bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-950 dark:to-neutral-900 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
            <CardContent className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    {performanceMetrics[4].title}
                  </p>
                  <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mt-2">
                    {performanceMetrics[4].value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {performanceMetrics[4].subtitle}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                    {performanceMetrics[4].change} from last month
                  </p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 flex items-center justify-center">
                  <Server className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Latency Trends Line Chart */}
          <Card className="px-6 py-4 bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-950 dark:to-neutral-900 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Latency Trends
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Average response time over the last 24 hours
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={latencyData}>
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke="#e5e7eb" 
                      className="dark:stroke-neutral-700"
                    />
                    <XAxis 
                      dataKey="time" 
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `${value}ms`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--background)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        color: 'var(--foreground)'
                      }}
                      labelFormatter={(label) => `Time: ${label}`}
                      formatter={(value: any) => [`${value}ms`, 'Latency']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="latency" 
                      stroke="#7e1b6f" 
                      strokeWidth={3}
                      dot={{ fill: '#7e1b6f', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: '#7e1b6f', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Request Counts Bar Chart */}
          <Card className="px-6 py-4 bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-950 dark:to-neutral-900 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Requests per Model
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Request distribution across AI models (last 24h)
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={modelRequestData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke="#e5e7eb" 
                      className="dark:stroke-neutral-700"
                    />
                    <XAxis 
                      dataKey="model" 
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--background)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        color: 'var(--foreground)'
                      }}
                      formatter={(value: any) => [value.toLocaleString(), 'Requests']}
                    />
                    <Bar 
                      dataKey="requests" 
                      fill="#7e1b6f"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Performance Insights */}
        <Card className="px-6 py-4 bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-950 dark:to-neutral-900 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Performance Insights
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Key performance indicators and recommendations
            </p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">Excellent</span>
                </div>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Response times are 15% better than industry average
                </p>
              </div>
              
              <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Monitor</span>
                </div>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  GPU utilization approaching 70% threshold
                </p>
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium text-blue-800 dark:text-blue-200">Optimize</span>
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Consider load balancing for GPT-4 requests
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
