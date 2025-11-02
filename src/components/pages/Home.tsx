import { Bus, MapPin, Shield, Clock, Bell, Calendar, Search, CreditCard, Smartphone, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface HomeProps {
  onGetStarted: () => void;
}

export function Home({ onGetStarted }: HomeProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-500 to-orange-500 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl mb-6">
                Vận Chuyển Học Sinh An Toàn, Thông Minh
              </h1>
              <p className="text-xl text-amber-100 mb-8">
                Theo dõi xe đưa đón con bạn theo thời gian thực. Nhận thông báo tức thì và yên tâm mọi lúc mọi nơi.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  onClick={onGetStarted}
                  className="bg-white text-amber-600 hover:bg-amber-50"
                >
                  Bắt Đầu Ngay
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGNoaWxkcmVuJTIwc2Nob29sfGVufDF8fHx8MTc2MjAyNjMwNnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Học sinh vui vẻ"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Cách Thức Hoạt Động</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Chỉ với 3 bước đơn giản để bắt đầu sử dụng dịch vụ của chúng tôi
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Step 1 */}
              <div className="relative">
                <Card className="hover:shadow-xl transition-all border-2 border-amber-100 h-full">
                  <CardContent className="p-8 text-center">
                    <div className="relative mb-6">
                      <div className="bg-gradient-to-br from-amber-500 to-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg">
                        <Search className="h-10 w-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-amber-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-md">
                        1
                      </div>
                    </div>
                    <h3 className="text-2xl mb-4">Chọn Lộ Trình & Khung Giờ</h3>
                    <p className="text-muted-foreground mb-4">
                      Tìm kiếm và chọn lộ trình phù hợp với địa chỉ của bạn. Xem các khung giờ đón và trả có sẵn.
                    </p>
                    <div className="bg-amber-50 rounded-lg p-4 mt-4">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
                        alt="Choose route"
                        className="rounded-lg w-full h-32 object-cover"
                      />
                    </div>
                  </CardContent>
                </Card>
                {/* Arrow for desktop */}
                <div className="hidden md:block absolute top-1/3 -right-4 z-10">
                  <ArrowRight className="h-8 w-8 text-amber-500" />
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <Card className="hover:shadow-xl transition-all border-2 border-blue-100 h-full">
                  <CardContent className="p-8 text-center">
                    <div className="relative mb-6">
                      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg">
                        <CreditCard className="h-10 w-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-md">
                        2
                      </div>
                    </div>
                    <h3 className="text-2xl mb-4">Đặt Chỗ & Thanh Toán</h3>
                    <p className="text-muted-foreground mb-4">
                      Điền thông tin học sinh, chọn gói dịch vụ và thanh toán trực tuyến an toàn, nhanh chóng.
                    </p>
                    <div className="bg-blue-50 rounded-lg p-4 mt-4">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
                        alt="Book and pay"
                        className="rounded-lg w-full h-32 object-cover"
                      />
                    </div>
                  </CardContent>
                </Card>
                {/* Arrow for desktop */}
                <div className="hidden md:block absolute top-1/3 -right-4 z-10">
                  <ArrowRight className="h-8 w-8 text-blue-500" />
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative">
                <Card className="hover:shadow-xl transition-all border-2 border-green-100 h-full">
                  <CardContent className="p-8 text-center">
                    <div className="relative mb-6">
                      <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg">
                        <Smartphone className="h-10 w-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-md">
                        3
                      </div>
                    </div>
                    <h3 className="text-2xl mb-4">Theo Dõi & Nhận Thông Báo</h3>
                    <p className="text-muted-foreground mb-4">
                      Theo dõi vị trí xe bus theo thời gian thực và nhận thông báo khi xe sắp đến điểm đón/trả.
                    </p>
                    <div className="bg-green-50 rounded-lg p-4 mt-4">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
                        alt="Track and notify"
                        className="rounded-lg w-full h-32 object-cover"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mt-12">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg"
              >
                Bắt Đầu Ngay
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Vì Sao Chọn Kidy Smart Care?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tính năng tiên tiến được thiết kế để giữ con bạn an toàn và phụ huynh luôn được thông tin
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle>Theo Dõi Thời Gian Thực</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Theo dõi vị trí xe đưa đón con bạn theo thời gian thực với độ chính xác GPS. Biết chính xác thời gian xe đến.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>An Toàn Hàng Đầu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Bảo dưỡng xe định kỳ, tài xế được chứng nhận và quy trình an toàn toàn diện cho sự yên tâm của bạn.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Bell className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Thông Báo Thông Minh</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Nhận cảnh báo tức thì về thời gian đón, chậm trễ và đến nơi. Luôn được thông tin từng bước.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Tuyến Đường Tối Ưu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Định tuyến hiệu quả đảm bảo thời gian di chuyển tối thiểu và lịch đón/trả đúng giờ.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>Đặt Chỗ Dễ Dàng</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Hệ thống đặt chỗ trực tuyến đơn giản. Đặt chỗ, quản lý lịch trình và cập nhật thông tin bất cứ lúc nào.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Bus className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle>Quản Lý Đội Xe</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Đội xe hiện đại, được bảo dưỡng tốt với kiểm tra và vệ sinh định kỳ cho chuyến đi thoải mái.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-amber-500 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl mb-2">500+</div>
              <p className="text-amber-100">Học Sinh Hài Lòng</p>
            </div>
            <div>
              <div className="text-4xl mb-2">50+</div>
              <p className="text-amber-100">Xe Đưa Đón</p>
            </div>
            <div>
              <div className="text-4xl mb-2">98%</div>
              <p className="text-amber-100">Tỷ Lệ Đúng Giờ</p>
            </div>
            <div>
              <div className="text-4xl mb-2">24/7</div>
              <p className="text-amber-100">Hỗ Trợ</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
            <CardContent className="py-12 text-center">
              <h2 className="text-4xl mb-4">Sẵn Sàng Bắt Đầu?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Tham gia cùng hàng trăm phụ huynh tin tưởng Kidy Smart Care cho dịch vụ vận chuyển học sinh an toàn và đáng tin cậy
              </p>
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="bg-amber-500 hover:bg-amber-600"
              >
                Đăng Ký Ngay
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p>&copy; 2025 Kidy Smart Care. Bản quyền thuộc về chúng tôi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
