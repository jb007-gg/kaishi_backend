
'use client';

import { useEffect, useState, useRef } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

import { useFirestore, useUser, initializeFirebase } from '@/firebase';
import {
  ref as storageRef,
  uploadBytesResumable,
  getDownloadURL,
} from 'firebase/storage';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft,
  Loader2,
  Upload,
  X,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Scooter } from '@/lib/types';


const formSchema = z.object({
  name: z.string().min(2, 'Tên sản phẩm là bắt buộc.'),
  slug: z.string().min(2, 'Slug là bắt buộc.'),
  price: z.coerce.number().positive('Giá phải là một số dương.'),
  originalPrice: z.coerce.number().optional(),
  category: z.string().default('scooter'),
  coverImage: z.string().optional(),
  galleryImages: z.array(z.string()).default([]),
  colors: z.array(z.object({ name: z.string(), hex: z.string() })).default([]),
  description: z.string().optional(),
  highlights: z.object({
    maxSpeed: z.string().optional(),
    range: z.string().optional(),
    trunkCapacity: z.string().optional(),
  }),
  detailedSpecs: z.object({
    colors: z.string().optional(),
    nominalPower: z.string().optional(),
    maxPower: z.string().optional(),
    motorType: z.string().optional(),
    batteryType: z.string().optional(),
    batteryCapacity: z.string().optional(),
    batteryWeight: z.string().optional(),
    chargerType: z.string().optional(),
    chargingTime: z.string().optional(),
    batteryPosition: z.string().optional(),
    motorWaterproofing: z.string().optional(),
    shockAbsorber: z.string().optional(),
    brake: z.string().optional(),
    wheelbase: z.string().optional(),
    trunkVolume: z.string().optional(),
    dimensions: z.string().optional(),
    groundClearance: z.string().optional(),
    tireSize: z.string().optional(),
    payload: z.string().optional(),
    headlight: z.string().optional(),
    topSpeedSport: z.string().optional(),
    topSpeedEco: z.string().optional(),
    rangePerCharge: z.string().optional(),
    climbingAbility: z.string().optional(),
  }).optional(),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  initialData?: Scooter | null;
  productId?: string;
}

function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-'); // Replace multiple - with single -
}

