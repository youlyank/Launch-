import { NextRequest, NextResponse } from 'next/server'

// Mock Kubernetes API endpoints
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action')

  switch (action) {
    case 'clusters':
      // Mock cluster data
      const clusters = [
        {
          id: 'cluster-prod',
          name: 'production-cluster',
          status: 'running',
          version: 'v1.28.0',
          nodes: 3,
          region: 'us-west-2',
          created: '2024-01-10T00:00:00Z'
        },
        {
          id: 'cluster-staging',
          name: 'staging-cluster',
          status: 'running',
          version: 'v1.27.3',
          nodes: 2,
          region: 'us-east-1',
          created: '2024-01-05T00:00:00Z'
        }
      ]
      return NextResponse.json(clusters)

    case 'deployments':
      const cluster = searchParams.get('cluster') || 'cluster-prod'
      // Mock deployment data
      const deployments = [
        {
          id: 'deploy-123',
          name: 'web-app-prod',
          namespace: 'default',
          replicas: 3,
          readyReplicas: 3,
          availableReplicas: 3,
          image: 'web-app-prod:latest',
          status: 'running',
          created: '2024-01-15T08:00:00Z',
          ports: [{ name: 'http', port: 80, targetPort: 3000 }]
        },
        {
          id: 'deploy-456',
          name: 'api-service',
          namespace: 'default',
          replicas: 2,
          readyReplicas: 2,
          availableReplicas: 2,
          image: 'api-service:v1.2.0',
          status: 'running',
          created: '2024-01-14T10:30:00Z',
          ports: [{ name: 'http', port: 80, targetPort: 8000 }]
        },
        {
          id: 'deploy-789',
          name: 'database',
          namespace: 'default',
          replicas: 1,
          readyReplicas: 1,
          availableReplicas: 1,
          image: 'postgres:15',
          status: 'running',
          created: '2024-01-13T12:00:00Z',
          ports: [{ name: 'postgres', port: 5432, targetPort: 5432 }]
        }
      ]
      return NextResponse.json(deployments)

    case 'services':
      // Mock service data
      const services = [
        {
          id: 'service-123',
          name: 'web-app-service',
          namespace: 'default',
          type: 'LoadBalancer',
          clusterIP: '10.100.200.100',
          externalIP: '34.123.45.67',
          ports: [{ port: 80, targetPort: 3000 }],
          selector: { app: 'web-app-prod' }
        },
        {
          id: 'service-456',
          name: 'api-service',
          namespace: 'default',
          type: 'ClusterIP',
          clusterIP: '10.100.200.101',
          ports: [{ port: 80, targetPort: 8000 }],
          selector: { app: 'api-service' }
        }
      ]
      return NextResponse.json(services)

    case 'pods':
      const namespace = searchParams.get('namespace') || 'default'
      // Mock pod data
      const pods = [
        {
          id: 'pod-123',
          name: 'web-app-prod-7d6f8c9c4-abc123',
          namespace: 'default',
          status: 'Running',
          phase: 'Running',
          node: 'worker-node-1',
          ip: '10.244.1.10',
          created: '2024-01-15T08:00:00Z',
          containers: [
            {
              name: 'web-app',
              image: 'web-app-prod:latest',
              ready: true,
              restartCount: 0,
              resources: {
                requests: { cpu: '100m', memory: '256Mi' },
                limits: { cpu: '500m', memory: '512Mi' }
              }
            }
          ]
        },
        {
          id: 'pod-456',
          name: 'api-service-5f4e3d2b1-def456',
          namespace: 'default',
          status: 'Running',
          phase: 'Running',
          node: 'worker-node-2',
          ip: '10.244.2.15',
          created: '2024-01-14T10:30:00Z',
          containers: [
            {
              name: 'api',
              image: 'api-service:v1.2.0',
              ready: true,
              restartCount: 0,
              resources: {
                requests: { cpu: '50m', memory: '128Mi' },
                limits: { cpu: '250m', memory: '256Mi' }
              }
            }
          ]
        }
      ]
      return NextResponse.json(pods)

    case 'namespaces':
      // Mock namespace data
      const namespaces = [
        { name: 'default', status: 'Active', created: '2024-01-01T00:00:00Z' },
        { name: 'production', status: 'Active', created: '2024-01-05T00:00:00Z' },
        { name: 'staging', status: 'Active', created: '2024-01-05T00:00:00Z' },
        { name: 'monitoring', status: 'Active', created: '2024-01-10T00:00:00Z' }
      ]
      return NextResponse.json(namespaces)

    case 'logs':
      const podName = searchParams.get('pod')
      // Mock log data
      const logs = [
        { timestamp: '2024-01-15T10:30:00Z', container: 'web-app', message: 'Application started successfully' },
        { timestamp: '2024-01-15T10:31:00Z', container: 'web-app', message: 'Health check endpoint configured' },
        { timestamp: '2024-01-15T10:32:00Z', container: 'web-app', message: 'Connected to database' },
        { timestamp: '2024-01-15T10:33:00Z', container: 'web-app', message: 'Serving requests on port 3000' }
      ]
      return NextResponse.json(logs)

    case 'templates':
      // Mock deployment templates
      const templates = [
        {
          id: 'web-app',
          name: 'Web Application',
          description: 'Template for web applications with load balancer',
          yaml: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web-app
  template:
    metadata:
      labels:
        app: web-app
    spec:
      containers:
      - name: web-app
        image: web-app:latest
        ports:
        - containerPort: 3000
        resources:
          requests:
            memory: "256Mi"
            cpu: "100m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: v1
kind: Service
metadata:
  name: web-app-service
spec:
  selector:
    app: web-app
  ports:
  - port: 80
    targetPort: 3000
  type: LoadBalancer`,
          resources: {
            cpu: { request: '100m', limit: '500m' },
            memory: { request: '256Mi', limit: '512Mi' }
          }
        },
        {
          id: 'api-service',
          name: 'API Service',
          description: 'Template for REST API services',
          yaml: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-service
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api-service
  template:
    metadata:
      labels:
        app: api-service
    spec:
      containers:
      - name: api
        image: api-service:latest
        ports:
        - containerPort: 8000
        resources:
          requests:
            memory: "128Mi"
            cpu: "50m"
          limits:
            memory: "256Mi"
            cpu: "250m"
---
apiVersion: v1
kind: Service
metadata:
  name: api-service
spec:
  selector:
    app: api-service
  ports:
  - port: 80
    targetPort: 8000
  type: ClusterIP`,
          resources: {
            cpu: { request: '50m', limit: '250m' },
            memory: { request: '128Mi', limit: '256Mi' }
          }
        }
      ]
      return NextResponse.json(templates)

    case 'status':
      // Mock cluster status
      return NextResponse.json({
        connected: true,
        clusterName: 'production-cluster',
        version: 'v1.28.0',
        nodeCount: 3,
        podCount: 12,
        serviceCount: 5,
        deploymentCount: 4,
        health: 'healthy'
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { action } = body

  switch (action) {
    case 'deploy':
      // Mock deployment creation
      return NextResponse.json({
        success: true,
        deploymentId: 'deploy-new-123',
        name: body.name,
        status: 'creating',
        message: 'Deployment creation started',
        estimatedTime: '1-2 minutes'
      })

    case 'scale':
      // Mock deployment scaling
      return NextResponse.json({
        success: true,
        deploymentId: body.deploymentId,
        replicas: body.replicas,
        status: 'scaling',
        message: `Scaling deployment to ${body.replicas} replicas`
      })

    case 'update':
      // Mock deployment update
      return NextResponse.json({
        success: true,
        deploymentId: body.deploymentId,
        status: 'updating',
        message: 'Deployment update started',
        newImage: body.image
      })

    case 'delete':
      // Mock deployment deletion
      return NextResponse.json({
        success: true,
        deploymentId: body.deploymentId,
        status: 'deleting',
        message: 'Deployment deletion started'
      })

    case 'restart':
      // Mock deployment restart
      return NextResponse.json({
        success: true,
        deploymentId: body.deploymentId,
        status: 'restarting',
        message: 'Deployment restart initiated'
      })

    case 'create-from-template':
      // Mock deployment from template
      const { template, name, replicas, resources } = body
      return NextResponse.json({
        success: true,
        deploymentId: 'deploy-template-123',
        name: name,
        template: template,
        replicas: replicas,
        resources: resources,
        status: 'creating',
        message: 'Creating deployment from template'
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}