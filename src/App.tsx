import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { BusDashboard } from './components/BusDashboard';
import { RouteMap } from './components/RouteMap';
import { StudentList } from './components/StudentList';
import { Notifications } from './components/Notifications';
import { Reports } from './components/Reports';
import { Scheduling } from './components/Scheduling';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { LogOut } from 'lucide-react';

export default function App() {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [userType, setUserType] = useState<'parent' | 'driver' | 'admin' | null>(null);

  const handleLogin = (type: 'parent' | 'driver' | 'admin') => {
    setUserType(type);
  };

  const handleLogout = () => {
    setUserType(null);
  };

  // Show landing page if not logged in
  if (!userType) {
    return (
      <>
        <LandingPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  // Show dashboard if logged in
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <header className="bg-amber-500 text-white shadow-lg">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl">Kidy Smart Care</h1>
              <p className="text-amber-100 mt-2">
                {userType === 'admin' && 'Bảng Điều Khiển - Theo dõi thời gian thực và quản lý tuyến'}
                {userType === 'driver' && 'Cổng Tài Xế - Tuyến và lịch trình của bạn'}
                {userType === 'parent' && 'Cổng Phụ Huynh - Theo dõi xe đưa đón con bạn'}
              </p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Đăng Xuất
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full max-w-4xl grid-cols-6">
            <TabsTrigger value="dashboard">Tổng Quan</TabsTrigger>
            <TabsTrigger value="routes">Tuyến Đường</TabsTrigger>
            <TabsTrigger value="students">Học Sinh</TabsTrigger>
            <TabsTrigger value="notifications">Thông Báo</TabsTrigger>
            <TabsTrigger value="reports">Báo Cáo</TabsTrigger>
            <TabsTrigger value="scheduling">Lịch Trình</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <BusDashboard onBusSelect={setSelectedBus} selectedBus={selectedBus} />
          </TabsContent>

          <TabsContent value="routes">
            <RouteMap selectedBus={selectedBus} />
          </TabsContent>

          <TabsContent value="students">
            <StudentList selectedBus={selectedBus} />
          </TabsContent>

          <TabsContent value="notifications">
            <Notifications />
          </TabsContent>

          <TabsContent value="reports">
            <Reports />
          </TabsContent>

          <TabsContent value="scheduling">
            <Scheduling />
          </TabsContent>
        </Tabs>
      </main>
      
      <Toaster />
    </div>
  );
}
