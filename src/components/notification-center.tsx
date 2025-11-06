'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Bell, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  X, 
  Clock,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Rocket
} from 'lucide-react'

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  timestamp: string
  read: boolean
  action?: {
    label: string
    onClick: () => void
  }
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      title: 'Deployment Successful',
      message: 'web-app-v2 has been successfully deployed to production',
      timestamp: '2 minutes ago',
      read: false,
      action: {
        label: 'View Details',
        onClick: () => console.log('View deployment details')
      }
    },
    {
      id: '2',
      type: 'warning',
      title: 'High Memory Usage',
      message: 'api-service is using 85% of allocated memory',
      timestamp: '15 minutes ago',
      read: false,
      action: {
        label: 'Investigate',
        onClick: () => console.log('Investigate memory usage')
      }
    },
    {
      id: '3',
      type: 'error',
      title: 'Build Failed',
      message: 'mobile-app build failed due to missing dependencies',
      timestamp: '1 hour ago',
      read: true,
      action: {
        label: 'View Logs',
        onClick: () => console.log('View build logs')
      }
    },
    {
      id: '4',
      type: 'info',
      title: 'New Team Member',
      message: 'John Doe has joined your team',
      timestamp: '2 hours ago',
      read: true
    },
    {
      id: '5',
      type: 'success',
      title: 'Backup Completed',
      message: 'Daily backup completed successfully',
      timestamp: '3 hours ago',
      read: true
    }
  ])

  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'error': return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'warning': return <AlertCircle className="w-4 h-4 text-yellow-500" />
      case 'info': return <Info className="w-4 h-4 text-blue-500" />
      default: return <Bell className="w-4 h-4" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'border-green-200 bg-green-50 dark:bg-green-950'
      case 'error': return 'border-red-200 bg-red-50 dark:bg-red-950'
      case 'warning': return 'border-yellow-200 bg-yellow-50 dark:bg-yellow-950'
      case 'info': return 'border-blue-200 bg-blue-50 dark:bg-blue-950'
      default: return 'border-gray-200'
    }
  }

  return (
    <div className="relative">
      {/* Notification Bell */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </Button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white dark:bg-slate-900 border rounded-lg shadow-lg z-50">
          <Card className="border-0 shadow-none">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Notifications</CardTitle>
                <div className="flex items-center space-x-2">
                  {unreadCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                      Mark all read
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-96">
                <div className="space-y-2 p-4">
                  {notifications.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>No notifications</p>
                    </div>
                  ) : (
                    notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-3 rounded-lg border ${getNotificationColor(
                          notification.type
                        )} ${!notification.read ? 'font-semibold' : ''}`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="mt-0.5">
                            {getIcon(notification.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="text-sm font-medium truncate">
                                {notification.title}
                              </p>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeNotification(notification.id)}
                                className="h-6 w-6 p-0"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                            <p className="text-xs text-muted-foreground mb-2">
                              {notification.message}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {notification.timestamp}
                              </span>
                              <div className="flex items-center space-x-2">
                                {!notification.read && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => markAsRead(notification.id)}
                                    className="text-xs h-6"
                                  >
                                    Mark read
                                  </Button>
                                )}
                                {notification.action && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={notification.action.onClick}
                                    className="text-xs h-6"
                                  >
                                    {notification.action.label}
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

// Real-time notification hook
export function useRealtimeNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    // Simulate real-time notifications
    const interval = setInterval(() => {
      const randomNotifications = [
        {
          id: Date.now().toString(),
          type: 'success' as const,
          title: 'Auto-scaling Triggered',
          message: 'Increased replicas due to high traffic',
          timestamp: 'Just now',
          read: false
        },
        {
          id: Date.now().toString(),
          type: 'info' as const,
          title: 'Security Scan Completed',
          message: 'No vulnerabilities found in latest scan',
          timestamp: 'Just now',
          read: false
        },
        {
          id: Date.now().toString(),
          type: 'warning' as const,
          title: 'Certificate Expiring Soon',
          message: 'SSL certificate expires in 7 days',
          timestamp: 'Just now',
          read: false
        }
      ]

      // Randomly add a notification (10% chance every 30 seconds)
      if (Math.random() < 0.1) {
        const randomNotification = randomNotifications[
          Math.floor(Math.random() * randomNotifications.length)
        ]
        setNotifications(prev => [randomNotification, ...prev])
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  return { notifications, addNotification: setNotifications }
}