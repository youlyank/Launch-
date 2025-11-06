import { NextRequest, NextResponse } from 'next/server'

// Mock notifications API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action')

  switch (action) {
    case 'list':
      // Mock notification list
      const notifications = [
        {
          id: '1',
          type: 'success',
          title: 'Deployment Successful',
          message: 'web-app-v2 has been successfully deployed to production',
          timestamp: '2024-01-15T10:30:00Z',
          read: false,
          category: 'deployment'
        },
        {
          id: '2',
          type: 'warning',
          title: 'High Memory Usage',
          message: 'api-service is using 85% of allocated memory',
          timestamp: '2024-01-15T10:15:00Z',
          read: false,
          category: 'performance'
        },
        {
          id: '3',
          type: 'error',
          title: 'Build Failed',
          message: 'mobile-app build failed due to missing dependencies',
          timestamp: '2024-01-15T09:30:00Z',
          read: true,
          category: 'build'
        },
        {
          id: '4',
          type: 'info',
          title: 'New Team Member',
          message: 'John Doe has joined your team',
          timestamp: '2024-01-15T08:45:00Z',
          read: true,
          category: 'team'
        },
        {
          id: '5',
          type: 'success',
          title: 'Backup Completed',
          message: 'Daily backup completed successfully',
          timestamp: '2024-01-15T07:00:00Z',
          read: true,
          category: 'backup'
        }
      ]
      return NextResponse.json(notifications)

    case 'unread-count':
      return NextResponse.json({ count: 2 })

    case 'settings':
      // Mock notification settings
      const settings = {
        email: {
          deployments: true,
          failures: true,
          security: true,
          performance: false,
          team: true
        },
        push: {
          deployments: true,
          failures: true,
          security: true,
          performance: true,
          team: false
        },
        slack: {
          deployments: false,
          failures: true,
          security: true,
          performance: false,
          team: true
        }
      }
      return NextResponse.json(settings)

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { action } = body

  switch (action) {
    case 'mark-read':
      // Mock marking notification as read
      return NextResponse.json({
        success: true,
        notificationId: body.notificationId,
        message: 'Notification marked as read'
      })

    case 'mark-all-read':
      // Mock marking all notifications as read
      return NextResponse.json({
        success: true,
        message: 'All notifications marked as read'
      })

    case 'create':
      // Mock creating a notification
      return NextResponse.json({
        success: true,
        notificationId: 'notification-' + Date.now(),
        message: 'Notification created successfully'
      })

    case 'delete':
      // Mock deleting a notification
      return NextResponse.json({
        success: true,
        notificationId: body.notificationId,
        message: 'Notification deleted successfully'
      })

    case 'update-settings':
      // Mock updating notification settings
      return NextResponse.json({
        success: true,
        settings: body.settings,
        message: 'Notification settings updated successfully'
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}