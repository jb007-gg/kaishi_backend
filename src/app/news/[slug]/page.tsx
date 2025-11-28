
'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnailUrl: string;
  authorName: string;
  createdAt: { seconds: number; nanoseconds: number };
  updatedAt: { seconds: number; nanoseconds: number };
}

export default function NewsArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const firestore = useFirestore();
  const [articleId, setArticleId] = useState<string | null>(null);

  // In a real app, you'd query Firestore to find the document ID from the slug.
  // For this implementation, we assume slug is the ID for simplicity.
  // This should be adapted if slugs and IDs are different.
  const articleRef = useMemoFirebase(
    () => (slug ? doc(firestore, 'news', slug) : null),
    [firestore, slug]
  );
  
  // A better approach would be to query by slug:
  // const articleQuery = useMemoFirebase(() => query(collection(firestore, 'news'), where('slug', '==', slug), limit(1)), [firestore, slug]);
  // const { data: articles, isLoading: isQueryLoading } = useCollection<NewsArticle>(articleQuery);
  // const article = articles?.[0];
  // const isLoading = isQueryLoading;

  // This simplified approach uses the slug as the ID.
  const { data: article, isLoading } = useDoc<NewsArticle>(articleRef);


  if (isLoading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="mb-8">
          <Skeleton className="h-10 w-48" />
        </div>
        <article>
          <header className="mb-8 space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
          </header>
          <Skeleton className="aspect-video w-full rounded-lg mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-5/6" />
          </div>
        </article>
      </div>
    );
  }

  if (!article) {
    // This will be triggered once loading is complete and no data is found.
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
            <p className="text-muted-foreground text-sm">
                Tác giả: {article.authorName} - Ngày đăng: {' '}
                {article.createdAt ? format(new Date(article.createdAt.seconds * 1000), 'dd/MM/yyyy') : 'N/A'}
            </p>
          </header>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg mb-8">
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
        </article>
      </div>
    </div>
  );
}
