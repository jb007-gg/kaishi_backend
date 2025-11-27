
'use client';

import Image from 'next/image';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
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
import { ArrowLeft } from 'lucide-react';
import { CheckoutStepper } from './CheckoutStepper';

const formSchema = z.object({
  customerType: z.enum(['personal', 'business'], {
    required_error: 'Vui lòng chọn loại khách hàng.',
  }),
  fullName: z.string().min(2, 'Họ tên phải có ít nhất 2 ký tự.'),
  idCard: z.string().min(9, 'Số CCCD/CMND không hợp lệ.'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ.'),
  email: z.string().email('Địa chỉ email không hợp lệ.'),
  province: z.string().nonempty('Vui lòng chọn Tỉnh/Thành.'),
  district: z.string().nonempty('Vui lòng chọn Quận/Huyện.'),
  showroom: z.string().nonempty('Vui lòng chọn showroom.'),
  wantsInvoice: z.boolean().default(false),
});

type FormData = z.infer<typeof formSchema>;

interface Step2Props {
  currentStep: number;
  selectedModel: Scooter;
  selectedColor: { name: string; hex: string };
  onNext: (data: FormData) => void;
  onBack: () => void;
}

export function Step2_CustomerInfo({
  currentStep,
  selectedModel,
  selectedColor,
  onNext,
  onBack,
}: Step2Props) {
  const mainImage = PlaceHolderImages.find((img) => img.id === selectedModel.image.id);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerType: 'personal',
      wantsInvoice: false,
    },
  });

  const onSubmit = (data: FormData) => {
    onNext(data);
  };

  return (
    <div className="flex flex-col lg:flex-row flex-grow w-full">
       <div className="w-full lg:w-1/2 xl:w-3/5 border-r">
         <main className="flex flex-col items-center justify-center p-4 lg:p-12 h-full">
            <div className="w-full max-w-md sticky top-24">
            <h2 className="text-2xl font-bold mb-4">Thông tin xe</h2>
            {mainImage && (
                <Image
                src={mainImage.imageUrl}
                alt={`${selectedModel.name} in ${selectedColor.name}`}
                width={600}
                height={450}
                className="object-contain w-full"
                />
            )}
            <div className="mt-6 space-y-3">
                <div className="flex justify-between text-lg">
                    <span className="font-semibold">{selectedModel.name}</span>
                    <span className="font-bold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(selectedModel.price)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Màu sắc</span>
                    <span>{selectedColor.name}</span>
                </div>
            </div>
            </div>
        </main>
      </div>

      <aside className="w-full lg:w-1/2 xl:w-2/5 bg-card p-6 lg:p-8 flex flex-col gap-8">
        <CheckoutStepper currentStep={currentStep} />
        <h1 className="text-2xl font-bold font-headline">Thông tin khách hàng</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="customerType"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-6"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="personal" />
                        </FormControl>
                        <FormLabel className="font-normal">Cá nhân</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="business" />
                        </FormControl>
                        <FormLabel className="font-normal">Doanh nghiệp</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Họ và tên</FormLabel>
                  <FormControl>
                    <Input placeholder="Nguyễn Văn A" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                  control={form.control}
                  name="idCard"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Số CCCD/CMND</FormLabel>
                      <FormControl>
                        <Input placeholder="0123456789" {...field} />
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
                      <FormLabel>Số điện thoại</FormLabel>
                      <FormControl>
                        <Input placeholder="09xxxxxxxx" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
             <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="nguyenvana@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Separator />
             <h2 className="text-lg font-semibold">Địa điểm nhận xe</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                  control={form.control}
                  name="province"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tỉnh/Thành phố</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Chọn Tỉnh/Thành" /></SelectTrigger></FormControl>
                        <SelectContent><SelectItem value="hanoi">Hà Nội</SelectItem><SelectItem value="hcm">TP. Hồ Chí Minh</SelectItem></SelectContent>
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
                      <FormLabel>Quận/Huyện</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Chọn Quận/Huyện" /></SelectTrigger></FormControl>
                        <SelectContent><SelectItem value="badinh">Ba Đình</SelectItem><SelectItem value="hoankiem">Hoàn Kiếm</SelectItem></SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
               <FormField
                  control={form.control}
                  name="showroom"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Showroom</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Chọn showroom gần bạn" /></SelectTrigger></FormControl>
                        <SelectContent><SelectItem value="showroom1">Showroom Kaishi Long Biên</SelectItem><SelectItem value="showroom2">Showroom Kaishi Hà Đông</SelectItem></SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            
            <FormField
              control={form.control}
              name="wantsInvoice"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Yêu cầu xuất hóa đơn điện tử</FormLabel>
                  </div>
                </FormItem>
              )}
            />

            <div className="mt-8 flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
               <Button variant="ghost" onClick={onBack} type="button">
                 <ArrowLeft className="mr-2" /> Quay lại
               </Button>
               <Button type="submit" size="lg" className="w-full sm:w-auto text-base h-12">
                TIẾP THEO
              </Button>
            </div>
          </form>
        </Form>
      </aside>
    </div>
  );
}
