'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Bell,
  TrendingUp,
  TrendingDown,
  BarChart3,
  LineChart,
  PieChart,
  Settings,
  Plus,
  Edit,
  Trash2,
  Eye,
  Clock,
  Zap,
  Server,
  Database,
  Globe,
  Users,
  Cpu,
  HardDrive,
  Wifi,
  Shield,
  Filter,
  Download,
  RefreshCw,
  AlertCircle
} from 'lucide-react'

interface Alert {
  id: string
  name: string
  description: string
  type: 'performance' | 'availability' | 'security' | 'cost' | 'custom'
  severity: 'critical' | 'high' | 'medium' | 'low'
  status: 'active' | 'paused' | 'resolved'
  condition: string
  threshold: number
  currentValue: number
  operator: '>' | '<' | '=' | '>=' | '<='
  metric: string
  frequency: 'immediate' | '5m' | '15m' | '1h' | 'daily'
  channels: string[]
  lastTriggered?: string
  triggerCount: number
  created: string
}

interface Dashboard {
  id: string
  name: string
  description: string
  isDefault: boolean
  isPublic: boolean
  widgets: Widget[]
  layout: {
    columns: number
    rows: number
  }
  lastModified: string
  createdBy: string
}

interface Widget {
  id: string
  type: 'metric' | 'chart' | 'table' | 'text' | 'alert'
  title: string
  query: string
  visualization: 'line' | 'bar' | 'pie' | 'gauge' | 'number'
  position: { x: number; y: number; w: number; h: number }
  refreshInterval: number
  dataSource: string
}

interface Metric {
  name: string
  value: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  change: number
  status: 'healthy' | 'warning' | 'critical'
  timestamp: string
}

