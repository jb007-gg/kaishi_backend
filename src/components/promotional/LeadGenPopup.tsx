
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

type Tab = 'cao-cap' | 'trung-cap' | 'pho-thong';

const vehicleModels = {
  'cao-cap': ['Zgoo', 'Vero X'],
  'trung-cap': ['Feliz S', 'Klara S'],
  'pho-thong': ['Motio', 'Evo Neo', 'Evo Grand'],
};

const formSchema = z.object({
  name: z.string().min(2, { message: 'Họ và tên là bắt buộc.' }),
  phone: z.string().regex(/^[0-9]{10}$/, { message: 'Số điện thoại không hợp lệ.' }),
  email: z.string().email({ message: 'Địa chỉ email không hợp lệ.' }).optional().or(z.literal('')),
  province: z.string().optional(),
  district: z.string().optional(),
  purchaseTime: z.string().optional(),
  productInterest: z.string().optional(),
  terms: z.boolean().optional(),
});

export function LeadGenPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('pho-thong');
  const { toast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Don't open popup on admin pages
      if (!window.location.pathname.startsWith('/admin')) {
        setIsOpen(true);
      }
    }, 5000); // Open after 5 seconds

    return () => clearTimeout(timer);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      productInterest: 'Motio',
    },
  });

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    toast({
        title: 'Đăng ký thành công!',
        description: 'Cảm ơn bạn đã quan tâm. Chúng tôi sẽ liên hệ lại sớm.',
    });
    setIsOpen(false);
    form.reset();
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
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="grid grid-cols-1 md:grid-cols-2 md:contents">
                
                {/* Left Side: Form */}
                <div className="p-6 md:p-8 overflow-y-auto order-2 md:order-1">
                  <div className="text-center mb-6">
                    <Image
                        src="/logo.png"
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

                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input placeholder="Họ và tên *" {...field} className="h-11" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input type="tel" placeholder="Số điện thoại *" {...field} className="h-11" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input type="email" placeholder="Email" {...field} className="h-11" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div>
                        <label className="text-sm font-medium text-muted-foreground">Lựa chọn địa điểm</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                            <FormField
                              control={form.control}
                              name="province"
                              render={({ field }) => (
                                  <FormItem>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                          <FormControl>
                                              <SelectTrigger className="h-11">
                                                  <SelectValue placeholder="Tỉnh/Thành phố" />
                                              </SelectTrigger>
                                          </FormControl>
                                          <SelectContent>
                                              <SelectItem value="hanoi">Hà Nội</SelectItem>
                                              <SelectItem value="hcm">TP. Hồ Chí Minh</SelectItem>
                                              <SelectItem value="danang">Đà Nẵng</SelectItem>
                                          </SelectContent>
                                      </Select>
                                      <FormMessage />
                                  </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="district"
                              render={({ field }) => (
                                  <FormItem>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                          <FormControl>
                                              <SelectTrigger className="h-11">
                                                  <SelectValue placeholder="Phường/Xã" />
                                              </SelectTrigger>
                                          </FormControl>
                                          <SelectContent>
                                              <SelectItem value="d1">Quận 1</SelectItem>
                                              <SelectItem value="d2">Quận Ba Đình</SelectItem>
                                              <SelectItem value="d3">Quận Hải Châu</SelectItem>
                                          </SelectContent>
                                      </Select>
                                      <FormMessage />
                                  </FormItem>
                              )}
                            />
                        </div>
                    </div>

                    <FormField
                      control={form.control}
                      name="purchaseTime"
                      render={({ field }) => (
                          <FormItem>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                      <SelectTrigger className="h-11">
                                          <SelectValue placeholder="Thời gian Quý khách dự kiến mua xe?" />
                                      </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                      <SelectItem value="now">Trong vòng 1 tuần</SelectItem>
                                      <SelectItem value="month">Trong vòng 1 tháng</SelectItem>
                                      <SelectItem value="3-months">Trong vòng 3 tháng</SelectItem>
                                  </SelectContent>
                              </Select>
                              <FormMessage />
                          </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="productInterest"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold mb-3 block text-sm text-muted-foreground">Dòng xe quan tâm</FormLabel>
                          <div className="flex border-b border-gray-200 mb-4">
                              <button type="button" onClick={() => setActiveTab('cao-cap')} className={cn('px-3 py-2 text-sm font-medium', activeTab === 'cao-cap' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-primary')}>Cao cấp</button>
                              <button type="button" onClick={() => setActiveTab('trung-cap')} className={cn('px-3 py-2 text-sm font-medium', activeTab === 'trung-cap' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-primary')}>Trung cấp</button>
                              <button type="button" onClick={() => setActiveTab('pho-thong')} className={cn('px-3 py-2 text-sm font-medium', activeTab === 'pho-thong' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-primary')}>Phổ thông</button>
                          </div>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="grid grid-cols-2 gap-x-4 gap-y-2"
                            >
                              {vehicleModels[activeTab].map(model => (
                                  <FormItem key={model} className="flex items-center">
                                      <FormControl>
                                        <RadioGroupItem value={model} id={`promo-${model}`} />
                                      </FormControl>
                                      <Label htmlFor={`promo-${model}`} className="ml-2 text-sm font-normal cursor-pointer">{model}</Label>
                                  </FormItem>
                              ))}
                            </RadioGroup>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="terms"
                      render={({ field }) => (
                        <FormItem className="flex items-start space-x-2 pt-4">
                          <FormControl>
                            <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                id="terms-promo"
                              />
                          </FormControl>
                          <Label htmlFor="terms-promo" className="text-xs text-muted-foreground leading-relaxed">
                              Tôi đồng ý cho phép Công ty TNHH Kaishi Việt Nhật xử lý dữ liệu cá nhân của tôi theo{' '}
                              <a href="#" className="underline hover:text-primary">Chính sách Bảo vệ Dữ liệu cá nhân.</a>
                          </Label>
                        </FormItem>
                      )}
                    />

                    <Button type="submit" size="lg" className="w-full h-12 mt-6">
                      GỬI THÔNG TIN
                    </Button>
                  </div>
                </div>

                {/* Right Side: Image/Ad */}
                <div className="relative hidden md:flex flex-col bg-gray-100 text-white overflow-hidden order-1 md:order-2">
                    <Image
                        src="/banner/Popup.jpg"
                        alt="Kaishi Promotion"
                        fill
                        className="object-cover"
                    />
                </div>
              </form>
            </Form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
