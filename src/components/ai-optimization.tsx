'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Brain, 
  Zap, 
  TrendingUp, 
  TrendingDown,
  Lightbulb,
  Target,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Server,
  Cpu,
  HardDrive,
  Activity,
  BarChart3,
  Settings,
  Play,
  Pause,
  RefreshCw,
  Sparkles,
  Bot,
  Gauge
} from 'lucide-react'

interface AIRecommendation {
  id: string
  type: 'performance' | 'cost' | 'security' | 'scaling'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  effort: 'easy' | 'moderate' | 'complex'
  savings?: string
  improvement?: string
  confidence: number
  status: 'pending' | 'implemented' | 'dismissed'
  actions: string[]
  metrics: {
    current: number
    projected: number
    unit: string
  }
}

interface OptimizationInsight {
  id: string
  category: string
  title: string
  value: string
  trend: 'up' | 'down' | 'stable'
  recommendation: string
  autoFixable: boolean
}

export default function AIOptimization() {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([
    {
      id: '1',
      type: 'cost',
      title: 'Optimize Instance Sizes',
      description: 'Your current instances are over-provisioned by 40%. Right-sizing can save $245/month.',
      impact: 'high',
      effort: 'easy',
      savings: '$245/month',
      confidence: 94,
      status: 'pending',
      actions: [
        'Reduce web-app instances from t3.medium to t3.small',
        'Scale database from db.t3.medium to db.t3.small',
        'Update auto-scaling thresholds'
      ],
      metrics: {
        current: 680,
        projected: 435,
        unit: '$/month'
      }
    },
    {
      id: '2',
      type: 'performance',
      title: 'Enable CDN for Static Assets',
      description: 'Adding CDN can reduce page load time by 45% and improve user experience.',
      impact: 'high',
      effort: 'easy',
      improvement: '45% faster load times',
      confidence: 89,
      status: 'pending',
      actions: [
        'Configure CloudFront CDN',
        'Update static asset URLs',
        'Enable caching headers'
      ],
      metrics: {
        current: 3.2,
        projected: 1.8,
        unit: 'seconds'
      }
    },
    {
      id: '3',
      type: 'scaling',
      title: 'Implement Predictive Auto-scaling',
      description: 'AI-based scaling can prevent 95% of performance issues during traffic spikes.',
      impact: 'medium',
      effort: 'moderate',
      improvement: '95% fewer issues',
      confidence: 87,
      status: 'pending',
      actions: [
        'Enable predictive scaling algorithm',
        'Configure traffic pattern analysis',
        'Set up scaling policies'
      ],
      metrics: {
        current: 12,
        projected: 1,
        unit: 'issues/month'
      }
    },
    {
      id: '4',
      type: 'security',
      title: 'Automated Security Patching',
      description: 'Enable automatic security updates to protect against 23 known vulnerabilities.',
      impact: 'high',
      effort: 'easy',
      confidence: 96,
      status: 'pending',
      actions: [
        'Enable automatic patch management',
        'Configure maintenance windows',
        'Set up rollback procedures'
      ],
      metrics: {
        current: 23,
        projected: 0,
        unit: 'vulnerabilities'
      }
    }
  ])

  const [insights, setInsights] = useState<OptimizationInsight[]>([
    {
      id: '1',
      category: 'Performance',
      title: 'Response Time',
      value: '245ms',
      trend: 'down',
      recommendation: 'Enable response compression',
      autoFixable: true
    },
    {
      id: '2',
      category: 'Cost',
      title: 'Monthly Spend',
      value: '$680',
      trend: 'up',
      recommendation: 'Right-size instances',
      autoFixable: true
    },
    {
      id: '3',
      category: 'Efficiency',
      title: 'CPU Utilization',
      value: '68%',
      trend: 'stable',
      recommendation: 'Optimize workload distribution',
      autoFixable: false
    },
    {
      id: '4',
      category: 'Reliability',
      title: 'Uptime',
      value: '99.9%',
      trend: 'stable',
      recommendation: 'Add health checks',
      autoFixable: true
    }
  ])

  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [autoOptimization, setAutoOptimization] = useState(false)

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'moderate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'complex': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const implementRecommendation = (recommendationId: string) => {
    setRecommendations(prev => prev.map(rec => 
      rec.id === recommendationId ? { ...rec, status: 'implemented' as const } : rec
    ))
  }

  const dismissRecommendation = (recommendationId: string) => {
    setRecommendations(prev => prev.map(rec => 
      rec.id === recommendationId ? { ...rec, status: 'dismissed' as const } : rec
    ))
  }

  const runAIAnalysis = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
      // Simulate new insights
      setInsights(prev => prev.map(insight => ({
        ...insight,
        value: Math.random() > 0.5 ? 
          (parseFloat(insight.value) * (0.9 + Math.random() * 0.2)).toFixed(1) + insight.value.replace(/[0-9.]/g, '') :
          insight.value
      })))
    }, 3000)
  }

  const applyAutoOptimization = () => {
    setAutoOptimization(true)
    setTimeout(() => {
      setAutoOptimization(false)
      // Implement auto-optimization logic
      setRecommendations(prev => prev.map(rec => 
        rec.autoFixable ? { ...rec, status: 'implemented' as const } : rec
      ))
    }, 5000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">AI-Powered Optimization</h2>
          <p className="text-muted-foreground">Intelligent recommendations to optimize performance and costs</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            onClick={runAIAnalysis}
            disabled={isAnalyzing}
          >
            <Brain className="w-4 h-4 mr-2" />
            {isAnalyzing ? 'Analyzing...' : 'Run AI Analysis'}
          </Button>
          <Button
            onClick={applyAutoOptimization}
            disabled={autoOptimization}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {autoOptimization ? 'Optimizing...' : 'Auto-Optimize'}
          </Button>
        </div>
      </div>

      {/* AI Optimization Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Potential Savings</p>
                <p className="text-2xl font-bold">$485/mo</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <div className="flex items-center mt-2">
              <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-500">28% reduction</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Performance Gain</p>
                <p className="text-2xl font-bold">+45%</p>
              </div>
              <Gauge className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-blue-500 mr-1" />
              <span className="text-sm text-blue-500">Faster response</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">AI Confidence</p>
                <p className="text-2xl font-bold">91%</p>
              </div>
              <Brain className="w-8 h-8 text-purple-600" />
            </div>
            <div className="flex items-center mt-2">
              <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-500">High accuracy</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Issues</p>
                <p className="text-2xl font-bold">7</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
            <div className="flex items-center mt-2">
              <Target className="w-4 h-4 text-orange-500 mr-1" />
              <span className="text-sm text-orange-500">Actionable</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="recommendations" className="space-y-6">
        <TabsList>
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
          <TabsTrigger value="insights">Real-time Insights</TabsTrigger>
          <TabsTrigger value="automation">Smart Automation</TabsTrigger>
          <TabsTrigger value="predictions">Predictive Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recommendations.map((rec) => (
              <Card key={rec.id} className={`hover:shadow-lg transition-shadow ${
                rec.status === 'implemented' ? 'border-green-200 bg-green-50 dark:bg-green-950' :
                rec.status === 'dismissed' ? 'border-gray-200 bg-gray-50 dark:bg-gray-950' : ''
              }`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        rec.type === 'cost' ? 'bg-green-100' :
                        rec.type === 'performance' ? 'bg-blue-100' :
                        rec.type === 'scaling' ? 'bg-purple-100' : 'bg-red-100'
                      }`}>
                        {rec.type === 'cost' ? <DollarSign className="w-4 h-4" /> :
                         rec.type === 'performance' ? <Gauge className="w-4 h-4" /> :
                         rec.type === 'scaling' ? <Activity className="w-4 h-4" /> :
                         <Shield className="w-4 h-4" />}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{rec.title}</CardTitle>
                        <CardDescription>{rec.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      <Badge className={getImpactColor(rec.impact)}>
                        {rec.impact} impact
                      </Badge>
                      <Badge className={getEffortColor(rec.effort)}>
                        {rec.effort}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Metrics Comparison */}
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <p className="text-sm text-muted-foreground">Current</p>
                        <p className="font-medium">{rec.metrics.current} {rec.metrics.unit}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Projected</p>
                        <p className="font-medium text-green-600">{rec.metrics.projected} {rec.metrics.unit}</p>
                      </div>
                    </div>

                    {/* Benefits */}
                    {(rec.savings || rec.improvement) && (
                      <div className="flex items-center space-x-2">
                        <Lightbulb className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium">
                          {rec.savings || rec.improvement}
                        </span>
                      </div>
                    )}

                    {/* Confidence Score */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">AI Confidence</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${rec.confidence}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{rec.confidence}%</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div>
                      <p className="text-sm font-medium mb-2">Recommended Actions:</p>
                      <ul className="text-sm space-y-1">
                        {rec.actions.map((action, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    {rec.status === 'pending' && (
                      <div className="flex items-center space-x-2 pt-3 border-t">
                        <Button
                          size="sm"
                          onClick={() => implementRecommendation(rec.id)}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Implement
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => dismissRecommendation(rec.id)}
                        >
                          Dismiss
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.map((insight) => (
              <Card key={insight.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{insight.title}</CardTitle>
                      <CardDescription>{insight.category}</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        insight.trend === 'up' ? 'bg-red-100' :
                        insight.trend === 'down' ? 'bg-green-100' : 'bg-blue-100'
                      }`}>
                        {insight.trend === 'up' ? <TrendingUp className="w-4 h-4 text-red-500" /> :
                         insight.trend === 'down' ? <TrendingDown className="w-4 h-4 text-green-500" /> :
                         <Activity className="w-4 h-4 text-blue-500" />}
                      </div>
                      <span className="text-2xl font-bold">{insight.value}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Lightbulb className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">{insight.recommendation}</span>
                    </div>
                    {insight.autoFixable && (
                      <Button size="sm" variant="outline">
                        <Bot className="w-4 h-4 mr-2" />
                        Auto-Fix
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Smart Scaling Rules</CardTitle>
                <CardDescription>AI-powered auto-scaling based on traffic patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { rule: 'CPU-based scaling', status: 'active', performance: '+23%' },
                    { rule: 'Memory-based scaling', status: 'active', performance: '+18%' },
                    { rule: 'Predictive scaling', status: 'testing', performance: '+45%' },
                    { rule: 'Time-based scaling', status: 'inactive', performance: '+12%' }
                  ].map((rule, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{rule.rule}</p>
                        <p className="text-sm text-muted-foreground">Performance gain: {rule.performance}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={rule.status === 'active' ? 'secondary' : 'outline'}>
                          {rule.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Automated Optimizations</CardTitle>
                <CardDescription>Scheduled AI optimizations for your infrastructure</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { task: 'Resource optimization', schedule: 'Daily', lastRun: '2 hours ago' },
                    { task: 'Security patching', schedule: 'Weekly', lastRun: '3 days ago' },
                    { task: 'Performance tuning', schedule: 'Monthly', lastRun: '12 days ago' },
                    { task: 'Cost analysis', schedule: 'Weekly', lastRun: '5 days ago' }
                  ].map((task, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{task.task}</p>
                        <p className="text-sm text-muted-foreground">{task.schedule} • Last: {task.lastRun}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Predictive Analytics</CardTitle>
              <CardDescription>AI-powered predictions for capacity planning and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 border rounded-lg">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-medium mb-2">Traffic Forecast</h3>
                  <p className="text-2xl font-bold mb-2">+32%</p>
                  <p className="text-sm text-muted-foreground">Expected increase in next 30 days</p>
                </div>
                <div className="text-center p-6 border rounded-lg">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-medium mb-2">Cost Projection</h3>
                  <p className="text-2xl font-bold mb-2">$845</p>
                  <p className="text-sm text-muted-foreground">Estimated monthly cost with growth</p>
                </div>
                <div className="text-center p-6 border rounded-lg">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Server className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="font-medium mb-2">Resource Needs</h3>
                  <p className="text-2xl font-bold mb-2">+2 instances</p>
                  <p className="text-sm text-muted-foreground">Additional resources recommended</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}