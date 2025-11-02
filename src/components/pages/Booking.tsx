import { useState } from 'react';
import { Calendar, MapPin, Users, DollarSign, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export function Booking() {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    studentName: '',
    grade: '',
    route: '',
    pickupLocation: '',
    startDate: '',
    subscription: '',
  });

  const routes = [
    { id: 'A', name: 'Tuyến A - Khu Bắc', price: '3.000.000đ/tháng', seats: 5 },
    { id: 'B', name: 'Tuyến B - Khu Đông', price: '2.800.000đ/tháng', seats: 8 },
    { id: 'C', name: 'Tuyến C - Khu Nam', price: '2.900.000đ/tháng', seats: 3 },
    { id: 'D', name: 'Tuyến D - Khu Tây', price: '3.100.000đ/tháng', seats: 7 },
  ];

  const subscriptions = [
    { id: 'monthly', name: 'Hàng tháng', discount: '0%' },
    { id: 'quarterly', name: 'Theo quý (3 tháng)', discount: '10%' },
    { id: 'annual', name: 'Theo năm (12 tháng)', discount: '20%' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      toast.success('Đặt chỗ thành công! Chúng tôi sẽ liên hệ với bạn sớm.');
      // Reset form
      setStep(1);
      setBookingData({
        studentName: '',
        grade: '',
        route: '',
        pickupLocation: '',
        startDate: '',
        subscription: '',
      });
    }
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl mb-4">Đặt Chỗ</h1>
            <p className="text-xl text-muted-foreground">
              Đặt chỗ cho con bạn trên dịch vụ xe đưa đón an toàn và đáng tin cậy
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 ${step >= 1 ? 'text-amber-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-amber-500 text-white' : 'bg-gray-300'}`}>
                  1
                </div>
                <span className="hidden sm:inline">Thông Tin HS</span>
              </div>
              <div className={`w-12 h-1 ${step >= 2 ? 'bg-amber-500' : 'bg-gray-300'}`} />
              <div className={`flex items-center gap-2 ${step >= 2 ? 'text-amber-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-amber-500 text-white' : 'bg-gray-300'}`}>
                  2
                </div>
                <span className="hidden sm:inline">Chọn Tuyến</span>
              </div>
              <div className={`w-12 h-1 ${step >= 3 ? 'bg-amber-500' : 'bg-gray-300'}`} />
              <div className={`flex items-center gap-2 ${step >= 3 ? 'text-amber-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-amber-500 text-white' : 'bg-gray-300'}`}>
                  3
                </div>
                <span className="hidden sm:inline">Xác Nhận</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle>
                  {step === 1 && 'Thông Tin Học Sinh'}
                  {step === 2 && 'Tuyến Đường & Gói Đăng Ký'}
                  {step === 3 && 'Xem Lại & Xác Nhận'}
                </CardTitle>
                <CardDescription>
                  {step === 1 && 'Nhập thông tin của con bạn'}
                  {step === 2 && 'Chọn tuyến đường và gói dịch vụ ưa thích'}
                  {step === 3 && 'Xem lại thông tin đặt chỗ'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Step 1: Student Info */}
                {step === 1 && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="studentName">Tên Học Sinh *</Label>
                      <Input
                        id="studentName"
                        placeholder="Nhập họ tên đầy đủ của học sinh"
                        value={bookingData.studentName}
                        onChange={(e) => setBookingData({ ...bookingData, studentName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="grade">Lớp *</Label>
                      <Select
                        value={bookingData.grade}
                        onValueChange={(value) => setBookingData({ ...bookingData, grade: value })}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn lớp" />
                        </SelectTrigger>
                        <SelectContent>
                          {['Mẫu giáo', 'Lớp 1', 'Lớp 2', 'Lớp 3', 'Lớp 4', 'Lớp 5', 'Lớp 6', 'Lớp 7', 'Lớp 8', 'Lớp 9', 'Lớp 10', 'Lớp 11', 'Lớp 12'].map((grade) => (
                            <SelectItem key={grade} value={grade}>
                              {grade}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="startDate">Ngày Bắt Đầu *</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={bookingData.startDate}
                        onChange={(e) => setBookingData({ ...bookingData, startDate: e.target.value })}
                        required
                      />
                    </div>
                  </>
                )}

                {/* Step 2: Route Selection */}
                {step === 2 && (
                  <>
                    <div className="space-y-4">
                      <Label>Chọn Tuyến Đường *</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {routes.map((route) => (
                          <Card
                            key={route.id}
                            className={`cursor-pointer transition-all hover:shadow-md ${
                              bookingData.route === route.id ? 'ring-2 ring-amber-500' : ''
                            }`}
                            onClick={() => setBookingData({ ...bookingData, route: route.id })}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="font-medium">{route.name}</h4>
                                {bookingData.route === route.id && (
                                  <CheckCircle className="h-5 w-5 text-amber-500" />
                                )}
                              </div>
                              <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                  <DollarSign className="h-4 w-4" />
                                  {route.price}
                                </div>
                                <div className="flex items-center gap-2">
                                  <Users className="h-4 w-4" />
                                  {route.seats} chỗ trống
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pickupLocation">Điểm Đón *</Label>
                      <Input
                        id="pickupLocation"
                        placeholder="Nhập địa chỉ của bạn"
                        value={bookingData.pickupLocation}
                        onChange={(e) => setBookingData({ ...bookingData, pickupLocation: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Gói Đăng Ký *</Label>
                      <div className="grid grid-cols-1 gap-3">
                        {subscriptions.map((sub) => (
                          <Card
                            key={sub.id}
                            className={`cursor-pointer transition-all hover:shadow-md ${
                              bookingData.subscription === sub.id ? 'ring-2 ring-amber-500' : ''
                            }`}
                            onClick={() => setBookingData({ ...bookingData, subscription: sub.id })}
                          >
                            <CardContent className="p-4 flex items-center justify-between">
                              <div>
                                <h4 className="font-medium">{sub.name}</h4>
                                {sub.discount !== '0%' && (
                                  <Badge variant="secondary" className="mt-1">
                                    Tiết kiệm {sub.discount}
                                  </Badge>
                                )}
                              </div>
                              {bookingData.subscription === sub.id && (
                                <CheckCircle className="h-5 w-5 text-amber-500" />
                              )}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Step 3: Confirm */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div className="bg-amber-50 p-6 rounded-lg space-y-3">
                      <h3 className="font-medium mb-4">Tóm Tắt Đặt Chỗ</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <span className="text-muted-foreground">Tên Học Sinh:</span>
                        <span className="font-medium">{bookingData.studentName}</span>
                        
                        <span className="text-muted-foreground">Lớp:</span>
                        <span className="font-medium">{bookingData.grade}</span>
                        
                        <span className="text-muted-foreground">Tuyến:</span>
                        <span className="font-medium">
                          {routes.find(r => r.id === bookingData.route)?.name}
                        </span>
                        
                        <span className="text-muted-foreground">Điểm Đón:</span>
                        <span className="font-medium">{bookingData.pickupLocation}</span>
                        
                        <span className="text-muted-foreground">Ngày Bắt Đầu:</span>
                        <span className="font-medium">
                          {new Date(bookingData.startDate).toLocaleDateString('vi-VN')}
                        </span>
                        
                        <span className="text-muted-foreground">Gói Đăng Ký:</span>
                        <span className="font-medium">
                          {subscriptions.find(s => s.id === bookingData.subscription)?.name}
                        </span>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg text-sm">
                      <p className="text-blue-900">
                        <strong>Bước Tiếp Theo:</strong> Đội ngũ của chúng tôi sẽ xem xét đặt chỗ của bạn và liên hệ trong vòng 24 giờ để xác nhận chỗ và sắp xếp thanh toán.
                      </p>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-3 pt-4">
                  {step > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(step - 1)}
                    >
                      Quay Lại
                    </Button>
                  )}
                  <Button
                    type="submit"
                    className="ml-auto bg-amber-500 hover:bg-amber-600"
                  >
                    {step === 3 ? 'Gửi Đặt Chỗ' : 'Tiếp Tục'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </div>
    </div>
  );
}
