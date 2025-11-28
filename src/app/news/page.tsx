
'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navLinks = [
  { label: 'Tất cả', category: 'all' },
  { label: 'Công ty', category: 'company' },
  { label: 'Xu hướng chung', category: 'trends' },
  { label: 'Xe máy điện', category: 'escooter' },
  { label: 'Cộng đồng', category: 'community' },
  { label: 'Báo chí viết về Kaishi', category: 'press' },
];

const allArticles = [
  {
    id: 'main-feature',
    title: 'Công bố thông tin Dự án Tổ hợp sản xuất ô tô - xe máy điện Kaishi',
    description: 'Cập nhật Đánh giá tác động Môi trường – Xã Hội – Sức khỏe',
    date: '19.05.2026',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-main-feature')?.imageUrl || '',
    imageAlt: 'Modern building exterior with a black car parked',
    imageHint: 'modern architecture car',
    slug: '/news/du-an-to-hop-san-xuat',
    category: 'company',
    isMain: true,
  },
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
    slug: '/news/promo-k-point',
    category: 'community',
  },
  {
    id: 'featured-1',
    title: 'Kaishi lập kỷ lục Việt Nam - Cán mốc 10.000 xe bán ra',
    description: 'Với sự tin tưởng của khách hàng, Kaishi đã cán mốc 10.000 xe bán ra, xác lập kỷ lục mới.',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-featured-1')?.imageUrl || '',
    imageAlt: 'A line of Kaishi cars on a highway',
    imageHint: 'cars highway',
    slug: '/news/ky-luc-10000-xe',
    category: 'press',
  },
  {
    id: 'featured-2',
    title: 'Kaishi lập kỷ lục bàn giao hơn 2.000 xe trong một ngày',
    description: 'Sự kiện bàn giao xe lớn chưa từng có, thể hiện năng lực sản xuất và vận hành ấn tượng.',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-featured-2')?.imageUrl || '',
    imageAlt: 'A fleet of Kaishi cars ready for delivery',
    imageHint: 'car fleet delivery',
    slug: '/news/ky-luc-ban-giao',
    category: 'company',
  },
   {
    id: 'featured-3',
    title: 'Kaishi ghi nhận đà tăng trưởng doanh số ấn tượng',
    description: 'Doanh số bán hàng của Kaishi tiếp tục tăng trưởng mạnh mẽ trong quý vừa qua.',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-featured-3')?.imageUrl || '',
    imageAlt: 'A green Kaishi SUV parked in a modern garage',
    imageHint: 'green suv garage',
    slug: '/news/tang-truong-doanh-so',
    category: 'trends',
  },
   {
    id: 'featured-4',
    title: 'Kaishi chính thức bàn giao lô xe Zgoo đầu tiên cho khách hàng',
    description: 'Những chiếc xe Zgoo đầu tiên đã chính thức được bàn giao đến tay khách hàng.',
    imageUrl: PlaceHolderImages.find(p => p.id === 'news-featured-4')?.imageUrl || '',
    imageAlt: 'A handover ceremony for new cars',
    imageHint: 'car handover ceremony',
    slug: '/news/ban-giao-zgoo',
    category: 'escooter',
  },
];


export default function NewsPage() {
    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredArticles = useMemo(() => {
        return allArticles.filter(article => {
            const matchesCategory = activeTab === 'all' || article.category === activeTab;
            const matchesSearch = searchQuery === '' || 
                                  article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  (article.description && article.description.toLowerCase().includes(searchQuery.toLowerCase()));
            return matchesCategory && matchesSearch;
        });
    }, [activeTab, searchQuery]);

    const mainArticle = filteredArticles.find(a => a.isMain);
    const featuredArticles = filteredArticles.filter(a => !a.isMain);
    const promoArticle = featuredArticles.find(a => a.isPromo);
    const regularFeatured = featuredArticles.filter(a => !a.isPromo);


  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Category Navigation */}
        <div className="border-b mb-6">
          <nav className="-mb-px flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => setActiveTab(link.category)}
                className={cn(
                  'px-1 py-3 text-sm font-medium transition-colors',
                  activeTab === link.category
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-primary'
                )}
              >
                {link.category === 'press' ? 'Báo chí viết về VinFast' : link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <main className="lg:col-span-8">
                {mainArticle ? (
                    <Card className="border-none shadow-none">
                        <CardContent className="p-0">
                            <Link href={mainArticle.slug}>
                                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
                                    <Image 
                                        src={mainArticle.imageUrl}
                                        alt={mainArticle.imageAlt}
                                        fill
                                        className="object-cover transition-transform duration-300 hover:scale-105"
                                        data-ai-hint={mainArticle.imageHint}
                                    />
                                </div>
                            </Link>
                            <div className="mt-4">
                                <h2 className="text-2xl font-bold hover:text-primary transition-colors">
                                    <Link href={mainArticle.slug}>{mainArticle.title}</Link>
                                </h2>
                                <p className="mt-2 text-muted-foreground">{mainArticle.description}</p>
                                <p className="mt-3 text-sm text-muted-foreground">{mainArticle.date}</p>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                   filteredArticles.length === 0 && (
                     <div className="text-center py-16">
                        <p>Không tìm thấy bài viết nào phù hợp.</p>
                    </div>
                   )
                )}
            </main>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
                 <div className="space-y-8">
                    {/* Search Bar */}
                    <div>
                        <h3 className="text-lg font-semibold mb-3 pb-3 border-b">Tìm kiếm</h3>
                        <div className="relative w-full mt-4">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input 
                                placeholder="Tìm kiếm từ khóa" 
                                className="pl-10 h-11 w-full"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Featured News */}
                    {featuredArticles.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Tin tức nổi bật</h3>
                            <div className="space-y-6">
                                {promoArticle && (
                                    <Card key={promoArticle.id} className="bg-blue-600 text-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                                            <Link href={promoArticle.slug}>
                                            <CardContent className="p-6">
                                                <div className="flex items-center gap-2 mb-4">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.83,4.83,2.26,2.26,4.83,4.83l0,0L9.17,9.17,4.83,4.83Zm9.34,9.34,2.57,2.57-2.57-2.57,0,0L10.83,10.83,3.34,3.34ZM4.83,19.17,2.26,21.74l2.57-2.57,0,0L9.17,14.83,4.83,19.17Zm14.34-9.34L21.74,2.26,19.17,4.83l0,0L14.83,9.17,19.17,9.83Z" fill="#fff" /></svg>
                                                    <span className="font-bold text-sm">KAISHI</span>
                                                </div>
                                                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md mb-4">
                                                    <Image src={promoArticle.imageUrl} alt={promoArticle.imageAlt} fill className="object-contain" data-ai-hint={promoArticle.imageHint} />
                                                </div>
                                                <h4 className="font-bold text-lg leading-tight">{promoArticle.title}</h4>
                                                <p className="text-sm mt-2 opacity-90">{promoArticle.description}</p>
                                                <p className="text-xs mt-3 opacity-70">{promoArticle.date}</p>
                                            </CardContent>
                                        </Link>
                                    </Card>
                                )}

                                <div className="grid grid-cols-2 gap-4">
                                    {regularFeatured.map(article => (
                                        <div key={article.id} className="space-y-2 group">
                                                <Link href={article.slug}>
                                                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md">
                                                    <Image src={article.imageUrl} alt={article.imageAlt} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={article.imageHint} />
                                                </div>
                                                <h5 className="text-sm font-semibold leading-snug mt-2 group-hover:text-primary transition-colors">{article.title}</h5>
                                                </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                 </div>
            </aside>
        </div>
      </div>
    </div>
  );
}
