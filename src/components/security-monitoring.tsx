'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Lock, 
  Eye,
  FileText,
  Activity,
  Users,
  Globe,
  Database,
  Server,
  Clock,
  TrendingUp,
  TrendingDown,
  AlertCircle
} from 'lucide-react'

interface SecurityAlert {
  id: string
  type: 'critical' | 'high' | 'medium' | 'low'
  title: string
  description: string
  detected: string
  status: 'open' | 'investigating' | 'resolved'
  affected: string[]
  recommendation: string
}

interface ComplianceItem {
  id: string
  framework: string
  requirement: string
  status: 'compliant' | 'non-compliant' | 'pending'
  lastChecked: string
  evidence: string
}

export default function SecurityMonitoring() {
  const [alerts, setAlerts] = useState<SecurityAlert[]>([
    {
      id: '1',
      type: 'high',
      title: 'Unusual Login Activity',
      description: 'Multiple failed login attempts detected from unusual IP address',
      detected: '2024-01-15T09:30:00Z',
      status: 'investigating',
      affected: ['Admin Panel', 'API'],
      recommendation: 'Review access logs and consider IP whitelisting'
    },
    {
      id: '2',
      type: 'medium',
      title: 'Outdated SSL Certificate',
      description: 'SSL certificate for dev.company.com expires in 7 days',
      detected: '2024-01-15T08:00:00Z',
      status: 'open',
      affected: ['Development Environment'],
      recommendation: 'Renew SSL certificate immediately'
    },
    {
      id: '3',
      type: 'low',
      title: 'Weak Password Policy',
      description: 'Some team members are using passwords that don\'t meet complexity requirements',
      detected: '2024-01-14T16:45:00Z',
      status: 'resolved',
      affected: ['Team Accounts'],
      recommendation: 'Enforce stronger password policies'
    }
  ])

  const [compliance, setCompliance] = useState<ComplianceItem[]>([
    {
      id: '1',
      framework: 'GDPR',
      requirement: 'Data encryption at rest',
      status: 'compliant',
      lastChecked: '2024-01-15',
      evidence: 'AES-256 encryption enabled for all databases'
    },
    {
      id: '2',
      framework: 'SOC 2',
      requirement: 'Access control logs',
      status: 'compliant',
      lastChecked: '2024-01-15',
      evidence: 'Comprehensive audit logging implemented'
    },
    {
      id: '3',
      framework: 'ISO 27001',
      requirement: 'Regular security assessments',
      status: 'pending',
      lastChecked: '2024-01-10',
      evidence: 'Quarterly penetration testing scheduled'
    },
    {
      id: '4',
      framework: 'HIPAA',
      requirement: 'Data backup and recovery',
      status: 'compliant',
      lastChecked: '2024-01-14',
      evidence: 'Automated daily backups with 30-day retention'
    }
  ])

  const securityMetrics = {
    overallScore: 92,
    criticalIssues: 0,
    highIssues: 1,
    mediumIssues: 3,
    lowIssues: 5,
    lastScan: '2 hours ago',
    vulnerabilitiesFixed: 47,
    newVulnerabilities: 2
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'non-compliant': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'open': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'investigating': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'resolved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const resolveAlert = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'resolved' as const } : alert
    ))
  }

  const runSecurityScan = () => {
    console.log('Running security scan...')
    // Implement security scan logic
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Security Monitoring & Compliance</h2>
          <p className="text-muted-foreground">Monitor security threats and maintain compliance</p>
        </div>
        <Button onClick={runSecurityScan}>
          <Shield className="w-4 h-4 mr-2" />
          Run Security Scan
        </Button>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Security Score</p>
                <p className="text-2xl font-bold">{securityMetrics.overallScore}%</p>
              </div>
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-500">+3% this week</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Threats</p>
                <p className="text-2xl font-bold">{securityMetrics.criticalIssues + securityMetrics.highIssues}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <div className="flex items-center mt-2">
              <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-500">-2 this week</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Compliance Rate</p>
                <p className="text-2xl font-bold">87%</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex items-center mt-2">
              <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-500">3 frameworks</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Last Scan</p>
                <p className="text-2xl font-bold">2h</p>
              </div>
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
            <div className="flex items-center mt-2">
              <Activity className="w-4 h-4 text-blue-500 mr-1" />
              <span className="text-sm text-blue-500">Auto-scan enabled</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-6">
        <TabsList>
          <TabsTrigger value="alerts">Security Alerts</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="vulnerabilities">Vulnerabilities</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Security Alerts</CardTitle>
                  <CardDescription>Active security threats and recommendations</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="destructive">{securityMetrics.criticalIssues} Critical</Badge>
                  <Badge variant="secondary">{securityMetrics.highIssues} High</Badge>
                  <Badge variant="outline">{securityMetrics.mediumIssues} Medium</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <AlertTriangle className={`w-5 h-5 ${
                          alert.type === 'critical' ? 'text-red-500' :
                          alert.type === 'high' ? 'text-orange-500' :
                          alert.type === 'medium' ? 'text-yellow-500' : 'text-blue-500'
                        }`} />
                        <div>
                          <p className="font-medium">{alert.title}</p>
                          <p className="text-sm text-muted-foreground">{alert.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getAlertColor(alert.type)}>
                          {alert.type}
                        </Badge>
                        <Badge className={getStatusColor(alert.status)}>
                          {alert.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Affected Systems:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {alert.affected.map((system, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {system}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Recommendation:</span>
                        <p className="mt-1">{alert.recommendation}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t">
                      <div className="text-sm text-muted-foreground">
                        Detected: {new Date(alert.detected).toLocaleString()}
                      </div>
                      {alert.status !== 'resolved' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => resolveAlert(alert.id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Resolved
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {compliance.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{item.framework}</CardTitle>
                      <CardDescription>{item.requirement}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-muted-foreground">Evidence:</span>
                      <p className="text-sm mt-1">{item.evidence}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="text-sm text-muted-foreground">
                        Last checked: {item.lastChecked}
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Compliance Summary</CardTitle>
              <CardDescription>Overall compliance status across all frameworks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-green-600">87%</span>
                  </div>
                  <p className="font-medium">Overall Compliance</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-blue-600">4</span>
                  </div>
                  <p className="font-medium">Frameworks</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-yellow-600">1</span>
                  </div>
                  <p className="font-medium">Pending Review</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-purple-600">A+</span>
                  </div>
                  <p className="font-medium">Security Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vulnerabilities" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vulnerability Scan Results</CardTitle>
              <CardDescription>Latest security vulnerability assessment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: 'SQL Injection Vulnerability',
                    severity: 'high',
                    component: 'API Service',
                    description: 'Potential SQL injection in user authentication endpoint',
                    fix: 'Implement parameterized queries'
                  },
                  {
                    title: 'Outdated Dependencies',
                    severity: 'medium',
                    component: 'Web App',
                    description: 'Several npm packages have known vulnerabilities',
                    fix: 'Update to latest versions'
                  },
                  {
                    title: 'Weak SSL Configuration',
                    severity: 'low',
                    component: 'Load Balancer',
                    description: 'SSL configuration allows weak cipher suites',
                    fix: 'Update SSL configuration'
                  }
                ].map((vuln, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <AlertCircle className={`w-5 h-5 ${
                          vuln.severity === 'high' ? 'text-red-500' :
                          vuln.severity === 'medium' ? 'text-yellow-500' : 'text-blue-500'
                        }`} />
                        <div>
                          <p className="font-medium">{vuln.title}</p>
                          <p className="text-sm text-muted-foreground">{vuln.component}</p>
                        </div>
                      </div>
                      <Badge className={getAlertColor(vuln.severity)}>
                        {vuln.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{vuln.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Fix: {vuln.fix}</span>
                      <Button variant="outline" size="sm">
                        <Shield className="w-4 h-4 mr-2" />
                        Apply Fix
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Security Audit Logs</CardTitle>
              <CardDescription>Recent security-related activities and events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  {
                    event: 'Admin Login',
                    user: 'sarah@company.com',
                    ip: '192.168.1.100',
                    timestamp: '2024-01-15T10:30:00Z',
                    status: 'success'
                  },
                  {
                    event: 'Failed Login Attempt',
                    user: 'unknown',
                    ip: '203.0.113.1',
                    timestamp: '2024-01-15T10:25:00Z',
                    status: 'failed'
                  },
                  {
                    event: 'Security Scan Completed',
                    user: 'system',
                    ip: 'system',
                    timestamp: '2024-01-15T08:00:00Z',
                    status: 'success'
                  },
                  {
                    event: 'Password Changed',
                    user: 'mike@company.com',
                    ip: '192.168.1.102',
                    timestamp: '2024-01-15T07:45:00Z',
                    status: 'success'
                  }
                ].map((log, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        log.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <p className="font-medium">{log.event}</p>
                        <p className="text-sm text-muted-foreground">
                          {log.user} • {log.ip}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {new Date(log.timestamp).toLocaleString()}
                      </p>
                      <Badge variant={log.status === 'success' ? 'secondary' : 'destructive'}>
                        {log.status}
                      </Badge>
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