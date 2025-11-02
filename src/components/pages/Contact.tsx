import { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong vòng 24 giờ.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="py-12 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl mb-4">Liên Hệ Với Chúng Tôi</h1>
            <p className="text-xl text-muted-foreground">
              Có câu hỏi? Chúng tôi sẵn sàng hỗ trợ!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Gửi Tin Nhắn</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Họ và Tên *</Label>
                        <Input
                          id="name"
                          placeholder="Nguyễn Văn A"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="email@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Số Điện Thoại</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="0123 456 789"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Chủ Đề *</Label>
                        <Select
                          value={formData.subject}
                          onValueChange={(value) => setFormData({ ...formData, subject: value })}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Chọn chủ đề" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">Câu Hỏi Chung</SelectItem>
                            <SelectItem value="booking">Câu Hỏi Về Đặt Chỗ</SelectItem>
                            <SelectItem value="tracking">Vấn Đề Theo Dõi</SelectItem>
                            <SelectItem value="feedback">Phản Hồi</SelectItem>
                            <SelectItem value="complaint">Khiếu Nại</SelectItem>
                            <SelectItem value="other">Khác</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Tin Nhắn *</Label>
                      <Textarea
                        id="message"
                        placeholder="Cho chúng tôi biết chúng tôi có thể giúp gì cho bạn..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600">
                      Gửi Tin Nhắn
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Thông Tin Liên Hệ</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-amber-100 p-2 rounded-lg">
                      <Phone className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Điện Thoại</h4>
                      <p className="text-sm text-muted-foreground">(024) 1234 5678</p>
                      <p className="text-sm text-muted-foreground">1900-KIDY-CARE</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Mail className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Email</h4>
                      <p className="text-sm text-muted-foreground">info@kidysmartcare.com</p>
                      <p className="text-sm text-muted-foreground">hotro@kidysmartcare.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <MapPin className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Địa Chỉ</h4>
                      <p className="text-sm text-muted-foreground">
                        123 Đường Giáo Dục<br />
                        Quận Cầu Giấy<br />
                        Hà Nội, Việt Nam
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <Clock className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Giờ Làm Việc</h4>
                      <p className="text-sm text-muted-foreground">
                        Thứ Hai - Thứ Sáu: 6:00 - 18:00<br />
                        Thứ Bảy: 8:00 - 14:00<br />
                        Chủ Nhật: Nghỉ
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="p-6">
                  <h3 className="font-medium mb-2">Liên Hệ Khẩn Cấp</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Đối với các vấn đề khẩn cấp ngoài giờ làm việc, vui lòng gọi đường dây nóng 24/7:
                  </p>
                  <p className="text-lg font-medium text-amber-700">
                    (024) 911-HELP
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <h3 className="font-medium mb-2">Phản Hồi Nhanh</h3>
                  <p className="text-sm text-muted-foreground">
                    Chúng tôi thường phản hồi tất cả các yêu cầu trong vòng 24 giờ trong ngày làm việc.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-3xl mb-6 text-center">Câu Hỏi Thường Gặp</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Làm thế nào để đặt chỗ?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Truy cập trang Đặt Chỗ, điền thông tin của con bạn, chọn tuyến và gửi. Chúng tôi sẽ liên hệ trong vòng 24 giờ để xác nhận.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tôi có thể theo dõi xe theo thời gian thực không?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Có! Sau khi đăng ký, bạn sẽ có quyền truy cập hệ thống theo dõi thời gian thực qua trang Trạng Thái Chuyến Đi hoặc ứng dụng di động.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Các biện pháp an toàn nào được áp dụng?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Tất cả xe đều có GPS theo dõi, tài xế được chứng nhận, bảo dưỡng định kỳ, kiểm tra an toàn và quy trình khẩn cấp. Chúng tôi ưu tiên an toàn của con bạn trên hết.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Nếu xe bị chậm trễ thì sao?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Bạn sẽ nhận thông báo tức thì qua ứng dụng hoặc SMS nếu có bất kỳ chậm trễ nào. Bạn cũng có thể kiểm tra trạng thái thời gian thực trên trang Trạng Thái Chuyến Đi.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
