import { useState } from 'react';
import { Search, MapPin, Clock, Bus, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { busData } from '../../data/busData';

export function TripStatus() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBus, setSelectedBus] = useState<string | null>(null);

  const filteredBuses = busData.filter((bus) =>
    bus.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bus.route.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const bus = selectedBus ? busData.find(b => b.id === selectedBus) : null;

  return (
    <div className="py-12 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl mb-4">Theo Dõi Xe Của Bạn</h1>
            <p className="text-xl text-muted-foreground">
              Nhận cập nhật thời gian thực về vị trí xe và thời gian đến dự kiến
            </p>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Tìm theo số xe hoặc tuyến đường..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button className="bg-amber-500 hover:bg-amber-600">
                  <Search className="h-4 w-4 mr-2" />
                  Tìm Kiếm
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bus List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {filteredBuses.map((busItem) => (
              <Card
                key={busItem.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedBus === busItem.id ? 'ring-2 ring-amber-500' : ''
                }`}
                onClick={() => setSelectedBus(busItem.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Bus className="h-5 w-5 text-amber-600" />
                      {busItem.name}
                    </CardTitle>
                    <Badge
                      variant={
                        busItem.status === 'active'
                          ? 'default'
                          : busItem.status === 'delayed'
                          ? 'destructive'
                          : 'secondary'
                      }
                    >
                      {busItem.status === 'active' ? 'Hoạt Động' : busItem.status === 'delayed' ? 'Chậm Trễ' : 'Nghỉ'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Tuyến {busItem.route}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Kế tiếp: {busItem.nextStop}</span>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Tiến Độ</span>
                      <span>{busItem.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-amber-500 h-2 rounded-full transition-all"
                        style={{ width: `${busItem.progress}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected Bus Details */}
          {bus && (
            <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bus className="h-6 w-6 text-amber-600" />
                  {bus.name} - Chi Tiết Trạng Thái
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Vị Trí Hiện Tại</p>
                      <p className="font-medium flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-amber-600" />
                        {bus.currentLocation}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Trạm Tiếp Theo</p>
                      <p className="font-medium">{bus.nextStop}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Tuyến</p>
                      <p className="font-medium">Tuyến {bus.route}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Trạng Thái</p>
                      <Badge
                        variant={
                          bus.status === 'active'
                            ? 'default'
                            : bus.status === 'delayed'
                            ? 'destructive'
                            : 'secondary'
                        }
                      >
                        {bus.status === 'active' ? 'Hoạt Động' : bus.status === 'delayed' ? 'Chậm Trễ' : 'Nghỉ'}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Tài Xế</p>
                      <p className="font-medium">{bus.driver}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Hành Khách</p>
                      <p className="font-medium">{bus.students} học sinh</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Tiến Độ Tuyến</p>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-gradient-to-r from-amber-500 to-orange-500 h-4 rounded-full transition-all flex items-center justify-end px-2"
                      style={{ width: `${bus.progress}%` }}
                    >
                      <span className="text-xs text-white">{bus.progress}%</span>
                    </div>
                  </div>
                </div>

                {bus.status === 'delayed' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-red-900 mb-1">Thông Báo Chậm Trễ</h4>
                      <p className="text-sm text-red-700">
                        Xe này hiện đang bị chậm trễ do điều kiện giao thông. Dự kiến chậm: 10-15 phút.
                      </p>
                    </div>
                  </div>
                )}

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    <strong>Thời Gian Đến Dự Kiến:</strong> Xe dự kiến sẽ đến trạm tiếp theo trong khoảng {Math.floor((100 - bus.progress) / 10)} phút.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {filteredBuses.length === 0 && (
            <div className="text-center py-12">
              <Bus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Không tìm thấy xe nào phù hợp với tìm kiếm của bạn.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
