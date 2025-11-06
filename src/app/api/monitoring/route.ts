import { NextRequest, NextResponse } from 'next/server'

// Mock advanced monitoring API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action')

  switch (action) {
    case 'alerts':
      // Mock alerts
      const alerts = [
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
        }
      ]
      return NextResponse.json(alerts)

    case 'dashboards':
      // Mock dashboards
      const dashboards = [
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
        }
      ]
      return NextResponse.json(dashboards)

    case 'metrics':
      // Mock live metrics
      const metrics = [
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
        }
      ]
      return NextResponse.json(metrics)

    case 'incidents':
      // Mock incidents
      const incidents = [
        {
          id: '1',
          title: 'High CPU Usage Alert',
          severity: 'high',
          status: 'resolved',
          started: '2024-01-15T09:45:00Z',
          resolved: '2024-01-15T10:15:00Z',
          duration: '30 minutes',
          impact: 'Performance degradation',
          resolution: 'Scaled up resources',
          assignee: 'ops-team',
          tags: ['performance', 'cpu', 'scaling']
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
          resolution: 'Increased connection pool size',
          assignee: 'db-team',
          tags: ['database', 'connections', 'critical']
        }
      ]
      return NextResponse.json(incidents)

    case 'health':
      // Mock system health
      const health = {
        overall: 'healthy',
        score: 96,
        components: {
          'api': { status: 'healthy', responseTime: 245, uptime: 99.95 },
          'database': { status: 'healthy', responseTime: 12, uptime: 99.98 },
          'cache': { status: 'healthy', responseTime: 5, uptime: 99.99 },
          'queue': { status: 'warning', responseTime: 1500, uptime: 98.5 }
        },
        lastCheck: '2024-01-15T10:30:00Z',
        uptime: 99.94
      }
      return NextResponse.json(health)

    case 'timeseries':
      // Mock time series data
      const timeseries = {
        cpu_usage: [
          { timestamp: '2024-01-15T09:00:00Z', value: 45 },
          { timestamp: '2024-01-15T09:15:00Z', value: 52 },
          { timestamp: '2024-01-15T09:30:00Z', value: 68 },
          { timestamp: '2024-01-15T09:45:00Z', value: 85 },
          { timestamp: '2024-01-15T10:00:00Z', value: 72 },
          { timestamp: '2024-01-15T10:15:00Z', value: 65 },
          { timestamp: '2024-01-15T10:30:00Z', value: 68 }
        ],
        response_time: [
          { timestamp: '2024-01-15T09:00:00Z', value: 320 },
          { timestamp: '2024-01-15T09:15:00Z', value: 285 },
          { timestamp: '2024-01-15T09:30:00Z', value: 245 },
          { timestamp: '2024-01-15T09:45:00Z', value: 410 },
          { timestamp: '2024-01-15T10:00:00Z', value: 280 },
          { timestamp: '2024-01-15T10:15:00Z', value: 260 },
          { timestamp: '2024-01-15T10:30:00Z', value: 245 }
        ]
      }
      return NextResponse.json(timeseries)

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { action } = body

  switch (action) {
    case 'create-alert':
      // Mock alert creation
      return NextResponse.json({
        success: true,
        alertId: 'alert-' + Date.now(),
        name: body.name,
        condition: body.condition,
        message: 'Alert created successfully'
      })

    case 'update-alert':
      // Mock alert update
      return NextResponse.json({
        success: true,
        alertId: body.alertId,
        message: 'Alert updated successfully'
      })

    case 'delete-alert':
      // Mock alert deletion
      return NextResponse.json({
        success: true,
        alertId: body.alertId,
        message: 'Alert deleted successfully'
      })

    case 'toggle-alert':
      // Mock alert toggle
      return NextResponse.json({
        success: true,
        alertId: body.alertId,
        status: body.status,
        message: `Alert ${body.status} successfully`
      })

    case 'create-dashboard':
      // Mock dashboard creation
      return NextResponse.json({
        success: true,
        dashboardId: 'dashboard-' + Date.now(),
        name: body.name,
        message: 'Dashboard created successfully'
      })

    case 'update-dashboard':
      // Mock dashboard update
      return NextResponse.json({
        success: true,
        dashboardId: body.dashboardId,
        message: 'Dashboard updated successfully'
      })

    case 'create-incident':
      // Mock incident creation
      return NextResponse.json({
        success: true,
        incidentId: 'incident-' + Date.now(),
        title: body.title,
        severity: body.severity,
        message: 'Incident created successfully'
      })

    case 'resolve-incident':
      // Mock incident resolution
      return NextResponse.json({
        success: true,
        incidentId: body.incidentId,
        resolution: body.resolution,
        message: 'Incident resolved successfully'
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}