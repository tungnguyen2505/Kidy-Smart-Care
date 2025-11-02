import { MapPin, Navigation, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { busData, routeStops } from '../data/busData';
import { Badge } from './ui/badge';

interface RouteMapProps {
  selectedBus: string | null;
}

export function RouteMap({ selectedBus }: RouteMapProps) {
  const bus = selectedBus ? busData.find(b => b.id === selectedBus) : null;
  const stops = bus ? routeStops[bus.route] : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Route Visualization */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Route Visualization
            {bus && <Badge variant="outline" className="ml-auto">Route {bus.route}</Badge>}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8 min-h-[400px] relative overflow-hidden">
            {/* Decorative road lines */}
            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="road" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <line x1="10" y1="0" x2="10" y2="20" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#road)" opacity="0.3" />
            </svg>

            {bus ? (
              <div className="relative z-10">
                <div className="space-y-6">
                  {stops.map((stop, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            index * 20 <= bus.progress
                              ? 'bg-green-500 text-white'
                              : 'bg-gray-300 text-gray-600'
                          }`}
                        >
                          {index * 20 <= bus.progress ? '✓' : index + 1}
                        </div>
                        {index < stops.length - 1 && (
                          <div
                            className={`w-1 h-16 ${
                              (index + 1) * 20 <= bus.progress ? 'bg-green-500' : 'bg-gray-300'
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{stop.name}</h4>
                              <p className="text-sm text-muted-foreground">{stop.address}</p>
                              <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {stop.time}
                              </div>
                            </div>
                            {index * 20 <= bus.progress && (
                              <Badge variant="secondary">Completed</Badge>
                            )}
                            {index * 20 === Math.floor(bus.progress / 20) * 20 && index * 20 < bus.progress && (
                              <Badge>Current</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="relative z-10 flex items-center justify-center h-full">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a bus to view its route</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* All Routes Summary */}
      <Card>
        <CardHeader>
          <CardTitle>All Routes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.keys(routeStops).map((route) => {
              const buses = busData.filter(b => b.route === route);
              return (
                <div key={route} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Route {route}</span>
                    <Badge variant="outline">{buses.length} {buses.length === 1 ? 'bus' : 'buses'}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {routeStops[route].length} stops
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {routeStops[route][0].name} → {routeStops[route][routeStops[route].length - 1].name}
                  </p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
