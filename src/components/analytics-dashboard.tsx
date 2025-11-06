'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TrendingUp, 
  Users, 
  Activity, 
  Clock,
  Server,
  GitBranch,
  Container,
  Cloud,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  BarChart3,
  PieChart,
  LineChart
} from 'lucide-react'

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('7d')

  const metrics = {
    overview: [
      {
        title: 'Total Deployments',
        value: '1,234',
        change: '+12%',
        trend: 'up',
        icon: Rocket,
        color: 'text-blue-600'
      },
      {
        title: 'Active Users',
        value: '48',
        change: '+8%',
        trend: 'up',
        icon: Users,
        color: 'text-green-600'
      },
      {
        title: 'Uptime',
        value: '99.9%',
        change: 'Stable',
        trend: 'neutral',
        icon: Activity,
        color: 'text-purple-600'
      },
      {
        title: 'Cost Saved',
        value: '$12,450',
        change: '+23%',
        trend: 'up',
        icon: DollarSign,
        color: 'text-yellow-600'
      }
    ],
    performance: [
      {
        title: 'Average Response Time',
        value: '245ms',
        change: '-15%',
        trend: 'down',
        icon: Clock,
        color: 'text-green-600'
      },
      {
        title: 'CPU Usage',
        value: '68%',
        change: '+5%',
        trend: 'up',
        icon: Server,
        color: 'text-orange-600'
      },
      {
        title: 'Memory Usage',
        value: '72%',
        change: '+3%',
        trend: 'up',
        icon: Server,
        color: 'text-red-600'
      },
      {
        title: 'Error Rate',
        value: '0.12%',
        change: '-40%',
        trend: 'down',
        icon: AlertTriangle,
        color: 'text-green-600'
      }
    ]
  }

  const deploymentTrends = [
    { date: '2024-01-09', deployments: 12, successes: 11, failures: 1 },
    { date: '2024-01-10', deployments: 18, successes: 17, failures: 1 },
    { date: '2024-01-11', deployments: 15, successes: 15, failures: 0 },
    { date: '2024-01-12', deployments: 22, successes: 20, failures: 2 },
    { date: '2024-01-13', deployments: 19, successes: 19, failures: 0 },
    { date: '2024-01-14', deployments: 25, successes: 24, failures: 1 },
    { date: '2024-01-15', deployments: 28, successes: 27, failures: 1 }
  ]

  const topProjects = [
    {
      name: 'web-app-v2',
      deployments: 145,
      successRate: 98.6,
      lastDeploy: '2 hours ago',
      status: 'healthy'
    },
    {
      name: 'api-service',
      deployments: 98,
      successRate: 97.9,
      lastDeploy: '4 hours ago',
      status: 'healthy'
    },
    {
      name: 'mobile-app',
      deployments: 67,
      successRate: 94.0,
      lastDeploy: '1 day ago',
      status: 'warning'
    },
    {
      name: 'admin-dashboard',
      deployments: 45,
      successRate: 100.0,
      lastDeploy: '3 days ago',
      status: 'healthy'
    }
  ]

  const resourceUsage = [
    {
      category: 'Containers',
      used: 24,
      total: 50,
      percentage: 48,
      color: 'bg-blue-500'
    },
    {
      category: 'Deployments',
      used: 12,
      total: 20,
      percentage: 60,
      color: 'bg-green-500'
    },
    {
      category: 'Storage',
      used: 85,
      total: 100,
      percentage: 85,
      color: 'bg-yellow-500'
    },
    {
      category: 'Bandwidth',
      used: 120,
      total: 500,
      percentage: 24,
      color: 'bg-purple-500'
    }
  ]

  const teamActivity = [
    {
      member: 'Sarah Chen',
      deployments: 45,
      commits: 23,
      issues: 5,
      score: 92
    },
    {
      member: 'Mike Rodriguez',
      deployments: 32,
      commits: 18,
      issues: 3,
      score: 85
    },
    {
      member: 'Emily Johnson',
      deployments: 28,
      commits: 31,
      issues: 8,
      score: 78
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Monitor your platform performance and usage</p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border rounded-md bg-background"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="deployments">Deployments</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="team">Team Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.overview.map((metric, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                      <p className="text-2xl font-bold">{metric.value}</p>
                    </div>
                    <metric.icon className={`w-8 h-8 ${metric.color}`} />
                  </div>
                  <div className="flex items-center mt-2">
                    {metric.trend === 'up' && <ArrowUp className="w-4 h-4 text-green-500 mr-1" />}
                    {metric.trend === 'down' && <ArrowDown className="w-4 h-4 text-red-500 mr-1" />}
                    <span className={`text-sm ${
                      metric.trend === 'up' ? 'text-green-500' : 
                      metric.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Resource Usage */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Resource Usage</CardTitle>
                <CardDescription>Current utilization of your resources</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resourceUsage.map((resource, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{resource.category}</span>
                        <span className="text-sm text-muted-foreground">
                          {resource.used} / {resource.total}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`${resource.color} h-2 rounded-full`}
                          style={{ width: `${resource.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Projects</CardTitle>
                <CardDescription>Most active projects this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProjects.map((project, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{project.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {project.deployments} deployments • {project.successRate}% success
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant={
                          project.status === 'healthy' ? 'secondary' : 'destructive'
                        }>
                          {project.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {project.lastDeploy}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="deployments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Deployment Trends</CardTitle>
                <CardDescription>Deployment activity over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-center">
                    <LineChart className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-muted-foreground">Deployment trend chart</p>
                    <p className="text-sm text-muted-foreground">
                      Showing {deploymentTrends.length} days of data
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Deployment Stats</CardTitle>
                <CardDescription>Summary of deployment activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Deployments</span>
                    <span className="font-medium">127</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Success Rate</span>
                    <span className="font-medium text-green-600">97.6%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Failed Deployments</span>
                    <span className="font-medium text-red-600">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Avg. Deploy Time</span>
                    <span className="font-medium">3m 24s</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Rollbacks</span>
                    <span className="font-medium">2</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Deployments</CardTitle>
              <CardDescription>Latest deployment activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  {
                    project: 'web-app-v2',
                    version: 'v1.2.3',
                    status: 'success',
                    duration: '2m 45s',
                    timestamp: '10 minutes ago'
                  },
                  {
                    project: 'api-service',
                    version: 'v2.1.0',
                    status: 'success',
                    duration: '3m 12s',
                    timestamp: '1 hour ago'
                  },
                  {
                    project: 'mobile-app',
                    version: 'v1.0.5',
                    status: 'failed',
                    duration: '1m 30s',
                    timestamp: '2 hours ago'
                  },
                  {
                    project: 'admin-dashboard',
                    version: 'v3.0.1',
                    status: 'success',
                    duration: '4m 15s',
                    timestamp: '3 hours ago'
                  }
                ].map((deployment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        deployment.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <p className="font-medium">{deployment.project}</p>
                        <p className="text-sm text-muted-foreground">
                          {deployment.version} • {deployment.duration}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={deployment.status === 'success' ? 'secondary' : 'destructive'}>
                        {deployment.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {deployment.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.performance.map((metric, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                      <p className="text-2xl font-bold">{metric.value}</p>
                    </div>
                    <metric.icon className={`w-8 h-8 ${metric.color}`} />
                  </div>
                  <div className="flex items-center mt-2">
                    {metric.trend === 'up' && <ArrowUp className="w-4 h-4 text-red-500 mr-1" />}
                    {metric.trend === 'down' && <ArrowDown className="w-4 h-4 text-green-500 mr-1" />}
                    <span className={`text-sm ${
                      metric.trend === 'up' ? 'text-red-500' : 
                      metric.trend === 'down' ? 'text-green-500' : 'text-gray-500'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Response Time Trends</CardTitle>
                <CardDescription>API response times over the selected period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-center">
                    <LineChart className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-muted-foreground">Response time chart</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Error Analysis</CardTitle>
                <CardDescription>Breakdown of errors by type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-center">
                    <PieChart className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-muted-foreground">Error distribution chart</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Performance</CardTitle>
              <CardDescription>Individual team member contributions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamActivity.map((member, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium text-sm">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-muted-foreground">Performance Score: {member.score}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        {member.score >= 90 ? 'Excellent' : 
                         member.score >= 80 ? 'Good' : 'Needs Improvement'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Deployments</p>
                        <p className="font-medium">{member.deployments}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Commits</p>
                        <p className="font-medium">{member.commits}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Issues</p>
                        <p className="font-medium">{member.issues}</p>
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