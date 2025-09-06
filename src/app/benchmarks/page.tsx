"use client"

import { useState, useMemo } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  ChevronUp, 
  ChevronDown, 
  Search, 
  Filter,
  TrendingUp,
  TrendingDown,
  Minus
} from "lucide-react"

// Sample benchmark data
const benchmarkData = [
  {
    id: 1,
    modelName: "DecentAI GPT-4 Turbo",
    accuracy: 94.2,
    latency: 187,
    costPerToken: 0.0085,
    performanceVsOpenAI: 112.3,
    category: "Large Language Model",
    provider: "DecentAI"
  },
  {
    id: 2,
    modelName: "OpenAI GPT-4 Turbo",
    accuracy: 92.8,
    latency: 245,
    costPerToken: 0.0300,
    performanceVsOpenAI: 100.0,
    category: "Large Language Model",
    provider: "OpenAI"
  },
  {
    id: 3,
    modelName: "DecentAI Claude-3 Opus",
    accuracy: 93.7,
    latency: 156,
    costPerToken: 0.0150,
    performanceVsOpenAI: 118.7,
    category: "Large Language Model",
    provider: "DecentAI"
  },
  {
    id: 4,
    modelName: "Anthropic Claude-3 Opus",
    accuracy: 91.4,
    latency: 198,
    costPerToken: 0.0750,
    performanceVsOpenAI: 100.0,
    category: "Large Language Model",
    provider: "Anthropic"
  },
  {
    id: 5,
    modelName: "DecentAI Gemini Pro",
    accuracy: 89.6,
    latency: 134,
    costPerToken: 0.0050,
    performanceVsOpenAI: 124.8,
    category: "Multimodal",
    provider: "DecentAI"
  },
  {
    id: 6,
    modelName: "Google Gemini Pro",
    accuracy: 87.3,
    latency: 176,
    costPerToken: 0.0125,
    performanceVsOpenAI: 100.0,
    category: "Multimodal",
    provider: "Google"
  },
  {
    id: 7,
    modelName: "DecentAI LLaMA-2 70B",
    accuracy: 86.9,
    latency: 98,
    costPerToken: 0.0035,
    performanceVsOpenAI: 142.6,
    category: "Open Source",
    provider: "DecentAI"
  },
  {
    id: 8,
    modelName: "Meta LLaMA-2 70B",
    accuracy: 84.2,
    latency: 156,
    costPerToken: 0.0080,
    performanceVsOpenAI: 100.0,
    category: "Open Source",
    provider: "Meta"
  }
]

type SortKey = keyof typeof benchmarkData[0]
type SortOrder = 'asc' | 'desc'

