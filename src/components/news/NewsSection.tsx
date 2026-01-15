'use client';

import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import type { NewsArticle } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { NewsCard } from './NewsCard';
import { Skeleton } from '../ui/skeleton';

export function NewsSection() {
  const firestore = useFirestore();

  const newsCollectionRef = useMemoFirebase(
    () => collection(firestore, 'news'),
    [firestore]
  );
  const newsQuery = useMemoFirebase(
    () =>
      newsCollectionRef &&
      query(newsCollectionRef, orderBy('createdAt', 'desc'), limit(3)),
    [newsCollectionRef]
  );

  const { data: articles, isLoading } = useCollection<NewsArticle>(newsQuery);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold uppercase tracking-wider">
            Tin Tức & Tư Vấn
          </h2>
          <div className="mt-3 w-16 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading &&
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i}>
                <Skeleton className="aspect-[4/3] w-full rounded-lg" />
                <Skeleton className="h-6 w-full mt-4" />
                <Skeleton className="h-5 w-3/4 mt-2" />
                <Skeleton className="h-4 w-1/4 mt-4" />
              </div>
            ))}
          {!isLoading &&
            articles &&
            articles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
        </div>

        {!isLoading && (!articles || articles.length === 0) && (
            <p className="text-center text-muted-foreground col-span-full py-8">Chưa có bài viết nào.</p>
        )}

        <div className="text-center mt-12">
          <Button variant="outline" asChild>
            <Link href="/news">Xem tất cả bài viết</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
