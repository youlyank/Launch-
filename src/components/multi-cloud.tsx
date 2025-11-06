'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Cloud, 
  Server, 
  Database, 
  Globe,
  Shield,
  DollarSign,
  Activity,
  CheckCircle,
  AlertTriangle,
  Settings,
  Plus,
  ArrowRight,
  Zap,
  Lock,
  BarChart3,
  Clock,
  TrendingUp,
  Users,
  Key,
  Copy,
  ExternalLink
} from 'lucide-react'

interface CloudProvider {
  id: string
  name: string
  logo: string
  status: 'connected' | 'disconnected' | 'error'
  region: string
  services: number
  cost: number
  lastSync: string
  features: string[]
}

interface CloudService {
  id: string
  name: string
  provider: string
  type: 'compute' | 'storage' | 'database' | 'network' | 'ai'
  status: 'running' | 'stopped' | 'error'
  region: string
  cost: number
  performance: number
  usage: number
}

interface MultiCloudConfig {
  id: string
  name: string
  providers: string[]
  strategy: 'active-active' | 'active-passive' | 'disaster-recovery'
  status: 'active' | 'inactive' | 'testing'
  healthScore: number
  costOptimization: number
  lastFailover?: string
}

export default function MultiCloudSupport() {
  const [providers, setProviders] = useState<CloudProvider[]>([
    {
      id: '1',
      name: 'Amazon Web Services',
      logo: 'aws',
      status: 'connected',
      region: 'us-west-2',
      services: 12,
      cost: 345,
      lastSync: '2 minutes ago',
      features: ['EC2', 'S3', 'RDS', 'Lambda', 'CloudFront']
    },
    {
      id: '2',
      name: 'Google Cloud Platform',
      logo: 'gcp',
      status: 'connected',
      region: 'us-central1',
      services: 8,
      cost: 278,
      lastSync: '5 minutes ago',
      features: ['Compute Engine', 'Cloud Storage', 'Cloud SQL', 'Cloud Run']
    },
    {
      id: '3',
      name: 'Microsoft Azure',
      logo: 'azure',
      status: 'disconnected',
      region: 'eastus',
      services: 0,
      cost: 0,
      lastSync: 'Never',
      features: ['Virtual Machines', 'Blob Storage', 'Azure SQL', 'App Service']
    }
  ])

  const [services, setServices] = useState<CloudService[]>([
    {
      id: '1',
      name: 'web-app-prod',
      provider: 'AWS',
      type: 'compute',
      status: 'running',
      region: 'us-west-2',
      cost: 125,
      performance: 94,
      usage: 68
    },
    {
      id: '2',
      name: 'api-service',
      provider: 'GCP',
      type: 'compute',
      status: 'running',
      region: 'us-central1',
      cost: 89,
      performance: 91,
      usage: 72
    },
    {
      id: '3',
      name: 'database-main',
      provider: 'AWS',
      type: 'database',
      status: 'running',
      region: 'us-west-2',
      cost: 156,
      performance: 88,
      usage: 45
    },
    {
      id: '4',
      name: 'storage-bucket',
      provider: 'GCP',
      type: 'storage',
      status: 'running',
      region: 'us-central1',
      cost: 34,
      performance: 98,
      usage: 23
    }
  ])

  const [configs, setConfigs] = useState<MultiCloudConfig[]>([
    {
      id: '1',
      name: 'Global Load Balancing',
      providers: ['AWS', 'GCP'],
      strategy: 'active-active',
      status: 'active',
      healthScore: 96,
      costOptimization: 23
    },
    {
      id: '2',
      name: 'Disaster Recovery',
      providers: ['AWS', 'GCP', 'Azure'],
      strategy: 'disaster-recovery',
      status: 'testing',
      healthScore: 88,
      costOptimization: 15,
      lastFailover: '2024-01-10T14:30:00Z'
    }
  ])

  const getProviderIcon = (provider: string) => {
    switch (provider.toLowerCase()) {
      case 'aws': return <Cloud className="w-5 h-5 text-orange-500" />
      case 'gcp': return <Cloud className="w-5 h-5 text-blue-500" />
      case 'azure': return <Cloud className="w-5 h-5 text-cyan-500" />
      default: return <Cloud className="w-5 h-5" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
      case 'running':
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'disconnected':
      case 'stopped':
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      case 'error': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'testing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'compute': return <Server className="w-4 h-4" />
      case 'storage': return <Database className="w-4 h-4" />
      case 'database': return <Database className="w-4 h-4" />
      case 'network': return <Globe className="w-4 h-4" />
      case 'ai': return <Zap className="w-4 h-4" />
      default: return <Server className="w-4 h-4" />
    }
  }

  const connectProvider = (providerId: string) => {
    setProviders(prev => prev.map(provider => 
      provider.id === providerId 
        ? { ...provider, status: 'connected' as const, lastSync: 'Just now' }
        : provider
    ))
  }

  const syncProvider = (providerId: string) => {
    setProviders(prev => prev.map(provider => 
      provider.id === providerId 
        ? { ...provider, lastSync: 'Just now' }
        : provider
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Multi-Cloud Support</h2>
          <p className="text-muted-foreground">Manage resources across multiple cloud providers</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Provider
        </Button>
      </div>

      {/* Multi-Cloud Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Providers</p>
                <p className="text-2xl font-bold">{providers.filter(p => p.status === 'connected').length}</p>
              </div>
              <Cloud className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Services</p>
                <p className="text-2xl font-bold">{services.length}</p>
              </div>
              <Server className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Monthly Cost</p>
                <p className="text-2xl font-bold">${providers.reduce((sum, p) => sum + p.cost, 0)}</p>
              </div>
              <DollarSign className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Health Score</p>
                <p className="text-2xl font-bold">94%</p>
              </div>
              <Activity className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="providers" className="space-y-6">
        <TabsList>
          <TabsTrigger value="providers">Cloud Providers</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="configurations">Configurations</TabsTrigger>
          <TabsTrigger value="cost">Cost Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="providers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {providers.map((provider) => (
              <Card key={provider.id} className={`hover:shadow-lg transition-shadow ${
                provider.status === 'connected' ? 'border-green-200' : 'border-gray-200'
              }`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getProviderIcon(provider.name)}
                      <div>
                        <CardTitle className="text-lg">{provider.name}</CardTitle>
                        <CardDescription>{provider.region}</CardDescription>
                      </div>
                    </div>
                    <Badge className={getStatusColor(provider.status)}>
                      {provider.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Services:</span>
                        <p className="font-medium">{provider.services}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cost:</span>
                        <p className="font-medium">${provider.cost}/mo</p>
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-sm text-muted-foreground">Features:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {provider.features.slice(0, 3).map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {provider.features.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{provider.features.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last sync:</span>
                      <span className="font-medium">{provider.lastSync}</span>
                    </div>

                    <div className="flex items-center space-x-2 pt-3 border-t">
                      {provider.status === 'connected' ? (
                        <>
                          <Button variant="outline" size="sm" onClick={() => syncProvider(provider.id)}>
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Sync
                          </Button>
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4 mr-2" />
                            Configure
                          </Button>
                        </>
                      ) : (
                        <Button 
                          size="sm" 
                          className="w-full"
                          onClick={() => connectProvider(provider.id)}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Connect
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {services.map((service) => (
              <Card key={service.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getServiceIcon(service.type)}
                      <div>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <CardDescription>{service.provider} • {service.region}</CardDescription>
                      </div>
                    </div>
                    <Badge className={getStatusColor(service.status)}>
                      {service.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Cost:</span>
                        <p className="font-medium">${service.cost}/mo</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Performance:</span>
                        <p className="font-medium">{service.performance}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Usage:</span>
                        <p className="font-medium">{service.usage}%</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Performance</span>
                        <span className="text-sm font-medium">{service.performance}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${service.performance}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Usage</span>
                        <span className="text-sm font-medium">{service.usage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${service.usage}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 pt-3 border-t">
                      <Button variant="outline" size="sm">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Metrics
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="configurations" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {configs.map((config) => (
              <Card key={config.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{config.name}</CardTitle>
                      <CardDescription>{config.strategy.replace('-', ' ').toUpperCase()}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(config.status)}>
                      {config.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-muted-foreground">Providers:</span>
                      <div className="flex items-center space-x-2 mt-1">
                        {config.providers.map((provider, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {provider}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Health Score:</span>
                        <p className="font-medium">{config.healthScore}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cost Optimization:</span>
                        <p className="font-medium">{config.costOptimization}%</p>
                      </div>
                    </div>

                    {config.lastFailover && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Last Failover:</span>
                        <p className="font-medium">
                          {new Date(config.lastFailover).toLocaleString()}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center space-x-2 pt-3 border-t">
                      <Button variant="outline" size="sm">
                        <Activity className="w-4 h-4 mr-2" />
                        Test Failover
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cost" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cost Breakdown by Provider</CardTitle>
                <CardDescription>Monthly costs across all cloud providers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {providers.filter(p => p.status === 'connected').map((provider) => (
                    <div key={provider.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        {getProviderIcon(provider.name)}
                        <div>
                          <p className="font-medium">{provider.name}</p>
                          <p className="text-sm text-muted-foreground">{provider.services} services</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${provider.cost}</p>
                        <p className="text-sm text-muted-foreground">per month</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cost Optimization Opportunities</CardTitle>
                <CardDescription>AI-powered recommendations to reduce costs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      title: 'Right-size AWS instances',
                      savings: '$85/month',
                      effort: 'Low',
                      confidence: 92
                    },
                    {
                      title: 'Use GCP preemptible VMs',
                      savings: '$45/month',
                      effort: 'Medium',
                      confidence: 87
                    },
                    {
                      title: 'Enable Azure reserved instances',
                      savings: '$120/month',
                      effort: 'Low',
                      confidence: 95
                    }
                  ].map((opportunity, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{opportunity.title}</p>
                        <span className="text-green-600 font-medium">{opportunity.savings}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Effort: {opportunity.effort}</span>
                        <span className="text-muted-foreground">Confidence: {opportunity.confidence}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}