export function ProductForm({ initialData, productId }: ProductFormProps) {
  const router = useRouter();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData ? {
        ...initialData,
        price: initialData.price ?? 0,
        slug: initialData.slug ?? '',
        highlights: initialData.highlights ?? {},
        detailedSpecs: initialData.detailedSpecs ?? {}
    } : {
      name: '',
      slug: '',
      price: 0,
      originalPrice: 0,
      category: 'scooter',
      galleryImages: [],
      colors: [],
      description: '',
      highlights: {
        maxSpeed: '',
        range: '',
        trunkCapacity: '',
      },
      detailedSpecs: {
        colors: '',
        nominalPower: '',
        maxPower: '',
        motorType: '',
        batteryType: '',
        batteryCapacity: '',
        batteryWeight: '',
        chargerType: '',
        chargingTime: '',
        batteryPosition: '',
        motorWaterproofing: '',
        shockAbsorber: '',
        brake: '',
        wheelbase: '',
        trunkVolume: '',
        dimensions: '',
        groundClearance: '',
        tireSize: '',
        payload: '',
        headlight: '',
        topSpeedSport: '',
        topSpeedEco: '',
        rangePerCharge: '',
        climbingAbility: '',
      },
    },
  });
  
  const { fields: colorFields, append: appendColor, remove: removeColor } = useFieldArray({
    control: form.control,
    name: "colors"
  });
  
  const { fields: galleryFields, append: appendGallery, remove: removeGallery } = useFieldArray({
    control: form.control,
    name: "galleryImages"
  });

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    form.setValue('name', title);
    if (!form.formState.dirtyFields.slug) {
      form.setValue('slug', slugify(title), { shouldValidate: true });
    }
  };
  
  const uploadFile = (file: File, path: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        const { storage } = initializeFirebase();
        const fileId = `${uuidv4()}-${file.name}`;
        const fullPath = `${path}/${fileId}`;
        const fileRef = storageRef(storage, fullPath);
        const uploadTask = uploadBytesResumable(fileRef, file);

        uploadTask.on('state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(prev => ({ ...prev, [fileId]: progress }));
            },
            (error) => {
                console.error("Upload failed:", error);
                setUploadProgress(prev => ({ ...prev, [fileId]: -1 }));
                reject(error);
            },
            async () => {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                 setUploadProgress(prev => {
                    const newProgress = { ...prev };
                    delete newProgress[fileId];
                    return newProgress;
                 });
                resolve(downloadURL);
            }
        );
    });
  };

  const handleCoverImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadFile(file, `products/${productId || slugify(form.getValues('name'))}`);
      form.setValue('coverImage', url, { shouldDirty: true });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Upload Failed', description: 'Could not upload cover image.' });
    }
  };
  
  const handleGalleryImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const id = productId || slugify(form.getValues('name'));
    if (!id) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please set a product name before uploading gallery images.' });
        return;
    }

    try {
        const urls = await Promise.all(
            files.map(file => uploadFile(file, `products/${id}/gallery`))
        );
        urls.forEach(url => appendGallery(url));
    } catch (error) {
        toast({ variant: 'destructive', title: 'Upload Failed', description: 'One or more gallery images failed to upload.' });
    }
  };

  async function onSubmit(data: ProductFormValues) {
    setIsSaving(true);
    const idToUse = productId || data.slug;

    try {
        const docRef = doc(firestore, 'products', idToUse);
        await setDoc(docRef, {
            ...data,
            id: idToUse, // ensure id is set
            updatedAt: serverTimestamp(),
            ...(!productId && { createdAt: serverTimestamp() }),
        }, { merge: true });

        toast({
            title: 'Success!',
            description: `Product "${data.name}" has been ${productId ? 'updated' : 'created'}.`,
        });
        router.push('/admin/products');
        router.refresh(); // Force fresh data on the list page
    } catch (error) {
        console.error("Error saving product:", error);
        toast({
            variant: "destructive",
            title: "An error occurred",
            description: "Could not save the product. Please try again.",
        });
    } finally {
        setIsSaving(false);
    }
  }

  const CoverImagePreview = () => {
    const coverImage = form.watch('coverImage');
    if (!coverImage) return null;
    return (
        <div className="mt-4 relative w-48 h-48">
            <Image src={coverImage} alt="Cover preview" fill className="rounded-md object-cover" />
             <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute -top-2 -right-2 h-7 w-7 rounded-full z-10"
                onClick={() => form.setValue('coverImage', '')}
             >
                <X className="h-4 w-4" />
             </Button>
        </div>
    );
  }
  
  const GalleryImagePreviews = () => {
    const galleryImages = form.watch('galleryImages');
    return (
        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {galleryImages.map((imageUrl, index) => (
                 <div key={index} className="relative aspect-square">
                    <Image src={imageUrl} alt={`Gallery image ${index + 1}`} fill className="rounded-md object-cover" />
                    <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute -top-2 -right-2 h-7 w-7 rounded-full z-10"
                        onClick={() => removeGallery(index)}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            ))}
        </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">
                {initialData ? 'Chỉnh sửa Sản phẩm' : 'Tạo Sản phẩm mới'}
            </h1>
            <div className="flex gap-2">
                 <Button type="button" variant="outline" asChild>
                    <Link href="/admin/products">Hủy</Link>
                </Button>
                <Button type="submit" disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSaving ? 'Đang lưu...' : 'Lưu sản phẩm'}
                </Button>
            </div>
        </div>

        <Tabs defaultValue="general" className="w-full">
          <TabsList>
            <TabsTrigger value="general">Thông tin chung</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
            <TabsTrigger value="highlights">Tiêu điểm</TabsTrigger>
            <TabsTrigger value="specs">Thông số KT</TabsTrigger>
            <TabsTrigger value="description">Mô tả</TabsTrigger>
          </TabsList>
          
          {/* General Info Tab */}
          <TabsContent value="general">
             <Card>
                <CardHeader><CardTitle>Thông tin chung</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                    <FormField name="name" render={({ field }) => (
                        <FormItem><FormLabel>Tên sản phẩm</FormLabel><FormControl><Input {...field} onChange={handleTitleChange} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <FormField name="price" render={({ field }) => (
                            <FormItem><FormLabel>Giá bán</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                         )} />
                         <FormField name="originalPrice" render={({ field }) => (
                            <FormItem><FormLabel>Giá gốc (Tùy chọn)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                         )} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField name="slug" render={({ field }) => (
                            <FormItem><FormLabel>Slug (URL)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                         <FormField name="category" render={({ field }) => (
                            <FormItem><FormLabel>Phân loại</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Chọn phân loại" /></SelectTrigger></FormControl>
                                    <SelectContent><SelectItem value="scooter">Xe máy điện</SelectItem><SelectItem value="accessory">Phụ kiện</SelectItem></SelectContent>
                                </Select>
                            <FormMessage /></FormItem>
                         )} />
                     </div>
                </CardContent>
             </Card>
          </TabsContent>
          
          {/* Media Tab */}
          <TabsContent value="media">
             <Card>
                <CardHeader><CardTitle>Hình ảnh & Video</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <FormLabel>Ảnh bìa</FormLabel>
                         <label htmlFor="cover-image-upload" className="mt-2 flex justify-center w-full rounded-md border-2 border-dashed border-gray-300 px-6 pt-5 pb-6 cursor-pointer hover:border-blue-500">
                            <div className="space-y-1 text-center">
                                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                <p className="text-sm text-gray-600">Bấm để tải lên</p>
                            </div>
                         </label>
                         <Input id="cover-image-upload" type="file" accept="image/*" className="hidden" onChange={handleCoverImageUpload} />
                         <CoverImagePreview />
                    </div>
                     <div>
                        <FormLabel>Thư viện ảnh</FormLabel>
                         <label htmlFor="gallery-images-upload" className="mt-2 flex justify-center w-full rounded-md border-2 border-dashed border-gray-300 px-6 pt-5 pb-6 cursor-pointer hover:border-blue-500">
                             <div className="space-y-1 text-center">
                                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                <p className="text-sm text-gray-600">Bấm để tải lên nhiều ảnh</p>
                            </div>
                         </label>
                         <Input id="gallery-images-upload" type="file" accept="image/*" multiple className="hidden" onChange={handleGalleryImagesUpload} />
                         <GalleryImagePreviews />
                    </div>
                     {Object.keys(uploadProgress).length > 0 && (
                        <div className="space-y-2">
                             <p className="text-sm font-medium">Đang tải lên...</p>
                             {Object.entries(uploadProgress).map(([id, progress]) => (
                                <Progress key={id} value={progress} className="w-full" />
                             ))}
                        </div>
                     )}
                </CardContent>
             </Card>
          </TabsContent>
          
          {/* Highlights Tab */}
          <TabsContent value="highlights">
             <Card>
                <CardHeader><CardTitle>Thông số nổi bật</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                     <FormField name="highlights.maxSpeed" render={({ field }) => (
                        <FormItem><FormLabel>Tốc độ tối đa</FormLabel><FormControl><Input placeholder="VD: 39 km/h" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField name="highlights.range" render={({ field }) => (
                        <FormItem><FormLabel>Quãng đường</FormLabel><FormControl><Input placeholder="VD: 70 km" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                     <FormField name="highlights.trunkCapacity" render={({ field }) => (
                        <FormItem><FormLabel>Độ rộng cốp</FormLabel><FormControl><Input placeholder="VD: 14 lít" {...field} /></FormControl><FormMessage /></FormItem>
                     )} />
                </CardContent>
             </Card>
          </TabsContent>

          {/* Detailed Specs Tab */}
          <TabsContent value="specs">
             <Card>
                <CardHeader><CardTitle>Thông số kỹ thuật chi tiết</CardTitle></CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                    <FormField name="detailedSpecs.nominalPower" render={({ field }) => (<FormItem><FormLabel>Công suất Động cơ</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.maxPower" render={({ field }) => (<FormItem><FormLabel>Công suất Tối đa</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.batteryType" render={({ field }) => (<FormItem><FormLabel>Loại Pin</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.batteryCapacity" render={({ field }) => (<FormItem><FormLabel>Dung lượng Pin</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.chargingTime" render={({ field }) => (<FormItem><FormLabel>Thời gian sạc</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.batteryWeight" render={({ field }) => (<FormItem><FormLabel>Trọng lượng</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.dimensions" render={({ field }) => (<FormItem><FormLabel>Kích thước (D x R x C)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.motorWaterproofing" render={({ field }) => (<FormItem><FormLabel>Chống nước (IP Rating)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.brake" render={({ field }) => (<FormItem><FormLabel>Phanh (Trước/Sau)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.tireSize" render={({ field }) => (<FormItem><FormLabel>Kích thước lốp</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                     <FormField name="detailedSpecs.colors" render={({ field }) => (<FormItem><FormLabel>Màu sắc</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.motorType" render={({ field }) => (<FormItem><FormLabel>Loại động cơ</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.chargerType" render={({ field }) => (<FormItem><FormLabel>Loại sạc</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.batteryPosition" render={({ field }) => (<FormItem><FormLabel>Vị trí lắp pin</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.shockAbsorber" render={({ field }) => (<FormItem><FormLabel>Giảm xóc</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.wheelbase" render={({ field }) => (<FormItem><FormLabel>Khoảng cách trục bánh</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.trunkVolume" render={({ field }) => (<FormItem><FormLabel>Thể tích cốp</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.groundClearance" render={({ field }) => (<FormItem><FormLabel>Khoảng sáng gầm</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.payload" render={({ field }) => (<FormItem><FormLabel>Tải trọng</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.headlight" render={({ field }) => (<FormItem><FormLabel>Đèn</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.topSpeedSport" render={({ field }) => (<FormItem><FormLabel>Tốc độ tối đa (Sport)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.topSpeedEco" render={({ field }) => (<FormItem><FormLabel>Tốc độ tối đa (Eco)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.rangePerCharge" render={({ field }) => (<FormItem><FormLabel>Quãng đường/lần sạc</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name="detailedSpecs.climbingAbility" render={({ field }) => (<FormItem><FormLabel>Khả năng leo dốc</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                </CardContent>
             </Card>
          </TabsContent>
          
          {/* Description Tab */}
          <TabsContent value="description">
            <Card>
                <CardHeader><CardTitle>Mô tả chi tiết</CardTitle></CardHeader>
                <CardContent>
                    <FormField name="description" render={({ field }) => (
                        <FormItem><FormLabel>Nội dung mô tả</FormLabel><FormControl><Textarea {...field} rows={10} placeholder="Viết mô tả sản phẩm ở đây..." /></FormControl><FormMessage /></FormItem>
                    )} />
                </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </form>
    </Form>
  );
}
