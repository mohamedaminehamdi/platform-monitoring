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

