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
    
  - job_name: 'node-exporter'
    static_configs:
      - targets: ['localhost:9100']`

  const alertRules = `groups:
- name: decentai.rules
  rules:
  - alert: HighLatency
    expr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) > 0.5
    for: 2m
    labels:
      severity: warning
      service: decentai-api
    annotations:
      summary: "High latency detected"
      description: "95th percentile latency is above 500ms for 2 minutes"

  - alert: HighErrorRate
    expr: rate(http_requests_total{status=~"5.."}[5m]) > 0.1
    for: 1m
    labels:
      severity: critical
      service: decentai-api
    annotations:
      summary: "High error rate detected"
      description: "Error rate is above 10% for 1 minute"

  - alert: HighCPUUsage
    expr: cpu_usage_percent > 80
    for: 5m
    labels:
      severity: warning
      service: decentai-workers
    annotations:
      summary: "High CPU usage"
      description: "CPU usage is above 80% for 5 minutes"`

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <DashboardLayout 
      title="Monitoring Setup" 
      breadcrumbs={[{ label: "System" }, { label: "Monitoring Setup" }]}
    >
      <div className="space-y-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
            <CardContent className="px-6 py-8 text-center">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-blue-500 mx-auto flex items-center justify-center">
                  <Cloud className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-blue-800 dark:text-blue-200">
                    AWS CloudWatch
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Cloud monitoring & alerting
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
            <CardContent className="px-6 py-8 text-center">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-purple-500 mx-auto flex items-center justify-center">
                  <Activity className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-purple-800 dark:text-purple-200">
                    Prometheus
                  </p>
                  <p className="text-sm text-purple-700 dark:text-purple-300">
                    Metrics collection & storage
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
            <CardContent className="px-6 py-8 text-center">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-green-500 mx-auto flex items-center justify-center">
                  <Monitor className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-green-800 dark:text-green-200">
                    Grafana
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    Visualization & dashboards
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alert Status Indicators */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Alert Status Indicators
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Visual indicators for monitoring alerts with subtle but clear styling
            </p>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg border border-yellow-200 dark:border-yellow-800/50">
                <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                <div>
                  <p className="font-medium text-yellow-800 dark:text-yellow-200">Warning</p>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">Requires attention</p>
                </div>
                <Badge variant="outline" className="text-yellow-700 border-yellow-300 bg-yellow-100 dark:text-yellow-300 dark:border-yellow-600 dark:bg-yellow-900/50">
                  #f59e0b
                </Badge>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-red-50 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-800/50">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                <div>
                  <p className="font-medium text-red-800 dark:text-red-200">Critical</p>
                  <p className="text-sm text-red-700 dark:text-red-300">Immediate action required</p>
                </div>
                <Badge variant="outline" className="text-red-700 border-red-300 bg-red-100 dark:text-red-300 dark:border-red-600 dark:bg-red-900/50">
                  #ef4444
                </Badge>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800/50">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                <div>
                  <p className="font-medium text-green-800 dark:text-green-200">Healthy</p>
                  <p className="text-sm text-green-700 dark:text-green-300">All systems normal</p>
                </div>
                <Badge variant="outline" className="text-green-700 border-green-300 bg-green-100 dark:text-green-300 dark:border-green-600 dark:bg-green-900/50">
                  #10b981
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AWS CloudWatch Configuration */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardHeader className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 flex items-center space-x-2">
                  <Cloud className="h-5 w-5 text-blue-600" />
                  <span>AWS CloudWatch Dashboard Configuration</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Neutral background with thin grid lines and minimal color palette
                </p>
              </div>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(cloudwatchConfig)}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-3">
                  <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Styling Features</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-neutral-100 border border-neutral-300"></div>
                      <span>Neutral background (#fafafa)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-3 h-1 bg-neutral-300"></div>
                      <span>Thin grid lines (#e5e7eb, 1px)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-[#7e1b6f]"></div>
                      <span>Purple for current system (#7e1b6f)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-[#9ca3af]"></div>
                      <span>Gray for OpenAI baseline (#9ca3af)</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Alert Colors</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-[#f59e0b]"></div>
                      <span>Warning alerts (#f59e0b)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-[#ef4444]"></div>
                      <span>Critical alerts (#ef4444)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-[#10b981]"></div>
                      <span>Success status (#10b981)</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">
                  {cloudwatchConfig}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Grafana Theme Configuration */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardHeader className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 flex items-center space-x-2">
                  <Monitor className="h-5 w-5 text-green-600" />
                  <span>Grafana Light Theme Configuration</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Clean panel borders, muted backgrounds, and legible typography
                </p>
              </div>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(grafanaTheme)}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Import to Grafana
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-3">
                  <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Design Principles</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Simple, clean panel borders</li>
                    <li>• Muted background shades for charts</li>
                    <li>• No unnecessary gradients</li>
                    <li>• Consistent color palette</li>
                    <li>• Smooth line interpolation</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Typography</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Font Family: Roboto, Arial, sans-serif</li>
                    <li>• Labels: 14px</li>
                    <li>• Panel Titles: 18px</li>
                    <li>• Legends: 14px</li>
                    <li>• Optimized for readability</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">
                  {grafanaTheme}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prometheus Configuration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
            <CardHeader className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-purple-600" />
                  <span>Prometheus Configuration</span>
                </CardTitle>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(prometheusConfig)}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-xs text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">
                  {prometheusConfig}
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
            <CardHeader className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-orange-600" />
                  <span>Alert Rules</span>
                </CardTitle>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(alertRules)}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
              </div>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-xs text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">
                  {alertRules}
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Setup Guide */}
        <Card className="bg-white dark:bg-neutral-950 shadow-sm border-neutral-200 dark:border-neutral-800">
          <CardHeader className="px-6 py-4">
            <CardTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Quick Setup Guide
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Step-by-step instructions for implementing the monitoring stack
            </p>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 text-sm font-medium flex items-center justify-center">1</div>
                  <h4 className="font-medium text-neutral-900 dark:text-neutral-100">AWS CloudWatch</h4>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground ml-8">
                  <li>• Copy the dashboard configuration</li>
                  <li>• Import into CloudWatch console</li>
                  <li>• Configure metric sources</li>
                  <li>• Set up alarm thresholds</li>
                </ul>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 text-sm font-medium flex items-center justify-center">2</div>
                  <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Prometheus</h4>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground ml-8">
                  <li>• Deploy Prometheus server</li>
                  <li>• Apply configuration file</li>
                  <li>• Configure service discovery</li>
                  <li>• Set up alert rules</li>
                </ul>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 text-sm font-medium flex items-center justify-center">3</div>
                  <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Grafana</h4>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground ml-8">
                  <li>• Install Grafana instance</li>
                  <li>• Import dashboard JSON</li>
                  <li>• Connect Prometheus data source</li>
                  <li>• Apply custom theme</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
