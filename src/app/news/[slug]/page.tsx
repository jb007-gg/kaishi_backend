
'use client';

import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const mainArticle = {
  title: 'Công bố thông tin Dự án Tổ hợp sản xuất ô tô - xe máy điện Kaishi',
  description: 'Cập nhật Đánh giá tác động Môi trường – Xã Hội – Sức khỏe',
  date: '19.05.2026',
  imageUrl: PlaceHolderImages.find(p => p.id === 'news-main-feature')?.imageUrl || '',
  imageAlt: 'Modern building exterior with a black car parked',
  imageHint: 'modern architecture car',
  slug: 'du-an-to-hop-san-xuat',
  content: 'Nội dung chi tiết về dự án tổ hợp sản xuất ô tô và xe máy điện Kaishi. Chúng tôi cam kết mang đến những sản phẩm chất lượng cao, thân thiện với môi trường, đồng thời đóng góp vào sự phát triển bền vững của ngành công nghiệp ô tô Việt Nam. Dự án này là một bước tiến quan trọng trong chiến lược của chúng tôi, với mục tiêu xanh hóa giao thông và nâng cao chất lượng cuộc sống.'
};

const featuredArticles = [
  {
    id: 'promo',
    isPromo: true,
    title: 'ĐẶT LỊCH HẸN VÀO XƯỞNG DỊCH VỤ QUA ỨNG DỤNG KAISHI',
    subtitle: 'TẶNG VOUCHER 50 ĐIỂM K-POINT',
    description: 'KAISHI TẶNG 50 ĐIỂM K-POINT CHO MỖI LỊCH HẸN TỚI XƯỞNG DỊCH VỤ ĐẶT TRƯỚC THÀNH CÔNG QUA ỨNG DỤNG',
    date: '25.11.2024',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-promo-app')?.imageUrl || '',
    imageAlt: 'Mobile app showcasing service booking',
    imageHint: 'mobile app car',
    slug: 'promo-k-point',
    content: 'Để khuyến khích khách hàng sử dụng ứng dụng di động, Kaishi triển khai chương trình tặng 50 điểm K-Point cho mỗi lịch hẹn dịch vụ thành công. Điểm thưởng có thể được sử dụng để giảm giá cho các lần bảo dưỡng tiếp theo hoặc đổi lấy các phần quà hấp dẫn khác. Tải ứng dụng và đặt lịch ngay hôm nay!'
  },
  {
    id: 'featured-1',
    isPromo: false,
    title: 'Kaishi lập kỷ lục Việt Nam - Cán mốc 10.000 xe bán ra',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-featured-1')?.imageUrl || '',
    imageAlt: 'A line of Kaishi cars on a highway',
    imageHint: 'cars highway',
    slug: 'ky-luc-10000-xe',
    content: 'Với sự tin tưởng và ủng hộ của khách hàng, Kaishi đã chính thức cán mốc 10.000 xe bán ra trên toàn quốc, xác lập kỷ lục mới trong ngành xe điện Việt Nam. Đây là minh chứng cho chất lượng sản phẩm và dịch vụ của chúng tôi.'
  },
  {
    id: 'featured-2',
    isPromo: false,
    title: 'Kaishi lập kỷ lục bàn giao hơn 2.000 xe trong một ngày',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-featured-2')?.imageUrl || '',
    imageAlt: 'A fleet of Kaishi cars ready for delivery',
    imageHint: 'car fleet delivery',
    slug: 'ky-luc-ban-giao',
    content: 'Trong một sự kiện bàn giao xe lớn chưa từng có, Kaishi đã trao tận tay hơn 2.000 chiếc xe điện cho khách hàng chỉ trong một ngày, thể hiện năng lực sản xuất và vận hành ấn tượng của công ty.'
  },
   {
    id: 'featured-3',
    isPromo: false,
    title: 'Kaishi ghi nhận đà tăng trưởng doanh số ấn tượng',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-featured-3')?.imageUrl || '',
    imageAlt: 'A green Kaishi SUV parked in a modern garage',
    imageHint: 'green suv garage',
    slug: 'tang-truong-doanh-so',
    content: 'Doanh số bán hàng của Kaishi tiếp tục tăng trưởng mạnh mẽ trong quý vừa qua, khẳng định vị thế dẫn đầu trên thị trường xe máy điện. Sự kết hợp giữa công nghệ Nhật Bản và bàn tay Việt đã tạo nên những sản phẩm thực sự chinh phục người tiêu dùng.'
  },
   {
    id: 'featured-4',
    isPromo: false,
    title: 'Kaishi chính thức bàn giao lô xe Zgoo đầu tiên cho khách hàng',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-featured-4')?.imageUrl || '',
    imageAlt: 'A handover ceremony for new cars',
    imageHint: 'car handover ceremony',
    slug: 'ban-giao-zgoo',
    content: 'Những chiếc xe Zgoo đầu tiên đã chính thức được bàn giao đến tay khách hàng trong một buổi lễ ấm cúng. Đây là dòng xe chiến lược của Kaishi, hướng đến đối tượng học sinh, sinh viên với thiết kế năng động và mức giá hợp lý.'
  },
];

const allArticles = [mainArticle, ...featuredArticles];


export default function NewsArticlePage() {
  const params = useParams();
  const slug = params.slug as string;

  const article = allArticles.find(a => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="mb-8">
            <Button variant="outline" asChild>
                <Link href="/news">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Quay lại trang Tin tức
                </Link>
            </Button>
        </div>

        <article>
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              {article.title}
            </h1>
            {article.date && (
                <p className="text-muted-foreground text-sm">
                    Ngày đăng: {article.date}
                </p>
            )}
          </header>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg mb-8">
            <Image
              src={article.imageUrl}
              alt={article.imageAlt}
              fill
              className="object-cover"
              priority
              data-ai-hint={article.imageHint}
            />
          </div>

          <div className="prose dark:prose-invert max-w-none text-foreground text-base leading-relaxed">
            <p className="font-semibold">{article.description}</p>
            <p>{article.content}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
