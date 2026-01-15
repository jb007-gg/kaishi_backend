'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import type { NewsArticle } from '@/lib/types';
import { Calendar, ArrowRight, ImageIcon } from 'lucide-react';
import { format } from 'date-fns';

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-lg h-full flex flex-col">
      <Link href={`/news/${article.slug || article.id}`}>
        <div className="relative aspect-[4/3] w-full bg-muted">
          {article.thumbnailUrl ? (
            <Image
              src={article.thumbnailUrl}
              alt={article.title}
              fill
              className="object-cover"
            />
          ) : (
             <div className="flex h-full w-full items-center justify-center">
                <ImageIcon className="h-16 w-16 text-gray-400" />
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-6 flex flex-col flex-grow">
        <h3 className="font-bold text-lg mb-3 flex-grow hover:text-primary transition-colors">
          <Link href={`/news/${article.slug || article.id}`}>
            {article.title}
          </Link>
        </h3>
        <div className="flex items-center text-sm text-muted-foreground mb-4">
          <Calendar className="mr-2 h-4 w-4" />
          {article.createdAt?.seconds
            ? format(new Date(article.createdAt.seconds * 1000), 'dd/MM/yyyy')
            : 'N/A'}
        </div>
        <Link
          href={`/news/${article.slug || article.id}`}
          className="flex items-center text-sm font-semibold text-primary hover:underline"
        >
          Đọc thêm <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
