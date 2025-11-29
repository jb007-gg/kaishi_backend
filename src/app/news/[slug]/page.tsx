
'use client';

import { useState, useEffect } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  getDocs,
  collection,
  query,
  where,
  limit,
} from 'firebase/firestore';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { useFirestore } from '@/firebase';
import { vi } from 'date-fns/locale';
import Loading from './loading'; // Import the loading component

interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnailUrl: string;
  authorName: string;
  createdAt: { seconds: number; nanoseconds: number };
}

export default function NewsArticlePage() {
  const params = useParams();
  const firestore = useFirestore();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  useEffect(() => {
    if (!slug || !firestore) return;

    const fetchArticle = async () => {
      setIsLoading(true);
      const newsCollectionRef = collection(firestore, 'news');
      const q = query(newsCollectionRef, where('slug', '==', slug), limit(1));

      try {
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
          notFound();
          return;
        } 
        
        const doc = querySnapshot.docs[0];
        const data = doc.data();
        const createdAt = data.createdAt
          ? {
              seconds: data.createdAt.seconds,
              nanoseconds: data.createdAt.nanoseconds,
            }
          : { seconds: 0, nanoseconds: 0 };

        setArticle({
          id: doc.id,
          title: data.title,
          slug: data.slug,
          content: data.content,
          thumbnailUrl: data.thumbnailUrl,
          authorName: data.authorName,
          createdAt: createdAt,
        });
        
      } catch (error) {
        console.error('Error fetching article from Firestore:', error);
        setArticle(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticle();
  }, [slug, firestore]);

  if (isLoading) {
    return <Loading />;
  }

  // Fallback if article fetch fails or somehow doesn't trigger notFound()
  if (!article) {
    // We call notFound() inside useEffect, but as a safeguard:
    return notFound();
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
          </header>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg mb-8 shadow-lg">
            <Image
              src={article.thumbnailUrl}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div
            className="prose dark:prose-invert max-w-none text-foreground text-base leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {article.createdAt?.seconds && (
            <div className="mt-8 pt-4 border-t text-right">
              <p className="text-muted-foreground text-sm italic">
                Ngày đăng:{' '}
                {format(
                  new Date(article.createdAt.seconds * 1000),
                  'PPP',
                  { locale: vi }
                )}
              </p>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
