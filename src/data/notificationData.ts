export type NotificationType = 'delay' | 'arrival' | 'maintenance' | 'alert' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  busId?: string;
}

export const notifications: Notification[] = [
  {
    id: 'n1',
    type: 'delay',
    title: 'Bus #103 Delayed',
    message: 'Bus #103 is experiencing a 15-minute delay due to heavy traffic on Highway 5.',
    timestamp: '5 minutes ago',
    read: false,
    busId: 'Bus #103',
  },
  {
    id: 'n2',
    type: 'arrival',
    title: 'Bus #101 Arriving Soon',
    message: 'Bus #101 will arrive at Lincoln Elementary in approximately 3 minutes.',
    timestamp: '10 minutes ago',
    read: false,
    busId: 'Bus #101',
  },
  {
    id: 'n3',
    type: 'maintenance',
    title: 'Scheduled Maintenance Reminder',
    message: 'Bus #106 is scheduled for maintenance tomorrow at 8:00 AM.',
    timestamp: '1 hour ago',
    read: true,
    busId: 'Bus #106',
  },
  {
    id: 'n4',
    type: 'alert',
    title: 'Weather Alert',
    message: 'Heavy rain expected in the afternoon. Routes may experience delays.',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: 'n5',
    type: 'arrival',
    title: 'Bus #104 Completed Route',
    message: 'Bus #104 has successfully completed its morning route.',
    timestamp: '3 hours ago',
    read: true,
    busId: 'Bus #104',
  },
  {
    id: 'n6',
    type: 'info',
    title: 'Route Update',
    message: 'Route A has been updated with a new stop at Oakwood Neighborhood.',
    timestamp: '1 day ago',
    read: true,
  },
  {
    id: 'n7',
    type: 'maintenance',
    title: 'Maintenance Completed',
    message: 'Bus #102 maintenance has been completed and is ready for service.',
    timestamp: '1 day ago',
    read: true,
    busId: 'Bus #102',
  },
  {
    id: 'n8',
    type: 'delay',
    title: 'Minor Delay - Bus #105',
    message: 'Bus #105 is running 5 minutes behind schedule due to a brief stop.',
    timestamp: '2 days ago',
    read: true,
    busId: 'Bus #105',
  },
  {
    id: 'n9',
    type: 'info',
    title: 'New Driver Assignment',
    message: 'Sarah Johnson has been assigned as the permanent driver for Bus #101.',
    timestamp: '3 days ago',
    read: true,
  },
  {
    id: 'n10',
    type: 'alert',
    title: 'Safety Inspection Notice',
    message: 'All buses will undergo safety inspections next week. Schedule adjustments may apply.',
    timestamp: '4 days ago',
    read: true,
  },
];
