import { Bus, Clock, MapPin, Users, AlertCircle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { busData } from '../data/busData';

interface BusDashboardProps {
  onBusSelect: (busId: string) => void;
  selectedBus: string | null;
}

export function BusDashboard({ onBusSelect, selectedBus }: BusDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Buses</CardTitle>
            <Bus className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{busData.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Routes</CardTitle>
            <MapPin className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{busData.filter(b => b.status === 'active').length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Students</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{busData.reduce((acc, bus) => acc + bus.students, 0)}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Delays</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{busData.filter(b => b.status === 'delayed').length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Bus List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {busData.map((bus) => (
          <Card
            key={bus.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedBus === bus.id ? 'ring-2 ring-amber-500' : ''
            }`}
            onClick={() => onBusSelect(bus.id)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Bus className="h-5 w-5 text-amber-600" />
                    {bus.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">Route {bus.route}</p>
                </div>
                <Badge
                  variant={
                    bus.status === 'active'
                      ? 'default'
                      : bus.status === 'delayed'
                      ? 'destructive'
                      : 'secondary'
                  }
                >
                  {bus.status === 'active' && <CheckCircle className="h-3 w-3 mr-1" />}
                  {bus.status === 'delayed' && <AlertCircle className="h-3 w-3 mr-1" />}
                  {bus.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>{bus.students} students</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{bus.currentLocation}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Next stop: {bus.nextStop}</span>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Route Progress</span>
                  <span>{bus.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-amber-500 h-2 rounded-full transition-all"
                    style={{ width: `${bus.progress}%` }}
                  />
                </div>
              </div>
              <div className="pt-2 border-t text-sm text-muted-foreground">
                Driver: {bus.driver}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
