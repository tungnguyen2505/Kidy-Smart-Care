import { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, Clock, Bus, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { notifications, NotificationType } from '../data/notificationData';
import { toast } from 'sonner@2.0.3';

export function Notifications() {
  const [notificationList, setNotificationList] = useState(notifications);
  const [filter, setFilter] = useState<NotificationType | 'all'>('all');
  const [settings, setSettings] = useState({
    delays: true,
    arrivals: true,
    maintenance: true,
    general: true,
  });

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case 'delay':
        return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      case 'arrival':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'maintenance':
        return <Settings className="h-5 w-5 text-blue-500" />;
      case 'alert':
        return <Bell className="h-5 w-5 text-red-500" />;
      case 'info':
        return <Info className="h-5 w-5 text-gray-500" />;
    }
  };

  const getBadgeVariant = (type: NotificationType) => {
    switch (type) {
      case 'delay':
        return 'destructive';
      case 'arrival':
        return 'default';
      case 'maintenance':
        return 'secondary';
      case 'alert':
        return 'destructive';
      case 'info':
        return 'outline';
    }
  };

  const filteredNotifications = notificationList.filter(
    (n) => filter === 'all' || n.type === filter
  );

  const markAsRead = (id: string) => {
    setNotificationList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    toast.success('Notification marked as read');
  };

  const markAllAsRead = () => {
    setNotificationList((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id: string) => {
    setNotificationList((prev) => prev.filter((n) => n.id !== id));
    toast.success('Notification deleted');
  };

  const unreadCount = notificationList.filter((n) => !n.read).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Notifications List */}
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {unreadCount} new
                  </Badge>
                )}
              </CardTitle>
              <Button onClick={markAllAsRead} variant="outline" size="sm">
                Mark all as read
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-4">
              <Button
                onClick={() => setFilter('all')}
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
              >
                All
              </Button>
              <Button
                onClick={() => setFilter('delay')}
                variant={filter === 'delay' ? 'default' : 'outline'}
                size="sm"
              >
                Delays
              </Button>
              <Button
                onClick={() => setFilter('arrival')}
                variant={filter === 'arrival' ? 'default' : 'outline'}
                size="sm"
              >
                Arrivals
              </Button>
              <Button
                onClick={() => setFilter('maintenance')}
                variant={filter === 'maintenance' ? 'default' : 'outline'}
                size="sm"
              >
                Maintenance
              </Button>
              <Button
                onClick={() => setFilter('alert')}
                variant={filter === 'alert' ? 'default' : 'outline'}
                size="sm"
              >
                Alerts
              </Button>
            </div>

            {/* Notifications */}
            <div className="space-y-3">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border rounded-lg transition-all ${
                    notification.read ? 'bg-gray-50 opacity-70' : 'bg-white shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1">{getIcon(notification.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-medium">{notification.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {notification.timestamp}
                            </div>
                            {notification.busId && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Bus className="h-3 w-3" />
                                {notification.busId}
                              </div>
                            )}
                          </div>
                        </div>
                        <Badge variant={getBadgeVariant(notification.type)}>
                          {notification.type}
                        </Badge>
                      </div>
                      <div className="flex gap-2 mt-3">
                        {!notification.read && (
                          <Button
                            onClick={() => markAsRead(notification.id)}
                            variant="outline"
                            size="sm"
                          >
                            Mark as read
                          </Button>
                        )}
                        <Button
                          onClick={() => deleteNotification(notification.id)}
                          variant="ghost"
                          size="sm"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredNotifications.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No notifications found.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notification Settings */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Notification Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Delay Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified about bus delays
                </p>
              </div>
              <Switch
                checked={settings.delays}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, delays: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Arrival Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Bus arrival updates
                </p>
              </div>
              <Switch
                checked={settings.arrivals}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, arrivals: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Maintenance Reminders</Label>
                <p className="text-sm text-muted-foreground">
                  Scheduled maintenance alerts
                </p>
              </div>
              <Switch
                checked={settings.maintenance}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, maintenance: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>General Updates</Label>
                <p className="text-sm text-muted-foreground">
                  System and route updates
                </p>
              </div>
              <Switch
                checked={settings.general}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, general: checked })
                }
              />
            </div>

            <Button
              className="w-full mt-4"
              onClick={() => toast.success('Settings saved successfully')}
            >
              Save Settings
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Total Notifications</span>
              <Badge variant="outline">{notificationList.length}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Unread</span>
              <Badge variant="destructive">{unreadCount}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Today</span>
              <Badge variant="secondary">
                {notificationList.filter((n) => n.timestamp.includes('ago')).length}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
