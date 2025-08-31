import { NextResponse } from 'next/server'

export async function GET() {
  const currentTime = new Date()

  // Generate realistic overview metrics
  const overview = {
    system: {
      status: 'healthy',
      uptime: Math.round((99.85 + Math.random() * 0.14) * 100) / 100,
      activeModels: 24 + Math.round(Math.random() * 6),
      totalUsers: 1284 + Math.round(Math.random() * 100),
      requestsToday: Math.round(45000 + Math.random() * 10000),
      lastUpdated: currentTime.toISOString()
    },
    performance: {
      averageLatency: Math.round(280 + Math.random() * 40),
      successRate: Math.round((99.7 + Math.random() * 0.25) * 100) / 100,
      errorRate: Math.round((0.15 + Math.random() * 0.3) * 100) / 100,
      throughput: Math.round(3200 + Math.random() * 800), // requests per minute
      peakLatency: Math.round(420 + Math.random() * 80),
      p95Latency: Math.round(350 + Math.random() * 60)
    },
    resources: {
      cpuUsage: Math.round((60 + Math.random() * 15) * 100) / 100,
      gpuUsage: Math.round((58 + Math.random() * 14) * 100) / 100,
      memoryUsage: Math.round((45 + Math.random() * 20) * 100) / 100,
      diskUsage: Math.round((35 + Math.random() * 15) * 100) / 100,
      networkIO: Math.round(150 + Math.random() * 50), // MB/s
      activeConnections: Math.round(850 + Math.random() * 200)
    },
    costs: {
      monthlyTotal: Math.round(2800 + Math.random() * 400),
      dailyAverage: Math.round((2800 + Math.random() * 400) / 30),
      costPerRequest: Math.round((0.0085 + Math.random() * 0.0006) * 10000) / 10000,
      projectedMonthly: Math.round((2800 + Math.random() * 400) * 1.05),
      savingsVsIndustry: Math.round(((0.0300 - 0.0085) / 0.0300) * 100 * 100) / 100
    },
    alerts: {
      active: Math.round(Math.random() * 3), // 0-2 active alerts
      warning: Math.round(Math.random() * 2),
      critical: Math.random() > 0.8 ? 1 : 0,
      resolved: Math.round(5 + Math.random() * 10), // resolved today
      categories: {
        performance: Math.round(Math.random() * 2),
        cost: Math.random() > 0.7 ? 1 : 0,
        security: 0,
        infrastructure: Math.round(Math.random() * 2)
      }
    },
    trends: {
      requestGrowth: Math.round((12.5 + Math.random() * 5) * 100) / 100, // % week over week
      latencyTrend: Math.round((-8 + Math.random() * 6) * 100) / 100, // % change
      costTrend: Math.round((3.2 + Math.random() * 2) * 100) / 100, // % change
      errorRateTrend: Math.round((-15 + Math.random() * 10) * 100) / 100, // % change
      userGrowth: Math.round((8.3 + Math.random() * 4) * 100) / 100 // % month over month
    },
    topModels: [
      {
        name: "DecentAI GPT-4 Turbo",
        requests: Math.round(15000 + Math.random() * 3000),
        avgLatency: Math.round(187 + Math.random() * 20),
        successRate: Math.round((99.8 + Math.random() * 0.15) * 100) / 100
      },
      {
        name: "DecentAI Claude-3 Opus",
        requests: Math.round(12000 + Math.random() * 2500),
        avgLatency: Math.round(156 + Math.random() * 18),
        successRate: Math.round((99.7 + Math.random() * 0.2) * 100) / 100
      },
      {
        name: "DecentAI Gemini Pro",
        requests: Math.round(10000 + Math.random() * 2000),
        avgLatency: Math.round(134 + Math.random() * 16),
        successRate: Math.round((99.6 + Math.random() * 0.25) * 100) / 100
      },
      {
        name: "DecentAI LLaMA-2 70B",
        requests: Math.round(8000 + Math.random() * 1500),
        avgLatency: Math.round(98 + Math.random() * 12),
        successRate: Math.round((99.5 + Math.random() * 0.3) * 100) / 100
      }
    ],
    geography: {
      regions: [
        {
          region: "us-west-2",
          requests: Math.round(18000 + Math.random() * 4000),
          latency: Math.round(180 + Math.random() * 30),
          status: "healthy"
        },
        {
          region: "us-east-1",
          requests: Math.round(15000 + Math.random() * 3500),
          latency: Math.round(195 + Math.random() * 35),
          status: "healthy"
        },
        {
          region: "eu-west-1",
          requests: Math.round(8000 + Math.random() * 2000),
          latency: Math.round(220 + Math.random() * 40),
          status: "healthy"
        },
        {
          region: "ap-southeast-1",
          requests: Math.round(4000 + Math.random() * 1000),
          latency: Math.round(250 + Math.random() * 50),
          status: "healthy"
        }
      ]
    },
    health: {
      api: {
        status: "healthy",
        responseTime: Math.round(45 + Math.random() * 15),
        uptime: 99.98
      },
      database: {
        status: "healthy",
        connectionPool: Math.round(75 + Math.random() * 15), // % utilized
        queryTime: Math.round(12 + Math.random() * 8)
      },
      cache: {
        status: "healthy",
        hitRate: Math.round((94 + Math.random() * 4) * 100) / 100,
        memoryUsage: Math.round(68 + Math.random() * 15)
      },
      loadBalancer: {
        status: "healthy",
        activeNodes: 4 + Math.round(Math.random() * 2),
        requestDistribution: "balanced"
      }
    },
    metadata: {
      lastUpdated: currentTime.toISOString(),
      updateFrequency: "30s",
      dataRetention: "90 days",
      environment: "production",
      version: "2.1.0"
    }
  }

  return NextResponse.json(overview)
}
