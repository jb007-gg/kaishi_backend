'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import type { Scooter } from '@/lib/types';


const formSchema = z.object({
  name: z.string().min(2, { message: 'Họ và tên là bắt buộc.' }),
  phone: z.string().regex(/^[0-9]{10}$/, { message: 'Số điện thoại không hợp lệ.' }),
  email: z.string().email({ message: 'Địa chỉ email không hợp lệ.' }).optional().or(z.literal('')),
  province: z.string().optional(),
  productInterest: z.string().optional(),
  terms: z.boolean().refine(val => val === true, {
    message: "Bạn phải đồng ý với điều khoản.",
  }),
});


interface PromotionalPopupProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  scooters: Scooter[];
}

export function PromotionalPopup({ isOpen, onOpenChange, scooters }: PromotionalPopupProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      productInterest: '',
      province: '',
      terms: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Popup form submitted:", values);
    toast({
      title: 'Đăng ký thành công!',
      description: 'Cảm ơn bạn đã đăng ký. Chúng tôi sẽ liên hệ với bạn sớm nhất.',
    });
    form.reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl p-0 border-0">
           <DialogHeader>
            <DialogTitle className="sr-only">Nhận ưu đãi Kaishi</DialogTitle>
            <DialogDescription className="sr-only">
              Để lại thông tin để nhận báo giá và khuyến mãi mới nhất từ Kaishi Việt Nhật.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2">
                {/* Left Side: Form */}
                <div className="p-8 md:p-10">
                     <div className="mb-6">
                        <h2 className="text-2xl font-bold uppercase text-slate-800 dark:text-slate-200">
                           NHẬN ƯU ĐÃI KAISHI
                        </h2>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                          Để lại thông tin để nhận báo giá và khuyến mãi mới nhất.
                        </p>
                    </div>
                     <div className="space-y-4">
                           <FormField control={form.control} name="name" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Họ và tên *</FormLabel>
                                <FormControl><Input placeholder="Nguyễn Văn A" {...field} /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                           <FormField control={form.control} name="phone" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Số điện thoại *</FormLabel>
                                <FormControl><Input placeholder="09xxxxxxxx" {...field} /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                           <FormField control={form.control} name="email" render={({ field }) => (
                              <FormItem>
                                 <FormLabel>Email</FormLabel>
                                <FormControl><Input type="email" placeholder="email@example.com" {...field} /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                            <FormField control={form.control} name="province" render={({ field }) => (
                                <FormItem>
                                <FormLabel>Tỉnh/Thành phố</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Chọn Tỉnh/Thành phố" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="hcm">Thành Phố Hồ Chí Minh</SelectItem>
                                        <SelectItem value="hanoi">Hà Nội</SelectItem>
                                        <SelectItem value="danang">Đà Nẵng</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                            <FormField control={form.control} name="terms" render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 pt-2">
                                <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="terms-popup" /></FormControl>
                                <div className="grid gap-1.5 leading-none">
                                    <label htmlFor="terms-popup" className="text-xs text-gray-500 dark:text-gray-400">
                                    Tôi đồng ý với các{' '}
                                    <a href="#" className="underline text-blue-600">
                                        điều khoản và điều kiện.
                                    </a>
                                    </label>
                                    <FormMessage />
                                </div>
                                </FormItem>
                            )}/>
                        </div>
                </div>

                {/* Right Side: Image & CTA */}
                <div className="p-8 md:p-10 bg-gray-50 dark:bg-gray-800/50 flex flex-col justify-between rounded-r-lg">
                    <div>
                        <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden">
                             <Image
                                src="/banner/banner 2.jpg"
                                alt="Kaishi Promotion"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="mt-6">
                             <FormField control={form.control} name="productInterest" render={({ field }) => (
                                <FormItem>
                                <FormLabel>Dòng xe quan tâm</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Chọn dòng xe" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                    {scooters.map(scooter => (
                                        <SelectItem key={scooter.id} value={scooter.name}>
                                            {scooter.name}
                                        </SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}/>
                        </div>
                    </div>
                     <Button type="submit" size="lg" className="w-full mt-6">
                        GỬI YÊU CẦU NGAY
                    </Button>
                </div>
            </form>
          </Form>
        </DialogContent>
    </Dialog>
  );
}
