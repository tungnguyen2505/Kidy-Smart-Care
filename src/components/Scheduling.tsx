import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Wrench, Plus, Bus, Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { maintenanceSchedule, ScheduleItem } from '../data/scheduleData';
import { busData } from '../data/busData';
import { toast } from 'sonner@2.0.3';

export function Scheduling() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [schedule, setSchedule] = useState<ScheduleItem[]>(maintenanceSchedule);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    busId: '',
    type: 'maintenance' as 'maintenance' | 'inspection' | 'cleaning',
    date: '',
    time: '',
    description: '',
  });

  const filteredSchedule = date
    ? schedule.filter((item) => {
        const itemDate = new Date(item.date);
        return (
          itemDate.getDate() === date.getDate() &&
          itemDate.getMonth() === date.getMonth() &&
          itemDate.getFullYear() === date.getFullYear()
        );
      })
    : schedule;

  const handleAddSchedule = () => {
    if (!newSchedule.busId || !newSchedule.date || !newSchedule.time) {
      toast.error('Please fill in all required fields');
      return;
    }

    const bus = busData.find((b) => b.id === newSchedule.busId);
    const newItem: ScheduleItem = {
      id: `schedule-${Date.now()}`,
      busId: newSchedule.busId,
      busName: bus?.name || 'Unknown Bus',
      type: newSchedule.type,
      date: newSchedule.date,
      time: newSchedule.time,
      description: newSchedule.description,
      status: 'scheduled',
    };

    setSchedule([...schedule, newItem]);
    setIsDialogOpen(false);
    setNewSchedule({
      busId: '',
      type: 'maintenance',
      date: '',
      time: '',
      description: '',
    });
    toast.success('Schedule added successfully');
  };

  const updateStatus = (id: string, status: ScheduleItem['status']) => {
    setSchedule(
      schedule.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
    toast.success(`Status updated to ${status}`);
  };

  const deleteSchedule = (id: string) => {
    setSchedule(schedule.filter((item) => item.id !== id));
    toast.success('Schedule deleted');
  };

  const getStatusBadge = (status: ScheduleItem['status']) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default">Completed</Badge>;
      case 'in-progress':
        return <Badge variant="secondary">In Progress</Badge>;
      case 'scheduled':
        return <Badge variant="outline">Scheduled</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>;
    }
  };

  const getTypeIcon = (type: ScheduleItem['type']) => {
    switch (type) {
      case 'maintenance':
        return <Wrench className="h-4 w-4" />;
      case 'inspection':
        return <CalendarIcon className="h-4 w-4" />;
      case 'cleaning':
        return <Bus className="h-4 w-4" />;
    }
  };

  const upcomingCount = schedule.filter(
    (s) => s.status === 'scheduled' && new Date(s.date) >= new Date()
  ).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar and Add Button */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              Calendar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Total Scheduled</span>
              <Badge variant="outline">{schedule.length}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Upcoming</span>
              <Badge variant="secondary">{upcomingCount}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Completed</span>
              <Badge variant="default">
                {schedule.filter((s) => s.status === 'completed').length}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Schedule
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Schedule</DialogTitle>
              <DialogDescription>
                Schedule maintenance, inspection, or cleaning for a bus
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Bus</Label>
                <Select
                  value={newSchedule.busId}
                  onValueChange={(value) =>
                    setNewSchedule({ ...newSchedule, busId: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a bus" />
                  </SelectTrigger>
                  <SelectContent>
                    {busData.map((bus) => (
                      <SelectItem key={bus.id} value={bus.id}>
                        {bus.name} - Route {bus.route}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Type</Label>
                <Select
                  value={newSchedule.type}
                  onValueChange={(value: any) =>
                    setNewSchedule({ ...newSchedule, type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="inspection">Inspection</SelectItem>
                    <SelectItem value="cleaning">Cleaning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Date</Label>
                <Input
                  type="date"
                  value={newSchedule.date}
                  onChange={(e) =>
                    setNewSchedule({ ...newSchedule, date: e.target.value })
                  }
                />
              </div>

              <div>
                <Label>Time</Label>
                <Input
                  type="time"
                  value={newSchedule.time}
                  onChange={(e) =>
                    setNewSchedule({ ...newSchedule, time: e.target.value })
                  }
                />
              </div>

              <div>
                <Label>Description</Label>
                <Input
                  placeholder="Optional description"
                  value={newSchedule.description}
                  onChange={(e) =>
                    setNewSchedule({ ...newSchedule, description: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddSchedule}>Add Schedule</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Schedule List */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>
              {date
                ? `Schedule for ${date.toLocaleDateString()}`
                : 'All Scheduled Items'}
            </CardTitle>
            <CardDescription>
              {filteredSchedule.length} item(s)
              {date && (
                <Button
                  variant="link"
                  className="ml-2 h-auto p-0"
                  onClick={() => setDate(undefined)}
                >
                  View All
                </Button>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredSchedule.map((item) => (
                <div
                  key={item.id}
                  className="p-4 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 text-muted-foreground">
                        {getTypeIcon(item.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{item.busName}</h4>
                          {getStatusBadge(item.status)}
                        </div>
                        <p className="text-sm text-muted-foreground capitalize mt-1">
                          {item.type}
                        </p>
                        {item.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.description}
                          </p>
                        )}
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <CalendarIcon className="h-3 w-3" />
                            {new Date(item.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {item.time}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {item.status === 'scheduled' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateStatus(item.id, 'in-progress')}
                        >
                          Start
                        </Button>
                      )}
                      {item.status === 'in-progress' && (
                        <Button
                          size="sm"
                          onClick={() => updateStatus(item.id, 'completed')}
                        >
                          Complete
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteSchedule(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {filteredSchedule.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No scheduled items for this date.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
