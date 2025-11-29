
'use client';

import { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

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
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-');
};

const getHeadingLevel = (tagName: string): number => {
    switch (tagName.toUpperCase()) {
        case 'H1': return 1;
        case 'H2': return 2;
        case 'H3': return 3;
        default: return 0;
    }
}

export function ArticleViewer({ article }: { article: NewsArticle }) {
  const [toc, setToc] = useState<TocItem[]>([]);
  const [processedContent, setProcessedContent] = useState('');
  const [activeHeading, setActiveHeading] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(article.content, 'text/html');
    const headings = doc.querySelectorAll('h1, h2, h3');

    const tocItems: TocItem[] = [];
    headings.forEach((heading, index) => {
      const level = getHeadingLevel(heading.tagName);
      if (level === 0) return;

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

    const headingElements = Array.from(
        contentRef.current?.querySelectorAll('h1, h2, h3') ?? []
    );

    if (headingElements.length === 0) return;

    const callback = (entries: IntersectionObserverEntry[]) => {
      // Find the topmost visible or intersecting heading
      let topMostVisibleId: string | null = null;
      let minTop = Infinity;

      for (const entry of entries) {
        if (entry.isIntersecting) {
            const rect = entry.boundingClientRect;
            if (rect.top >= 0 && rect.top < minTop) {
                minTop = rect.top;
                topMostVisibleId = entry.target.id;
            }
        }
      }
       
      if (topMostVisibleId) {
        setActiveHeading(topMostVisibleId);
      } else {
        // If no heading is intersecting at the top, find the last one that passed
        const lastPassedEntry = entries.find(entry => entry.boundingClientRect.top < 0)
        if(lastPassedEntry) {
            setActiveHeading(lastPassedEntry.target.id);
        }
      }
    };
    
    // An offset to trigger the callback when the heading is near the top of the viewport.
    const options = {
        rootMargin: '-100px 0px -50% 0px', // Trigger when heading is in the top 50% of the screen, with a 100px top offset
        threshold: 0,
    };
    
    observerRef.current = new IntersectionObserver(callback, options);
    headingElements.forEach(el => observerRef.current?.observe(el));
    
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
                <div className="relative">
                    <ul className="space-y-2 text-sm">
                        {toc.map(item => (
                            <li key={item.id}>
                            <a
                                href={`#${item.id}`}
                                onClick={handleTocClick(item.id)}
                                className={cn(
                                    'block py-1 transition-all duration-200 hover:text-primary relative border-l-4',
                                    {
                                        'pl-4': item.level <= 2,
                                        'pl-8': item.level === 3,
                                    },
                                    activeHeading === item.id 
                                        ? 'text-primary font-bold border-primary'
                                        : 'text-muted-foreground border-transparent'
                                )}
                            >
                                {item.text}
                            </a>
                            </li>
                        ))}
                    </ul>
                    {toc.length === 0 && (
                        <div className="space-y-3 pl-4 border-l-4 border-transparent">
                            <p className="text-xs text-muted-foreground">Chưa có mục lục cho bài viết này.</p>
                        </div>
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
