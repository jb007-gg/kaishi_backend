
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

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
import { MapPin } from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import type { Scooter } from '@/lib/types';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';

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

export function ConsultationForm() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const productsCollectionRef = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
  const productsQuery = useMemoFirebase(() => query(productsCollectionRef), [productsCollectionRef]);
  const { data: scooters } = useCollection<Scooter>(productsQuery);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      productInterest: '',
      terms: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Đăng ký thành công!',
      description: 'Cảm ơn bạn đã đăng ký. Chúng tôi sẽ liên hệ với bạn sớm nhất.',
    });
    form.reset();
  }


  return (
    <div className="bg-[#F8F8F8] dark:bg-gray-900/50 py-16 md:py-20">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="bg-white dark:bg-black p-8 md:p-12 rounded-lg shadow-md">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold uppercase text-slate-800 dark:text-slate-200">
              ĐĂNG KÝ TƯ VẤN
            </h2>
            <div className="mt-2 w-12 h-0.5 bg-gray-300 mx-auto"></div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Đăng ký ngay hôm nay để nhận thông tin chính thức và tư vấn từ
              Kaishi Việt Nhật.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="Họ và tên *" {...field} className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm" />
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
                      <Input placeholder="Nhập số điện thoại *" {...field} className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm" />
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
                      <Input type="email" placeholder="Email" {...field} className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

             <FormField
                control={form.control}
                name="province"
                render={({ field }) => (
                    <FormItem>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                            <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-gray-500" />
                            <SelectValue placeholder="Tỉnh/Thành phố" />
                            </div>
                        </SelectTrigger>
                        </FormControl>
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

                <FormField
                    control={form.control}
                    name="productInterest"
                    render={({ field }) => (
                        <FormItem>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                                <SelectValue placeholder="Dòng xe quan tâm" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                {scooters?.map(scooter => (
                                    <SelectItem key={scooter.id} value={scooter.name}>
                                        {scooter.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />


              <div className="pt-4 space-y-6">
                 <FormField
                  control={form.control}
                  name="terms"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          id="terms"
                        />
                      </FormControl>
                      <div className="grid gap-1.5 leading-none">
                        <label
                          htmlFor="terms"
                          className="text-xs text-gray-500 dark:text-gray-400"
                        >
                          Tôi đồng ý cho phép Công ty TNHH Kaishi Việt Nhật xử lý dữ liệu cá nhân của tôi và các thông tin khác do tôi cung cấp cho mục đích và theo phương thức được mô tả chi tiết tại{' '}
                          <a href="#" className="underline text-blue-600">
                            Chính sách Bảo vệ Dữ liệu cá nhân.
                          </a>
                        </label>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-bold uppercase text-white bg-[#1A73E8] hover:bg-blue-700"
                >
                  ĐĂNG KÝ
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
