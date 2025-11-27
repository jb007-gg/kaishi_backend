
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';

export function FactoryShowroomSection() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900/50 py-20" data-ai-hint="factory showroom">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Image */}
          <div>
            <Image
              src="/images/factory.jpg"
              alt="Kaishi Việt Nhật Factory Gate"
              width={800}
              height={600}
              className="rounded-lg shadow-xl object-cover aspect-[4/3]"
              data-ai-hint="factory gate"
            />
          </div>

          {/* Right Side: Text Content */}
          <div className="space-y-6">
            <Badge variant="secondary" className="text-sm py-1 px-3">
              UY TÍN - CHẤT LƯỢNG
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Thăm quan Nhà máy Kaishi Việt Nhật
            </h2>
            <p className="text-lg text-muted-foreground">
              Sở hữu dây chuyền lắp ráp hiện đại, chúng tôi cam kết mang đến
              những chiếc xe điện chất lượng Nhật Bản ngay tại Việt Nam.
            </p>
            <Button variant="outline" size="lg">
              <MapPin className="mr-2" />
              Xem bản đồ
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
