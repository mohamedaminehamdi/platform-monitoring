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

