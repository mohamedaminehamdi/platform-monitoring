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

