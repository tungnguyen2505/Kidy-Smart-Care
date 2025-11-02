import { FileText, Download, TrendingUp, Clock, Users, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { toast } from 'sonner@2.0.3';

const onTimePerformanceData = [
  { day: 'Mon', onTime: 85, delayed: 15 },
  { day: 'Tue', onTime: 92, delayed: 8 },
  { day: 'Wed', onTime: 88, delayed: 12 },
  { day: 'Thu', onTime: 90, delayed: 10 },
  { day: 'Fri', onTime: 95, delayed: 5 },
];

const ridershipData = [
  { month: 'Jan', students: 420 },
  { month: 'Feb', students: 435 },
  { month: 'Mar', students: 428 },
  { month: 'Apr', students: 445 },
  { month: 'May', students: 438 },
  { month: 'Jun', students: 410 },
];

const routeDistributionData = [
  { name: 'Route A', value: 82, color: '#f59e0b' },
  { name: 'Route B', value: 76, color: '#3b82f6' },
  { name: 'Route C', value: 68, color: '#10b981' },
  { name: 'Route D', value: 66, color: '#8b5cf6' },
];

const maintenanceData = [
  { bus: 'Bus #101', scheduled: 2, completed: 2, pending: 0 },
  { bus: 'Bus #102', scheduled: 3, completed: 2, pending: 1 },
  { bus: 'Bus #103', scheduled: 2, completed: 1, pending: 1 },
  { bus: 'Bus #104', scheduled: 1, completed: 1, pending: 0 },
  { bus: 'Bus #105', scheduled: 2, completed: 2, pending: 0 },
  { bus: 'Bus #106', scheduled: 3, completed: 1, pending: 2 },
];

export function Reports() {
  const downloadReport = (reportType: string) => {
    toast.success(`Downloading ${reportType} report...`);
  };

  return (
    <div className="space-y-6">
      {/* Report Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Performance Reports
              </CardTitle>
              <CardDescription className="mt-2">
                Analytics and insights for bus operations
              </CardDescription>
            </div>
            <Button onClick={() => downloadReport('Full Analytics')}>
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">On-Time Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">90%</div>
            <p className="text-xs text-muted-foreground">+5% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Avg. Delay Time</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">8 min</div>
            <p className="text-xs text-muted-foreground">-2 min from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Riders</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">438</div>
            <p className="text-xs text-muted-foreground">Current month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Pending Maintenance</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">4</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* On-Time Performance */}
        <Card>
          <CardHeader>
            <CardTitle>On-Time Performance</CardTitle>
            <CardDescription>Weekly performance tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={onTimePerformanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="onTime" fill="#10b981" name="On Time %" />
                <Bar dataKey="delayed" fill="#ef4444" name="Delayed %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Ridership Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Ridership Trends</CardTitle>
            <CardDescription>Monthly student counts</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ridershipData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="students"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  name="Students"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Route Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Route Distribution</CardTitle>
            <CardDescription>Students per route</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={routeDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {routeDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Maintenance Status */}
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Status</CardTitle>
            <CardDescription>Service tracking by bus</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={maintenanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bus" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#10b981" name="Completed" />
                <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Downloadable Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Download Reports</CardTitle>
          <CardDescription>Generate and export detailed reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="justify-start"
              onClick={() => downloadReport('Daily Operations')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Daily Operations Report
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              onClick={() => downloadReport('Monthly Summary')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Monthly Summary
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              onClick={() => downloadReport('Maintenance Log')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Maintenance Log
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              onClick={() => downloadReport('Student Attendance')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Student Attendance
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              onClick={() => downloadReport('Route Performance')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Route Performance
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              onClick={() => downloadReport('Incident Report')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Incident Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
