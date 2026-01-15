
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { FileText, XCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

const PolicySection = ({
  icon: Icon,
  title,
  children,
  iconColorClass = 'text-primary'
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  iconColorClass?: string;
}) => (
  <div className="p-6 md:p-8 bg-background rounded-lg shadow-md">
    <h2 className={`text-xl font-bold flex items-center gap-3 mb-6 border-b pb-4`}>
      <Icon className={`h-6 w-6 ${iconColorClass}`} />
      {title}
    </h2>
    <div className="pt-4 text-base">{children}</div>
  </div>
);

const NoteItem = ({ number, children }: { number: number, children: React.ReactNode }) => (
    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/30 rounded-lg p-4 flex items-start gap-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
            {number}
        </div>
        <p className="text-sm text-green-800 dark:text-green-200 mt-1">{children}</p>
    </div>
);

const ExceptionItem = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 text-red-900 dark:text-red-200 p-4 rounded-r-md text-sm">
    {children}
  </div>
);


const warrantyItems = [
    { stt: 1, category: "KHUNG XE", duration: "36 tháng", details: "Các lỗi hở, đứt mối hàn tại vị trí chịu lực quan trọng trên khung xe được thay mới trong 12 tháng từ ngày mua xe. Lỗi do sử dụng, bảo quản không được bảo hành." },
    { stt: 2, category: "ĐỘNG CƠ ĐIỆN", duration: "12 tháng", details: "Hư hỏng do tự ý tháo lắp, bị va đập, nứt vỡ, trờn ren, gỉ sét không thuộc phạm vi bảo hành, trừ những lỗi được KAISHI đánh giá là lỗi kĩ thuật sản xuất, lắp ráp." },
    { stt: 3, category: "BỘ ĐIỀU KHIỂN. BỘ NẠP PIN ACQUY. BỘ ĐỔI NGUỒN.", duration: "12 tháng", details: "Hư hỏng do tự ý tháo dỡ, bị nước vào, va đập, bảo quản, đấu nối sai, sai điện áp, đứt dây, sử dụng cho loại xe khác, không thuộc phạm vi sửa chữa bảo hành." },
    { stt: 4, category: "ĐÈN PHA + ĐỒNG HỒ", duration: "6 tháng", details: "Gây vỡ, vỏ ngoài không hoàn chỉnh. Lỗi tự ý tháo lắp, bị ẩm mốc, biến dạng không thuộc phạm vi bảo hành." },
    { stt: 5, category: "PIN/ AC QUY", duration: "12 tháng", details: "Sử dụng loại nạp khác. Sai điện áp. Acquy phồng không thuộc phạm vi bảo hành. Dùng bộ nạp điện cho pin dẫn tới phồng, hỏng không được bảo hành." },
    { stt: 6, category: "VÀNH NHÔM", duration: "12 tháng", details: "Các khiếm khuyết khi gia công có thể gây ảnh hưởng vận hành xe gây mất an toàn thuộc phạm vi bảo hành. Đâm đổ va quệt trong quá trình sử dụng, bảo quản không đúng cách không thuộc phạm vi bảo hành." },
    { stt: 8, category: "TAY GA. CỤM CÔNG TẮC. LINH KIỆN KHÁC.", duration: "6 tháng", details: "Trường hợp bong gỉ, bong lớp mạ do hóa chất, va quệt, bảo quản không đúng, không thuộc phạm vi bảo hành." },
    { stt: 9, category: "CỤM PHANH DẦU", duration: "6 tháng", details: "Bị đứt gãy dây dẫn dầu, gỉ sét các piyon do rây hóa chất hay tác động môi trường nơi sinh sống, không thuộc phạm vi bảo hành." },
    { stt: 10, category: "GIẢM SÓC TRƯỚC + SAU", duration: "12 tháng", details: "Không bảo hành lỗi do va quệt, đâm đổ, quá tải quy định, dây hóa chất, gỉ sét so chăm sóc bảo quản." },
    { stt: 11, category: "BỘ KHÓA", duration: "6 tháng", details: "Tất cả các bộ khóa phải đầy đủ, đồng bộ, không bị vam khóa, hay tự ý sửa chữa. Nếu không sẽ không được bảo hành." },
];

