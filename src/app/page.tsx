'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { 
  Github, 
  Container, 
  Cloud, 
  Zap, 
  Users, 
  TrendingUp, 
  Play, 
  Settings, 
  BookOpen,
  Rocket,
  Shield,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Clock,
  Bell
} from 'lucide-react'
import TutorialPage from '@/components/tutorial-page'
import NotificationCenter from '@/components/notification-center'

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview')
  const [showTutorial, setShowTutorial] = useState(false)

  if (showTutorial) {
    return <TutorialPage />
  }

  const quickActions = [
    { 
      title: 'Connect GitHub', 
      description: 'Link your repositories', 
      icon: Github, 
      color: 'bg-gray-900',
      action: 'github'
    },
    { 
      title: 'Create Container', 
      description: 'Build Docker images', 
      icon: Container, 
      color: 'bg-blue-600',
      action: 'docker'
    },
    { 
      title: 'Deploy to K8s', 
      description: 'Launch to Kubernetes', 
      icon: Cloud, 
      color: 'bg-blue-500',
      action: 'kubernetes'
    },
    { 
      title: 'Setup Workflow', 
      description: 'Automate deployments', 
      icon: Zap, 
      color: 'bg-yellow-500',
      action: 'workflow'
    }
  ]

  const stats = [
    { label: 'Active Projects', value: '12', change: '+2', icon: Rocket },
    { label: 'Deployments', value: '48', change: '+8', icon: Cloud },
    { label: 'Team Members', value: '6', change: '+1', icon: Users },
    { label: 'Uptime', value: '99.9%', change: 'Stable', icon: TrendingUp }
  ]

  const recentActivity = [
    { 
      id: 1, 
      action: 'Deployment successful', 
      project: 'web-app-v2', 
      time: '2 minutes ago',
      status: 'success'
    },
    { 
      id: 2, 
      action: 'GitHub sync completed', 
      project: 'api-service', 
      time: '15 minutes ago',
      status: 'success'
    },
    { 
      id: 3, 
      action: 'Container build failed', 
      project: 'mobile-app', 
      time: '1 hour ago',
      status: 'error'
    },
    { 
      id: 4, 
      action: 'Kubernetes scaling', 
      project: 'web-app-v2', 
      time: '2 hours ago',
      status: 'success'
    }
  ]

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$29',
      description: 'Perfect for small teams',
      features: [
        '3 Projects',
        'Basic GitHub Integration',
        'Simple Docker Support',
        'Community Support',
        'Basic Analytics'
      ],
      highlighted: false
    },
    {
      name: 'Professional',
      price: '$99',
      description: 'Best for growing teams',
      features: [
        'Unlimited Projects',
        'Full GitHub Integration',
        'Advanced Docker & K8s',
        'Priority Support',
        'Advanced Analytics',
        'Custom Workflows',
        'Team Collaboration'
      ],
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: [
        'Everything in Pro',
        'Custom Integrations',
        'Dedicated Support',
        'On-Premise Options',
        'Advanced Security',
        'SLA Guarantee',
        'Custom Training'
      ],
      highlighted: false
    }
  ]

  const workflowTemplates = [
    {
      name: 'Simple Web App',
      description: 'Deploy a basic web application',
      difficulty: 'Easy',
      time: '5 min',
      icon: Rocket
    },
    {
      name: 'API Service',
      description: 'Deploy REST API with database',
      difficulty: 'Medium',
      time: '10 min',
      icon: Container
    },
    {
      name: 'Microservices',
      description: 'Deploy multiple connected services',
      difficulty: 'Advanced',
      time: '20 min',
      icon: Cloud
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm dark:bg-slate-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">DevPlatform Pro</span>
              </div>
              <Badge variant="secondary">Non-Tech Friendly</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <NotificationCenter />
              <Button variant="ghost" size="sm" onClick={() => setShowTutorial(true)}>
                <BookOpen className="w-4 h-4 mr-2" />
                Tutorial
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button size="sm">
                <DollarSign className="w-4 h-4 mr-2" />
                Upgrade
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            GitHub + Docker + Kubernetes Made Simple
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            No-code platform that transforms complex DevOps into simple clicks. 
            Perfect for non-technical founders, small teams, and startups.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <Play className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8" onClick={() => setShowTutorial(true)}>
              <BookOpen className="w-5 h-5 mr-2" />
              Watch Tutorial
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-500">{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="github">GitHub</TabsTrigger>
            <TabsTrigger value="docker">Docker</TabsTrigger>
            <TabsTrigger value="kubernetes">Kubernetes</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Quick Actions */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickActions.map((action, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 rounded-lg border">
                        <div className="flex items-center space-x-4">
                          <div className={`w-2 h-2 rounded-full ${
                            activity.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                          }`} />
                          <div>
                            <p className="font-medium">{activity.action}</p>
                            <p className="text-sm text-muted-foreground">{activity.project}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{activity.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Workflow Templates */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Workflow Templates</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {workflowTemplates.map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <template.icon className="w-8 h-8 text-blue-600" />
                        <Badge variant={
                          template.difficulty === 'Easy' ? 'secondary' :
                          template.difficulty === 'Medium' ? 'default' : 'destructive'
                        }>
                          {template.difficulty}
                        </Badge>
                      </div>
                      <CardTitle>{template.name}</CardTitle>
                      <CardDescription>{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 inline mr-1" />
                          {template.time}
                        </span>
                        <Button size="sm">Use Template</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* GitHub Tab */}
          <TabsContent value="github" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Github className="w-6 h-6 mr-2" />
                    GitHub Integration
                  </CardTitle>
                  <CardDescription>
                    Connect your GitHub repositories to enable automated deployments
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span>Connection Status</span>
                      <Badge variant="secondary">Not Connected</Badge>
                    </div>
                    <Button className="w-full">
                      <Github className="w-4 h-4 mr-2" />
                      Connect GitHub Account
                    </Button>
                  </div>
                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-2">Connected Repositories</h4>
                    <p className="text-sm text-muted-foreground">No repositories connected yet</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>GitHub Features</CardTitle>
                  <CardDescription>
                    What you can do with GitHub integration
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      'Automatic deployments on push',
                      'Pull request previews',
                      'Branch-based environments',
                      'GitHub Actions integration',
                      'Code quality checks',
                      'Security scanning'
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Docker Tab */}
          <TabsContent value="docker" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Container className="w-6 h-6 mr-2" />
                    Docker Management
                  </CardTitle>
                  <CardDescription>
                    Build and manage Docker containers without writing Dockerfiles
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Project Type</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>Node.js App</option>
                      <option>Python App</option>
                      <option>Static Website</option>
                      <option>Database</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Port</label>
                    <input type="number" className="w-full p-2 border rounded-md" placeholder="3000" />
                  </div>
                  <Button className="w-full">
                    <Container className="w-4 h-4 mr-2" />
                    Build Container
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Active Containers</CardTitle>
                  <CardDescription>
                    Currently running Docker containers
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">web-app-prod</span>
                        <Badge variant="secondary">Running</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>Image: node:18-alpine</p>
                        <p>Port: 3000 → 80</p>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">api-service</span>
                        <Badge variant="secondary">Running</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>Image: python:3.11</p>
                        <p>Port: 8000 → 80</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Kubernetes Tab */}
          <TabsContent value="kubernetes" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Cloud className="w-6 h-6 mr-2" />
                  Kubernetes Deployment Wizard
                </CardTitle>
                <CardDescription>
                  Deploy to Kubernetes with our simplified interface
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold">1</span>
                        </div>
                        <h3 className="font-medium">Select Application</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">Choose your container to deploy</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold">2</span>
                        </div>
                        <h3 className="font-medium">Configure Resources</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">Set CPU, memory, and scaling</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold">3</span>
                        </div>
                        <h3 className="font-medium">Deploy</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">Launch to your cluster</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Replicas</label>
                        <input type="number" className="w-full p-2 border rounded-md" defaultValue="3" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">CPU Request</label>
                        <select className="w-full p-2 border rounded-md">
                          <option>100m</option>
                          <option>250m</option>
                          <option>500m</option>
                          <option>1000m</option>
                        </select>
                      </div>
                    </div>
                    <Button className="w-full">
                      <Rocket className="w-4 h-4 mr-2" />
                      Deploy to Kubernetes
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pricing Tab */}
          <TabsContent value="pricing" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
              <p className="text-muted-foreground">Choose the plan that fits your needs</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <Card key={index} className={`relative ${plan.highlighted ? 'border-blue-500 shadow-lg' : ''}`}>
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-blue-500">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="text-4xl font-bold">
                      {plan.price}
                      {plan.price !== 'Custom' && <span className="text-lg font-normal text-muted-foreground">/month</span>}
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full" variant={plan.highlighted ? 'default' : 'outline'}>
                      {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>What's Included for Non-Technical Users?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3 flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-green-500" />
                      Setup & Onboarding
                    </h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Personal setup consultation</li>
                      <li>• Team training sessions</li>
                      <li>• Custom workflow creation</li>
                      <li>• 24/7 priority support</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3 flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                      Done-For-You Services
                    </h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Initial project setup ($500-2000)</li>
                      <li>• Custom integrations ($300-1000)</li>
                      <li>• Migration assistance ($400-1500)</li>
                      <li>• Ongoing management ($200-800/month)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}