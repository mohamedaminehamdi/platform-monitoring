import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Server, Cpu, HardDrive, Wifi, AlertTriangle } from "lucide-react"

export default function MonitoringPage() {
  const systemMetrics = [
    { name: "CPU Usage", value: "45%", status: "good", icon: Cpu },
    { name: "Memory", value: "62%", status: "warning", icon: HardDrive },
    { name: "Network", value: "23%", status: "good", icon: Wifi },
    { name: "Disk I/O", value: "78%", status: "warning", icon: Server },
  ]

  const alerts = [
    {
      id: 1,
      severity: "high",
      title: "High Memory Usage",
      description: "Node server-03 memory usage exceeded 85%",
      time: "5 minutes ago",
    },
    {
      id: 2,
      severity: "medium",
      title: "Slow Response Time",
      description: "API response time increased by 200ms",
      time: "12 minutes ago",
    },
    {
      id: 3,
      severity: "low",
      title: "Disk Space Warning",
      description: "Storage node approaching 75% capacity",
      time: "1 hour ago",
    },
  ]

  return (
    <DashboardLayout 
      title="Monitoring" 
      breadcrumbs={[{ label: "System Monitoring" }]}
    >
      <div className="space-y-6">
        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {systemMetrics.map((metric) => (
            <Card key={metric.name} className="px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                      {metric.name}
                    </p>
                    <p className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
                      {metric.value}
                    </p>
                    <p className={`text-sm ${
                      metric.status === "good" 
                        ? "text-green-600 dark:text-green-400" 
                        : "text-yellow-600 dark:text-yellow-400"
                    }`}>
                      {metric.status === "good" ? "Normal" : "Warning"}
                    </p>
                  </div>
                  <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                    metric.status === "good"
                      ? "bg-green-50 dark:bg-green-950"
                      : "bg-yellow-50 dark:bg-yellow-950"
                  }`}>
                    <metric.icon className={`h-6 w-6 ${
                      metric.status === "good"
                        ? "text-green-600 dark:text-green-400"
                        : "text-yellow-600 dark:text-yellow-400"
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Real-time Monitoring */}
          <Card className="px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Real-time System Health
              </CardTitle>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Live system performance metrics
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-64 bg-neutral-50 dark:bg-neutral-900 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Activity className="h-12 w-12 text-neutral-400 dark:text-neutral-600 mx-auto mb-4" />
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Real-time monitoring chart would go here
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Active Alerts */}
          <Card className="px-6 py-4 bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800 rounded-lg">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Active Alerts
              </CardTitle>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Current system alerts and warnings
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex items-start space-x-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                    <div className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center ${
                      alert.severity === "high" 
                        ? "bg-red-50 dark:bg-red-950" 
                        : alert.severity === "medium"
                        ? "bg-yellow-50 dark:bg-yellow-950"
                        : "bg-blue-50 dark:bg-blue-950"
                    }`}>
                      <AlertTriangle className={`h-4 w-4 ${
                        alert.severity === "high" 
                          ? "text-red-600 dark:text-red-400" 
                          : alert.severity === "medium"
                          ? "text-yellow-600 dark:text-yellow-400"
                          : "text-blue-600 dark:text-blue-400"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                          {alert.title}
                        </p>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          alert.severity === "high"
                            ? "text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900"
                            : alert.severity === "medium"
                            ? "text-yellow-700 dark:text-yellow-300 bg-yellow-100 dark:bg-yellow-900"
                            : "text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900"
                        }`}>
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {alert.description}
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">
                        {alert.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
