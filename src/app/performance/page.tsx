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

