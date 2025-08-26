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

        {/* Base URL */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Base URL
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg border">
              <code className="text-sm font-mono text-neutral-700 dark:text-neutral-300">
                http://localhost:3000
              </code>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => copyToClipboard("http://localhost:3000")}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Endpoints */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
            Available Endpoints
          </h2>
          
          <div className="grid grid-cols-1 gap-6">
            {endpoints.map((endpoint) => (
              <Card key={endpoint.path} className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
                <CardHeader className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`h-10 w-10 rounded-lg ${endpoint.color} flex items-center justify-center`}>
                        <endpoint.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline" className="text-green-700 border-green-300 bg-green-100 dark:text-green-300 dark:border-green-600 dark:bg-green-900/50">
                            {endpoint.method}
                          </Badge>
                          <code className="text-sm font-mono text-neutral-700 dark:text-neutral-300">
                            {endpoint.path}
                          </code>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {endpoint.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => copyToClipboard(`http://localhost:3000${endpoint.path}`)}
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy URL
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => testEndpoint(endpoint.path)}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Test
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-4">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                        Example Response
                      </h4>
                      <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 overflow-x-auto">
                        <pre className="text-sm text-neutral-700 dark:text-neutral-300">
                          {JSON.stringify(endpoint.example, null, 2)}
                        </pre>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Data Structure Details */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Data Structure Details
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Key data fields and their descriptions across all endpoints
            </p>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Performance Metrics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <code className="text-purple-600 dark:text-purple-400">latency</code>
                    <span className="text-muted-foreground">Response time in milliseconds (~300ms)</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-purple-600 dark:text-purple-400">requests</code>
                    <span className="text-muted-foreground">Total requests processed</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-purple-600 dark:text-purple-400">errors</code>
                    <span className="text-muted-foreground">Error rate percentage</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-purple-600 dark:text-purple-400">cpuUsage</code>
                    <span className="text-muted-foreground">CPU utilization percentage (~65%)</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-purple-600 dark:text-purple-400">gpuUsage</code>
                    <span className="text-muted-foreground">GPU utilization percentage (~65%)</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-purple-600 dark:text-purple-400">uptime</code>
                    <span className="text-muted-foreground">System uptime percentage</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Cost Metrics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <code className="text-green-600 dark:text-green-400">totalCost</code>
                    <span className="text-muted-foreground">Monthly cost in USD</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-green-600 dark:text-green-400">costPerTokenOur</code>
                    <span className="text-muted-foreground">DecentAI cost per 1K tokens</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-green-600 dark:text-green-400">costPerTokenOpenAI</code>
                    <span className="text-muted-foreground">OpenAI cost per 1K tokens</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-green-600 dark:text-green-400">energyConsumption</code>
                    <span className="text-muted-foreground">Energy usage in kWh</span>
                  </div>
                  <div className="flex justify-between">
                    <code className="text-green-600 dark:text-green-400">instanceUsageHours</code>
                    <span className="text-muted-foreground">Compute instance hours</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Usage Examples */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Usage Examples
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">JavaScript/Fetch</h4>
                <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 overflow-x-auto">
                  <pre className="text-sm text-neutral-700 dark:text-neutral-300">
{`// Fetch performance metrics
const response = await fetch('http://localhost:3000/api/metrics/performance')
const data = await response.json()
console.log('Current latency:', data.current.latency + 'ms')`}
                  </pre>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">cURL</h4>
                <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 overflow-x-auto">
                  <pre className="text-sm text-neutral-700 dark:text-neutral-300">
{`curl -X GET http://localhost:3000/api/metrics/cost | jq '.current'`}
                  </pre>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">Python</h4>
                <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 overflow-x-auto">
                  <pre className="text-sm text-neutral-700 dark:text-neutral-300">
{`import requests

response = requests.get('http://localhost:3000/api/metrics/benchmarks')
data = response.json()
print(f"Cost savings: {data['summary']['costSavings']}%")`}
                  </pre>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
