import { NextRequest, NextResponse } from 'next/server'

// Mock team management API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action')

  switch (action) {
    case 'members':
      // Mock team members data
      const members = [
        {
          id: '1',
          name: 'Sarah Chen',
          email: 'sarah@company.com',
          role: 'owner',
          avatar: 'SC',
          status: 'active',
          lastActive: '2024-01-15T10:28:00Z',
          projects: 12,
          permissions: {
            deploy: true,
            manage: true,
            view: true,
            billing: true
          }
        },
        {
          id: '2',
          name: 'Mike Rodriguez',
          email: 'mike@company.com',
          role: 'admin',
          avatar: 'MR',
          status: 'active',
          lastActive: '2024-01-15T09:30:00Z',
          projects: 8,
          permissions: {
            deploy: true,
            manage: true,
            view: true,
            billing: false
          }
        },
        {
          id: '3',
          name: 'Emily Johnson',
          email: 'emily@company.com',
          role: 'developer',
          avatar: 'EJ',
          status: 'active',
          lastActive: '2024-01-15T10:00:00Z',
          projects: 6,
          permissions: {
            deploy: true,
            manage: false,
            view: true,
            billing: false
          }
        }
      ]
      return NextResponse.json(members)

    case 'activity':
      // Mock team activity
      const activity = [
        {
          id: '1',
          userId: '1',
          userName: 'Sarah Chen',
          action: 'deployed web-app-v2 to production',
          timestamp: '2024-01-15T10:28:00Z',
          type: 'deployment',
          details: {
            project: 'web-app-v2',
            environment: 'production',
            version: 'v1.2.3'
          }
        },
        {
          id: '2',
          userId: '2',
          userName: 'Mike Rodriguez',
          action: 'invited John Doe to the team',
          timestamp: '2024-01-15T09:30:00Z',
          type: 'team',
          details: {
            invitedUser: 'John Doe',
            role: 'viewer'
          }
        },
        {
          id: '3',
          userId: '3',
          userName: 'Emily Johnson',
          action: 'created new workflow template',
          timestamp: '2024-01-15T08:15:00Z',
          type: 'workflow',
          details: {
            templateName: 'Microservices Deployment',
            category: 'Advanced'
          }
        }
      ]
      return NextResponse.json(activity)

    case 'permissions':
      // Mock role permissions
      const permissions = {
        owner: {
          name: 'Owner',
          description: 'Full access to all resources',
          permissions: [
            'deploy',
            'manage',
            'view',
            'billing',
            'team_management',
            'settings',
            'integrations'
          ]
        },
        admin: {
          name: 'Admin',
          description: 'Can manage most resources',
          permissions: [
            'deploy',
            'manage',
            'view',
            'team_management',
            'settings',
            'integrations'
          ]
        },
        developer: {
          name: 'Developer',
          description: 'Can deploy and manage applications',
          permissions: [
            'deploy',
            'view',
            'logs',
            'monitoring'
          ]
        },
        viewer: {
          name: 'Viewer',
          description: 'Read-only access',
          permissions: [
            'view',
            'logs',
            'monitoring'
          ]
        }
      }
      return NextResponse.json(permissions)

    case 'stats':
      // Mock team statistics
      const stats = {
        totalMembers: 4,
        activeMembers: 3,
        pendingInvitations: 1,
        roles: {
          owner: 1,
          admin: 1,
          developer: 1,
          viewer: 1
        },
        activity: {
          deploymentsToday: 5,
          deploymentsThisWeek: 23,
          activeProjects: 12,
          totalProjects: 18
        }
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
    case 'invite':
      // Mock team member invitation
      return NextResponse.json({
        success: true,
        invitationId: 'invite-' + Date.now(),
        email: body.email,
        role: body.role || 'viewer',
        message: 'Invitation sent successfully'
      })

    case 'update-role':
      // Mock role update
      return NextResponse.json({
        success: true,
        memberId: body.memberId,
        newRole: body.newRole,
        message: 'Role updated successfully'
      })

    case 'remove-member':
      // Mock member removal
      return NextResponse.json({
        success: true,
        memberId: body.memberId,
        message: 'Member removed successfully'
      })

    case 'update-permissions':
      // Mock permission update
      return NextResponse.json({
        success: true,
        memberId: body.memberId,
        permissions: body.permissions,
        message: 'Permissions updated successfully'
      })

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  }
}