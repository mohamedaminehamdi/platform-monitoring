import { NextResponse } from 'next/server'

export async function GET() {
  const currentTime = new Date()

  // Generate realistic benchmark data with slight variations
  const baseBenchmarks = [
    {
      id: 1,
      modelName: "DecentAI GPT-4 Turbo",
      accuracy: 94.2 + (Math.random() - 0.5) * 0.8,
      latency: 187 + Math.round((Math.random() - 0.5) * 20),
      costPerToken: 0.0085 + (Math.random() - 0.5) * 0.0008,
      performanceVsOpenAI: 112.3 + (Math.random() - 0.5) * 4,
      category: "Large Language Model",
      provider: "DecentAI",
      throughput: 2800 + Math.round(Math.random() * 400), // tokens/second
      memoryUsage: 8.2 + Math.random() * 1.5, // GB
      powerConsumption: 145 + Math.round(Math.random() * 30) // Watts
    },
    {
      id: 2,
      modelName: "OpenAI GPT-4 Turbo",
      accuracy: 92.8 + (Math.random() - 0.5) * 0.6,
      latency: 245 + Math.round((Math.random() - 0.5) * 30),
      costPerToken: 0.0300 + (Math.random() - 0.5) * 0.0020,
      performanceVsOpenAI: 100.0,
      category: "Large Language Model",
      provider: "OpenAI",
      throughput: 2200 + Math.round(Math.random() * 300),
      memoryUsage: 12.4 + Math.random() * 2.0,
      powerConsumption: 180 + Math.round(Math.random() * 25)
    },
    {
      id: 3,
      modelName: "DecentAI Claude-3 Opus",
      accuracy: 93.7 + (Math.random() - 0.5) * 0.7,
      latency: 156 + Math.round((Math.random() - 0.5) * 18),
      costPerToken: 0.0150 + (Math.random() - 0.5) * 0.0012,
      performanceVsOpenAI: 118.7 + (Math.random() - 0.5) * 5,
      category: "Large Language Model",
      provider: "DecentAI",
      throughput: 3200 + Math.round(Math.random() * 500),
      memoryUsage: 7.8 + Math.random() * 1.2,
      powerConsumption: 135 + Math.round(Math.random() * 20)
    },
    {
      id: 4,
      modelName: "Anthropic Claude-3 Opus",
      accuracy: 91.4 + (Math.random() - 0.5) * 0.8,
      latency: 198 + Math.round((Math.random() - 0.5) * 25),
      costPerToken: 0.0750 + (Math.random() - 0.5) * 0.0050,
      performanceVsOpenAI: 100.0,
      category: "Large Language Model",
      provider: "Anthropic",
      throughput: 2600 + Math.round(Math.random() * 350),
      memoryUsage: 10.2 + Math.random() * 1.8,
      powerConsumption: 165 + Math.round(Math.random() * 30)
    },
    {
      id: 5,
      modelName: "DecentAI Gemini Pro",
      accuracy: 89.6 + (Math.random() - 0.5) * 0.9,
      latency: 134 + Math.round((Math.random() - 0.5) * 16),
      costPerToken: 0.0050 + (Math.random() - 0.5) * 0.0008,
      performanceVsOpenAI: 124.8 + (Math.random() - 0.5) * 6,
      category: "Multimodal",
      provider: "DecentAI",
      throughput: 3800 + Math.round(Math.random() * 600),
      memoryUsage: 6.4 + Math.random() * 1.0,
      powerConsumption: 120 + Math.round(Math.random() * 25)
    },
    {
      id: 6,
      modelName: "Google Gemini Pro",
      accuracy: 87.3 + (Math.random() - 0.5) * 1.0,
      latency: 176 + Math.round((Math.random() - 0.5) * 22),
      costPerToken: 0.0125 + (Math.random() - 0.5) * 0.0015,
      performanceVsOpenAI: 100.0,
      category: "Multimodal",
      provider: "Google",
      throughput: 2900 + Math.round(Math.random() * 400),
      memoryUsage: 9.1 + Math.random() * 1.5,
      powerConsumption: 155 + Math.round(Math.random() * 28)
    },
    {
      id: 7,
      modelName: "DecentAI LLaMA-2 70B",
      accuracy: 86.9 + (Math.random() - 0.5) * 1.2,
      latency: 98 + Math.round((Math.random() - 0.5) * 12),
      costPerToken: 0.0035 + (Math.random() - 0.5) * 0.0006,
      performanceVsOpenAI: 142.6 + (Math.random() - 0.5) * 8,
      category: "Open Source",
      provider: "DecentAI",
      throughput: 4200 + Math.round(Math.random() * 700),
      memoryUsage: 5.8 + Math.random() * 0.8,
      powerConsumption: 105 + Math.round(Math.random() * 20)
    },
    {
      id: 8,
      modelName: "Meta LLaMA-2 70B",
      accuracy: 84.2 + (Math.random() - 0.5) * 1.1,
      latency: 156 + Math.round((Math.random() - 0.5) * 20),
      costPerToken: 0.0080 + (Math.random() - 0.5) * 0.0012,
      performanceVsOpenAI: 100.0,
      category: "Open Source",
      provider: "Meta",
      throughput: 3100 + Math.round(Math.random() * 450),
      memoryUsage: 8.7 + Math.random() * 1.3,
      powerConsumption: 140 + Math.round(Math.random() * 25)
    }
  ]

