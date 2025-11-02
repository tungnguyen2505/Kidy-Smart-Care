export interface ScheduleItem {
  id: string;
  busId: string;
  busName: string;
  type: 'maintenance' | 'inspection' | 'cleaning';
  date: string;
  time: string;
  description: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
}

export const maintenanceSchedule: ScheduleItem[] = [
  {
    id: 'schedule-1',
    busId: 'bus-1',
    busName: 'Bus #101',
    type: 'maintenance',
    date: '2025-11-05',
    time: '14:00',
    description: 'Oil change and tire rotation',
    status: 'scheduled',
  },
  {
    id: 'schedule-2',
    busId: 'bus-2',
    busName: 'Bus #102',
    type: 'inspection',
    date: '2025-11-03',
    time: '09:00',
    description: 'Annual safety inspection',
    status: 'scheduled',
  },
  {
    id: 'schedule-3',
    busId: 'bus-3',
    busName: 'Bus #103',
    type: 'maintenance',
    date: '2025-11-02',
    time: '10:30',
    description: 'Brake system check',
    status: 'in-progress',
  },
  {
    id: 'schedule-4',
    busId: 'bus-4',
    busName: 'Bus #104',
    type: 'cleaning',
    date: '2025-11-02',
    time: '15:00',
    description: 'Deep cleaning and sanitization',
    status: 'scheduled',
  },
  {
    id: 'schedule-5',
    busId: 'bus-5',
    busName: 'Bus #105',
    type: 'inspection',
    date: '2025-11-07',
    time: '08:00',
    description: 'Engine diagnostic check',
    status: 'scheduled',
  },
  {
    id: 'schedule-6',
    busId: 'bus-6',
    busName: 'Bus #106',
    type: 'maintenance',
    date: '2025-11-03',
    time: '08:00',
    description: 'Transmission service',
    status: 'scheduled',
  },
  {
    id: 'schedule-7',
    busId: 'bus-1',
    busName: 'Bus #101',
    type: 'cleaning',
    date: '2025-10-30',
    time: '16:00',
    description: 'Weekly interior cleaning',
    status: 'completed',
  },
  {
    id: 'schedule-8',
    busId: 'bus-2',
    busName: 'Bus #102',
    type: 'maintenance',
    date: '2025-10-28',
    time: '10:00',
    description: 'Battery replacement',
    status: 'completed',
  },
];
