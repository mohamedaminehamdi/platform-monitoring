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

