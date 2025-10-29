// Cost Calculator Utility for DecentAI Platform

export interface ResourceCosts {
  gpu: {
    pricePerHour: number
    type: string
    memory?: string
  }
  cpu: {
    pricePerHour: number
    cores: number
  }
  memory: {
    pricePerGB: number
  }
  storage: {
    pricePerGB: number
    type: 'SSD' | 'HDD' | 'NVMe'
  }
  network: {
    pricePerGB: number
  }
  baseInfrastructure: {
    pricePerHour: number
  }
}

export interface UsageMetrics {
  gpuCount?: number
  gpuHours?: number
  cpuHours?: number
  memoryGB?: number
  storageGB?: number
  networkGB?: number
  duration?: number // hours
  requests?: number
  tokensProcessed?: number
}

export interface CostBreakdown {
  gpuCost: number
  cpuCost: number
  memoryCost: number
  storageCost: number
  networkCost: number
  infrastructureCost: number
  total: number
  explanation: string
  breakdown: string[]
  comparison?: {
    openAICost: number
    savings: number
    savingsPercentage: number
  }
}

// Default pricing structure for DecentAI
export const DEFAULT_COSTS: ResourceCosts = {
  gpu: {
    pricePerHour: 2.40,
    type: 'NVIDIA A100 80GB',
    memory: '80GB'
  },
  cpu: {
    pricePerHour: 0.12,
    cores: 8
  },
  memory: {
    pricePerGB: 0.008 // per hour
  },
  storage: {
    pricePerGB: 0.12, // per month
    type: 'NVMe'
  },
  network: {
    pricePerGB: 0.09
  },
  baseInfrastructure: {
    pricePerHour: 0.25
  }
}

// OpenAI equivalent pricing for comparison
export const OPENAI_COSTS = {
  gpt4Turbo: 0.01, // per 1k input tokens
  gpt4: 0.03, // per 1k input tokens
  claude3Opus: 0.015, // per 1k input tokens
  geminiPro: 0.0005 // per 1k input tokens
}

/**
 * Calculate comprehensive cost breakdown for AI workloads
 */
export function calculateCost(
  usage: UsageMetrics,
  costs: ResourceCosts = DEFAULT_COSTS
): CostBreakdown {
  const {
    gpuCount = 0,
    gpuHours = 0,
    cpuHours = 0,
    memoryGB = 0,
    storageGB = 0,
    networkGB = 0,
    duration = 1,
    requests = 0,
    tokensProcessed = 0
  } = usage

  // Calculate individual cost components
  const gpuCost = gpuCount * gpuHours * costs.gpu.pricePerHour
  const cpuCost = cpuHours * costs.cpu.pricePerHour
  const memoryCost = memoryGB * duration * costs.memory.pricePerGB
  const storageCost = (storageGB * costs.storage.pricePerGB) / (30 * 24) * duration // Convert monthly to hourly
  const networkCost = networkGB * costs.network.pricePerGB
  const infrastructureCost = duration * costs.baseInfrastructure.pricePerHour

  const total = gpuCost + cpuCost + memoryCost + storageCost + networkCost + infrastructureCost

  // Generate breakdown explanations
  const breakdown: string[] = []
  if (gpuCost > 0) {
    breakdown.push(`${gpuCount} × ${costs.gpu.type} @ $${costs.gpu.pricePerHour}/hr × ${gpuHours}hrs = $${gpuCost.toFixed(2)}`)
  }
  if (cpuCost > 0) {
    breakdown.push(`${costs.cpu.cores} vCPUs @ $${costs.cpu.pricePerHour}/hr × ${cpuHours}hrs = $${cpuCost.toFixed(2)}`)
  }
  if (memoryCost > 0) {
    breakdown.push(`${memoryGB}GB memory @ $${costs.memory.pricePerGB}/GB/hr × ${duration}hrs = $${memoryCost.toFixed(2)}`)
  }
  if (storageCost > 0) {
    breakdown.push(`${storageGB}GB ${costs.storage.type} storage @ $${costs.storage.pricePerGB}/GB/month = $${storageCost.toFixed(2)}`)
  }
  if (networkCost > 0) {
    breakdown.push(`${networkGB}GB network transfer @ $${costs.network.pricePerGB}/GB = $${networkCost.toFixed(2)}`)
  }
  if (infrastructureCost > 0) {
    breakdown.push(`Infrastructure overhead @ $${costs.baseInfrastructure.pricePerHour}/hr × ${duration}hrs = $${infrastructureCost.toFixed(2)}`)
  }

  // Generate main explanation
  const mainComponents = []
  if (gpuCount > 0) mainComponents.push(`${gpuCount} GPU${gpuCount > 1 ? 's' : ''}`)
  if (cpuHours > 0) mainComponents.push(`CPU`)
  if (memoryGB > 0) mainComponents.push(`${memoryGB}GB RAM`)
  if (storageGB > 0) mainComponents.push(`${storageGB}GB storage`)

  const explanation = `Based on ${mainComponents.join(', ')} for ${duration} hour${duration !== 1 ? 's' : ''}, total estimated cost: $${total.toFixed(2)}`

  // Calculate OpenAI comparison if tokens are provided
  let comparison
  if (tokensProcessed > 0) {
    const openAICost = (tokensProcessed / 1000) * OPENAI_COSTS.gpt4Turbo // Using GPT-4 Turbo as baseline
    const savings = openAICost - total
    const savingsPercentage = (savings / openAICost) * 100

    comparison = {
      openAICost,
      savings,
      savingsPercentage
    }
  }

  return {
    gpuCost,
    cpuCost,
    memoryCost,
    storageCost,
    networkCost,
    infrastructureCost,
    total,
    explanation,
    breakdown,
    comparison
  }
}

