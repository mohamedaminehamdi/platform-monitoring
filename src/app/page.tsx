import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Users, Zap, TrendingUp, Server, Shield, AlertTriangle, CheckCircle } from "lucide-react"

export default function DashboardPage() {
  const stats = [
    {
      title: "Active Models",
      value: "24",
      change: "+12%",
      changeType: "positive" as const,
      icon: Zap,
    },
    {
      title: "Total Users",
      value: "1,284",
      change: "+8%",
      changeType: "positive" as const,
      icon: Users,
    },
    {
      title: "Server Uptime",
      value: "99.9%",
      change: "+0.1%",
      changeType: "positive" as const,
      icon: Server,
    },
    {
      title: "Security Score",
      value: "98/100",
      change: "+5",
      changeType: "positive" as const,
      icon: Shield,
    },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "success",
      title: "Model deployment successful",
      description: "GPT-4 Turbo deployed to production",
      time: "2 minutes ago",
      icon: CheckCircle,
    },
    {
      id: 2,
      type: "warning",
      title: "High memory usage detected",
      description: "Server node-03 at 85% memory utilization",
      time: "15 minutes ago",
      icon: AlertTriangle,
    },
    {
      id: 3,
      type: "info",
      title: "New user registration",
      description: "Enterprise client onboarded",
      time: "1 hour ago",
      icon: Users,
    },
    {
      id: 4,
      type: "success",
      title: "Security scan completed",
      description: "No vulnerabilities detected",
      time: "2 hours ago",
      icon: Shield,
    },
  ]

  return (
    <DashboardLayout 
      title="Dashboard" 
      breadcrumbs={[{ label: "Overview" }]}
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <Card key={stat.title} className={`px-4 sm:px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl card-hover animate-fade-in-${index + 1}`}>
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                      {stat.title}
                    </p>
                    <p className="text-responsive-2xl font-semibold text-neutral-900 dark:text-neutral-100">
                      {stat.value}
                    </p>
                    <p className={`text-sm ${
                      stat.changeType === "positive" 
                        ? "text-green-600 dark:text-green-400" 
                        : "text-red-600 dark:text-red-400"
                    }`}>
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Chart Placeholder */}
          <Card className="lg:col-span-2 px-4 sm:px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl card-hover chart-container">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Performance Overview
              </CardTitle>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                AI model performance metrics over the last 7 days
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-80 bg-neutral-50 dark:bg-neutral-900 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-neutral-400 dark:text-neutral-600 mx-auto mb-4" />
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Chart visualization would go here
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="px-4 sm:px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl card-hover">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Recent Activity
              </CardTitle>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Latest system events and notifications
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center ${
                      activity.type === "success" 
                        ? "bg-green-50 dark:bg-green-950" 
                        : activity.type === "warning"
                        ? "bg-yellow-50 dark:bg-yellow-950"
                        : "bg-blue-50 dark:bg-blue-950"
                    }`}>
                      <activity.icon className={`h-4 w-4 ${
                        activity.type === "success" 
                          ? "text-green-600 dark:text-green-400" 
                          : activity.type === "warning"
                          ? "text-yellow-600 dark:text-yellow-400"
                          : "text-blue-600 dark:text-blue-400"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {activity.title}
                      </p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {activity.description}
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Status */}
        <Card className="px-4 sm:px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-xl card-hover">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              System Status
            </CardTitle>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Current status of all system components
            </p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Activity className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">API Gateway</span>
                </div>
                <span className="px-2 py-1 text-xs font-medium text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900 rounded-full">
                  Healthy
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Server className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">Database</span>
                </div>
                <span className="px-2 py-1 text-xs font-medium text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900 rounded-full">
                  Healthy
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Zap className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">ML Pipeline</span>
                </div>
                <span className="px-2 py-1 text-xs font-medium text-yellow-700 dark:text-yellow-300 bg-yellow-100 dark:bg-yellow-900 rounded-full">
                  Warning
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
    </div>
    </DashboardLayout>
  )
}