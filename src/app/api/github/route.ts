import { NextRequest, NextResponse } from 'next/server'

// Mock GitHub API endpoints
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action')

  switch (action) {
    case 'repositories':
      // Mock repository data
      const repositories = [
        {
          id: 1,
          name: 'web-app-v2',
          fullName: 'company/web-app-v2',
          description: 'Main web application',
          language: 'TypeScript',
          stars: 42,
          forks: 8,
          updatedAt: '2024-01-15T10:30:00Z',
          defaultBranch: 'main'
        },
        {
          id: 2,
          name: 'api-service',
          fullName: 'company/api-service',
          description: 'REST API service',
          language: 'Python',
          stars: 28,
          forks: 5,
          updatedAt: '2024-01-14T15:45:00Z',
          defaultBranch: 'main'
        },
        {
          id: 3,
          name: 'mobile-app',
          fullName: 'company/mobile-app',
          description: 'React Native mobile application',
          language: 'JavaScript',
          stars: 15,
          forks: 3,
          updatedAt: '2024-01-13T09:20:00Z',
          defaultBranch: 'develop'
        }
      ]
      return NextResponse.json(repositories)

    case 'branches':
      const repo = searchParams.get('repo')
      // Mock branch data
      const branches = [
        { name: 'main', commit: 'abc123', protected: true },
        { name: 'develop', commit: 'def456', protected: false },
        { name: 'feature/new-dashboard', commit: 'ghi789', protected: false }
      ]
      return NextResponse.json(branches)

    case 'commits':
      const branch = searchParams.get('branch') || 'main'
      // Mock commit data
      const commits = [
        {
          sha: 'abc123',
          message: 'Update dashboard UI',
          author: { name: 'John Doe', email: 'john@example.com' },
          date: '2024-01-15T10:30:00Z'
        },
        {
          sha: 'def456',
          message: 'Fix authentication bug',
          author: { name: 'Jane Smith', email: 'jane@example.com' },
          date: '2024-01-14T15:45:00Z'
        }
      ]
      return NextResponse.json(commits)

    case 'status':
      // Mock connection status
      return NextResponse.json({
        connected: true,
        username: 'company-user',
        tokenValid: true,
        lastSync: '2024-01-15T10:30:00Z'
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { action } = body

  switch (action) {
    case 'connect':
      // Mock GitHub connection
      return NextResponse.json({
        success: true,
        message: 'GitHub account connected successfully',
        username: 'company-user',
        token: 'mock-token-12345'
      })

    case 'disconnect':
      // Mock GitHub disconnection
      return NextResponse.json({
        success: true,
        message: 'GitHub account disconnected'
      })

    case 'webhook':
      // Mock webhook creation
      return NextResponse.json({
        success: true,
        webhookId: 'webhook-123',
        url: 'https://api.devplatform.pro/webhooks/github'
      })

    case 'deploy':
      // Mock deployment trigger
      return NextResponse.json({
        success: true,
        deploymentId: 'deploy-123',
        status: 'queued',
        message: 'Deployment queued successfully'
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}