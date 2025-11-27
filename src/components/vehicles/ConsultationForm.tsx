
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { MapPin } from 'lucide-react';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

type Tab = 'cao-cap' | 'trung-cap' | 'pho-thong';

const productInterest = {
  'cao-cap': ['Zgoo', 'Vero X'],
  'trung-cap': ['Feliz S', 'Klara S'],
  'pho-thong': ['Evo 200', 'DragonFly'],
};

const formSchema = z.object({
  name: z.string().min(2, { message: 'Họ và tên là bắt buộc.' }),
  phone: z.string().regex(/^[0-9]{10}$/, { message: 'Số điện thoại không hợp lệ.' }),
  email: z.string().email({ message: 'Địa chỉ email không hợp lệ.' }),
  province: z.string().nonempty({ message: 'Vui lòng chọn Tỉnh/Thành phố.' }),
  district: z.string().nonempty({ message: 'Vui lòng chọn Quận/Huyện.' }),
  productInterest: z.string({ required_error: 'Vui lòng chọn một dòng xe.' }),
  purchaseTime: z.string({ required_error: 'Vui lòng chọn thời gian dự kiến.' }),
  installment: z.string({ required_error: 'Vui lòng chọn nhu cầu trả góp.' }),
  terms: z.boolean().refine((val) => val === true, {
    message: 'Bạn phải đồng ý với điều khoản.',
  }),
});


export function ConsultationForm() {
  const [activeTab, setActiveTab] = useState<Tab>('trung-cap');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      productInterest: productInterest['trung-cap'][0],
      terms: false,
    },
  });

  const { formState: { isValid } } = form;

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Đăng ký thành công!',
      description: 'Cảm ơn bạn đã đăng ký. Chúng tôi sẽ liên hệ với bạn sớm nhất.',
    });
    form.reset();
    setActiveTab('trung-cap');
  }


  return (
    <div className="bg-[#F8F8F8] dark:bg-gray-900/50 py-16 md:py-20">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="bg-white dark:bg-black p-8 md:p-12 rounded-lg shadow-md">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold uppercase text-slate-800 dark:text-slate-200">
              Đăng ký tư vấn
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
                      <Input type="email" placeholder="Email *" {...field} className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2 pt-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Lựa chọn địa điểm
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                <SelectValue placeholder="Tỉnh/Thành phố *" />
                              </div>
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
                            <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-gray-500" />
                                <SelectValue placeholder="Quận/Huyện *" />
                              </div>
                            </SelectTrigger>
                           </FormControl>
                          <SelectContent>
                            <SelectItem value="q1">Quận 1</SelectItem>
                            <SelectItem value="q3">Quận 3</SelectItem>
                            <SelectItem value="q7">Quận 7</SelectItem>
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
                name="productInterest"
                render={({ field }) => (
                  <FormItem className="space-y-3 pt-2">
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Dòng xe quan tâm
                    </FormLabel>
                    <div className="flex border-b border-gray-200 dark:border-gray-700">
                        <button
                        type="button"
                        onClick={() => {
                            setActiveTab('cao-cap');
                            form.setValue('productInterest', productInterest['cao-cap'][0]);
                        }}
                        className={cn(
                            'px-4 py-2 font-semibold text-sm transition-colors',
                            activeTab === 'cao-cap'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                        )}
                        >
                        Cao cấp
                        </button>
                        <button
                        type="button"
                        onClick={() => {
                            setActiveTab('trung-cap');
                            form.setValue('productInterest', productInterest['trung-cap'][0]);
                        }}
                        className={cn(
                            'px-4 py-2 font-semibold text-sm transition-colors',
                            activeTab === 'trung-cap'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                        )}
                        >
                        Trung cấp
                        </button>
                        <button
                        type="button"
                        onClick={() => {
                            setActiveTab('pho-thong');
                            form.setValue('productInterest', productInterest['pho-thong'][0]);
                        }}
                        className={cn(
                            'px-4 py-2 font-semibold text-sm transition-colors',
                            activeTab === 'pho-thong'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                        )}
                        >
                        Phổ thông
                        </button>
                    </div>
                    <FormControl>
                        <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className="flex flex-wrap gap-x-6 gap-y-3 pt-3"
                        >
                        {productInterest[activeTab].map((model) => (
                            <FormItem key={model} className="flex items-center space-x-2">
                            <FormControl>
                                <RadioGroupItem value={model} id={model} />
                            </FormControl>
                            <Label htmlFor={model} className="font-normal">{model}</Label>
                            </FormItem>
                        ))}
                        </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="purchaseTime"
                render={({ field }) => (
                  <FormItem>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                          <SelectValue placeholder="Thời gian Quý khách dự kiến mua xe? *" />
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
                name="installment"
                render={({ field }) => (
                  <FormItem>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                       <FormControl>
                        <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                          <SelectValue placeholder="Quý khách có nhu cầu mua trả góp không? *" />
                        </SelectTrigger>
                       </FormControl>
                      <SelectContent>
                        <SelectItem value="yes">Có</SelectItem>
                        <SelectItem value="no">Không</SelectItem>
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
                  disabled={!isValid}
                  className={cn(
                    "w-full h-12 text-base font-bold uppercase text-white",
                    isValid ? "bg-[#1A73E8] hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
                  )}
                >
                  Đăng ký
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}

    