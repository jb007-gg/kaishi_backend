'use client';

import Image from 'next/image';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Banknote, CreditCard } from 'lucide-react';

interface Step3Props {
  selectedModel: Scooter;
  selectedColor: { name: string; hex: string };
  customerInfo: any;
  onBack: () => void;
}

export function Step3_Payment({
  selectedModel,
  selectedColor,
  customerInfo,
  onBack,
}: Step3Props) {

  const depositAmount = 2000000;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow space-y-6">
        
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Thông tin khách hàng</CardTitle>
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
                  <p className="text-muted-foreground">Showroom nhận xe</p>
                  <p className="font-semibold text-right">{customerInfo.showroom === 'showroom1' ? 'Showroom Kaishi Long Biên' : 'Showroom Kaishi Hà Đông'}</p>
              </div>
          </CardContent>
        </Card>

        <div>
            <h3 className="mb-4 font-semibold">Phương thức thanh toán</h3>
            <RadioGroup defaultValue="bank-transfer" className="space-y-4">
                <Label htmlFor="bank-transfer" className="flex items-start gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
                    <RadioGroupItem value="bank-transfer" id="bank-transfer" className="mt-1" />
                    <div className="flex-grow">
                        <div className="flex items-center gap-3 font-semibold mb-2">
                            <Banknote />
                            Chuyển khoản ngân hàng
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">Quét mã QR hoặc chuyển khoản thủ công để thanh toán tiền đặt cọc.</p>
                        <div className="flex flex-col sm:flex-row gap-4 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-md">
                            <div className="flex-shrink-0">
                                <Image src="https://picsum.photos/seed/qr/200/200" alt="QR Code" width={120} height={120} className="rounded-md mx-auto" />
                            </div>
                            <div className="space-y-1.5 text-xs">
                                <p>Ngân hàng: <span className="font-semibold">Vietcombank</span></p>
                                <p>Chủ tài khoản: <span className="font-semibold">CÔNG TY TNHH KAISHI VIỆT NHẬT</span></p>
                                <p>Số tài khoản: <span className="font-semibold">1234567890</span></p>
                                <p>Số tiền: <span className="font-semibold text-red-600">{new Intl.NumberFormat('vi-VN').format(depositAmount)} VNĐ</span></p>
                                <p>Nội dung: <span className="font-semibold">Dat coc xe {selectedModel.name} - {customerInfo.phone}</span></p>
                            </div>
                        </div>
                    </div>
                </Label>
                
                <Label htmlFor="card" className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 has-[:checked]:bg-primary/5 has-[:checked]:border-primary text-gray-400">
                    <RadioGroupItem value="card" id="card" disabled />
                    <div className="flex items-center gap-3 font-semibold">
                        <CreditCard />
                        Thẻ ATM/Visa/Mastercard (Sắp ra mắt)
                    </div>
                </Label>
            </RadioGroup>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t">
         <div className="flex justify-between items-center mb-4">
            <p className="font-semibold">Số tiền cọc</p>
            <p className="font-bold text-xl text-primary">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(depositAmount)}</p>
         </div>
        <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
            <Button variant="ghost" onClick={onBack} type="button">
                <ArrowLeft className="mr-2 h-4 w-4" /> Quay lại
            </Button>
            <Button size="lg" className="w-full sm:w-auto text-base h-12">
            XÁC NHẬN ĐẶT CỌC
            </Button>
        </div>
      </div>
    </div>
  );
}
