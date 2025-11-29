import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  doc,
  getDocs,
  collection,
  query,
  where,
  limit,
} from 'firebase/firestore';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { initializeFirebase } from '@/firebase'; // Using client-side init, should be replaced with admin for server
import { vi } from 'date-fns/locale';

interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnailUrl: string;
  authorName: string;
  createdAt: { seconds: number; nanoseconds: number };
}

// Helper function to get Firestore instance on the server
// NOTE: For production, you should use Firebase Admin SDK here.
// For simplicity in this environment, we're reusing the client-side initialization.
function getDb() {
  const { firestore } = initializeFirebase();
  return firestore;
}

async function getArticleBySlug(slug: string): Promise<NewsArticle | null> {
  const db = getDb();
  const newsCollectionRef = collection(db, 'news');
  const q = query(newsCollectionRef, where('slug', '==', slug), limit(1));

  try {
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
      return null;
    }

    const doc = querySnapshot.docs[0];
    const data = doc.data();

    // Ensure createdAt is a serializable object, which it should be from Firestore
    const createdAt = data.createdAt
      ? {
          seconds: data.createdAt.seconds,
          nanoseconds: data.createdAt.nanoseconds,
        }
      : { seconds: 0, nanoseconds: 0 };

    return {
      id: doc.id,
      title: data.title,
      slug: data.slug,
      content: data.content,
      thumbnailUrl: data.thumbnailUrl,
      authorName: data.authorName,
      createdAt: createdAt,
    };
  } catch (error) {
    console.error('Error fetching article from Firestore:', error);
    // Return null or throw an error to be caught by an error boundary
    return null;
  }
}

export default async function NewsArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await getArticleBySlug(params.slug);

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
            <p className="text-muted-foreground text-sm">
              Tác giả: {article.authorName} - Ngày đăng:{' '}
              {article.createdAt?.seconds
                ? format(
                    new Date(article.createdAt.seconds * 1000),
                    'PPP',
                    { locale: vi }
                  )
                : 'N/A'}
            </p>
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
        </article>
      </div>
    </div>
  );
}

// Optional: Generate static paths at build time for better performance
export async function generateStaticParams() {
    const db = getDb();
    const newsCollectionRef = collection(db, 'news');
    const q = query(newsCollectionRef, limit(10)); // Limit to 10 latest for build
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        slug: doc.data().slug,
    }));
}
