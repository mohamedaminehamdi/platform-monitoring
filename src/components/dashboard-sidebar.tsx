"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Home,
  BarChart3,
  Settings,
  Users,
  FileText,
  Shield,
  Activity,
  Zap,
  Brain,
  DollarSign,
  Target,
  Calculator,
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/",
    icon: Home,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    name: "Performance",
    href: "/performance",
    icon: Zap,
  },
  {
    name: "Costs",
    href: "/costs",
    icon: DollarSign,
  },
  {
    name: "Calculator",
    href: "/cost-calculator",
    icon: Calculator,
  },
  {
    name: "Benchmarks",
    href: "/benchmarks",
    icon: Target,
  },
  {
    name: "Monitoring",
    href: "/monitoring",
    icon: Activity,
  },
  {
    name: "Setup",
    href: "/monitoring-setup",
    icon: Settings,
  },
  {
    name: "AI Models",
    href: "/models",
    icon: Brain,
  },
  {
    name: "Users",
    href: "/users",
    icon: Users,
  },
  {
    name: "Security",
    href: "/security",
    icon: Shield,
  },
  {
    name: "Reports",
    href: "/reports",
    icon: FileText,
  },
  {
    name: "API Docs",
    href: "/api-docs",
    icon: FileText,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

