
'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle, Factory, Lightbulb, Users } from 'lucide-react';
import React, { useRef } from 'react';

const StatCard = ({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    viewport={{ once: true }}
    className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-lg text-center"
  >
    <p className="text-5xl font-bold text-primary">{value}</p>
    <p className="mt-2 text-muted-foreground">{label}</p>
  </motion.div>
);

const Milestone = ({
  year,
  description,
  isLeft,
}: {
  year: string;
  description: string;
  isLeft: boolean;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [isLeft ? -100 : 100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={ref}
      className={`relative flex items-center w-full my-8 ${
        isLeft ? 'justify-start' : 'justify-end'
      }`}
    >
      <motion.div
        style={{ scale }}
        className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-background z-10"
      />
      <motion.div
        style={{ x, opacity }}
        className={`w-[calc(50%-2rem)] p-6 bg-background rounded-lg shadow-md ${
          isLeft ? 'mr-auto' : 'ml-auto'
        }`}
      >
        <p className="font-bold text-primary text-xl mb-2">{year}</p>
        <p className="text-muted-foreground">{description}</p>
      </motion.div>
    </div>
  );
};

export default function AboutPage() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end center'],
  });

  return (
    <div className="bg-background text-foreground">
      {/* 1. Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[60vh] flex items-center justify-center text-center text-white"
      >
        <Image
          src="https://picsum.photos/seed/future-city/1920/1080"
          alt="Futuristic City"
          fill
          className="object-cover"
          priority
          data-ai-hint="futuristic city"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30" />
        <div className="relative z-10 p-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            KHỞI NGUỒN TƯƠNG LAI XANH
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 text-lg md:text-xl max-w-3xl mx-auto"
          >
            Hành trình mang công nghệ Nhật Bản đến với người Việt.
          </motion.p>
        </div>
      </motion.section>

      {/* Intro Video Section */}
      <section className="py-16 md:py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="aspect-video relative rounded-lg shadow-2xl overflow-hidden">
                <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/logYLcsfWs0" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full"
                ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Câu chuyện về Kaishi Việt Nhật
            </h2>
            <p className="text-muted-foreground mb-4">
              Kaishi Việt Nhật ra đời từ khát vọng mang đến một giải pháp di
              chuyển bền vững, thay thế dần xe máy xăng bằng những sản phẩm xe
              máy điện chất lượng cao, an toàn và thân thiện với môi trường.
            </p>
            <p className="text-muted-foreground">
              Chúng tôi tin rằng tương lai của giao thông nằm ở năng lượng
              sạch. Với sự kết hợp giữa{' '}
              <span className="font-bold text-primary">
                "Tinh hoa Nhật Bản - Bàn tay Việt"
              </span>
              , mỗi chiếc xe Kaishi không chỉ là một phương tiện, mà còn là một
              cam kết cho một Việt Nam xanh hơn.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="aspect-video rounded-lg overflow-hidden shadow-lg"
          >
            <Image
              src="https://picsum.photos/seed/team-meeting/800/600"
              alt="Kaishi Team"
              width={800}
              height={600}
              className="w-full h-full object-cover"
              data-ai-hint="team meeting"
            />
          </motion.div>
        </div>
      </section>

      {/* 3. History Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-16">
            Lịch sử hình thành
          </h2>
          <div ref={timelineRef} className="relative">
            <motion.div
              style={{ scaleY: scrollYProgress }}
              className="absolute left-1/2 -translate-x-1/2 top-0 w-1 h-full bg-gray-200 dark:bg-gray-700 origin-top"
            />
            <Milestone
              year="2015"
              description="Công ty TNHH Kaishi Việt Nhật được thành lập, với sự hợp tác giữa các nhà đầu tư và kỹ sư Việt Nam và Nhật Bản. Đây là một doanh nghiệp tiên phong trong lĩnh vực sản xuất xe máy điện tại Việt Nam."
              isLeft={true}
            />
            <Milestone
              year="2016"
              description="Công ty chính thức ra mắt mẫu xe máy điện Kaishi đầu tiên. Sản phẩm này được đánh giá cao về thiết kế hiện đại, công nghệ tiên tiến và hiệu suất vận hành ấn tượng."
              isLeft={false}
            />
            <Milestone
              year="2017"
              description="Dòng xe máy điện Kaishi được công nhận là sản phẩm thông minh, thân thiện với môi trường và đạt nhiều giải thưởng về sáng tạo và công nghệ."
              isLeft={true}
            />
            <Milestone
              year="2018"
              description="Công ty mở rộng sản xuất và phân phối Kaishi ra thị trường toàn quốc, nhận được sự ủng hộ và tin tưởng từ người tiêu dùng trên cả nước."
              isLeft={false}
            />
             <Milestone
              year="2021"
              description="Kaishi trở thành một trong những dòng xe máy điện có thị phần tốt tại Việt Nam, khẳng định vị thế của công ty trong ngành công nghiệp xe máy điện."
              isLeft={true}
            />
             <Milestone
              year="2025"
              description="Mục tiêu vươn mình ra thị trường khu vực Đông Nam Á và một số nước như Ấn Độ, Cu Ba."
              isLeft={false}
            />
             <Milestone
              year="2028"
              description="Trở thành một trong những thương hiệu xe máy điện uy tín hàng đầu, được người tiêu dùng quốc tế tin tưởng và ủng hộ."
              isLeft={true}
            />
          </div>
        </div>
      </section>

      {/* 4. The Factory */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            TỔ HỢP SẢN XUẤT HIỆN ĐẠI
          </h2>
          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12">
            Nhà máy Kaishi tại Bắc Giang được trang bị dây chuyền lắp ráp tiên
            tiến và quy trình kiểm soát chất lượng (QC) theo tiêu chuẩn Nhật
            Bản, đảm bảo mỗi sản phẩm xuất xưởng đều đạt độ hoàn thiện cao
            nhất.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <StatCard value="20.000 m²" label="Diện tích nhà máy" index={0} />
            <StatCard value="100.000+" label="Xe xuất xưởng/năm" index={1} />
            <StatCard value="95%" label="Tỷ lệ tự động hóa" index={2} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0 }}
              viewport={{ once: true }}
              className="col-span-2 row-span-2 rounded-lg overflow-hidden shadow-lg"
            >
              <Image
                src="/images/factory.jpg"
                alt="Kaishi Factory Exterior"
                width={1200}
                height={900}
                className="w-full h-full object-cover"
                data-ai-hint="factory exterior"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="aspect-square rounded-lg overflow-hidden shadow-lg"
            >
              <Image
                src="https://picsum.photos/seed/assembly-line/600/600"
                alt="Assembly Line"
                width={600}
                height={600}
                className="w-full h-full object-cover"
                data-ai-hint="assembly line"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="aspect-square rounded-lg overflow-hidden shadow-lg"
            >
              <Image
                src="https://picsum.photos/seed/robotic-arm/600/600"
                alt="Robotic Arm"
                width={600}
                height={600}
                className="w-full h-full object-cover"
                data-ai-hint="robotic arm"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="col-span-2 aspect-video md:aspect-auto rounded-lg overflow-hidden shadow-lg"
            >
              <Image
                src="https://picsum.photos/seed/engineers/1200/600"
                alt="Engineers Inspecting Bikes"
                width={1200}
                height={600}
                className="w-full h-full object-cover"
                data-ai-hint="engineers checking"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Core Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Giá Trị Cốt Lõi
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0 }}
                viewport={{ once: true }}
            >
              <div className="bg-background p-8 rounded-lg shadow-md h-full">
                <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Chất lượng</h3>
                <p className="text-muted-foreground">
                  Cam kết mang đến sản phẩm đạt tiêu chuẩn chất lượng Nhật Bản,
                  bền bỉ và an toàn tuyệt đối.
                </p>
              </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
            >
              <div className="bg-background p-8 rounded-lg shadow-md h-full">
                <Lightbulb className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Sáng tạo</h3>
                <p className="text-muted-foreground">
                  Không ngừng cải tiến công nghệ và thiết kế để tạo ra những sản
                  phẩm thông minh, hiện đại và dẫn đầu xu hướng.
                </p>
              </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
            >
              <div className="bg-background p-8 rounded-lg shadow-md h-full">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Tận tâm</h3>
                <p className="text-muted-foreground">
                  Đặt khách hàng làm trung tâm trong mọi hoạt động, từ phát
                  triển sản phẩm đến dịch vụ hậu mãi.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Vision & Mission Section */}
      <section className="relative py-20 text-white bg-[#0a2540]">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 z-0"
          style={{ backgroundImage: "url('https://picsum.photos/seed/city-lines/1920/1080')" }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6">
              Tầm Nhìn & Sứ Mệnh
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-base md:text-lg text-gray-300 leading-relaxed mb-16">
              Công Ty Kaishi Việt Nhật là một trong những Công Ty tiên phong trong lĩnh vực sản xuất xe máy điện và xe đạp điện tại Việt Nam. Với sứ mệnh đóng góp vào việc bảo vệ môi trường và giảm thiểu ô nhiễm không khí, Kaishi Việt Nhật không ngừng nỗ lực để sản xuất những sản phẩm chất lượng cao, đồng thời đáp ứng mọi nhu cầu của thị trường.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4 relative pl-5">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-full w-1 bg-red-500"></span>
                Sứ Mệnh
              </h3>
              <p className="text-gray-300 leading-loose">
                Tạo ra những sản phẩm mang lại giá trị sử dụng đích thực, phù hợp mọi lứa tuổi. Kaishi Việt Nhật với mục tiêu Khách hàng là trung tâm là kim chỉ nam cho mọi hành động. Kaishi Việt Nhật. "Xe Điện Tiêu Chuẩn Nhật, Dành Cho Người Việt.” Chúng tôi luôn hướng đến những giải pháp công nghệ mới nhất, không ngừng thay đổi nhằm nâng cao nhu cầu của khách hàng.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4 relative pl-5">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-full w-1 bg-red-500"></span>
                Tầm Nhìn
              </h3>
              <p className="text-gray-300 leading-loose">
                Kaishi Việt Nhật định hướng phát triển thành một tập đoàn Công Nghệ – Thương Mại – Dịch Vụ hàng đầu trong nước và khu vực. Chúng tôi không ngừng đổi mới, sáng tạo cung ứng những sản phẩm, dịch vụ đẳng cấp mang lại cảm nhận tuyệt vời cho người Việt. Ngoài ra nâng tầm thương hiệu Việt trên trường quốc tế.
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto">
            <p className="text-gray-300 italic leading-relaxed">
              Với đội ngũ kỹ sư việt nam và chuyên gia tại Nhật Bản, Kaishi việt nhật đã cho ra đời các dòng sản phẩm xe máy điện và xe đạp điện chất lượng cao, an toàn và tiết kiệm năng lượng. Sản phẩm của công ty chúng tôi được sản xuất và lắp ráp trên dây chuyền công nghệ hiện đại, đảm bảo chất lượng, đảm bảo những yêu cầu của thị trường ...
            </p>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
