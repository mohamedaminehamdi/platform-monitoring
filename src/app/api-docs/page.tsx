"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Code, 
  Copy, 
  ExternalLink,
  Database,
  Activity,
  DollarSign,
  Target,
  BarChart3
} from "lucide-react"

export default function APIDocsPage() {
  const endpoints = [
    {
      path: "/api/metrics/performance",
      method: "GET",
      description: "Real-time performance metrics including latency, requests, errors, CPU/GPU usage, and uptime",
      icon: Activity,
      color: "bg-blue-500",
      example: {
        current: {
          latency: 307,
          requests: 46014,
          errors: 0.24,
          cpuUsage: 71.07,
          gpuUsage: 65.67,
          uptime: 99.86
        },
        summary: {
          totalRequests: 1104336,
          averageLatency: 294,
          peakLatency: 429,
          errorCount: 265,
          successRate: 99.76
        }
      }
    },
    {
      path: "/api/metrics/cost",
      method: "GET", 
      description: "Cost analysis including total costs, token pricing, energy consumption, and instance usage",
      icon: DollarSign,
      color: "bg-green-500",
      example: {
        current: {
          totalCost: 2863,
          costPerTokenOur: 0.0084,
          costPerTokenOpenAI: 0.0299,
          energyConsumption: 1231,
          instanceUsageHours: 672
        },
        comparison: {
          totalSavingsPercent: 71.9,
          costEfficiencyRatio: 3.56
        }
      }
    },
    {
      path: "/api/metrics/benchmarks",
      method: "GET",
      description: "Model benchmark comparisons with accuracy, latency, cost, and performance metrics",
      icon: Target,
      color: "bg-purple-500",
      example: {
        summary: {
          totalModels: 8,
          decentAIModels: 4,
          averagePerformance: {
            decentAI: 124.1,
            competitors: 100
          },
          costSavings: 75.5
        }
      }
    },
    {
      path: "/api/metrics/overview",
      method: "GET",
      description: "System overview with health status, resource usage, alerts, and geographical distribution",
      icon: BarChart3,
      color: "bg-orange-500",
      example: {
        system: {
          status: "healthy",
          uptime: 99.94,
          activeModels: 28,
          totalUsers: 1339,
          requestsToday: 45777
        }
      }
    }
  ]

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const testEndpoint = (path: string) => {
    window.open(`http://localhost:3000${path}`, '_blank')
  }

  return (
    <DashboardLayout 
      title="API Documentation" 
      breadcrumbs={[{ label: "Developer" }, { label: "API Docs" }]}
    >
      <div className="space-y-8">
        {/* Overview */}
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
          <CardContent className="px-8 py-8">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-blue-500 flex items-center justify-center">
                <Database className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  DecentAI Metrics API
                </h2>
                <p className="text-blue-700 dark:text-blue-300 mt-2">
                  RESTful API endpoints providing real-time monitoring data, performance metrics, 
                  cost analysis, and benchmark comparisons for the DecentAI platform.
                </p>
                <div className="flex items-center space-x-4 mt-4">
                  <Badge variant="outline" className="text-blue-700 border-blue-300 bg-blue-100 dark:text-blue-300 dark:border-blue-600 dark:bg-blue-900/50">
                    REST API
                  </Badge>
                  <Badge variant="outline" className="text-blue-700 border-blue-300 bg-blue-100 dark:text-blue-300 dark:border-blue-600 dark:bg-blue-900/50">
                    JSON Response
                  </Badge>
                  <Badge variant="outline" className="text-blue-700 border-blue-300 bg-blue-100 dark:text-blue-300 dark:border-blue-600 dark:bg-blue-900/50">
                    Real-time Data
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

