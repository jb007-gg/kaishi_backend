'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import {
  ShieldCheck,
  Wrench,
  XCircle,
  FileText,
  Clock,
} from 'lucide-react';

const PolicySection = ({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-start gap-4">
    <div className="mt-1">
      <Icon className="h-6 w-6 text-primary" />
    </div>
    <div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <div className="text-muted-foreground mt-2">{children}</div>
    </div>
  </div>
);

export default function WarrantyPolicyPage() {
  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            Chính sách Bảo hành & Bảo dưỡng
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Cam kết chất lượng và sự an tâm cho mọi hành trình của bạn cùng
            Kaishi Việt Nhật.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl font-bold">
                I. Thời hạn bảo hành
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 pt-4 text-base">
                  <PolicySection icon={Clock} title="Thời gian áp dụng">
                    <p>
                      Tất cả các sản phẩm xe máy điện Kaishi được bảo hành trong
                      thời gian <strong>24 tháng</strong> kể từ ngày mua hàng.
                      Riêng bộ phận Ắc quy/Pin Lithium được bảo hành theo chính
                      sách riêng.
                    </p>
                  </PolicySection>
                  <PolicySection icon={Wrench} title="Bảo dưỡng định kỳ">
                    <p>
                      Để đảm bảo xe vận hành tốt nhất, Quý khách vui lòng mang
                      xe đến đại lý ủy quyền để kiểm tra và bảo dưỡng định kỳ
                      theo lịch trong sổ bảo hành.
                    </p>
                  </PolicySection>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl font-bold">
                II. Điều kiện bảo hành
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 pt-4 text-base">
                  <PolicySection
                    icon={ShieldCheck}
                    title="Sản phẩm hợp lệ"
                  >
                    <ul className="list-disc list-inside space-y-2">
                      <li>
                        Sản phẩm được phân phối chính thức bởi Kaishi Việt Nhật
                        hoặc các đại lý ủy quyền.
                      </li>
                      <li>
                        Còn trong thời hạn bảo hành được ghi trên sổ bảo hành
                        hoặc hóa đơn mua hàng.
                      </li>
                      <li>
                        Sản phẩm bị lỗi kỹ thuật do nhà sản xuất trong điều kiện
                        sử dụng bình thường.
                      </li>
                    </ul>
                  </PolicySection>
                  <PolicySection icon={FileText} title="Thủ tục yêu cầu">
                    <p>
                      Khi có yêu cầu bảo hành, Quý khách vui lòng xuất trình sổ
                      bảo hành và hóa đơn mua hàng gốc tại đại lý gần nhất.
                    </p>
                  </PolicySection>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-xl font-bold">
                III. Các trường hợp không được bảo hành
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 pt-4 text-base">
                  <PolicySection icon={XCircle} title="Miễn trừ trách nhiệm">
                    <ul className="list-disc list-inside space-y-2">
                      <li>
                        Hư hỏng do sử dụng sai mục đích, không tuân theo hướng
                        dẫn sử dụng.
                      </li>
                      <li>
                        Hao mòn tự nhiên các bộ phận như má phanh, lốp xe, bóng
                        đèn...
                      </li>
                      <li>
                        Tự ý sửa chữa, thay thế phụ tùng không chính hãng tại các
                        cơ sở không được Kaishi ủy quyền.
                      </li>
                      <li>
                        Hư hỏng do tai nạn, va đập, thiên tai, hỏa hoạn, hoặc các
                        nguyên nhân khách quan khác.
                      </li>
                      <li>
                        Sản phẩm đã hết thời hạn bảo hành.
                      </li>
                    </ul>
                  </PolicySection>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <div className="mt-12 text-center text-sm text-muted-foreground">
            <p>Để biết thêm chi tiết, vui lòng liên hệ đại lý Kaishi gần nhất hoặc gọi hotline <a href="tel:0964994991" className="text-primary font-semibold">0964.994.991</a>.</p>
        </div>
      </div>
    </div>
  );
}