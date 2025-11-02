export interface Bus {
  id: string;
  name: string;
  route: string;
  status: 'active' | 'delayed' | 'parked';
  students: number;
  currentLocation: string;
  nextStop: string;
  progress: number;
  driver: string;
}

export interface RouteStop {
  name: string;
  address: string;
  time: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  busId: string;
  stop: string;
}

export const busData: Bus[] = [
  {
    id: 'bus-1',
    name: 'Bus #101',
    route: 'A',
    status: 'active',
    students: 42,
    currentLocation: 'Oak Street & Main Ave',
    nextStop: 'Lincoln Elementary',
    progress: 65,
    driver: 'Sarah Johnson',
  },
  {
    id: 'bus-2',
    name: 'Bus #102',
    route: 'B',
    status: 'active',
    students: 38,
    currentLocation: 'Maple Drive',
    nextStop: 'Washington Middle School',
    progress: 45,
    driver: 'Michael Chen',
  },
  {
    id: 'bus-3',
    name: 'Bus #103',
    route: 'C',
    status: 'delayed',
    students: 35,
    currentLocation: 'Highway 5 (Traffic)',
    nextStop: 'Roosevelt High School',
    progress: 30,
    driver: 'Jennifer Martinez',
  },
  {
    id: 'bus-4',
    name: 'Bus #104',
    route: 'A',
    status: 'active',
    students: 40,
    currentLocation: 'Park Avenue',
    nextStop: 'Jefferson Elementary',
    progress: 80,
    driver: 'David Williams',
  },
  {
    id: 'bus-5',
    name: 'Bus #105',
    route: 'D',
    status: 'active',
    students: 33,
    currentLocation: 'Cedar Lane',
    nextStop: 'Kennedy Middle School',
    progress: 55,
    driver: 'Lisa Anderson',
  },
  {
    id: 'bus-6',
    name: 'Bus #106',
    route: 'B',
    status: 'parked',
    students: 0,
    currentLocation: 'Bus Depot',
    nextStop: 'N/A',
    progress: 0,
    driver: 'Robert Taylor',
  },
];

export const routeStops: Record<string, RouteStop[]> = {
  A: [
    { name: 'Bus Depot', address: '123 Transit Way', time: '7:00 AM' },
    { name: 'Oakwood Neighborhood', address: 'Oak Street & Main Ave', time: '7:15 AM' },
    { name: 'Park Avenue Stop', address: '456 Park Avenue', time: '7:25 AM' },
    { name: 'Lincoln Elementary', address: '789 Lincoln Blvd', time: '7:35 AM' },
    { name: 'Jefferson Elementary', address: '321 Jefferson Road', time: '7:45 AM' },
  ],
  B: [
    { name: 'Bus Depot', address: '123 Transit Way', time: '7:00 AM' },
    { name: 'Maple Drive Area', address: 'Maple Drive & 5th St', time: '7:20 AM' },
    { name: 'Downtown Plaza', address: 'Central Square', time: '7:30 AM' },
    { name: 'Washington Middle School', address: '555 Washington Ave', time: '7:45 AM' },
  ],
  C: [
    { name: 'Bus Depot', address: '123 Transit Way', time: '6:45 AM' },
    { name: 'Highway 5 Entrance', address: 'Highway 5 & Elm St', time: '7:00 AM' },
    { name: 'Riverside Community', address: '888 River Road', time: '7:20 AM' },
    { name: 'Roosevelt High School', address: '999 Roosevelt Drive', time: '7:40 AM' },
  ],
  D: [
    { name: 'Bus Depot', address: '123 Transit Way', time: '7:05 AM' },
    { name: 'Cedar Lane Stop', address: 'Cedar Lane & Birch Ave', time: '7:20 AM' },
    { name: 'Hillside Apartments', address: '234 Hill Street', time: '7:30 AM' },
    { name: 'Kennedy Middle School', address: '678 Kennedy Boulevard', time: '7:50 AM' },
  ],
};

export const students: Student[] = [
  { id: 's1', name: 'Emma Thompson', grade: 'Grade 5', busId: 'bus-1', stop: 'Lincoln Elementary' },
  { id: 's2', name: 'Liam Wilson', grade: 'Grade 4', busId: 'bus-1', stop: 'Lincoln Elementary' },
  { id: 's3', name: 'Olivia Davis', grade: 'Grade 3', busId: 'bus-1', stop: 'Jefferson Elementary' },
  { id: 's4', name: 'Noah Martinez', grade: 'Grade 5', busId: 'bus-4', stop: 'Jefferson Elementary' },
  { id: 's5', name: 'Ava Garcia', grade: 'Grade 4', busId: 'bus-4', stop: 'Lincoln Elementary' },
  { id: 's6', name: 'Ethan Brown', grade: 'Grade 7', busId: 'bus-2', stop: 'Washington Middle School' },
  { id: 's7', name: 'Sophia Rodriguez', grade: 'Grade 6', busId: 'bus-2', stop: 'Washington Middle School' },
  { id: 's8', name: 'Mason Lee', grade: 'Grade 8', busId: 'bus-2', stop: 'Washington Middle School' },
  { id: 's9', name: 'Isabella Anderson', grade: 'Grade 11', busId: 'bus-3', stop: 'Roosevelt High School' },
  { id: 's10', name: 'Lucas White', grade: 'Grade 10', busId: 'bus-3', stop: 'Roosevelt High School' },
  { id: 's11', name: 'Mia Harris', grade: 'Grade 12', busId: 'bus-3', stop: 'Roosevelt High School' },
  { id: 's12', name: 'Aiden Clark', grade: 'Grade 7', busId: 'bus-5', stop: 'Kennedy Middle School' },
  { id: 's13', name: 'Charlotte Lewis', grade: 'Grade 6', busId: 'bus-5', stop: 'Kennedy Middle School' },
  { id: 's14', name: 'Jackson Walker', grade: 'Grade 8', busId: 'bus-5', stop: 'Kennedy Middle School' },
  { id: 's15', name: 'Amelia Hall', grade: 'Grade 3', busId: 'bus-1', stop: 'Lincoln Elementary' },
  { id: 's16', name: 'Benjamin Young', grade: 'Grade 4', busId: 'bus-4', stop: 'Jefferson Elementary' },
  { id: 's17', name: 'Harper King', grade: 'Grade 5', busId: 'bus-1', stop: 'Lincoln Elementary' },
  { id: 's18', name: 'James Wright', grade: 'Grade 7', busId: 'bus-2', stop: 'Washington Middle School' },
  { id: 's19', name: 'Evelyn Scott', grade: 'Grade 11', busId: 'bus-3', stop: 'Roosevelt High School' },
  { id: 's20', name: 'Alexander Green', grade: 'Grade 6', busId: 'bus-5', stop: 'Kennedy Middle School' },
];
