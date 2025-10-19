import { NextResponse } from 'next/server'

export async function GET() {
  // Generate realistic performance metrics
  const currentTime = new Date()
  const baseLatency = 280 + Math.random() * 40 // 280-320ms range
  const baseRequests = 45000 + Math.random() * 10000 // 45k-55k requests
  const errorRate = 0.15 + Math.random() * 0.3 // 0.15-0.45% error rate
  const cpuUsage = 60 + Math.random() * 15 // 60-75% CPU usage
  const gpuUsage = 58 + Math.random() * 14 // 58-72% GPU usage
  const uptime = 99.85 + Math.random() * 0.14 // 99.85-99.99% uptime

  // Generate historical data for trends (last 24 hours)
  const historicalData = []
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(currentTime.getTime() - i * 60 * 60 * 1000)
    const hourVariation = Math.sin((i / 24) * Math.PI * 2) * 0.2 + 1 // Daily pattern
    
    historicalData.push({
      timestamp: timestamp.toISOString(),
      latency: Math.round((baseLatency + (Math.random() - 0.5) * 60) * hourVariation),
      requests: Math.round((baseRequests + (Math.random() - 0.5) * 5000) * hourVariation),
      errorRate: Math.round((errorRate + (Math.random() - 0.5) * 0.2) * hourVariation * 100) / 100,
      cpuUsage: Math.round((cpuUsage + (Math.random() - 0.5) * 10) * hourVariation * 100) / 100,
      gpuUsage: Math.round((gpuUsage + (Math.random() - 0.5) * 8) * hourVariation * 100) / 100,
      uptime: Math.round((99.9 + Math.random() * 0.09) * 100) / 100
    })
  }

  const performanceMetrics = {
    current: {
      latency: Math.round(baseLatency),
      requests: Math.round(baseRequests),
      errors: Math.round(errorRate * 100) / 100,
      cpuUsage: Math.round(cpuUsage * 100) / 100,
      gpuUsage: Math.round(gpuUsage * 100) / 100,
      uptime: Math.round(uptime * 100) / 100
    },
    historical: historicalData,
    summary: {
      totalRequests: Math.round(baseRequests * 24),
      averageLatency: Math.round(baseLatency + (Math.random() - 0.5) * 20),
      peakLatency: Math.round(baseLatency * 1.4),
      minLatency: Math.round(baseLatency * 0.7),
      errorCount: Math.round(baseRequests * 24 * (errorRate / 100)),
      successRate: Math.round((100 - errorRate) * 100) / 100,
      averageCpuUsage: Math.round(cpuUsage * 100) / 100,
      averageGpuUsage: Math.round(gpuUsage * 100) / 100,
      uptimePercentage: Math.round(uptime * 100) / 100
    },
    comparison: {
      vsOpenAI: {
        latencyImprovement: Math.round((1 - baseLatency / 420) * 100 * 100) / 100, // vs 420ms baseline
        requestThroughputRatio: Math.round((baseRequests / 38000) * 100) / 100, // vs 38k baseline
        errorRateRatio: Math.round((errorRate / 0.8) * 100) / 100, // vs 0.8% baseline
        efficiencyScore: Math.round((baseRequests / (cpuUsage + gpuUsage)) * 100) / 100
      }
    },
    alerts: [
      ...(gpuUsage > 70 ? [{
        level: 'warning',
        message: 'GPU usage approaching threshold',
        metric: 'gpuUsage',
        value: gpuUsage,
        threshold: 70,
        timestamp: currentTime.toISOString()
      }] : []),
      ...(baseLatency > 310 ? [{
        level: 'warning',
        message: 'Latency above normal range',
        metric: 'latency',
        value: baseLatency,
        threshold: 300,
        timestamp: currentTime.toISOString()
      }] : []),
      ...(errorRate > 0.4 ? [{
        level: 'critical',
        message: 'Error rate elevated',
        metric: 'errorRate',
        value: errorRate,
        threshold: 0.3,
        timestamp: currentTime.toISOString()
      }] : [])
    ],
    metadata: {
      lastUpdated: currentTime.toISOString(),
      dataSource: 'decentai-monitoring',
      region: 'us-west-2',
      environment: 'production'
    }
  }

  return NextResponse.json(performanceMetrics)
}
