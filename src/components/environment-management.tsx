'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Globe, 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  Plus,
  Settings,
  ExternalLink,
  Lock,
  RefreshCw,
  Trash2
} from 'lucide-react'

interface Environment {
  id: string
  name: string
  type: 'development' | 'staging' | 'production'
  domain: string
  status: 'active' | 'inactive' | 'pending'
  ssl: boolean
  sslExpiry?: string
  lastDeploy: string
  projects: number
  variables: number
  created: string
}

interface CustomDomain {
  id: string
  domain: string
  environment: string
  status: 'active' | 'pending' | 'error'
  ssl: boolean
  sslExpiry?: string
  dns: {
    type: string
    name: string
    value: string
  }
  created: string
}

export default function EnvironmentManagement() {
  const [environments, setEnvironments] = useState<Environment[]>([
    {
      id: '1',
      name: 'Production',
      type: 'production',
      domain: 'app.company.com',
      status: 'active',
      ssl: true,
      sslExpiry: '2024-04-15',
      lastDeploy: '2 hours ago',
      projects: 3,
      variables: 12,
      created: '2024-01-01'
    },
    {
      id: '2',
      name: 'Staging',
      type: 'staging',
      domain: 'staging.company.com',
      status: 'active',
      ssl: true,
      sslExpiry: '2024-03-20',
      lastDeploy: '4 hours ago',
      projects: 3,
      variables: 10,
      created: '2024-01-02'
    },
    {
      id: '3',
      name: 'Development',
      type: 'development',
      domain: 'dev.company.com',
      status: 'active',
      ssl: false,
      lastDeploy: '1 day ago',
      projects: 2,
      variables: 8,
      created: '2024-01-03'
    }
  ])

  const [customDomains, setCustomDomains] = useState<CustomDomain[]>([
    {
      id: '1',
      domain: 'www.company.com',
      environment: 'Production',
      status: 'active',
      ssl: true,
      sslExpiry: '2024-04-15',
      dns: {
        type: 'CNAME',
        name: 'www',
        value: 'app.company.com'
      },
      created: '2024-01-05'
    },
    {
      id: '2',
      domain: 'api.company.com',
      environment: 'Production',
      status: 'pending',
      ssl: false,
      dns: {
        type: 'A',
        name: 'api',
        value: '34.123.45.67'
      },
      created: '2024-01-10'
    }
  ])

  const [newDomain, setNewDomain] = useState('')
  const [selectedEnv, setSelectedEnv] = useState('')

  const getEnvironmentColor = (type: string) => {
    switch (type) {
      case 'production': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'staging': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'development': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'error': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const addCustomDomain = () => {
    if (newDomain && selectedEnv) {
      const domain: CustomDomain = {
        id: Date.now().toString(),
        domain: newDomain,
        environment: selectedEnv,
        status: 'pending',
        ssl: false,
        dns: {
          type: 'CNAME',
          name: newDomain.split('.')[0],
          value: `${selectedEnv.toLowerCase()}.company.com`
        },
        created: new Date().toISOString().split('T')[0]
      }
      setCustomDomains([...customDomains, domain])
      setNewDomain('')
      setSelectedEnv('')
    }
  }

  const removeDomain = (domainId: string) => {
    setCustomDomains(customDomains.filter(d => d.id !== domainId))
  }

  const renewSSL = (envId: string) => {
    setEnvironments(environments.map(env => {
      if (env.id === envId) {
        const expiry = new Date()
        expiry.setMonth(expiry.getMonth() + 3)
        return { ...env, sslExpiry: expiry.toISOString().split('T')[0] }
      }
      return env
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Environment Management</h2>
          <p className="text-muted-foreground">Manage deployment environments and custom domains</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Environment
        </Button>
      </div>

      <Tabs defaultValue="environments" className="space-y-6">
        <TabsList>
          <TabsTrigger value="environments">Environments</TabsTrigger>
          <TabsTrigger value="domains">Custom Domains</TabsTrigger>
          <TabsTrigger value="ssl">SSL Certificates</TabsTrigger>
        </TabsList>

        <TabsContent value="environments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {environments.map((env) => (
              <Card key={env.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Globe className="w-5 h-5" />
                      <CardTitle className="text-lg">{env.name}</CardTitle>
                    </div>
                    <Badge className={getEnvironmentColor(env.type)}>
                      {env.type}
                    </Badge>
                  </div>
                  <CardDescription>{env.domain}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <Badge className={getStatusColor(env.status)}>
                        {env.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">SSL</span>
                      <div className="flex items-center space-x-2">
                        {env.ssl ? (
                          <>
                            <Shield className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Active</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                            <span className="text-sm">Not configured</span>
                          </>
                        )}
                      </div>
                    </div>
                    {env.sslExpiry && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">SSL Expires</span>
                        <span className="text-sm">{env.sslExpiry}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Projects</span>
                      <span className="text-sm">{env.projects}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Last Deploy</span>
                      <span className="text-sm">{env.lastDeploy}</span>
                    </div>
                    <div className="pt-3 border-t space-y-2">
                      <Button variant="outline" size="sm" className="w-full">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                      {env.ssl && env.sslExpiry && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => renewSSL(env.id)}
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Renew SSL
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Environment Variables</CardTitle>
              <CardDescription>Manage environment-specific configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {environments.map((env) => (
                  <div key={env.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Badge className={getEnvironmentColor(env.type)}>
                          {env.name}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {env.variables} variables
                        </span>
                      </div>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-2" />
                        Manage
                      </Button>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Common variables: DATABASE_URL, API_KEY, JWT_SECRET
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="domains" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add Custom Domain</CardTitle>
              <CardDescription>Connect your custom domain to an environment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter domain (e.g., app.yourcompany.com)"
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  className="flex-1"
                />
                <select
                  value={selectedEnv}
                  onChange={(e) => setSelectedEnv(e.target.value)}
                  className="px-3 py-2 border rounded-md bg-background"
                >
                  <option value="">Select Environment</option>
                  {environments.map((env) => (
                    <option key={env.id} value={env.name}>{env.name}</option>
                  ))}
                </select>
                <Button onClick={addCustomDomain}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Domain
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Custom Domains</CardTitle>
              <CardDescription>Manage your custom domain configurations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {customDomains.map((domain) => (
                  <div key={domain.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Globe className="w-5 h-5" />
                        <div>
                          <p className="font-medium">{domain.domain}</p>
                          <p className="text-sm text-muted-foreground">
                            Points to {domain.environment}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(domain.status)}>
                          {domain.status}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeDomain(domain.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">SSL Status</span>
                        <div className="flex items-center space-x-2">
                          {domain.ssl ? (
                            <>
                              <Shield className="w-4 h-4 text-green-500" />
                              <span className="text-sm">Active</span>
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="w-4 h-4 text-yellow-500" />
                              <span className="text-sm">Pending</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
                        <p className="text-sm font-medium mb-2">DNS Configuration</p>
                        <div className="text-xs space-y-1">
                          <p>Type: <span className="font-mono">{domain.dns.type}</span></p>
                          <p>Name: <span className="font-mono">{domain.dns.name}</span></p>
                          <p>Value: <span className="font-mono">{domain.dns.value}</span></p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ssl" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>SSL Certificate Status</CardTitle>
                <CardDescription>Monitor and manage SSL certificates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {environments.filter(env => env.ssl).map((env) => (
                    <div key={env.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Shield className="w-5 h-5 text-green-500" />
                          <span className="font-medium">{env.domain}</span>
                        </div>
                        <Badge variant="secondary">Active</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Expires</span>
                          <span>{env.sslExpiry}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Issuer</span>
                          <span>Let's Encrypt</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Auto-renew</span>
                          <span className="text-green-600">Enabled</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>SSL Configuration</CardTitle>
                <CardDescription>SSL certificate settings and policies</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">Auto-renewal</span>
                      <Badge variant="secondary">Enabled</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Certificates are automatically renewed 30 days before expiration
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">HTTP to HTTPS</span>
                      <Badge variant="secondary">Enabled</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      All HTTP traffic is automatically redirected to HTTPS
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">HSTS</span>
                      <Badge variant="secondary">Enabled</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      HTTP Strict Transport Security is enforced for better security
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}