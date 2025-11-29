import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Loading() {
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
          <header className="mb-8 space-y-4">
            <Skeleton className="h-12 w-full rounded" />
            <Skeleton className="h-8 w-4/5 rounded" />
            <div className="flex items-center space-x-4">
              <Skeleton className="h-4 w-1/4 rounded" />
            </div>
          </header>

          <Skeleton className="aspect-[16/9] w-full rounded-lg mb-8" />

          <div className="space-y-4">
            <Skeleton className="h-5 w-full rounded" />
            <Skeleton className="h-5 w-full rounded" />
            <Skeleton className="h-5 w-5/6 rounded" />
            <Skeleton className="h-5 w-full rounded mt-4" />
            <Skeleton className="h-5 w-2/3 rounded" />
          </div>
        </article>
      </div>
    </div>
  );
}
