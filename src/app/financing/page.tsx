
import FinancingCalculator from '@/components/financing/FinancingCalculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function FinancingPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold">
          Hỗ Trợ Tài Chính
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Chúng tôi cung cấp các tùy chọn tài chính linh hoạt và cạnh tranh để giúp bạn sở hữu chiếc xe điện mới của mình. Khám phá các lựa chọn và tìm một kế hoạch phù hợp với bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-3">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Công cụ tính toán trả góp</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Sử dụng công cụ của chúng tôi để ước tính khoản thanh toán hàng tháng của bạn. Đây chỉ là ước tính và không bao gồm thuế hoặc phí.
              </p>
              <FinancingCalculator />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-bold lg:hidden">
            Tại sao nên chọn chúng tôi?
          </h2>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Lãi suất cạnh tranh</h3>
                <p className="text-muted-foreground text-sm">
                  Chúng tôi hợp tác với một mạng lưới các bên cho vay đáng tin cậy để đảm bảo các mức lãi suất tốt nhất có thể cho khoản vay của bạn.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Đăng ký đơn giản</h3>
                <p className="text-muted-foreground text-sm">
                  Đơn đăng ký trực tuyến của chúng tôi nhanh chóng, dễ dàng và an toàn. Nhận quyết định trong vài phút.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Điều khoản linh hoạt</h3>
                <p className="text-muted-foreground text-sm">
                  Chọn từ nhiều kỳ hạn vay khác nhau để tìm ra khoản thanh toán hàng tháng phù hợp với ngân sách của bạn.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Hỗ trợ cá nhân hóa</h3>
                <p className="text-muted-foreground text-sm">
                  Các chuyên gia tài chính của chúng tôi luôn sẵn sàng hướng dẫn bạn qua từng bước của quy trình.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
