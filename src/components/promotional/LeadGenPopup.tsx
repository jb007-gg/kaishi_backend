'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { scooters } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type Tab = 'cao-cap' | 'trung-cap' | 'pho-thong';

const vehicleModels = {
  'cao-cap': ['Zgoo', 'Vero X'],
  'trung-cap': ['Feliz S', 'Klara S'],
  'pho-thong': ['Motio', 'Evo Neo', 'Evo Grand'],
};

export function LeadGenPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('pho-thong');
  const { toast } = useToast();

  useEffect(() => {
    // Show popup on initial load
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500); // Delay for a smoother experience

    return () => clearTimeout(timer);
  }, []);

  const promoImage = scooters.find((s) => s.slug === 'feliz');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Basic form validation check
    const form = event.currentTarget;
    if (form.checkValidity()) {
        toast({
            title: 'Đăng ký thành công!',
            description: 'Cảm ơn bạn đã quan tâm. Chúng tôi sẽ liên hệ lại sớm.',
        });
        setIsOpen(false);
    } else {
        toast({
            variant: 'destructive',
            title: 'Lỗi',
            description: 'Vui lòng điền đầy đủ các trường thông tin bắt buộc.',
        });
        form.reportValidity();
    }
  };


  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Background Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] grid grid-cols-1 md:grid-cols-2"
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 md:top-3 md:right-3 z-20 h-8 w-8 text-gray-500 hover:text-gray-900 bg-white/50 hover:bg-white/80 rounded-full"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-5 w-5" />
              <span className="sr-only">Đóng</span>
            </Button>

            {/* Left Side: Form */}
            <div className="p-6 md:p-8 overflow-y-auto">
              <div className="text-center mb-6">
                <Image
                    src="/images/logo_kaishi.png"
                    alt="Logo"
                    width={100}
                    height={32}
                    className="mx-auto mb-2 h-8 w-auto"
                />
                <h2 className="text-2xl font-bold uppercase">NHẬN ƯU ĐÃI</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Quý khách vui lòng điền thông tin để nhận các ưu đãi mới nhất.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input placeholder="Họ và tên *" required className="h-11" />
                <Input type="tel" placeholder="Số điện thoại *" required className="h-11" pattern="[0-9]{10}" />
                <Input type="email" placeholder="Email *" required className="h-11" />
                
                <div>
                    <label className="text-sm font-medium text-muted-foreground">Lựa chọn địa điểm</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                        <Select required>
                            <SelectTrigger className="h-11">
                                <SelectValue placeholder="Tỉnh/Thành phố *" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="hanoi">Hà Nội</SelectItem>
                                <SelectItem value="hcm">TP. Hồ Chí Minh</SelectItem>
                                <SelectItem value="danang">Đà Nẵng</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select required>
                            <SelectTrigger className="h-11">
                                <SelectValue placeholder="Phường/Xã *" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="d1">Quận 1</SelectItem>
                                <SelectItem value="d2">Quận Ba Đình</SelectItem>
                                <SelectItem value="d3">Quận Hải Châu</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <Select required>
                    <SelectTrigger className="h-11">
                        <SelectValue placeholder="Thời gian Quý khách dự kiến mua xe? *" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="now">Trong vòng 1 tuần</SelectItem>
                        <SelectItem value="month">Trong vòng 1 tháng</SelectItem>
                        <SelectItem value="3-months">Trong vòng 3 tháng</SelectItem>
                    </SelectContent>
                </Select>

                <Button type="submit" size="lg" className="w-full h-12 mt-6">
                  GỬI THÔNG TIN
                </Button>
              </form>
            </div>

            {/* Right Side: Image/Ad */}
            <div className="hidden md:flex flex-col bg-blue-600 text-white p-8 overflow-y-auto">
              <div className="text-right mb-4">
                 <p className="text-3xl font-bold">RA MẮT FELIZ</p>
                 <p className="text-sm opacity-90">PHIÊN BẢN 02 PIN</p>
              </div>

              {promoImage && (
                <div className="relative aspect-[4/3] w-full">
                    <Image
                        src={promoImage.images[0].url}
                        alt={promoImage.name}
                        fill
                        className="object-contain"
                    />
                </div>
              )}

                <div className="mt-4 text-center">
                    <p className="text-sm opacity-80">QUÃNG ĐƯỜNG LÊN ĐẾN</p>
                    <p className="text-3xl font-bold">262KM/LẦN SẠC</p>
                </div>
                
                <div className="flex-grow flex flex-col justify-end mt-6">
                    <p className="font-semibold mb-3">Dòng xe quan tâm</p>
                    <div className="flex border-b border-white/30 mb-4">
                        <button onClick={() => setActiveTab('cao-cap')} className={cn('px-3 py-2 text-sm font-medium', activeTab === 'cao-cap' ? 'border-b-2 border-white' : 'opacity-70 hover:opacity-100')}>Cao cấp</button>
                        <button onClick={() => setActiveTab('trung-cap')} className={cn('px-3 py-2 text-sm font-medium', activeTab === 'trung-cap' ? 'border-b-2 border-white' : 'opacity-70 hover:opacity-100')}>Trung cấp</button>
                        <button onClick={() => setActiveTab('pho-thong')} className={cn('px-3 py-2 text-sm font-medium', activeTab === 'pho-thong' ? 'border-b-2 border-white' : 'opacity-70 hover:opacity-100')}>Phổ thông</button>
                    </div>

                    <RadioGroup defaultValue={vehicleModels[activeTab][0]} className="grid grid-cols-2 gap-x-4 gap-y-2">
                        {vehicleModels[activeTab].map(model => (
                            <div key={model} className="flex items-center">
                                <RadioGroupItem value={model} id={model} className="text-white border-white" />
                                <Label htmlFor={model} className="ml-2 text-sm cursor-pointer">{model}</Label>
                            </div>
                        ))}
                    </RadioGroup>

                    <div className="flex items-start space-x-2 mt-6">
                        <Checkbox id="terms-promo" required className="border-white data-[state=checked]:bg-white data-[state=checked]:text-blue-600 mt-1" />
                        <Label htmlFor="terms-promo" className="text-xs opacity-90 leading-relaxed">
                            Tôi đồng ý cho phép Công ty TNHH Kaishi Việt Nhật xử lý dữ liệu cá nhân của tôi theo{' '}
                            <a href="#" className="underline hover:opacity-100">Chính sách Bảo vệ Dữ liệu cá nhân.</a>
                        </Label>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
