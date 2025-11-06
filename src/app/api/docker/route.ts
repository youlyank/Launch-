import { NextRequest, NextResponse } from 'next/server'

// Mock Docker API endpoints
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action')

  switch (action) {
    case 'containers':
      // Mock container data
      const containers = [
        {
          id: 'container-123',
          name: 'web-app-prod',
          image: 'node:18-alpine',
          status: 'running',
          ports: [{ internal: 3000, external: 80 }],
          created: '2024-01-15T08:00:00Z',
          cpu: '15%',
          memory: '256MB / 512MB'
        },
        {
          id: 'container-456',
          name: 'api-service',
          image: 'python:3.11',
          status: 'running',
          ports: [{ internal: 8000, external: 80 }],
          created: '2024-01-14T10:30:00Z',
          cpu: '8%',
          memory: '128MB / 256MB'
        },
        {
          id: 'container-789',
          name: 'database',
          image: 'postgres:15',
          status: 'running',
          ports: [{ internal: 5432, external: 5432 }],
          created: '2024-01-13T12:00:00Z',
          cpu: '5%',
          memory: '512MB / 1GB'
        }
      ]
      return NextResponse.json(containers)

    case 'images':
      // Mock image data
      const images = [
        {
          id: 'image-123',
          name: 'web-app-prod',
          tag: 'latest',
          size: '256MB',
          created: '2024-01-15T07:30:00Z',
          baseImage: 'node:18-alpine'
        },
        {
          id: 'image-456',
          name: 'api-service',
          tag: 'v1.2.0',
          size: '189MB',
          created: '2024-01-14T09:45:00Z',
          baseImage: 'python:3.11'
        }
      ]
      return NextResponse.json(images)

    case 'logs':
      const containerId = searchParams.get('container')
      // Mock log data
      const logs = [
        { timestamp: '2024-01-15T10:30:00Z', level: 'info', message: 'Server started on port 3000' },
        { timestamp: '2024-01-15T10:31:00Z', level: 'info', message: 'Database connected successfully' },
        { timestamp: '2024-01-15T10:32:00Z', level: 'warn', message: 'High memory usage detected' },
        { timestamp: '2024-01-15T10:33:00Z', level: 'info', message: 'Health check passed' }
      ]
      return NextResponse.json(logs)

    case 'templates':
      // Mock Dockerfile templates
      const templates = [
        {
          id: 'nodejs',
          name: 'Node.js Application',
          description: 'Template for Node.js web applications',
          dockerfile: `FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]`,
          ports: [3000],
          environment: ['NODE_ENV=production']
        },
        {
          id: 'python',
          name: 'Python Application',
          description: 'Template for Python web applications',
          dockerfile: `FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["python", "app.py"]`,
          ports: [8000],
          environment: ['PYTHONPATH=/app']
        },
        {
          id: 'static',
          name: 'Static Website',
          description: 'Template for static HTML/CSS/JS websites',
          dockerfile: `FROM nginx:alpine
COPY ./dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`,
          ports: [80],
          environment: []
        }
      ]
      return NextResponse.json(templates)

    case 'status':
      // Mock Docker daemon status
      return NextResponse.json({
        running: true,
        version: '24.0.7',
        containers: {
          total: 3,
          running: 3,
          stopped: 0,
          paused: 0
        },
        images: 12,
        system: {
          os: 'Linux',
          kernel: '5.15.0',
          arch: 'x86_64'
        }
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { action } = body

  switch (action) {
    case 'build':
      // Mock container build
      return NextResponse.json({
        success: true,
        buildId: 'build-123',
        status: 'building',
        message: 'Container build started',
        estimatedTime: '2-3 minutes'
      })

    case 'start':
      // Mock container start
      return NextResponse.json({
        success: true,
        containerId: 'container-123',
        status: 'running',
        message: 'Container started successfully'
      })

    case 'stop':
      // Mock container stop
      return NextResponse.json({
        success: true,
        containerId: 'container-123',
        status: 'stopped',
        message: 'Container stopped successfully'
      })

    case 'restart':
      // Mock container restart
      return NextResponse.json({
        success: true,
        containerId: 'container-123',
        status: 'running',
        message: 'Container restarted successfully'
      })

    case 'remove':
      // Mock container removal
      return NextResponse.json({
        success: true,
        containerId: 'container-123',
        message: 'Container removed successfully'
      })

    case 'create':
      // Mock container creation from template
      const { template, name, port } = body
      return NextResponse.json({
        success: true,
        containerId: 'container-new-123',
        name: name,
        status: 'created',
        message: 'Container created from template',
        ports: [{ internal: port, external: port }]
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}