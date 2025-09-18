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

