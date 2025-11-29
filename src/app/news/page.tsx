
'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const navLinks = [
  { label: 'Tất cả', category: 'all' },
  { label: 'Công ty', category: 'company' },
  { label: 'Xu hướng chung', category: 'trends' },
  { label: 'Xe máy điện', category: 'escooter' },
  { label: 'Cộng đồng', category: 'community' },
  { label: 'Báo chí viết về Kaishi', category: 'press' },
];

interface NewsArticle {
  id: string;
  title: string;
  description?: string;
  content: string;
  slug: string;
  category: string;
  thumbnailUrl: string;
  createdAt: { seconds: number; nanoseconds: number };
  isMain?: boolean; // This property may not exist in Firestore, handle dynamically
  isPromo?: boolean; // This property may not exist in Firestore, handle dynamically
}

const ArticleCard = ({ article }: { article: NewsArticle }) => (
  <Card className="border-none shadow-none">
    <CardContent className="p-0">
      <Link href={`/news/${article.slug || article.id}`}>
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-muted">
          {article.thumbnailUrl ? (
            <Image
              src={article.thumbnailUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
                <ImageIcon className="h-16 w-16 text-gray-400" />
            </div>
          )}
        </div>
      </Link>
      <div className="mt-4">
        <h2 className="text-2xl font-bold hover:text-primary transition-colors">
          <Link href={`/news/${article.slug || article.id}`}>{article.title}</Link>
        </h2>
        {article.description && <p className="mt-2 text-muted-foreground">{article.description}</p>}
        <p className="mt-3 text-sm text-muted-foreground">
          {new Date(article.createdAt.seconds * 1000).toLocaleDateString('vi-VN')}
        </p>
      </div>
    </CardContent>
  </Card>
);

const FeaturedArticleCard = ({ article }: { article: NewsArticle }) => (
  <div className="space-y-2 group">
    <Link href={`/news/${article.slug || article.id}`}>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-muted">
         {article.thumbnailUrl ? (
            <Image
              src={article.thumbnailUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
             <div className="flex h-full w-full items-center justify-center">
                <ImageIcon className="h-8 w-8 text-gray-400" />
            </div>
          )}
      </div>
      <h5 className="text-sm font-semibold leading-snug mt-2 group-hover:text-primary transition-colors">
        {article.title}
      </h5>
    </Link>
  </div>
);


export default function NewsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const firestore = useFirestore();

  const newsCollectionRef = useMemoFirebase(() => collection(firestore, 'news'), [firestore]);
  const newsQuery = useMemoFirebase(() => query(newsCollectionRef, orderBy('createdAt', 'desc')), [newsCollectionRef]);

  const { data: allArticles, isLoading } = useCollection<NewsArticle>(newsQuery);

  const { mainArticle, featuredArticles } = useMemo(() => {
    if (!allArticles) return { mainArticle: null, featuredArticles: [] };

    const filtered = allArticles.filter(article => {
      const matchesCategory = activeTab === 'all' || article.category === activeTab;
      const matchesSearch = searchQuery === '' ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (article.content && article.content.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });

    const main = filtered.length > 0 ? filtered[0] : null;
    const featured = filtered.slice(1, 5);
    
    return { mainArticle: main, featuredArticles: featured };
  }, [activeTab, searchQuery, allArticles]);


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
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <main className="lg:col-span-8">
            {isLoading && (
                 <Card className="border-none shadow-none">
                    <CardContent className="p-0">
                      <Skeleton className="aspect-[16/9] w-full rounded-lg" />
                      <div className="mt-4 space-y-3">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/4" />
                      </div>
                    </CardContent>
                 </Card>
            )}
            {!isLoading && mainArticle ? (
              <ArticleCard article={mainArticle} />
            ) : (
              !isLoading && (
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
                <h3 className="text-sm font-semibold mb-3">Tìm kiếm</h3>
                <div className="border-b mb-4"></div>
                <div className="relative w-full">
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
              {isLoading && (
                 <div>
                    <h3 className="text-lg font-semibold mb-4">Tin tức nổi bật</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Skeleton className="aspect-[16/10] w-full rounded-md" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                        </div>
                         <div className="space-y-2">
                            <Skeleton className="aspect-[16/10] w-full rounded-md" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                        </div>
                    </div>
                 </div>
              )}
              {!isLoading && featuredArticles.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Tin tức nổi bật</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {featuredArticles.map(article => (
                      <FeaturedArticleCard key={article.id} article={article} />
                    ))}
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