export default function AdvancedMonitoring() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      name: 'High CPU Usage',
      description: 'Alert when CPU usage exceeds 80%',
      type: 'performance',
      severity: 'high',
      status: 'active',
      condition: 'cpu_usage > 80',
      threshold: 80,
      currentValue: 85,
      operator: '>',
      metric: 'cpu_usage',
      frequency: '5m',
      channels: ['email', 'slack'],
      lastTriggered: '2024-01-15T10:25:00Z',
      triggerCount: 3,
      created: '2024-01-10T00:00:00Z'
    },
    {
      id: '2',
      name: 'Database Connection Pool',
      description: 'Alert when database connections exceed 90%',
      type: 'availability',
      severity: 'critical',
      status: 'active',
      condition: 'db_connections > 90',
      threshold: 90,
      currentValue: 75,
      operator: '>',
      metric: 'db_connections',
      frequency: 'immediate',
      channels: ['email', 'slack', 'sms'],
      triggerCount: 0,
      created: '2024-01-08T00:00:00Z'
    },
    {
      id: '3',
      name: 'Response Time Spike',
      description: 'Alert when response time exceeds 2 seconds',
      type: 'performance',
      severity: 'medium',
      status: 'paused',
      condition: 'response_time > 2000',
      threshold: 2000,
      currentValue: 1245,
      operator: '>',
      metric: 'response_time',
      frequency: '5m',
      channels: ['slack'],
      lastTriggered: '2024-01-14T15:30:00Z',
      triggerCount: 7,
      created: '2024-01-05T00:00:00Z'
    },
    {
      id: '4',
      name: 'Cost Budget Alert',
      description: 'Alert when monthly costs exceed $500',
      type: 'cost',
      severity: 'medium',
      status: 'active',
      condition: 'monthly_cost > 500',
      threshold: 500,
      currentValue: 445,
      operator: '>',
      metric: 'monthly_cost',
      frequency: 'daily',
      channels: ['email'],
      triggerCount: 0,
      created: '2024-01-12T00:00:00Z'
    }
  ])

  const [dashboards, setDashboards] = useState<Dashboard[]>([
    {
      id: '1',
      name: 'System Overview',
      description: 'Main dashboard with system health metrics',
      isDefault: true,
      isPublic: true,
      widgets: [
        {
          id: 'w1',
          type: 'metric',
          title: 'CPU Usage',
          query: 'avg(cpu_usage)',
          visualization: 'gauge',
          position: { x: 0, y: 0, w: 2, h: 2 },
          refreshInterval: 30,
          dataSource: 'system'
        },
        {
          id: 'w2',
          type: 'chart',
          title: 'Response Time',
          query: 'avg(response_time)',
          visualization: 'line',
          position: { x: 2, y: 0, w: 4, h: 2 },
          refreshInterval: 60,
          dataSource: 'application'
        }
      ],
      layout: { columns: 6, rows: 4 },
      lastModified: '2024-01-15T09:30:00Z',
      createdBy: 'Admin'
    },
    {
      id: '2',
      name: 'Application Performance',
      description: 'Detailed application metrics and performance',
      isDefault: false,
      isPublic: false,
      widgets: [
        {
          id: 'w3',
          type: 'chart',
          title: 'Request Rate',
          query: 'sum(request_rate)',
          visualization: 'bar',
          position: { x: 0, y: 0, w: 6, h: 3 },
          refreshInterval: 60,
          dataSource: 'application'
        }
      ],
      layout: { columns: 6, rows: 4 },
      lastModified: '2024-01-14T14:20:00Z',
      createdBy: 'Sarah Chen'
    }
  ])

  const [metrics, setMetrics] = useState<Metric[]>([
    {
      name: 'CPU Usage',
      value: 68,
      unit: '%',
      trend: 'up',
      change: 5.2,
      status: 'healthy',
      timestamp: '2024-01-15T10:30:00Z'
    },
    {
      name: 'Memory Usage',
      value: 72,
      unit: '%',
      trend: 'stable',
      change: 0.8,
      status: 'healthy',
      timestamp: '2024-01-15T10:30:00Z'
    },
    {
      name: 'Response Time',
      value: 245,
      unit: 'ms',
      trend: 'down',
      change: -12.3,
      status: 'healthy',
      timestamp: '2024-01-15T10:30:00Z'
    },
    {
      name: 'Error Rate',
      value: 0.12,
      unit: '%',
      trend: 'down',
      change: -0.05,
      status: 'healthy',
      timestamp: '2024-01-15T10:30:00Z'
    },
    {
      name: 'Throughput',
      value: 1250,
      unit: 'req/s',
      trend: 'up',
      change: 8.7,
      status: 'healthy',
      timestamp: '2024-01-15T10:30:00Z'
    },
    {
      name: 'Database Connections',
      value: 75,
      unit: '',
      trend: 'stable',
      change: 2.1,
      status: 'healthy',
      timestamp: '2024-01-15T10:30:00Z'
    }
  ])

  const [selectedDashboard, setSelectedDashboard] = useState<Dashboard | null>(dashboards[0])
  const [isCreatingAlert, setIsCreatingAlert] = useState(false)
  const [isCreatingDashboard, setIsCreatingDashboard] = useState(false)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600'
      case 'warning': return 'text-yellow-600'
      case 'critical': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'performance': return <Activity className="w-4 h-4" />
      case 'availability': return <Server className="w-4 h-4" />
      case 'security': return <Shield className="w-4 h-4" />
      case 'cost': return <DollarSign className="w-4 h-4" />
      default: return <Bell className="w-4 h-4" />
    }
  }

  const getWidgetIcon = (type: string) => {
    switch (type) {
      case 'metric': return <BarChart3 className="w-4 h-4" />
      case 'chart': return <LineChart className="w-4 h-4" />
      case 'table': return <Database className="w-4 h-4" />
      case 'text': return <FileText className="w-4 h-4" />
      case 'alert': return <AlertTriangle className="w-4 h-4" />
      default: return <Activity className="w-4 h-4" />
    }
  }

  const toggleAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: alert.status === 'active' ? 'paused' : 'active' as const }
        : alert
    ))
  }

  const deleteAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId))
  }

  const createAlert = () => {
    // Implement alert creation logic
    setIsCreatingAlert(false)
  }

  const createDashboard = () => {
    // Implement dashboard creation logic
    setIsCreatingDashboard(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Advanced Monitoring</h2>
          <p className="text-muted-foreground">Custom alerts, dashboards, and intelligent monitoring</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={() => setIsCreatingAlert(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Alert
          </Button>
          <Button onClick={() => setIsCreatingDashboard(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Dashboard
          </Button>
        </div>
      </div>

      {/* Monitoring Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold">{alerts.filter(a => a.status === 'active').length}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-red-500 mr-1" />
              <span className="text-sm text-red-500">2 critical</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">System Health</p>
                <p className="text-2xl font-bold">96%</p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
            <div className="flex items-center mt-2">
              <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-500">All systems operational</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Dashboards</p>
                <p className="text-2xl font-bold">{dashboards.length}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex items-center mt-2">
              <Eye className="w-4 h-4 text-blue-500 mr-1" />
              <span className="text-sm text-blue-500">2 public</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Data Points</p>
                <p className="text-2xl font-bold">1.2M</p>
              </div>
              <Database className="w-8 h-8 text-purple-600" />
            </div>
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-500">+15% today</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-6">
        <TabsList>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="dashboards">Dashboards</TabsTrigger>
          <TabsTrigger value="metrics">Live Metrics</TabsTrigger>
          <TabsTrigger value="incidents">Incidents</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-6">
          {/* Create Alert Modal */}
          {isCreatingAlert && (
            <Card>
              <CardHeader>
                <CardTitle>Create New Alert</CardTitle>
                <CardDescription>Set up custom monitoring alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Alert Name</label>
                      <input className="w-full p-2 border rounded-md" placeholder="Enter alert name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Type</label>
                      <select className="w-full p-2 border rounded-md">
                        <option>Performance</option>
                        <option>Availability</option>
                        <option>Security</option>
                        <option>Cost</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={createAlert}>Create Alert</Button>
                    <Button variant="outline" onClick={() => setIsCreatingAlert(false)}>Cancel</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Alerts List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {alerts.map((alert) => (
              <Card key={alert.id} className={`hover:shadow-lg transition-shadow ${
                alert.status === 'active' && alert.currentValue >= alert.threshold ? 'border-red-200' : ''
              }`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        alert.type === 'performance' ? 'bg-blue-100' :
                        alert.type === 'availability' ? 'bg-green-100' :
                        alert.type === 'security' ? 'bg-red-100' : 'bg-yellow-100'
                      }`}>
                        {getAlertIcon(alert.type)}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{alert.name}</CardTitle>
                        <CardDescription>{alert.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      <Badge className={getSeverityColor(alert.severity)}>
                        {alert.severity}
                      </Badge>
                      <Badge variant={alert.status === 'active' ? 'secondary' : 'outline'}>
                        {alert.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Alert Condition */}
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Condition:</span>
                        <span className="text-sm font-mono">{alert.condition}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-muted-foreground">Current Value:</span>
                        <span className={`text-sm font-medium ${
                          alert.currentValue >= alert.threshold ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {alert.currentValue} / {alert.threshold}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Threshold Progress</span>
                        <span className="text-sm font-medium">
                          {Math.round((alert.currentValue / alert.threshold) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            alert.currentValue >= alert.threshold ? 'bg-red-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min((alert.currentValue / alert.threshold) * 100, 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Alert Details */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Frequency:</span>
                        <p className="font-medium">{alert.frequency}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Channels:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {alert.channels.map((channel, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {channel}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Alert History */}
                    {alert.triggerCount > 0 && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Triggered {alert.triggerCount} times</span>
                        {alert.lastTriggered && (
                          <span className="text-muted-foreground">
                            {' '}• Last: {new Date(alert.lastTriggered).toLocaleString()}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2 pt-3 border-t">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleAlert(alert.id)}
                      >
                        {alert.status === 'active' ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                        {alert.status === 'active' ? 'Pause' : 'Resume'}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteAlert(alert.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dashboards" className="space-y-6">
          {/* Create Dashboard Modal */}
          {isCreatingDashboard && (
            <Card>
              <CardHeader>
                <CardTitle>Create New Dashboard</CardTitle>
                <CardDescription>Build a custom monitoring dashboard</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Dashboard Name</label>
                      <input className="w-full p-2 border rounded-md" placeholder="Enter dashboard name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Description</label>
                      <input className="w-full p-2 border rounded-md" placeholder="Enter description" />
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={createDashboard}>Create Dashboard</Button>
                    <Button variant="outline" onClick={() => setIsCreatingDashboard(false)}>Cancel</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {dashboards.map((dashboard) => (
              <Card key={dashboard.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center space-x-2">
                        <span>{dashboard.name}</span>
                        {dashboard.isDefault && <Badge variant="secondary">Default</Badge>}
                        {dashboard.isPublic && <Badge variant="outline">Public</Badge>}
                      </CardTitle>
                      <CardDescription>{dashboard.description}</CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedDashboard(dashboard)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Dashboard Preview */}
                    <div className="grid grid-cols-3 gap-2 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      {dashboard.widgets.slice(0, 6).map((widget, index) => (
                        <div
                          key={index}
                          className="bg-white dark:bg-gray-700 rounded p-2 border"
                          style={{
                            gridColumn: `span ${widget.position.w}`,
                            gridRow: `span ${widget.position.h}`
                          }}
                        >
                          <div className="flex items-center space-x-1">
                            {getWidgetIcon(widget.type)}
                            <span className="text-xs truncate">{widget.title}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Dashboard Info */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Widgets:</span>
                        <p className="font-medium">{dashboard.widgets.length}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Layout:</span>
                        <p className="font-medium">{dashboard.layout.columns}x{dashboard.layout.rows}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Created by:</span>
                        <p className="font-medium">{dashboard.createdBy}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last modified:</span>
                        <p className="font-medium">
                          {new Date(dashboard.lastModified).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2 pt-3 border-t">
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                      <Button variant="outline" size="sm">
                        <Users className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{metric.name}</CardTitle>
                    <div className={`w-3 h-3 rounded-full ${
                      metric.status === 'healthy' ? 'bg-green-500' :
                      metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-bold">{metric.value}</span>
                      <span className="text-sm text-muted-foreground">{metric.unit}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {metric.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-red-500" />
                      ) : metric.trend === 'down' ? (
                        <TrendingDown className="w-4 h-4 text-green-500" />
                      ) : (
                        <Activity className="w-4 h-4 text-blue-500" />
                      )}
                      <span className={`text-sm font-medium ${
                        metric.trend === 'up' ? 'text-red-500' :
                        metric.trend === 'down' ? 'text-green-500' : 'text-blue-500'
                      }`}>
                        {metric.change > 0 ? '+' : ''}{metric.change}%
                      </span>
                    </div>

                    <div className="text-xs text-muted-foreground">
                      Last updated: {new Date(metric.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
                <CardDescription>System performance over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="text-center">
                    <LineChart className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-muted-foreground">Performance trend chart</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resource Distribution</CardTitle>
                <CardDescription>Current resource usage breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="text-center">
                    <PieChart className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-muted-foreground">Resource distribution chart</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Incidents</CardTitle>
              <CardDescription>System incidents and their resolution status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: '1',
                    title: 'High CPU Usage Alert',
                    severity: 'high',
                    status: 'resolved',
                    started: '2024-01-15T09:45:00Z',
                    resolved: '2024-01-15T10:15:00Z',
                    duration: '30 minutes',
                    impact: 'Performance degradation',
                    resolution: 'Scaled up resources'
                  },
                  {
                    id: '2',
                    title: 'Database Connection Pool Exhaustion',
                    severity: 'critical',
                    status: 'resolved',
                    started: '2024-01-14T22:30:00Z',
                    resolved: '2024-01-14T23:45:00Z',
                    duration: '1 hour 15 minutes',
                    impact: 'Service unavailable',
                    resolution: 'Increased connection pool size'
                  },
                  {
                    id: '3',
                    title: 'Response Time Spike',
                    severity: 'medium',
                    status: 'investigating',
                    started: '2024-01-15T08:00:00Z',
                    resolved: null,
                    duration: '2 hours 30 minutes',
                    impact: 'Slow response times',
                    resolution: 'Under investigation'
                  }
                ].map((incident) => (
                  <div key={incident.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          incident.status === 'resolved' ? 'bg-green-500' :
                          incident.status === 'investigating' ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                        <div>
                          <p className="font-medium">{incident.title}</p>
                          <p className="text-sm text-muted-foreground">{incident.impact}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getSeverityColor(incident.severity)}>
                          {incident.severity}
                        </Badge>
                        <Badge variant={incident.status === 'resolved' ? 'secondary' : 'outline'}>
                          {incident.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Started:</span>
                        <p className="font-medium">
                          {new Date(incident.started).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration:</span>
                        <p className="font-medium">{incident.duration}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Resolution:</span>
                        <p className="font-medium">{incident.resolution}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}