
'use client';

import { FileText, KeyRound, RadioTower, Nfc, PlayCircle, Power, PowerOff, ParkingSquare, Car, BatteryCharging, CheckSquare, AlertTriangle, Bike, PauseCircle, Bolt, Users, Expand } from 'lucide-react';
import Image from 'next/image';

const Section = ({ title, icon: Icon, children, id }: { title: string, icon: React.ElementType, children: React.ReactNode, id: string }) => (
    <div id={id} className="mb-12">
        <h2 className="flex items-center gap-3 text-2xl font-bold mb-6 border-b pb-3">
            <Icon className="h-7 w-7 text-primary" />
            {title}
        </h2>
        <div className="prose prose-lg dark:prose-invert max-w-none">
            {children}
        </div>
    </div>
);

const SubSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
        {children}
    </div>
);

const StartupStepCard = ({ icon: Icon, title, imageUrl, children }: { icon: React.ElementType, title: string, imageUrl: string, children: React.ReactNode }) => (
    <div className="bg-white dark:bg-gray-800/50 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700/50 h-full">
        <h3 className="flex items-center gap-2 font-bold text-base mb-4 text-primary">
            <Icon className="h-5 w-5" />
            {title}
        </h3>
        <div className="relative aspect-video w-full rounded-md overflow-hidden mb-4 bg-muted">
             <Image 
                src={imageUrl}
                alt={title}
                fill
                className="object-contain"
            />
        </div>
        <div className="text-sm prose prose-sm dark:prose-invert max-w-none">
            {children}
        </div>
    </div>
);


const OperationGuideItem = ({ icon: Icon, colorClass, text }: { icon: React.ElementType, colorClass: string, text: string }) => (
    <li className="flex items-start gap-3">
        <Icon className={`h-5 w-5 mt-1 flex-shrink-0 ${colorClass}`} />
        <p className="text-muted-foreground">{text}</p>
    </li>
);

const ChargingStepCard = ({ number, title, description }: { number: number, title: string, description: string }) => (
    <div className="bg-white dark:bg-gray-800/50 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700/50 text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-primary font-bold text-lg mb-4">
            {number}
        </div>
        <h4 className="font-bold text-gray-800 dark:text-gray-200">{title}</h4>
        <p className="text-xs text-muted-foreground mt-2">{description}</p>
    </div>
);

const ChargerInfoCard = ({ title, models, imageUrl }: { title: string, models: string, imageUrl: string }) => (
  <div className="text-center">
    <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg overflow-hidden shadow-sm aspect-square relative">
      <Image 
        src={imageUrl}
        alt={title}
        fill
        className="object-contain p-4"
        data-ai-hint="scooter charger"
      />
    </div>
    <h4 className="mt-4 font-bold text-gray-800 dark:text-gray-200">{title}</h4>
    <p className="text-sm text-muted-foreground mt-1">{models}</p>
  </div>
);

const chargerTypes = [
  {
    title: 'SẠC 60V - 20AH',
    models: 'FushikaS1, GOGO S, DARUMA, KS450 S, GOGOLOKS 1',
    imageUrl: '/images/hdsd/Picture7.jpg',
  },
  {
    title: 'SẠC 48V - 12AH',
    models: 'K1, B133',
    imageUrl: '/images/hdsd/Picture8.jpg',
  },
  {
    title: 'SẠC 48V - 20AH',
    models: 'S2, K1, XMAN II',
    imageUrl: '/images/hdsd/Picture9.jpg',
  },
];


