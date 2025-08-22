import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, PieChart, LineChart } from "lucide-react"

export default function AnalyticsPage() {
  return (
    <DashboardLayout 
      title="Analytics" 
      breadcrumbs={[{ label: "Analytics" }]}
    >
      <div className="space-y-6">
        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                    Total Requests
                  </p>
                  <p className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
                    2.4M
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    +15.3% from last week
                  </p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                    Avg Response Time
                  </p>
                  <p className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
                    245ms
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    -12ms from last week
                  </p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-green-50 dark:bg-green-950 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                    Success Rate
                  </p>
                  <p className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
                    99.7%
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    +0.2% from last week
                  </p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center">
                  <PieChart className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
            </CardContent>
          </Card>

