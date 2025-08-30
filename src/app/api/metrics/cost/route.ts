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

  // Generate historical cost data (last 12 months)
  const historicalCosts = []
  for (let i = 11; i >= 0; i--) {
    const date = new Date(currentTime.getFullYear(), currentTime.getMonth() - i, 1)
    const monthlyVariation = 0.85 + Math.random() * 0.3 // ±15% variation
    const growthTrend = 1 + (i / 12) * 0.15 // 15% growth over year
    
    historicalCosts.push({
      month: date.toISOString().substring(0, 7), // YYYY-MM format
      totalCost: Math.round(baseTotalCost * monthlyVariation * growthTrend),
      ourAvgCostPerToken: Math.round(ourCostPerToken * monthlyVariation * 10000) / 10000,
      industryAvgCostPerToken: Math.round(openAICostPerToken * (1 + Math.random() * 0.1) * 10000) / 10000,
      energyConsumption: Math.round(energyConsumption * monthlyVariation),
      instanceHours: Math.round(instanceUsageHours * monthlyVariation * growthTrend),
      savings: Math.round(((openAICostPerToken - ourCostPerToken) / openAICostPerToken) * 100 * 100) / 100
    })
  }

  const costMetrics = {
    current: {
      totalCost: Math.round(baseTotalCost),
      costPerTokenOur: Math.round(ourCostPerToken * 10000) / 10000,
      costPerTokenOpenAI: Math.round(openAICostPerToken * 10000) / 10000,
      energyConsumption: Math.round(energyConsumption),
      instanceUsageHours: Math.round(instanceUsageHours)
    },
    breakdown: monthlyBreakdown,
    comparison: {
      totalSavingsPercent: Math.round(((openAICostPerToken - ourCostPerToken) / openAICostPerToken) * 100 * 100) / 100,
      totalSavingsDollar: Math.round((openAICostPerToken - ourCostPerToken) * 1000000 * 100) / 100, // Per million tokens
      costEfficiencyRatio: Math.round((openAICostPerToken / ourCostPerToken) * 100) / 100,
      energyEfficiency: Math.round((energyConsumption / instanceUsageHours) * 100) / 100, // kWh per hour
      modelComparison: modelCostComparison
    },
    historical: historicalCosts,
    projections: {
      nextMonth: {
        estimatedCost: Math.round(baseTotalCost * (1.05 + Math.random() * 0.1)),
        confidenceInterval: '±8%',
        factors: [
          'Seasonal usage patterns',
          'Infrastructure scaling',
          'Model optimization improvements'
        ]
      },
      yearEnd: {
        estimatedTotal: Math.round(baseTotalCost * 12 * 1.08),
        potentialSavings: Math.round((openAICostPerToken - ourCostPerToken) * 12000000), // Annual savings
        roi: Math.round((((openAICostPerToken - ourCostPerToken) * 12000000) / (baseTotalCost * 12)) * 100)
      }
    },
    insights: [
      {
        category: 'cost_optimization',
        title: 'GPU Utilization Efficiency',
        description: 'Current GPU utilization is optimal, maintaining cost-effectiveness',
        impact: 'positive',
        value: Math.round((instanceUsageHours / (30 * 24)) * 100) // Monthly utilization %
      },
      {
        category: 'savings',
        title: 'Token Cost Leadership',
        description: 'Maintaining significant cost advantage over industry standards',
        impact: 'positive',
        value: Math.round(((openAICostPerToken - ourCostPerToken) / openAICostPerToken) * 100)
      },
      {
        category: 'energy',
        title: 'Energy Efficiency',
        description: 'Power consumption per compute hour within optimal range',
        impact: 'neutral',
        value: Math.round((energyConsumption / instanceUsageHours) * 100) / 100
      }
    ],
    alerts: [
      ...(baseTotalCost > 3100 ? [{
        level: 'warning',
        message: 'Monthly cost approaching budget limit',
        metric: 'totalCost',
        value: baseTotalCost,
        threshold: 3100,
        timestamp: currentTime.toISOString()
      }] : []),
      ...(energyConsumption > 1280 ? [{
        level: 'info',
        message: 'Energy consumption above average',
        metric: 'energyConsumption',
        value: energyConsumption,
        threshold: 1250,
        timestamp: currentTime.toISOString()
      }] : [])
    ],
    metadata: {
      lastUpdated: currentTime.toISOString(),
      currency: 'USD',
      billingPeriod: 'monthly',
      dataSource: 'decentai-billing',
      region: 'us-west-2'
    }
  }

  return NextResponse.json(costMetrics)
}
