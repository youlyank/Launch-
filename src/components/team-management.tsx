'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Users, 
  UserPlus, 
  Settings, 
  Mail, 
  Shield, 
  Crown,
  Clock,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Search,
  Filter
} from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  email: string
  role: 'owner' | 'admin' | 'developer' | 'viewer'
  avatar: string
  status: 'active' | 'pending' | 'inactive'
  lastActive: string
  projects: number
  permissions: {
    deploy: boolean
    manage: boolean
    view: boolean
    billing: boolean
  }
}

export default function TeamManagement() {
  const [members, setMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Sarah Chen',
      email: 'sarah@company.com',
      role: 'owner',
      avatar: 'SC',
      status: 'active',
      lastActive: '2 minutes ago',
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
      lastActive: '1 hour ago',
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
      lastActive: '30 minutes ago',
      projects: 6,
      permissions: {
        deploy: true,
        manage: false,
        view: true,
        billing: false
      }
    },
    {
      id: '4',
      name: 'John Doe',
      email: 'john@company.com',
      role: 'viewer',
      avatar: 'JD',
      status: 'pending',
      lastActive: 'Never',
      projects: 0,
      permissions: {
        deploy: false,
        manage: false,
        view: true,
        billing: false
      }
    }
  ])

  const [inviteEmail, setInviteEmail] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'owner': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'admin': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'developer': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'viewer': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'owner': return <Crown className="w-3 h-3" />
      case 'admin': return <Shield className="w-3 h-3" />
      case 'developer': return <Users className="w-3 h-3" />
      case 'viewer': return <Users className="w-3 h-3" />
      default: return <Users className="w-3 h-3" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'inactive': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || member.role === filterRole
    return matchesSearch && matchesRole
  })

  const handleInvite = () => {
    if (inviteEmail) {
      const newMember: TeamMember = {
        id: Date.now().toString(),
        name: inviteEmail.split('@')[0],
        email: inviteEmail,
        role: 'viewer',
        avatar: inviteEmail.substring(0, 2).toUpperCase(),
        status: 'pending',
        lastActive: 'Never',
        projects: 0,
        permissions: {
          deploy: false,
          manage: false,
          view: true,
          billing: false
        }
      }
      setMembers([...members, newMember])
      setInviteEmail('')
    }
  }

  const updateMemberRole = (memberId: string, newRole: string) => {
    setMembers(members.map(member => {
      if (member.id === memberId) {
        const updatedMember = { ...member, role: newRole as any }
        // Update permissions based on role
        switch (newRole) {
          case 'owner':
            updatedMember.permissions = { deploy: true, manage: true, view: true, billing: true }
            break
          case 'admin':
            updatedMember.permissions = { deploy: true, manage: true, view: true, billing: false }
            break
          case 'developer':
            updatedMember.permissions = { deploy: true, manage: false, view: true, billing: false }
            break
          case 'viewer':
            updatedMember.permissions = { deploy: false, manage: false, view: true, billing: false }
            break
        }
        return updatedMember
      }
      return member
    }))
  }

  const removeMember = (memberId: string) => {
    setMembers(members.filter(member => member.id !== memberId))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Team Management</h2>
          <p className="text-muted-foreground">Manage team members and permissions</p>
        </div>
        <Button>
          <UserPlus className="w-4 h-4 mr-2" />
          Invite Member
        </Button>
      </div>

      <Tabs defaultValue="members" className="space-y-6">
        <TabsList>
          <TabsTrigger value="members">Team Members</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-6">
          {/* Invite Section */}
          <Card>
            <CardHeader>
              <CardTitle>Invite Team Member</CardTitle>
              <CardDescription>Send an invitation to join your team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter email address"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleInvite}>
                  <Mail className="w-4 h-4 mr-2" />
                  Send Invite
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-3 py-2 border rounded-md bg-background"
              >
                <option value="all">All Roles</option>
                <option value="owner">Owner</option>
                <option value="admin">Admin</option>
                <option value="developer">Developer</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
          </div>

          {/* Members List */}
          <Card>
            <CardContent className="p-0">
              <ScrollArea className="h-96">
                <div className="space-y-1">
                  {filteredMembers.map((member) => (
                    <div
                      key={member.id}
                      className="p-4 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-medium text-sm">
                              {member.avatar}
                            </span>
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <p className="font-medium">{member.name}</p>
                              <Badge className={getRoleColor(member.role)}>
                                <div className="flex items-center space-x-1">
                                  {getRoleIcon(member.role)}
                                  <span className="text-xs">{member.role}</span>
                                </div>
                              </Badge>
                              <Badge className={getStatusColor(member.status)}>
                                {member.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{member.email}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-xs text-muted-foreground flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {member.lastActive}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {member.projects} projects
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <select
                            value={member.role}
                            onChange={(e) => updateMemberRole(member.id, e.target.value)}
                            className="px-2 py-1 text-sm border rounded-md bg-background"
                            disabled={member.role === 'owner'}
                          >
                            <option value="owner">Owner</option>
                            <option value="admin">Admin</option>
                            <option value="developer">Developer</option>
                            <option value="viewer">Viewer</option>
                          </select>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeMember(member.id)}
                            disabled={member.role === 'owner'}
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                role: 'Owner',
                icon: Crown,
                color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
                permissions: ['Full access', 'Billing management', 'Team management', 'All deployments']
              },
              {
                role: 'Admin',
                icon: Shield,
                color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                permissions: ['Deploy applications', 'Manage team', 'View analytics', 'Configure settings']
              },
              {
                role: 'Developer',
                icon: Users,
                color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                permissions: ['Deploy applications', 'View logs', 'Manage deployments', 'Access resources']
              },
              {
                role: 'Viewer',
                icon: Users,
                color: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
                permissions: ['View applications', 'Read-only access', 'View logs', 'Basic monitoring']
              }
            ].map((roleInfo, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <roleInfo.icon className="w-5 h-5" />
                    <CardTitle className="text-lg">{roleInfo.role}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {roleInfo.permissions.map((permission, permIndex) => (
                      <div key={permIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        <span className="text-sm">{permission}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Team Activity</CardTitle>
              <CardDescription>Latest actions from your team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    user: 'Sarah Chen',
                    action: 'deployed web-app-v2 to production',
                    timestamp: '2 minutes ago',
                    type: 'deployment'
                  },
                  {
                    user: 'Mike Rodriguez',
                    action: 'invited John Doe to the team',
                    timestamp: '1 hour ago',
                    type: 'team'
                  },
                  {
                    user: 'Emily Johnson',
                    action: 'created new workflow template',
                    timestamp: '3 hours ago',
                    type: 'workflow'
                  },
                  {
                    user: 'John Doe',
                    action: 'accepted team invitation',
                    timestamp: '5 hours ago',
                    type: 'team'
                  }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{' '}
                        {activity.action}
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                    </div>
                    <Badge variant="outline">{activity.type}</Badge>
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