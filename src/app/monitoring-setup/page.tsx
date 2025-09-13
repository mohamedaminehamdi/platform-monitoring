"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Cloud, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Copy,
  Download,
  ExternalLink,
  Settings,
  Monitor
} from "lucide-react"

export default function MonitoringSetupPage() {
  const cloudwatchConfig = `{
  "widgets": [
    {
      "type": "metric",
      "properties": {
        "metrics": [
          ["AWS/ApplicationELB", "RequestCount", "LoadBalancer", "decentai-alb"],
          [".", "LatencyHigh", ".", "."],
          ["AWS/ECS", "CPUUtilization", "ServiceName", "decentai-service"],
          [".", "MemoryUtilization", ".", "."]
        ],
        "view": "timeSeries",
        "stacked": false,
        "region": "us-west-2",
        "period": 300,
        "title": "DecentAI Performance Metrics",
        "yAxis": {
          "left": {
            "min": 0,
            "max": 100
          }
        },
        "annotations": {
          "horizontal": [
            {
              "label": "OpenAI Baseline",
              "value": 85
            }
          ]
        },
        "stat": "Average"
      }
    }
  ],
  "theme": {
    "background": "#fafafa",
    "gridLines": {
      "color": "#e5e7eb",
      "width": 1
    },
    "colors": {
      "primary": "#7e1b6f",
      "baseline": "#9ca3af",
      "warning": "#f59e0b",
      "critical": "#ef4444",
      "success": "#10b981"
    },
    "typography": {
      "fontFamily": "Inter, system-ui, sans-serif",
      "fontSize": {
        "labels": "12px",
        "legends": "14px",
        "titles": "16px"
      }
    }
  }
}`

  const grafanaTheme = `{
  "dashboard": {
    "title": "DecentAI Monitoring Dashboard",
    "theme": "light",
    "style": "dark",
    "timezone": "browser",
    "refresh": "30s",
    "time": {
      "from": "now-1h",
      "to": "now"
    }
  },
  "panels": [
    {
      "title": "System Performance Overview",
      "type": "timeseries",
      "gridPos": {
        "h": 8,
        "w": 12,
        "x": 0,
        "y": 0
      },
      "fieldConfig": {
        "defaults": {
          "color": {
            "mode": "palette-classic"
          },
          "custom": {
            "axisLabel": "",
            "axisPlacement": "auto",
            "barAlignment": 0,
            "drawStyle": "line",
            "fillOpacity": 0,
            "gradientMode": "none",
            "hideFrom": {
              "legend": false,
              "tooltip": false,
              "vis": false
            },
            "lineInterpolation": "smooth",
            "lineWidth": 2,
            "pointSize": 4,
            "scaleDistribution": {
              "type": "linear"
            },
            "showPoints": "never",
            "spanNulls": false,
            "stacking": {
              "group": "A",
              "mode": "none"
            },
            "thresholdsStyle": {
              "mode": "off"
            }
          },
          "mappings": [],
          "thresholds": {
            "mode": "absolute",
            "steps": [
              {
                "color": "green",
                "value": null
              },
              {
                "color": "red",
                "value": 80
              }
            ]
          },
          "unit": "percent"
        },
        "overrides": [
          {
            "matcher": {
              "id": "byName",
              "options": "DecentAI System"
            },
            "properties": [
              {
                "id": "color",
                "value": {
                  "fixedColor": "#7e1b6f",
                  "mode": "fixed"
                }
              }
            ]
          },
          {
            "matcher": {
              "id": "byName",
              "options": "OpenAI Baseline"
            },
            "properties": [
              {
                "id": "color",
                "value": {
                  "fixedColor": "#9ca3af",
                  "mode": "fixed"
                }
              }
            ]
          }
        ]
      },
      "options": {
        "legend": {
          "calcs": [],
          "displayMode": "table",
          "placement": "right",
          "values": ["last", "mean"]
        },
        "tooltip": {
          "mode": "single",
          "sort": "none"
        }
      }
    }
  ],
  "theme": {
    "background": "#fafafa",
    "panelBorder": {
      "color": "#e5e7eb",
      "width": "1px",
      "style": "solid"
    },
    "typography": {
      "fontFamily": "Roboto, Arial, sans-serif",
      "fontSize": {
        "labels": "14px",
        "panelTitles": "18px",
        "legends": "14px"
      }
    },
    "colors": {
      "chartBackground": "#f9fafb",
      "gridLines": "#f3f4f6"
    }
  }
}`

  const prometheusConfig = `global:
  scrape_interval: 15s
  evaluation_interval: 15s

rule_files:
  - "alert_rules.yml"

alerting:
  alertmanagers:
    - static_configs:
        - targets:
          - alertmanager:9093

scrape_configs:
  - job_name: 'decentai-api'
    static_configs:
      - targets: ['localhost:8080']
    scrape_interval: 10s
    metrics_path: /metrics
    
  - job_name: 'decentai-ml-workers'
    static_configs:
      - targets: 
        - 'worker-1:9090'
        - 'worker-2:9090'
        - 'worker-3:9090'
    scrape_interval: 30s
    
