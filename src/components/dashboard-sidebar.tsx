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

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-neutral-50 dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800">
      {/* Logo/Brand */}
      <div className="flex h-16 items-center px-6 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="font-semibold text-lg text-neutral-900 dark:text-neutral-100">
            DecentAI
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out",
                isActive
                  ? "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 shadow-sm"
                  : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100"
              )}
            >
              <item.icon
                className={cn(
                  "mr-3 h-5 w-5 transition-colors",
                  isActive
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-300"
                )}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center space-x-3 px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center">
            <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
              MA
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
              Mohamed Amine
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
              Admin
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
