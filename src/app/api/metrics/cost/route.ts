import { NextResponse } from 'next/server'

export async function GET() {
  // Generate realistic cost metrics
  const currentTime = new Date()
  const baseTotalCost = 2800 + Math.random() * 400 // $2800-$3200 range
  const ourCostPerToken = 0.0082 + Math.random() * 0.0006 // $0.0082-$0.0088
  const openAICostPerToken = 0.0298 + Math.random() * 0.0004 // $0.0298-$0.0302
  const energyConsumption = 1200 + Math.random() * 100 // 1200-1300 kWh
  const instanceUsageHours = 650 + Math.random() * 50 // 650-700 hours

  // Generate monthly cost breakdown
  const monthlyBreakdown = {
    compute: {
      gpuInstances: Math.round(baseTotalCost * 0.65),
      cpuProcessing: Math.round(baseTotalCost * 0.15),
      memoryUsage: Math.round(baseTotalCost * 0.10)
    },
    infrastructure: {
      storage: Math.round(baseTotalCost * 0.055),
      networkTransfer: Math.round(baseTotalCost * 0.032),
      monitoring: Math.round(baseTotalCost * 0.018)
    }
  }

  // Generate cost comparison data for different models
  const modelCostComparison = [
    {
      model: 'GPT-4 Turbo',
      ourCost: 0.012 + Math.random() * 0.002,
      openaiCost: 0.030 + Math.random() * 0.002,
      usage: Math.round(45000 + Math.random() * 5000),
      savings: 0
    },
    {
      model: 'GPT-4',
      ourCost: 0.018 + Math.random() * 0.003,
      openaiCost: 0.060 + Math.random() * 0.005,
      usage: Math.round(32000 + Math.random() * 4000),
      savings: 0
    },
    {
      model: 'Claude-3 Opus',
      ourCost: 0.015 + Math.random() * 0.002,
      openaiCost: 0.075 + Math.random() * 0.005,
      usage: Math.round(28000 + Math.random() * 3000),
      savings: 0
    },
    {
      model: 'Claude-3 Sonnet',
      ourCost: 0.008 + Math.random() * 0.001,
      openaiCost: 0.015 + Math.random() * 0.002,
      usage: Math.round(38000 + Math.random() * 4000),
      savings: 0
    },
    {
      model: 'Gemini Pro',
      ourCost: 0.005 + Math.random() * 0.001,
      openaiCost: 0.0125 + Math.random() * 0.0015,
      usage: Math.round(42000 + Math.random() * 5000),
      savings: 0
    }
  ]

  // Calculate savings for each model
  modelCostComparison.forEach(model => {
    model.savings = Math.round(((model.openaiCost - model.ourCost) / model.openaiCost) * 100 * 100) / 100
    model.ourCost = Math.round(model.ourCost * 10000) / 10000
    model.openaiCost = Math.round(model.openaiCost * 10000) / 10000
  })