/**
 * Calculate cost per token for different models
 */
export function calculateTokenCost(
  modelType: 'gpt4-turbo' | 'claude3-opus' | 'gemini-pro' | 'llama2-70b',
  tokens: number,
  isDecentAI: boolean = true
): { cost: number; explanation: string; comparison?: { competitor: number; savings: number } } {
  const decentAIPricing = {
    'gpt4-turbo': 0.0085,
    'claude3-opus': 0.015,
    'gemini-pro': 0.005,
    'llama2-70b': 0.0035
  }

  const competitorPricing = {
    'gpt4-turbo': 0.03,
    'claude3-opus': 0.075,
    'gemini-pro': 0.0125,
    'llama2-70b': 0.008
  }

  const pricePerK = isDecentAI ? decentAIPricing[modelType] : competitorPricing[modelType]
  const cost = (tokens / 1000) * pricePerK

  const explanation = `${tokens.toLocaleString()} tokens × $${pricePerK}/1K tokens = $${cost.toFixed(4)}`

  let comparison
  if (isDecentAI) {
    const competitorCost = (tokens / 1000) * competitorPricing[modelType]
    const savings = competitorCost - cost
    comparison = {
      competitor: competitorCost,
      savings
    }
  }

  return {
    cost,
    explanation,
    comparison
  }
}

/**
 * Estimate costs for different workload scenarios
 */
export function getScenarioCosts() {
  const scenarios = [
    {
      name: 'Light Development',
      description: 'Small-scale testing and development',
      usage: {
        gpuCount: 1,
        gpuHours: 8,
        cpuHours: 16,
        memoryGB: 32,
        storageGB: 100,
        networkGB: 10,
        duration: 8,
        requests: 1000,
        tokensProcessed: 50000
      }
    },
    {
      name: 'Production Workload',
      description: 'Standard production deployment',
      usage: {
        gpuCount: 2,
        gpuHours: 48,
        cpuHours: 96,
        memoryGB: 128,
        storageGB: 500,
        networkGB: 100,
        duration: 24,
        requests: 50000,
        tokensProcessed: 2500000
      }
    },
    {
      name: 'High-Scale Enterprise',
      description: 'Large enterprise deployment',
      usage: {
        gpuCount: 8,
        gpuHours: 192,
        cpuHours: 384,
        memoryGB: 512,
        storageGB: 2000,
        networkGB: 1000,
        duration: 24,
        requests: 500000,
        tokensProcessed: 25000000
      }
    }
  ]

  return scenarios.map(scenario => ({
    ...scenario,
    cost: calculateCost(scenario.usage)
  }))
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, precision: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: precision,
    maximumFractionDigits: precision
  }).format(amount)
}

/**
 * Calculate ROI for switching to DecentAI
 */
export function calculateROI(
  currentMonthlyCost: number,
  decentAIMonthlyCost: number,
  implementationCost: number = 0
): {
  monthlySavings: number
  annualSavings: number
  roi: number
  paybackPeriod: number // months
  explanation: string
} {
  const monthlySavings = currentMonthlyCost - decentAIMonthlyCost
  const annualSavings = monthlySavings * 12
  const roi = implementationCost > 0 ? (annualSavings / implementationCost) * 100 : Infinity
  const paybackPeriod = implementationCost > 0 ? implementationCost / monthlySavings : 0

  const explanation = implementationCost > 0
    ? `Save $${monthlySavings.toFixed(0)}/month ($${annualSavings.toFixed(0)}/year). ROI: ${roi.toFixed(0)}%, payback in ${paybackPeriod.toFixed(1)} months.`
    : `Save $${monthlySavings.toFixed(0)}/month ($${annualSavings.toFixed(0)}/year) with immediate positive ROI.`

  return {
    monthlySavings,
    annualSavings,
    roi,
    paybackPeriod,
    explanation
  }
}
