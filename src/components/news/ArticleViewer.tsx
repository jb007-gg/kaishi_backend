
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { ImageIcon } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnailUrl: string;
  authorName: string;
  createdAt: { seconds: number; nanoseconds: number };
}

interface TocItem {
  id: string;
  text: string;
  level: number;
}

const slugify = (text: string) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-');
};

export function ArticleViewer({ article }: { article: NewsArticle }) {
  const [toc, setToc] = useState<TocItem[]>([]);
  const [processedContent, setProcessedContent] = useState('');
  const [activeHeading, setActiveHeading] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(article.content, 'text/html');
    const headings = doc.querySelectorAll('h2, h3');

    const tocItems: TocItem[] = [];
    headings.forEach((heading, index) => {
      const level = heading.tagName === 'H2' ? 2 : 3;
      const text = heading.textContent || '';
      let id = heading.getAttribute('id');
      
      if (!id) {
          id = slugify(text) || `heading-${index}`;
          heading.setAttribute('id', id);
      }
      
      tocItems.push({ id, text, level });
    });

    setToc(tocItems);
    setProcessedContent(doc.body.innerHTML);
  }, [article.content]);

  useEffect(() => {
    if (observerRef.current) {
        observerRef.current.disconnect();
    }
    
    const options = {
        rootMargin: '0px 0px -70% 0px',
        threshold: 1.0,
    };

    observerRef.current = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveHeading(entry.target.id);
            }
        });
    }, options);
    
    const headings = contentRef.current?.querySelectorAll('h2, h3');
    headings?.forEach(heading => observerRef.current?.observe(heading));
    
    return () => observerRef.current?.disconnect();

  }, [processedContent]);
  

  const handleTocClick = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY - 100; // 100px offset for sticky header
        window.scrollTo({
            top: top,
            behavior: 'smooth'
        });
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12">
        {/* TOC Sidebar */}
        <aside className="w-full lg:w-1/4 lg:flex-shrink-0">
            <div className="sticky top-24">
                <h3 className="text-sm font-semibold uppercase text-muted-foreground mb-4">Mục lục</h3>
                <div className="relative border-l border-gray-200 dark:border-gray-700">
                    {toc.length > 0 ? (
                        <ul className="space-y-2 text-sm">
                            {toc.map(item => (
                                <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    onClick={handleTocClick(item.id)}
                                    className={cn(
                                        'block py-1 transition-colors hover:text-primary relative',
                                        item.level === 3 ? 'pl-8' : 'pl-4 font-medium',
                                        activeHeading === item.id 
                                            ? 'text-primary'
                                            : 'text-muted-foreground'
                                    )}
                                >
                                    {activeHeading === item.id && (
                                        <span className="absolute -left-px top-1/2 -translate-y-1/2 h-4 w-0.5 bg-primary rounded-full"></span>
                                    )}
                                    {item.text}
                                </a>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="pl-4 text-xs text-muted-foreground">Không có tiêu đề trong bài viết này.</p>
                    )}
                </div>
            </div>
        </aside>

      {/* Main Content */}
      <main className="w-full min-w-0">
        <article>
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-4">
              {article.title}
            </h1>
          </header>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg mb-8 shadow-lg bg-muted">
            {article.thumbnailUrl ? (
              <Image
                src={article.thumbnailUrl}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                  <ImageIcon className="h-16 w-16 text-gray-400" />
              </div>
            )}
          </div>

          <div
            ref={contentRef}
            className="prose prose-lg dark:prose-invert max-w-none text-foreground leading-relaxed"
            dangerouslySetInnerHTML={{ __html: processedContent }}
          />

          {article.createdAt?.seconds && (
            <div className="mt-12 pt-6 border-t text-right">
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
      </main>
    </div>
  );
}