export default function WarrantyPolicyPage() {
  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            Chính sách Bảo hành
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Cảm ơn quý khách hàng đã đặt niềm tin và lựa chọn sản phẩm xe điện của KAISHI VIỆT NHẬT. Để an toàn trong quá trình sử dụng, và đảm bảo các quyền lợi được chăm sóc bảo hành xe, giúp chiếc xe của Quý khách luôn vận hành ổn định, lâu bền nhất, Quý khách vui lòng đọc kỹ nội dung Sổ Bảo Hành & Hướng Dẫn Sử Dụng trước khi vận hành.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
            <PolicySection icon={ShieldCheck} title="I. CHÍNH SÁCH BẢO HÀNH">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]">STT</TableHead>
                            <TableHead>HẠNG MỤC</TableHead>
                            <TableHead className="w-[150px]">THỜI GIAN</TableHead>
                            <TableHead>CHI TIẾT</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {warrantyItems.map(item => (
                            <TableRow key={item.stt}>
                                <TableCell>{item.stt}</TableCell>
                                <TableCell className="font-medium">{item.category}</TableCell>
                                <TableCell>{item.duration}</TableCell>
                                <TableCell className="text-xs">{item.details}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                 <p className="text-xs text-muted-foreground mt-4 italic">
                    “Lỗi kỹ thuật”: là các lỗi xảy ra do chất lượng gia công, lắp ráp hay chất lượng các linh kiện cấu thành.
                </p>
            </PolicySection>

            <PolicySection icon={FileText} title="II. Những Điều Cần Lưu Ý">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    <NoteItem number={1}>
                        Đọc kỹ hướng dẫn sử dụng và tuân thủ quy định về việc sửa chữa, bảo dưỡng, bảo hành, đồng thời bảo quản và lưu giữ sổ bảo hành trong suốt thời gian xe còn bảo hành.
                    </NoteItem>
                    <NoteItem number={2}>
                        Trường hợp bị mất hoặc hư hỏng Sổ Bảo Hành, cần liên hệ với đại lý bán xe KAISHI để được hướng dẫn và xem xét cấp lại.
                    </NoteItem>
                    <NoteItem number={3}>
                        Khách hàng kiểm tra cả hình thức bên ngoài, cũng như sự hoạt động bình thường của các bộ phận, linh kiện phụ tùng trên xe ngay tại cửa hàng hoặc khi nhận xe , theo danh mục kiểm tra trên Sổ Bảo Hành.
                    </NoteItem>
                     <NoteItem number={4}>
                        Khách hàng có quyền yêu cầu nhân viên bán hàng hướng dẫn cụ thể cách sử dụng, bảo dưỡng, bảo quản đúng cách và phù hợp, cũng như yêu cầu cung cấp Sổ Bảo Hành và Hướng Dẫn Sử Dụng sản phẩm đạt chuẩn trước khi nhận và vận hành xe.
                    </NoteItem>
                     <div className="md:col-span-2">
                        <NoteItem number={5}>
                            Để giúp KAISHI VIỆT NHẬT đảm bảo các quyền lợi về Bảo dưỡng - Bảo hành cho chiếc xe của quý khách, nếu không nhận được thông báo có nội dung trên, quý khách hàng vui lòng liên hệ với Đại lý bán xe, yêu cầu Đại lý làm ngay các thủ tục đăng ký bảo hành cho xe của mình.
                        </NoteItem>
                    </div>
                </div>
            </PolicySection>

             <PolicySection icon={AlertTriangle} title="III. Các trường hợp không được bảo hành" iconColorClass="text-red-500">
                <div className="space-y-6">
                    <div className="space-y-4">
                        <ExceptionItem>Không có Sổ Bảo Hành đúng quy định, số khung, số động cơ, mã số linh kiện không hợp lệ (tem, Sổ Bảo Hành bị tẩy xóa, linh kiện có dấu hiệu bị tháo dỡ, sửa chữa không do thợ kỹ thuật của KAISHI VIỆT NHẬT thực hiện).</ExceptionItem>
                        <ExceptionItem>Hư hỏng do tự tháo lắp, thay đổi thiết kế kỹ thuật xe không thông qua tư vấn của thợ kỹ thuật KAISHI VIỆT NHẬT. Sử dụng những linh kiện không đạt tiêu chuẩn kỹ thuật của KAISHI VIỆT NHẬT.</ExceptionItem>
                        <ExceptionItem>Hư hỏng do tai nạn, vận hành trong điều kiện thời tiết khắc nghiệt đặc biệt bởi ngập úng, mưa bão, thủy triều nhưng không kịp thời mang xe đi sửa chữa, bảo dưỡng dẫn đên những hư hỏng nghiêm trọng hơn.</ExceptionItem>
                        <ExceptionItem>Các phụ tùng, linh kiện hao mòn tự nhiên: Cầu chì, hộp cầu chì, bóng đèn, má phanh, dây phanh, bàn đạp, lốp, đai ốc, còi và công tắc còi, dây điện, phích cắm, sơn mạ và vỏ nhựa.</ExceptionItem>
                    </div>
                    
                    <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-lg text-sm">
                        <h4 className="font-bold mb-2">1. Động Cơ:</h4>
                        <p className="mb-2">Nước vào Động cơ do sử dụng, bảo quản trong các điều kiện không bình thường như:</p>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            <li>Vận hành xe trong tình trạng ngập úng, bão lụt, nước thủy triều... nhưng không mang xe đi kiểm tra, bảo dưỡng kịp thời dẫn tới các hư hỏng.</li>
                            <li>Không kiểm tra, thay thế phớt động cơ xe định kỳ hàng năm.</li>
                            <li>Rửa xe không đúng cách dẫn tới nước lọt vào động cơ (áp suất nước từ máy rửa xe rất cao, nước có thể thẩm thấu qua các gioăng, phớt bảo vệ cụm động cơ, bộ điều khiển (IC), cụm đồng hồ, bộ đổi nguồn...dẫn làm hỏng linh kiện điện tử bên trong các phụ tùng.</li>
                            <li>Có các dấu hiệu bị va đập, tự ý can thiệp không do thợ kỹ thuật của KAISHI VIỆT NHẬT thực hiện.</li>
                            <li>
                                Các trường hợp đứt dây nguồn động cơ do có các tác động từ bên ngoài:
                                <ul className="list-disc list-inside pl-6 mt-1">
                                    <li>Cháy dây, om dây động cơ</li>
                                    <li>Do hư hỏng bộ cảm biến bên trong động cơ bởi lọt nước, hơi ẩm lâu ngày (đã có dấu hiệu gỉ sét)</li>
                                    <li>Không được kiểm tra, thay thế phớt động cơ theo thời gian hướng dẫn và quy định.</li>
                                </ul>
                            </li>
                        </ul>

                        <h4 className="font-bold mt-4 mb-2">2. Bộ IC – ECU:</h4>
                        <p className="text-muted-foreground">Bị ngập nước, tự ý tháo dỡ, sửa chữa, cắt nối dây, không còn thời gian bảo hành, không có tem bảo hành, sử dụng sai nguồn điện, không có mã linh kiện theo quy định.</p>

                        <h4 className="font-bold mt-4 mb-2">3. Bộ nạp điện - sạc:</h4>
                        <p className="text-muted-foreground">Bị va đập, nước vào, móp méo, sai điện áp, sử dụng không đúng mục đích, chập cháy do nguồn điện, không còn đủ các điều kiện bảo hành khác.</p>
                    </div>

                    <div className="bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-500 p-4 rounded-r-lg flex items-start gap-4">
                        <AlertTriangle className="h-6 w-6 text-blue-500 mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold text-blue-800 dark:text-blue-300">Lưu ý quan trọng</h4>
                            <p className="text-sm mt-2 text-blue-700 dark:text-blue-200">
                                Khi sử dụng xe trong điều kiện mưa ẩm nhiều ngày, hay đi qua khu vực úng ngập, nước thủy triều… Khách hàng cần đưa ngay xe Đại Lý của KAISHI VIỆT NHẬT để kiểm tra, bảo dưỡng lại toàn bộ xe, tránh để lâu dẫn tới những hỏng hóc nặng hơn và xe có thể bị từ chối bảo hành.
                            </p>
                        </div>
                    </div>
                </div>
            </PolicySection>

        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
            <p>Để biết thêm chi tiết, vui lòng liên hệ đại lý Kaishi gần nhất hoặc gọi hotline <a href="tel:0964994991" className="text-primary font-semibold">0964.994.991</a>.</p>
             <p className="mt-2">Thời gian bảo hành tính từ ngày khách hàng mua xe và được đăng ký bảo hành thành công trong hệ thống quản lý bảo hành của Công Ty KAISHI VIỆT NHẬT.</p>
        </div>
      </div>
    </div>
  );
}

    