export default function UserManualsPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold">
            Hướng dẫn sử dụng
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Tìm hiểu cách vận hành và bảo quản xe máy điện Kaishi để đảm bảo an toàn và hiệu suất tối ưu.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
            <div id="startup" className="mb-20">
                <div className="text-center mb-12">
                    <div className="inline-block p-4 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-4">
                        <Power className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold">Khởi Động Xe</h2>
                    <p className="mt-2 text-muted-foreground">Các bước để khởi động xe an toàn và đúng cách.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StartupStepCard icon={KeyRound} title="Khoá nguồn" imageUrl="/images/hdsd/khoa-nguon.jpg">
                        <ul>
                            <li><strong>Khóa nguồn:</strong> Tắt/mở nguồn điện, xoay sang phải để bật, ngược lại để tắt.</li>
                        </ul>
                    </StartupStepCard>
                    <StartupStepCard icon={KeyRound} title="Khoá cốp và Khoá cổ" imageUrl="/images/hdsd/khoa-co.jpg">
                         <ul>
                            <li><strong>Khóa điện mở cốp:</strong> Xoay sang trái để mở cốp.</li>
                            <li><strong>Khóa cổ:</strong> Ấn và xoay ngược chiều kim đồng hồ.</li>
                        </ul>
                    </StartupStepCard>
                    <StartupStepCard icon={KeyRound} title="Khóa yên" imageUrl="/images/hdsd/khoa-yen.jpg">
                        <ul>
                            <li>Có chức năng đóng/mở yên xe.</li>
                        </ul>
                    </StartupStepCard>
                    <StartupStepCard icon={Expand} title="Bộ khóa điều khiển điện tử" imageUrl="/images/hdsd/khoa-dien-tu.jpg">
                        <ul>
                            <li>Sử dụng để điều khiển xe từ xa.</li>
                        </ul>
                    </StartupStepCard>
                    <StartupStepCard icon={Nfc} title="Khởi động bằng thẻ từ NFC" imageUrl="/images/hdsd/the-tu-nfc.jpg">
                        <ul>
                            <li>Chạm thẻ từ vào điểm nhận tín hiệu để bật/tắt nguồn xe. Lật lại thẻ để tắt.</li>
                        </ul>
                    </StartupStepCard>
                    <StartupStepCard icon={Users} title="Tư thế & Thao tác" imageUrl="/images/hdsd/tu-the.jpg">
                        <ul>
                            <li>Ngồi thoải mái, 2 chân chạm đất. Mở nguồn điện, khi đồng hồ sáng, từ từ vặn tay ga để di chuyển.</li>
                        </ul>
                    </StartupStepCard>
                </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-8 my-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="flex items-center gap-3 text-xl font-bold mb-4">
                            <PlayCircle className="h-6 w-6 text-green-500" />
                            Vận Hành Xe
                        </h3>
                        <ul className="space-y-4">
                           <OperationGuideItem icon={CheckSquare} colorClass="text-green-500" text="Khi mới khởi động, hãy tăng tốc từ từ, không vặn hết ga ngay để bảo vệ linh kiện và tiết kiệm điện." />
                           <OperationGuideItem icon={CheckSquare} colorClass="text-green-500" text="Hạn chế phanh gấp và tăng tốc đột ngột trong quá trình di chuyển để tối ưu hóa lượng điện tiêu thụ." />
                           <OperationGuideItem icon={CheckSquare} colorClass="text-green-500" text="Không chở quá tải trọng cho phép của nhà sản xuất để đảm bảo an toàn và độ bền cho xe." />
                           <OperationGuideItem icon={CheckSquare} colorClass="text-green-500" text="Sử dụng đèn, còi báo hiệu đầy đủ khi tham gia giao thông để đảm bảo an toàn cho bản thân và người khác." />
                        </ul>
                    </div>
                     <div>
                        <h3 className="flex items-center gap-3 text-xl font-bold mb-4">
                            <PauseCircle className="h-6 w-6 text-red-500" />
                            Dừng Xe An Toàn
                        </h3>
                        <ul className="space-y-4">
                           <OperationGuideItem icon={CheckSquare} colorClass="text-red-500" text="Khi dừng xe hoặc xuống dắt bộ, hãy tắt công tắc nguồn để tránh vô ý vặn tay ga gây nguy hiểm." />
                           <OperationGuideItem icon={CheckSquare} colorClass="text-red-500" text="Luôn khóa cổ xe khi đỗ để đảm bảo an toàn, phòng chống mất cắp." />
                        </ul>
                    </div>
                </div>
            </div>

             <Section title="GIỮ GÌN XE HÀNG NGÀY" icon={CheckSquare} id="daily-care">
                <ol className="list-decimal pl-6 space-y-3">
                    <li>Kiểm tra các bộ phận chuyển động của xe có bị kẹt không.</li>
                    <li>Trong quá trình sử dụng xe nên cố gắng ít thắng (phanh) xe và ít khởi động xe để tiết kiệm điện.</li>
                    <li>Không nên chạy xe quá tải trọng cho phép của nhà sản xuất.</li>
                </ol>
            </Section>

            <div className="my-16">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Hướng Dẫn Sạc Điện An Toàn</h2>
                    <p className="mt-2 text-muted-foreground">Thực hiện đúng cách để bảo vệ ắc quy và phòng chống rủi ro.</p>
                </div>
                <div className="relative w-full max-w-lg mx-auto rounded-xl overflow-hidden shadow-lg mb-10">
                    <div className="relative aspect-[4/3]">
                        <Image src="/images/hdsd/Picture6.jpg" layout="fill" objectFit="cover" alt="Charging scooter" data-ai-hint="scooter charging" />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                    <ChargingStepCard 
                        number={1} 
                        title="Kiểm tra bộ sạc" 
                        description="Đảm bảo bộ sạc không bị hư hỏng, nứt vỡ. Bắt đầu sạc khi pin còn khoảng 20%." 
                    />
                    <ChargingStepCard 
                        number={2} 
                        title="Cắm sạc đúng cách" 
                        description="Cắm đầu sạc vào xe trước, sau đó mới cắm phích cắm vào ổ điện." 
                    />
                    <ChargingStepCard 
                        number={3} 
                        title="Sử dụng đúng loại sạc" 
                        description="Luôn dùng bộ sạc chính hãng đi kèm theo xe do nhà sản xuất cung cấp." 
                    />
                    <ChargingStepCard 
                        number={4} 
                        title="Nơi sạc an toàn" 
                        description="Sạc ở nơi khô ráo, thoáng mát, tránh xa tầm tay trẻ em và các vật liệu dễ cháy." 
                    />
                </div>
            </div>

            <Section title="LƯU Ý KHI NẠP ĐIỆN" icon={BatteryCharging} id="charging-notes">
                <div className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                    <h3 className="flex items-center gap-3 text-xl font-bold mb-6">
                        <Bolt className="h-6 w-6 text-yellow-500" />
                        Chọn Sạc Đúng Theo Dòng Xe
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {chargerTypes.map((charger) => (
                            <ChargerInfoCard key={charger.title} {...charger} />
                        ))}
                    </div>
                </div>

                 <SubSection title="LƯU Ý QUAN TRỌNG">
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Trong khi nạp điện, cần đặt các bộ phận nạp điện ở nơi an toàn, tránh xa tầm tay trẻ em.</li>
                        <li>Chỉ sử dụng bộ phận nạp điện đi kèm có cùng công suất với loại xe mà bạn đang sử dụng, tương thích với dung lượng của ắc quy trên xe bạn đang dùng.</li>
                        <li>Trong quá trình sử dụng và di chuyển bạn cần để tựa bộ phận nạp điện vào 1 điểm tựa vững chắc, thăng bằng để tránh rơi vỡ hay va chạm móp méo dẫn đến hư hỏng.</li>
                        <li>Tuyệt đối tránh không cho nước hay bất kỳ dung dịch nào thấm vào trong bộ phận nạp điện. Trong khi nạp điện, tuyệt đối không được bao bọc bộ phận nạp điện bằng bất cứ vật gì.</li>
                        <li>Cần để bộ phận nạp điện ở nới khô ráo, thoáng mát.</li>
                        <li>Trong khi nạp điện, nếu phát hiện bộ phận nạp điện có nhiệt độ quá cao hay có mùi lạ thì dừng ngay việc nạp điện & gửi bộ phận nạp điện đến đại lý bảo hành.</li>
                    </ul>
                </SubSection>
            </Section>

            <Section title="CÁCH ĐIỀU KHIỂN XE ĐẠP ĐIỆN" icon={Bike} id="e-bike-control">
                 <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Bánh xe:</strong> Đã được bơm hơi đủ chưa?</li>
                    <li><strong>Ốc vít:</strong> Đã được siết chặt chưa, có an toàn trên quãng đường bạn di chuyển không?</li>
                    <li><strong>Lượng điện:</strong> Đã nạp đủ cho quãng đường di chuyển của bạn.</li>
                    <li><strong>Hệ thống phanh (thắng):</strong> Đã được điều chỉnh thích hợp hay chưa, có an toàn trên quãng đường bạn di chuyển không?</li>
                    <li><strong>Yên & tay lái:</strong> Đã phù hợp với vóc dáng của bạn chưa, hãy điều chỉnh mức độ cao thấp sao cho phù hợp để tránh căng thẳng khi di chuyển trên quãng đường dài.</li>
                    <li>Khi kiểm tra nếu phát hiện có điều gì bất thường thì liên hệ ngay với nhà cung cấp hoặc nơi bán xe.</li>
                </ul>
            </Section>

             <Section title="KIỂM TRA VÀ BẢO TRÌ XE" icon={CheckSquare} id="maintenance">
                 <ul className="list-disc pl-6 space-y-2">
                    <li>Lau chùi và bảo trì xe thường xuyên.</li>
                    <li><strong>Dây thắng, phanh xe:</strong> Mỗi tháng tra dầu 1 lần.</li>
                    <li><strong>Trục trước, trục giữa:</strong> Định kỳ 6 tháng thay mỡ bôi trơn 1 lần.</li>
                    <li><strong>Dây xích:</strong> Định kỳ 1 tháng bôi dầu 1 lần.</li>
                </ul>
            </Section>

             <Section title="CHÚ Ý AN TOÀN KHI SỬ DỤNG XE ĐẠP ĐIỆN" icon={AlertTriangle} id="safety-notes">
                 <ol className="list-decimal pl-6 space-y-3">
                    <li>Không tự ý tháo động cơ xe.</li>
                    <li>Không ngâm các linh kiện gắn với động cơ và ắc quy vào nước.</li>
                    <li>Không chạy xe khi vỏ (bao) cách điện bị rách.</li>
                    <li>Khi dừng xe hoặc không sử dụng xe thì nên khóa điện.</li>
                    <li>Không tự ý tháo hay sửa chữa ắc quy.</li>
                    <li>Không thọc tay và ổ cắm điện.</li>
                    <li>Sạc điện ở những nơi tránh xa tầm tay trẻ em.</li>
                    <li>Sử dụng ổ cắm điện chuyên dụng với nguồn điện 180 - 240V.</li>
                    <li>Không để nước rơi vào ắc quy.</li>
                    <li>Không sạc ở những nơi có độ ẩm cao.</li>
                </ol>
            </Section>
        </div>
      </div>
    </div>
  );
}

    