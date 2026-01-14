
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { heroSlides } from '@/lib/data';
import { ALL_STORES } from '@/lib/data/stores';
import { toast } from '@/hooks/use-toast';
import { Download, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { ALL_ACCESSORIES } from '@/lib/data/accessories';


// Function to extract URLs from various data structures
const getAssetUrls = (products: Scooter[], stores: typeof ALL_STORES, accessories: typeof ALL_ACCESSORIES, hero: typeof heroSlides): string[] => {
  const urls = new Set<string>();

  // Products
  products.forEach(product => {
    if (product.coverImage) urls.add(product.coverImage);
    if (product.galleryImages) product.galleryImages.forEach(url => urls.add(url));
    if (product.colors) {
        product.colors.forEach(color => {
            if(color.imageUrl) urls.add(color.imageUrl)
        });
    }
  });

  // Stores
  stores.forEach(store => {
    if (store.image) urls.add(store.image);
  });
  
  // Accessories
  accessories.forEach(accessory => {
      if (accessory.imageUrl) urls.add(accessory.imageUrl);
  })

  // Hero Slides
  hero.forEach(slide => {
      if(slide.image?.imageUrl) urls.add(slide.image.imageUrl);
  })


  return Array.from(urls);
};


export default function DownloadAssetsPage() {
  const firestore = useFirestore();
  const productsCollectionRef = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
  const productsQuery = useMemoFirebase(() => query(productsCollectionRef), [productsCollectionRef]);
  
  const { data: products, isLoading: productsLoading } = useCollection<Scooter>(productsQuery);

  const [assetUrls, setAssetUrls] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!productsLoading) {
      const allUrls = getAssetUrls(products || [], ALL_STORES, ALL_ACCESSORIES, heroSlides);
      setAssetUrls(allUrls);
      setIsLoading(false);
    }
  }, [productsLoading, products]);

  const handleDownloadAll = useCallback(() => {
    toast({
      title: 'Đang chuẩn bị tải xuống...',
      description: 'Trình duyệt của bạn có thể yêu cầu xác nhận cho nhiều tệp.',
    });

    assetUrls.forEach((url, index) => {
        setTimeout(async () => {
            try {
                // Fetch the image data as a blob
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Failed to fetch image: ${response.statusText}`);
                }
                const blob = await response.blob();
                
                // Create a temporary URL for the blob
                const blobUrl = window.URL.createObjectURL(blob);

                // Create a link element to trigger the download
                const link = document.createElement('a');
                link.href = blobUrl;
                
                // Clean up the URL to create a valid filename
                const urlPath = new URL(url).pathname;
                const decodedPath = decodeURIComponent(urlPath);
                const filename = decodedPath.substring(decodedPath.lastIndexOf('/') + 1);

                link.download = filename || `asset-${index + 1}`;
                
                // Trigger the download
                document.body.appendChild(link);
                link.click();
                
                // Clean up
                document.body.removeChild(link);
                window.URL.revokeObjectURL(blobUrl);

            } catch (error) {
                console.error(`Failed to download ${url}:`, error);
                toast({
                    variant: 'destructive',
                    title: 'Tải xuống thất bại',
                    description: `Không thể tải tệp từ ${url}. Có thể do lỗi CORS.`,
                });
                // Fallback to opening in a new tab if fetch fails
                window.open(url, '_blank');
            }
        }, index * 300); // Stagger downloads to avoid browser blocking
    });
  }, [assetUrls]);


  const handleCopyUrls = useCallback(() => {
    const allUrlsText = assetUrls.join('\n');
    navigator.clipboard.writeText(allUrlsText).then(() => {
      toast({
        title: 'Thành công!',
        description: `Đã sao chép ${assetUrls.length} URL vào clipboard.`,
      });
    }).catch(err => {
      toast({
        variant: 'destructive',
        title: 'Thất bại',
        description: 'Không thể sao chép URL.',
      });
    });
  }, [assetUrls]);
  

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold">Tải tài nguyên</h1>
            <p className="text-muted-foreground">Tải xuống hoặc sao chép tất cả URL tài sản hình ảnh từ trang web.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button onClick={handleCopyUrls} variant="outline" disabled={isLoading || assetUrls.length === 0}>
                <Copy className="mr-2 h-4 w-4" /> Sao chép URL
            </Button>
            <Button onClick={handleDownloadAll} disabled={isLoading || assetUrls.length === 0}>
                <Download className="mr-2 h-4 w-4" /> Tải tất cả ảnh
            </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Danh sách tài sản</CardTitle>
          <CardDescription>
            Tìm thấy {isLoading ? '...' : assetUrls.length} tài sản hình ảnh.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {isLoading && Array.from({length: 12}).map((_, i) => (
                    <Skeleton key={i} className="aspect-square w-full rounded-md" />
                ))}
                {!isLoading && assetUrls.map((url, index) => (
                    <div key={index} className="relative aspect-square w-full group">
                        <img src={url} alt={`Asset ${index + 1}`} className="object-cover w-full h-full rounded-md bg-muted" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <a href={url} target="_blank" rel="noopener noreferrer" className="text-white text-xs p-2 bg-black/70 rounded-md">Xem ảnh</a>
                        </div>
                    </div>
                ))}
            </div>
            {!isLoading && assetUrls.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                    <p>Không tìm thấy tài sản nào.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
