
'use client';

import { useState } from 'react';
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
import { Calendar } from 'lucide-react';

type Tab = 'cao-cap' | 'trung-cap' | 'pho-thong';

const productInterest = {
  'cao-cap': ['Zgoo', 'Vero X'],
  'trung-cap': ['Feliz S', 'Klara S'],
  'pho-thong': ['Evo 200', 'DragonFly'],
};

export function ConsultationForm() {
  const [activeTab, setActiveTab] = useState<Tab>('trung-cap');

  return (
    <div className="bg-[#F8F8F8] dark:bg-gray-900/50 py-16 md:py-20">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="bg-white dark:bg-black p-8 md:p-12 rounded-lg shadow-md">
          {/* Header */}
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

          {/* Form Fields */}
          <form className="space-y-6">
            <Input
              type="text"
              placeholder="Họ và tên *"
              className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm"
            />
            <Input
              type="tel"
              placeholder="Nhập số điện thoại *"
              className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm"
            />
            <Input
              type="email"
              placeholder="Email *"
              className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm"
            />

            {/* Location Selectors */}
            <div className="space-y-2 pt-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Lựa chọn địa điểm
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select>
                  <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                     <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <SelectValue placeholder="Tỉnh/Thành phố *" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hanoi">Hà Nội</SelectItem>
                    <SelectItem value="hcm">TP. Hồ Chí Minh</SelectItem>
                    <SelectItem value="danang">Đà Nẵng</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <SelectValue placeholder="Quận/Huyện *" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="q1">Quận 1</SelectItem>
                    <SelectItem value="q3">Quận 3</SelectItem>
                    <SelectItem value="q7">Quận 7</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Product Interest Tabs */}
            <div className="space-y-3 pt-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Dòng xe quan tâm
              </label>
              <div className="flex border-b border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setActiveTab('cao-cap')}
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
                  onClick={() => setActiveTab('trung-cap')}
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
                  onClick={() => setActiveTab('pho-thong')}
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
              <RadioGroup defaultValue={productInterest[activeTab][0]} className="flex flex-wrap gap-x-6 gap-y-3 pt-3">
                 {productInterest[activeTab].map((model) => (
                    <div key={model} className="flex items-center space-x-2">
                        <RadioGroupItem value={model} id={model} />
                        <Label htmlFor={model} className="font-normal">{model}</Label>
                    </div>
                ))}
              </RadioGroup>
            </div>
            
            {/* Additional Questions */}
             <Select>
              <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                <SelectValue placeholder="Thời gian Quý khách dự kiến mua xe? *" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="now">Trong vòng 1 tuần</SelectItem>
                <SelectItem value="month">Trong vòng 1 tháng</SelectItem>
                <SelectItem value="3-months">Trong vòng 3 tháng</SelectItem>
              </SelectContent>
            </Select>
            
            <Select>
              <SelectTrigger className="h-12 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 rounded-sm">
                <SelectValue placeholder="Quý khách có nhu cầu mua trả góp không? *" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Có</SelectItem>
                <SelectItem value="no">Không</SelectItem>
              </SelectContent>
            </Select>


            {/* Footer */}
            <div className="pt-4 space-y-6">
              <div className="flex items-start space-x-3">
                <Checkbox id="terms" className="mt-1" />
                <label
                  htmlFor="terms"
                  className="text-xs text-gray-500 dark:text-gray-400"
                >
                  Tôi đồng ý cho phép Công ty TNHH Kaishi Việt Nhật xử lý dữ
                  liệu cá nhân của tôi và các thông tin khác do tôi cung cấp cho
                  mục đích và theo phương thức được mô tả chi tiết tại{' '}
                  <a href="#" className="underline text-blue-600">
                    Chính sách Bảo vệ Dữ liệu cá nhân.
                  </a>
                </label>
              </div>
              <Button
                type="submit"
                className="w-full h-12 text-base font-bold uppercase bg-[#1A73E8] hover:bg-blue-700 text-white"
                // disabled={!isValid} // Example disabled state logic
              >
                Đăng ký
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
