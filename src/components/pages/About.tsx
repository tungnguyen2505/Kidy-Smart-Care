import { Shield, Award, Users, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function About() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-6">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl mb-4">Về Kidy Smart Care</h1>
          <p className="text-xl text-muted-foreground">
            Cách mạng hóa vận chuyển học sinh với sự an toàn, công nghệ và sự chăm sóc
          </p>
        </div>

        {/* Mission */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-3xl mb-4 text-center">Sứ Mệnh Của Chúng Tôi</h2>
              <p className="text-lg text-muted-foreground text-center">
                Tại Kidy Smart Care, chúng tôi tin rằng mọi trẻ em đều xứng đáng được vận chuyển đến và về trường một cách an toàn, đáng tin cậy và không căng thẳng. Sứ mệnh của chúng tôi là mang lại sự yên tâm cho phụ huynh thông qua theo dõi thời gian thực, tài xế chuyên nghiệp và cam kết xuất sắc trong mọi hành trình.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl mb-8 text-center">Giá Trị Cốt Lõi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Shield className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle className="text-center">An Toàn Hàng Đầu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">
                  Sự an toàn của con bạn là ưu tiên hàng đầu. Chúng tôi duy trì tiêu chuẩn an toàn cao nhất trong mọi khía cạnh dịch vụ.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-center">Xuất Sắc</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">
                  Chúng tôi phấn đấu vì sự xuất sắc trong cung cấp dịch vụ, bảo dưỡng đội xe và sự hài lòng của khách hàng.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-center">Cộng Đồng</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">
                  Chúng tôi không chỉ là dịch vụ - chúng tôi là một phần của cộng đồng, xây dựng các mối quan hệ lâu dài.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Heart className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle className="text-center">Quan Tâm</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">
                  Mỗi trẻ em được đối xử với sự quan tâm và tôn trọng mà các em xứng đáng có trong hành trình.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Story */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl mb-4">Câu Chuyện Của Chúng Tôi</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Được thành lập vào năm 2020, Kidy Smart Care bắt đầu với một tầm nhìn đơn giản: làm cho việc vận chuyển học sinh an toàn hơn, thông minh hơn và minh bạch hơn cho phụ huynh và trường học.
                </p>
                <p>
                  Bắt đầu chỉ với 5 xe phục vụ một khu học chánh duy nhất, chúng tôi đã phát triển để vận hành đội xe hơn 50 xe hiện đại, trang bị GPS phục vụ hàng trăm gia đình trên nhiều khu vực.
                </p>
                <p>
                  Việc sử dụng công nghệ sáng tạo của chúng tôi cho phép phụ huynh theo dõi con cái theo thời gian thực, nhận thông báo tức thì và hoàn toàn yên tâm trong mọi chuyến đi đến trường.
                </p>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1544776193-352d25ca82cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidXMlMjBzYWZldHl8ZW58MXx8fHwxNzYyMDI2MzA2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="An toàn xe đưa đón"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl mb-8 text-center">Tại Sao Chọn Chúng Tôi?</h2>
          <Card>
            <CardContent className="p-8">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-amber-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Tài Xế Chuyên Nghiệp Được Chứng Nhận</h4>
                    <p className="text-muted-foreground">Tất cả tài xế của chúng tôi đều được kiểm tra kỹ lưỡng, chứng nhận và đào tạo về quy trình an toàn trẻ em.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-amber-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Đội Xe Hiện Đại Với GPS Theo Dõi</h4>
                    <p className="text-muted-foreground">Xe của chúng tôi được trang bị GPS theo dõi thời gian thực, cho phép bạn giám sát hành trình của con.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-amber-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Bảo Dưỡng Định Kỳ & Kiểm Tra An Toàn</h4>
                    <p className="text-muted-foreground">Tất cả xe đều trải qua lịch bảo dưỡng nghiêm ngặt và kiểm tra an toàn.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-amber-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Ứng Dụng Liên Lạc Phụ Huynh</h4>
                    <p className="text-muted-foreground">Luôn kết nối với thông báo tức thì, cập nhật thời gian thực và kênh liên lạc trực tiếp.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-amber-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Hỗ Trợ Khách Hàng 24/7</h4>
                    <p className="text-muted-foreground">Đội ngũ hỗ trợ tận tâm của chúng tôi luôn sẵn sàng hỗ trợ bạn với mọi câu hỏi hoặc mối quan tâm.</p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
