
'use client';

import Image from 'next/image';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Banknote, CreditCard } from 'lucide-react';
import { CheckoutStepper } from './CheckoutStepper';

interface Step3Props {
  currentStep: number;
  selectedModel: Scooter;
  selectedColor: { name: string; hex: string };
  customerInfo: any;
  onBack: () => void;
}

export function Step3_Payment({
  currentStep,
  selectedModel,
  selectedColor,
  customerInfo,
  onBack,
}: Step3Props) {

  const depositAmount = 2000000;

  return (
    <div className="flex flex-col lg:flex-row flex-grow w-full">
      
      {/* Left Column: Order Summary */}
      <div className="w-full lg:w-3/5 space-y-6 p-6 lg:p-8 border-r">
        <h1 className="text-2xl font-bold font-headline">Thông tin đơn hàng</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Chi tiết xe</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex justify-between">
                <p className="text-muted-foreground">Mẫu xe</p>
                <p className="font-semibold">{selectedModel.name}</p>
             </div>
             <div className="flex justify-between">
                <p className="text-muted-foreground">Màu sắc</p>
                <p className="font-semibold">{selectedColor.name}</p>
             </div>
             <Separator />
             <div className="flex justify-between text-lg">
                <p className="text-muted-foreground">Giá xe (VAT)</p>
                <p className="font-bold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(selectedModel.price)}</p>
             </div>
             <div className="flex justify-between text-xl">
                <p className="font-semibold">Số tiền cọc</p>
                <p className="font-bold text-primary">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(depositAmount)}</p>
             </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Thông tin khách hàng</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Họ và tên</p>
                    <p className="font-semibold">{customerInfo.fullName}</p>
                </div>
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Số điện thoại</p>
                    <p className="font-semibold">{customerInfo.phone}</p>
                </div>
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-semibold">{customerInfo.email}</p>
                </div>
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Showroom nhận xe</p>
                    <p className="font-semibold text-right">{customerInfo.showroom === 'showroom1' ? 'Showroom Kaishi Long Biên' : 'Showroom Kaishi Hà Đông'}</p>
                </div>
            </CardContent>
        </Card>
      </div>

      {/* Right Column: Payment Method */}
      <div className="w-full lg:w-2/5 p-6 lg:p-8 flex flex-col gap-8">
        <CheckoutStepper currentStep={currentStep} />
        <h1 className="text-2xl font-bold font-headline">Phương thức thanh toán</h1>
        <RadioGroup defaultValue="bank-transfer" className="space-y-4">
            <Label htmlFor="bank-transfer" className="flex items-start gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
                <RadioGroupItem value="bank-transfer" id="bank-transfer" className="mt-1" />
                <div className="flex-grow">
                    <div className="flex items-center gap-3 font-semibold mb-2">
                        <Banknote />
                        Chuyển khoản ngân hàng
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">Quét mã QR hoặc chuyển khoản thủ công để thanh toán tiền đặt cọc.</p>
                    <div className="flex flex-col sm:flex-row gap-6 bg-white dark:bg-gray-900/50 p-4 rounded-md">
                        <div className="flex-shrink-0">
                            <Image src="https://picsum.photos/seed/qr/200/200" alt="QR Code" width={160} height={160} className="rounded-md mx-auto" />
                        </div>
                        <div className="space-y-2 text-sm">
                            <p>Ngân hàng: <span className="font-semibold">Vietcombank</span></p>
                            <p>Chủ tài khoản: <span className="font-semibold">CÔNG TY TNHH KAISHI VIỆT NHẬT</span></p>
                            <p>Số tài khoản: <span className="font-semibold">1234567890</span></p>
                            <p>Số tiền: <span className="font-semibold text-red-600">{new Intl.NumberFormat('vi-VN').format(depositAmount)} VNĐ</span></p>
                            <p>Nội dung: <span className="font-semibold">Dat coc xe {selectedModel.name} - {customerInfo.phone}</span></p>
                        </div>
                    </div>
                </div>
            </Label>
            
            <Label htmlFor="card" className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
                 <RadioGroupItem value="card" id="card" disabled />
                 <div className="flex items-center gap-3 font-semibold text-gray-400">
                    <CreditCard />
                    Thẻ ATM/Visa/Mastercard (Sắp ra mắt)
                </div>
            </Label>
        </RadioGroup>

        <div className="mt-auto flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
            <Button variant="ghost" onClick={onBack} type="button">
                <ArrowLeft className="mr-2" /> Quay lại
            </Button>
            <Button size="lg" className="w-full sm:w-auto text-base h-12">
            XÁC NHẬN ĐẶT CỌC
            </Button>
        </div>

      </div>

    </div>
  );
}
