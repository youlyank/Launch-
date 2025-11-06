import { NextRequest, NextResponse } from 'next/server'

// Mock CI/CD pipeline API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action')

  switch (action) {
    case 'pipelines':
      // Mock pipeline list
      const pipelines = [
        {
          id: '1',
          name: 'Web App Production Pipeline',
          description: 'Complete CI/CD pipeline for production deployments',
          trigger: 'webhook',
          status: 'active',
          lastRun: '2024-01-15T10:30:00Z',
          nextRun: '2024-01-15T14:00:00Z',
          environment: 'Production',
          createdBy: 'Sarah Chen',
          createdAt: '2024-01-10T00:00:00Z',
          steps: [
            {
              id: '1',
              name: 'GitHub Push Trigger',
              type: 'trigger',
              config: { event: 'push', branch: 'main' },
              status: 'success',
              duration: 5
            },
            {
              id: '2',
              name: 'Build Docker Image',
              type: 'build',
              config: { dockerfile: 'Dockerfile', tag: 'latest' },
              status: 'success',
              duration: 120
            },
            {
              id: '3',
              name: 'Run Tests',
              type: 'test',
              config: { framework: 'jest', coverage: true },
              status: 'success',
              duration: 45
            },
            {
              id: '4',
              name: 'Deploy to Kubernetes',
              type: 'deploy',
              config: { cluster: 'production', replicas: 3 },
              status: 'success',
              duration: 180
            }
          ]
        },
        {
          id: '2',
          name: 'API Service Staging Pipeline',
          description: 'Automated testing and deployment to staging',
          trigger: 'schedule',
          status: 'active',
          lastRun: '2024-01-15T06:00:00Z',
          nextRun: '2024-01-16T06:00:00Z',
          environment: 'Staging',
          createdBy: 'Mike Rodriguez',
          createdAt: '2024-01-08T00:00:00Z',
          steps: [
            {
              id: '1',
              name: 'Scheduled Trigger',
              type: 'trigger',
              config: { cron: '0 6 * * *', timezone: 'UTC' },
              status: 'success',
              duration: 2
            },
            {
              id: '2',
              name: 'Build and Test',
              type: 'build',
              config: { commands: ['npm ci', 'npm test', 'npm run build'] },
              status: 'success',
              duration: 90
            }
          ]
        }
      ]
      return NextResponse.json(pipelines)

    case 'runs':
      // Mock pipeline runs
      const runs = [
        {
          id: 'run-1',
          pipelineId: '1',
          pipelineName: 'Web App Production Pipeline',
          status: 'success',
          duration: 383,
          triggered: 'GitHub push',
          timestamp: '2024-01-15T10:30:00Z',
          triggeredBy: 'sarah@company.com',
          steps: [
            { name: 'GitHub Push Trigger', status: 'success', duration: 5 },
            { name: 'Build Docker Image', status: 'success', duration: 120 },
            { name: 'Run Tests', status: 'success', duration: 45 },
            { name: 'Deploy to Kubernetes', status: 'success', duration: 180 }
          ]
        },
        {
          id: 'run-2',
          pipelineId: '2',
          pipelineName: 'API Service Staging Pipeline',
          status: 'success',
          duration: 152,
          triggered: 'Schedule',
          timestamp: '2024-01-15T06:00:00Z',
          triggeredBy: 'System',
          steps: [
            { name: 'Scheduled Trigger', status: 'success', duration: 2 },
            { name: 'Build and Test', status: 'success', duration: 90 }
          ]
        }
      ]
      return NextResponse.json(runs)

    case 'templates':
      // Mock pipeline templates
      const templates = [
        {
          id: 'template-1',
          name: 'Node.js Web App',
          description: 'Complete pipeline for Node.js applications',
          category: 'Web Application',
          steps: [
            { type: 'trigger', name: 'GitHub Push', config: { event: 'push', branch: 'main' } },
            { type: 'build', name: 'Build Application', config: { commands: ['npm ci', 'npm run build'] } },
            { type: 'test', name: 'Run Tests', config: { framework: 'jest', coverage: true } },
            { type: 'deploy', name: 'Deploy to Production', config: { environment: 'production' } }
          ],
          estimatedDuration: '5-8 minutes',
          popular: true
        },
        {
          id: 'template-2',
          name: 'Python API Service',
          description: 'CI/CD for Python REST APIs',
          category: 'API',
          steps: [
            { type: 'trigger', name: 'GitHub Push', config: { event: 'push', branch: 'main' } },
            { type: 'build', name: 'Build and Test', config: { commands: ['pip install', 'pytest'] } },
            { type: 'test', name: 'Security Scan', config: { tool: 'snyk' } },
            { type: 'deploy', name: 'Deploy to Staging', config: { environment: 'staging' } }
          ],
          estimatedDuration: '4-6 minutes',
          popular: false
        }
      ]
      return NextResponse.json(templates)

    case 'components':
      // Mock pipeline components
      const components = [
        {
          type: 'trigger',
          name: 'GitHub Push',
          description: 'Trigger pipeline on GitHub push events',
          icon: 'git-branch',
          config: {
            event: { type: 'select', options: ['push', 'pull_request', 'release'] },
            branch: { type: 'string', default: 'main' }
          }
        },
        {
          type: 'build',
          name: 'Docker Build',
          description: 'Build Docker image from Dockerfile',
          icon: 'database',
          config: {
            dockerfile: { type: 'string', default: 'Dockerfile' },
            tag: { type: 'string', default: 'latest' },
            context: { type: 'string', default: '.' }
          }
        },
        {
          type: 'test',
          name: 'Unit Tests',
          description: 'Run unit tests with coverage',
          icon: 'shield',
          config: {
            framework: { type: 'select', options: ['jest', 'mocha', 'pytest'] },
            coverage: { type: 'boolean', default: true }
          }
        },
        {
          type: 'deploy',
          name: 'Kubernetes Deploy',
          description: 'Deploy to Kubernetes cluster',
          icon: 'globe',
          config: {
            cluster: { type: 'select', options: ['production', 'staging', 'development'] },
            replicas: { type: 'number', default: 3 },
            image: { type: 'string' }
          }
        }
      ]
      return NextResponse.json(components)

    case 'stats':
      // Mock pipeline statistics
      const stats = {
        totalPipelines: 8,
        activePipelines: 6,
        totalRunsToday: 24,
        successRate: 94.8,
        averageDuration: 390,
        popularTemplates: ['Node.js Web App', 'React Static Site'],
        recentActivity: [
          { pipeline: 'Web App Production Pipeline', status: 'success', timestamp: '2024-01-15T10:30:00Z' },
          { pipeline: 'API Service Staging Pipeline', status: 'success', timestamp: '2024-01-15T06:00:00Z' }
        ]
      }
      return NextResponse.json(stats)

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { action } = body

  switch (action) {
    case 'create-pipeline':
      // Mock pipeline creation
      return NextResponse.json({
        success: true,
        pipelineId: 'pipeline-' + Date.now(),
        name: body.name,
        status: 'draft',
        message: 'Pipeline created successfully'
      })

    case 'run-pipeline':
      // Mock pipeline execution
      return NextResponse.json({
        success: true,
        runId: 'run-' + Date.now(),
        pipelineId: body.pipelineId,
        status: 'running',
        message: 'Pipeline execution started'
      })

    case 'update-pipeline':
      // Mock pipeline update
      return NextResponse.json({
        success: true,
        pipelineId: body.pipelineId,
        message: 'Pipeline updated successfully'
      })

    case 'delete-pipeline':
      // Mock pipeline deletion
      return NextResponse.json({
        success: true,
        pipelineId: body.pipelineId,
        message: 'Pipeline deleted successfully'
      })

    case 'create-template':
      // Mock template creation from pipeline
      return NextResponse.json({
        success: true,
        templateId: 'template-' + Date.now(),
        pipelineId: body.pipelineId,
        name: body.name,
        message: 'Template created successfully'
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}