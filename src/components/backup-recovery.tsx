'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Database, 
  CloudDownload, 
  Upload, 
  Shield, 
  Clock,
  CheckCircle,
  AlertTriangle,
  Calendar,
  HardDrive,
  RefreshCw,
  Play,
  Pause,
  Settings
} from 'lucide-react'

interface Backup {
  id: string
  name: string
  type: 'manual' | 'automatic'
  size: string
  status: 'completed' | 'in_progress' | 'failed'
  created: string
  location: string
  projects: string[]
  environment: string
}

interface RecoveryPlan {
  id: string
  name: string
  description: string
  lastTest: string
  status: 'tested' | 'pending' | 'failed'
  rto: string // Recovery Time Objective
  rpo: string // Recovery Point Objective
  environments: string[]
}

export default function BackupRecovery() {
  const [backups, setBackups] = useState<Backup[]>([
    {
      id: '1',
      name: 'Daily Production Backup',
      type: 'automatic',
      size: '2.4 GB',
      status: 'completed',
      created: '2024-01-15T02:00:00Z',
      location: 'AWS S3 (us-west-2)',
      projects: ['web-app-v2', 'api-service', 'database'],
      environment: 'Production'
    },
    {
      id: '2',
      name: 'Weekly Full Backup',
      type: 'automatic',
      size: '8.7 GB',
      status: 'completed',
      created: '2024-01-14T01:00:00Z',
      location: 'AWS S3 (us-west-2)',
      projects: ['web-app-v2', 'api-service', 'database', 'mobile-app'],
      environment: 'All'
    },
    {
      id: '3',
      name: 'Pre-Deployment Backup',
      type: 'manual',
      size: '1.2 GB',
      status: 'completed',
      created: '2024-01-15T08:30:00Z',
      location: 'AWS S3 (us-west-2)',
      projects: ['web-app-v2'],
      environment: 'Production'
    },
    {
      id: '4',
      name: 'Incremental Backup',
      type: 'automatic',
      size: '156 MB',
      status: 'in_progress',
      created: '2024-01-15T10:00:00Z',
      location: 'AWS S3 (us-west-2)',
      projects: ['api-service'],
      environment: 'Staging'
    }
  ])

  const [recoveryPlans, setRecoveryPlans] = useState<RecoveryPlan[]>([
    {
      id: '1',
      name: 'Production Recovery Plan',
      description: 'Complete recovery of production environment',
      lastTest: '2024-01-10',
      status: 'tested',
      rto: '4 hours',
      rpo: '1 hour',
      environments: ['Production']
    },
    {
      id: '2',
      name: 'Partial Service Recovery',
      description: 'Recover individual services',
      lastTest: '2024-01-08',
      status: 'tested',
      rto: '30 minutes',
      rpo: '15 minutes',
      environments: ['Production', 'Staging']
    },
    {
      id: '3',
      name: 'Data Recovery Plan',
      description: 'Database and file recovery',
      lastTest: '2024-01-05',
      status: 'pending',
      rto: '2 hours',
      rpo: '30 minutes',
      environments: ['Production']
    }
  ])

  const [isCreatingBackup, setIsCreatingBackup] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'in_progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'tested': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const createBackup = () => {
    setIsCreatingBackup(true)
    // Simulate backup creation
    setTimeout(() => {
      const newBackup: Backup = {
        id: Date.now().toString(),
        name: 'Manual Backup',
        type: 'manual',
        size: '0 MB',
        status: 'in_progress',
        created: new Date().toISOString(),
        location: 'AWS S3 (us-west-2)',
        projects: ['web-app-v2'],
        environment: 'Production'
      }
      setBackups([newBackup, ...backups])
      setIsCreatingBackup(false)
    }, 1000)
  }

  const restoreBackup = (backupId: string) => {
    console.log('Restoring backup:', backupId)
    // Implement restore logic
  }

  const testRecoveryPlan = (planId: string) => {
    setRecoveryPlans(recoveryPlans.map(plan => {
      if (plan.id === planId) {
        return { ...plan, status: 'pending', lastTest: new Date().toISOString().split('T')[0] }
      }
      return plan
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Backup & Disaster Recovery</h2>
          <p className="text-muted-foreground">Protect your data with automated backups and recovery plans</p>
        </div>
        <Button onClick={createBackup} disabled={isCreatingBackup}>
          <Database className="w-4 h-4 mr-2" />
          {isCreatingBackup ? 'Creating...' : 'Create Backup'}
        </Button>
      </div>

      {/* Backup Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Backups</p>
                <p className="text-2xl font-bold">{backups.length}</p>
              </div>
              <Database className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Storage Used</p>
                <p className="text-2xl font-bold">12.5 GB</p>
              </div>
              <HardDrive className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Last Backup</p>
                <p className="text-2xl font-bold">2h ago</p>
              </div>
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold">98.5%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="backups" className="space-y-6">
        <TabsList>
          <TabsTrigger value="backups">Backups</TabsTrigger>
          <TabsTrigger value="recovery">Recovery Plans</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="backups" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Backups</CardTitle>
                  <CardDescription>View and manage your backup history</CardDescription>
                </div>
                <Button variant="outline">
                  <CloudDownload className="w-4 h-4 mr-2" />
                  Download All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {backups.map((backup) => (
                  <div key={backup.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Database className="w-5 h-5" />
                        <div>
                          <p className="font-medium">{backup.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {backup.environment} • {backup.projects.length} projects
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(backup.status)}>
                          {backup.status}
                        </Badge>
                        <Badge variant="outline">{backup.type}</Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Size:</span>
                        <p className="font-medium">{backup.size}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Created:</span>
                        <p className="font-medium">
                          {new Date(backup.created).toLocaleDateString()} {new Date(backup.created).toLocaleTimeString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Location:</span>
                        <p className="font-medium">{backup.location}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {backup.status === 'completed' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => restoreBackup(backup.id)}
                          >
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Restore
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <CloudDownload className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recovery" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recoveryPlans.map((plan) => (
              <Card key={plan.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{plan.name}</CardTitle>
                    <Badge className={getStatusColor(plan.status)}>
                      {plan.status}
                    </Badge>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">RTO:</span>
                        <p className="font-medium">{plan.rto}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">RPO:</span>
                        <p className="font-medium">{plan.rpo}</p>
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground text-sm">Environments:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {plan.environments.map((env, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {env}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="text-sm text-muted-foreground">
                        Last tested: {plan.lastTest}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => testRecoveryPlan(plan.id)}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Test Plan
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recovery Testing</CardTitle>
              <CardDescription>Test your recovery plans to ensure they work when needed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-3 mb-3">
                    <Shield className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="font-medium">Automated Testing</p>
                      <p className="text-sm text-muted-foreground">
                        Recovery plans are automatically tested monthly
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Last test: 3 days ago</span>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-3 mb-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="font-medium">Test Results</p>
                      <p className="text-sm text-muted-foreground">
                        2 of 3 plans tested successfully
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '66%' }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Backup Schedule</CardTitle>
                <CardDescription>Configure automated backup schedules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">Daily Backup</span>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Runs every day at 2:00 AM UTC
                    </p>
                    <div className="text-sm">
                      <p>Environment: Production</p>
                      <p>Retention: 30 days</p>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">Weekly Backup</span>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Runs every Sunday at 1:00 AM UTC
                    </p>
                    <div className="text-sm">
                      <p>Environment: All</p>
                      <p>Retention: 90 days</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Backup Policies</CardTitle>
                <CardDescription>Configure backup retention and policies</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">Retention Policy</span>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                    </div>
                    <div className="text-sm space-y-1">
                      <p>Daily backups: 30 days</p>
                      <p>Weekly backups: 90 days</p>
                      <p>Monthly backups: 1 year</p>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">Compression</span>
                      <Badge variant="secondary">Enabled</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Backups are compressed to save storage space
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">Encryption</span>
                      <Badge variant="secondary">Enabled</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      All backups are encrypted with AES-256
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