export default function BenchmarksPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [providerFilter, setProviderFilter] = useState("all")
  const [sortKey, setSortKey] = useState<SortKey>("performanceVsOpenAI")
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")

  const filteredAndSortedData = useMemo(() => {
    let filtered = benchmarkData.filter(item => {
      const matchesSearch = item.modelName.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
      const matchesProvider = providerFilter === "all" || item.provider === providerFilter
      return matchesSearch && matchesCategory && matchesProvider
    })

    return filtered.sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortOrder === 'asc' ? aVal - bVal : bVal - aVal
      }
      
      return 0
    })
  }, [searchTerm, categoryFilter, providerFilter, sortKey, sortOrder])

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortOrder('desc')
    }
  }

  const getSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ChevronUp className="h-4 w-4 text-muted-foreground opacity-50" />
    }
    return sortOrder === 'asc' 
      ? <ChevronUp className="h-4 w-4 text-muted-foreground" />
      : <ChevronDown className="h-4 w-4 text-muted-foreground" />
  }

  const getPerformanceIcon = (performance: number) => {
    if (performance > 110) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (performance < 95) return <TrendingDown className="h-4 w-4 text-red-600" />
    return <Minus className="h-4 w-4 text-neutral-500" />
  }

  const getPerformanceColor = (performance: number) => {
    if (performance > 110) return "text-green-600 dark:text-green-400"
    if (performance < 95) return "text-red-600 dark:text-red-400"
    return "text-neutral-600 dark:text-neutral-400"
  }

  return (
    <DashboardLayout 
      title="Model Benchmarks" 
      breadcrumbs={[{ label: "Analytics", href: "/analytics" }, { label: "Benchmarks" }]}
    >
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
            <CardContent className="px-4 py-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {benchmarkData.filter(m => m.provider === "DecentAI").length}
                </p>
                <p className="text-xs text-muted-foreground">DecentAI Models</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
            <CardContent className="px-4 py-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  +18.7%
                </p>
                <p className="text-xs text-muted-foreground">Avg Performance</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
            <CardContent className="px-4 py-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  71.2%
                </p>
                <p className="text-xs text-muted-foreground">Cost Savings</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
            <CardContent className="px-4 py-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  -32ms
                </p>
                <p className="text-xs text-muted-foreground">Avg Latency</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters Toolbar */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardContent className="px-6 py-4">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Filters:
                </span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search models..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full sm:w-64"
                  />
                </div>
                
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Large Language Model">LLM</SelectItem>
                    <SelectItem value="Multimodal">Multimodal</SelectItem>
                    <SelectItem value="Open Source">Open Source</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={providerFilter} onValueChange={setProviderFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Providers</SelectItem>
                    <SelectItem value="DecentAI">DecentAI</SelectItem>
                    <SelectItem value="OpenAI">OpenAI</SelectItem>
                    <SelectItem value="Anthropic">Anthropic</SelectItem>
                    <SelectItem value="Google">Google</SelectItem>
                    <SelectItem value="Meta">Meta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Benchmark Table */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardHeader className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
            <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Model Performance Comparison
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Comprehensive benchmark results across different AI models
            </p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-white dark:bg-neutral-950 shadow-sm z-10">
                  <TableRow className="border-b border-neutral-200 dark:border-neutral-800">
                    <TableHead 
                      className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900 px-6 py-4"
                      onClick={() => handleSort('modelName')}
                    >
                      <div className="flex items-center space-x-1">
                        <span className="font-medium text-neutral-700 dark:text-neutral-300">Model Name</span>
                        {getSortIcon('modelName')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900 px-4 py-4 text-right"
                      onClick={() => handleSort('accuracy')}
                    >
                      <div className="flex items-center justify-end space-x-1">
                        <span className="font-medium text-neutral-700 dark:text-neutral-300">Accuracy (%)</span>
                        {getSortIcon('accuracy')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900 px-4 py-4 text-right"
                      onClick={() => handleSort('latency')}
                    >
                      <div className="flex items-center justify-end space-x-1">
                        <span className="font-medium text-neutral-700 dark:text-neutral-300">Latency (ms)</span>
                        {getSortIcon('latency')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900 px-4 py-4 text-right"
                      onClick={() => handleSort('costPerToken')}
                    >
                      <div className="flex items-center justify-end space-x-1">
                        <span className="font-medium text-neutral-700 dark:text-neutral-300">Cost per Token ($)</span>
                        {getSortIcon('costPerToken')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900 px-6 py-4 text-right"
                      onClick={() => handleSort('performanceVsOpenAI')}
                    >
                      <div className="flex items-center justify-end space-x-1">
                        <span className="font-medium text-neutral-700 dark:text-neutral-300">Performance vs OpenAI (%)</span>
                        {getSortIcon('performanceVsOpenAI')}
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAndSortedData.map((model, index) => (
                    <TableRow 
                      key={model.id}
                      className={`
                        border-b border-neutral-200 dark:border-neutral-800 
                        table-row-hover
                        ${index % 2 === 0 ? 'bg-white dark:bg-neutral-950' : 'bg-neutral-50 dark:bg-neutral-900/50'}
                      `}
                    >
                      <TableCell className="px-6 py-4">
                        <div>
                          <p className="font-medium text-neutral-900 dark:text-neutral-100">
                            {model.modelName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {model.category} • {model.provider}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-right">
                        <span className="font-medium text-neutral-900 dark:text-neutral-100">
                          {model.accuracy.toFixed(1)}%
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-right">
                        <span className="font-medium text-neutral-900 dark:text-neutral-100">
                          {model.latency}ms
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-right">
                        <span className="font-medium text-neutral-900 dark:text-neutral-100">
                          ${model.costPerToken.toFixed(4)}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {getPerformanceIcon(model.performanceVsOpenAI)}
                          <span className={`font-medium ${getPerformanceColor(model.performanceVsOpenAI)}`}>
                            {model.performanceVsOpenAI.toFixed(1)}%
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="text-center text-sm text-muted-foreground">
          Showing {filteredAndSortedData.length} of {benchmarkData.length} models
        </div>
      </div>
    </DashboardLayout>
  )
}
