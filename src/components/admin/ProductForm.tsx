
'use client';

import { useEffect, useState, useRef } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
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
  Plus,
  Upload,
  X,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Scooter, ScooterColor, ProductFeature } from '@/lib/types';


const colorSchema = z.object({
  name: z.string().min(1, 'Tên màu là bắt buộc'),
  hex: z.string().regex(/^#[0-9A-F]{6}$/i, 'Mã hex không hợp lệ'),
  imageUrl: z.string().optional(),
});

const featureSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().optional(),
});


const formSchema = z.object({
  name: z.string().min(2, 'Tên sản phẩm là bắt buộc.'),
  slug: z.string().min(2, 'Slug là bắt buộc.'),
  category: z.string().default('scooter'),
  coverImage: z.string().optional(),
  galleryImages: z.array(z.string()).default([]),
  certificateImages: z.array(z.string()).max(2, "Bạn chỉ có thể tải lên tối đa 2 ảnh chứng chỉ.").default([]),
  colors: z.array(colorSchema).default([]),
  productFeatures: z.array(featureSchema).default(Array(4).fill({ title: '', description: '', imageUrl: '' })),
  description: z.string().optional(),
  highlights: z.object({
    maxSpeed: z.string().optional(),
    range: z.string().optional(),
    trunkCapacity: z.string().optional(),
  }),
  detailedSpecs: z.object({
    weight: z.string().optional(),
    dimensions: z.string().optional(),
    wheelbase: z.string().optional(),
    tires: z.string().optional(),
    motor: z.string().optional(),
    brakes: z.string().optional(),
    display: z.string().optional(),
    maxSpeed: z.string().optional(),
    charger: z.string().optional(),
    battery: z.string().optional(),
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
  const colorImageInputRef = useRef<HTMLInputElement>(null);
  const featureImageInputRef = useRef<HTMLInputElement>(null);
  const galleryImageInputRef = useRef<HTMLInputElement>(null);
  const certificateImageInputRef = useRef<HTMLInputElement>(null);
  const coverImageInputRef = useRef<HTMLInputElement>(null);

  const [selectedColorIndex, setSelectedColorIndex] = useState<number | null>(null);
  const [selectedFeatureIndex, setSelectedFeatureIndex] = useState<number | null>(null);
  
  const defaultFeatures = Array(4).fill({ title: '', description: '', imageUrl: '' });

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData ? {
        ...initialData,
        slug: initialData.slug ?? '',
        highlights: initialData.highlights ?? {},
        detailedSpecs: initialData.detailedSpecs ?? {},
        colors: initialData.colors ?? [],
        galleryImages: initialData.galleryImages ?? [],
        certificateImages: initialData.certificateImages ?? [],
        productFeatures: initialData.productFeatures && initialData.productFeatures.length === 4 
            ? initialData.productFeatures 
            : defaultFeatures,
    } : {
      name: '',
      slug: '',
      category: 'scooter',
      coverImage: '',
      galleryImages: [],
      certificateImages: [],
      colors: [],
      productFeatures: defaultFeatures,
      description: '',
      highlights: {
        maxSpeed: '',
        range: '',
        trunkCapacity: '',
      },
      detailedSpecs: {
        weight: '',
        dimensions: '',
        wheelbase: '',
        tires: '',
        motor: '',
        brakes: '',
        display: '',
        maxSpeed: '',
        charger: '',
        battery: '',
      },
    },
  });
  
  // State for gallery and certificate images to ensure UI updates
  const [galleryImages, setGalleryImages] = useState<string[]>(form.getValues('galleryImages'));
  const [certificateImages, setCertificateImages] = useState<string[]>(form.getValues('certificateImages'));

  useEffect(() => {
    setGalleryImages(form.getValues('galleryImages'));
    setCertificateImages(form.getValues('certificateImages'));
  }, [form]);


  const { fields: colorFields, append: appendColor, remove: removeColor } = useFieldArray({
    control: form.control,
    name: "colors"
  });

  const { fields: featureFields } = useFieldArray({
    control: form.control,
    name: "productFeatures"
  });


  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    form.setValue('name', title);
    if (!form.formState.dirtyFields.slug) {
      form.setValue('slug', slugify(title), { shouldValidate: true });
    }
  };

  const uploadFile = (
    file: File,
    path: string,
    onProgress: (progress: number) => void
  ): Promise<string> => {
    return new Promise((resolve, reject) => {
      const { storage } = initializeFirebase();
      const fullPath = `${path}/${uuidv4()}-${file.name}`;
      const fileRef = storageRef(storage, fullPath);
      const uploadTask = uploadBytesResumable(fileRef, file);
  
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          onProgress(progress);
        },
        (error) => {
          console.error('Upload failed:', error);
          reject(error);
        },
        async () => {
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(downloadURL);
          } catch (error) {
            console.error('Failed to get download URL:', error);
            reject(error);
          }
        }
      );
    });
  };
  
  const handleFileUpload = async (
    file: File,
    path: string,
    onSuccess: (url: string) => void
  ) => {
    const slug = productId || form.getValues('slug');
    if (!slug) {
      toast({
        variant: 'destructive',
        title: 'Lỗi',
        description: 'Vui lòng nhập tên sản phẩm trước khi tải ảnh lên.',
      });
      return;
    }
  
    const fileId = `${uuidv4()}-${file.name}`;
    const cleanup = () => {
        setUploadProgress((prev) => {
            const newProgress = { ...prev };
            delete newProgress[fileId];
            return newProgress;
        });
    }
  
    try {
      setUploadProgress((prev) => ({ ...prev, [fileId]: 0 }));
      const url = await uploadFile(file, `products/${slug}/${path}`, (progress) => {
          setUploadProgress((prev) => ({ ...prev, [fileId]: progress }));
      });
      onSuccess(url);
      toast({
        title: 'Thành công',
        description: 'Ảnh đã được tải lên.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Tải lên thất bại',
        description: 'Không thể tải ảnh lên.',
      });
    } finally {
      cleanup();
    }
  };

  const handleCoverImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await handleFileUpload(file, 'cover', (url) => {
        form.setValue('coverImage', url, { shouldDirty: true });
    });
    if (coverImageInputRef.current) coverImageInputRef.current.value = '';
  };
  
  const handleGalleryImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await handleFileUpload(file, 'gallery', (url) => {
      const newImages = [...galleryImages, url];
      setGalleryImages(newImages);
      form.setValue('galleryImages', newImages, { shouldDirty: true });
    });
    if (galleryImageInputRef.current) galleryImageInputRef.current.value = '';
  };
  
  const handleCertificateImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (certificateImages.length >= 2) {
      toast({ variant: 'destructive', title: 'Đã đạt giới hạn', description: 'Bạn chỉ có thể tải lên tối đa 2 ảnh chứng chỉ.' });
      return;
    }
    await handleFileUpload(file, 'certificates', (url) => {
      const newImages = [...certificateImages, url];
      setCertificateImages(newImages);
      form.setValue('certificateImages', newImages, { shouldDirty: true });
    });
    if (certificateImageInputRef.current) certificateImageInputRef.current.value = '';
  };

  const removeGalleryImage = (index: number) => {
    const newImages = galleryImages.filter((_, i) => i !== index);
    setGalleryImages(newImages);
    form.setValue('galleryImages', newImages, { shouldDirty: true });
  };

  const removeCertificateImage = (index: number) => {
    const newImages = certificateImages.filter((_, i) => i !== index);
    setCertificateImages(newImages);
    form.setValue('certificateImages', newImages, { shouldDirty: true });
  };

  const handleColorImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || selectedColorIndex === null) return;
    
    await handleFileUpload(file, 'colors', (url) => {
      form.setValue(`colors.${selectedColorIndex}.imageUrl`, url, { shouldDirty: true });
    });

    setSelectedColorIndex(null);
    if (colorImageInputRef.current) {
        colorImageInputRef.current.value = '';
    }
  };

  const triggerColorImageUpload = (index: number) => {
    setSelectedColorIndex(index);
    colorImageInputRef.current?.click();
  };

  const handleFeatureImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || selectedFeatureIndex === null) return;
    
    await handleFileUpload(file, 'features', (url) => {
        form.setValue(`productFeatures.${selectedFeatureIndex}.imageUrl`, url, { shouldDirty: true });
    });

    setSelectedFeatureIndex(null);
    if (featureImageInputRef.current) {
        featureImageInputRef.current.value = '';
    }
  };

  const triggerFeatureImageUpload = (index: number) => {
    setSelectedFeatureIndex(index);
    featureImageInputRef.current?.click();
  };


  async function onSubmit(data: ProductFormValues) {
    setIsSaving(true);
    const idToUse = productId || data.slug;

    // Sanitize data: convert undefined to empty string
    const sanitizedData = JSON.parse(JSON.stringify(data, (key, value) => {
        return value === undefined ? '' : value;
    }));

    try {
        const docRef = doc(firestore, 'products', idToUse);
        await setDoc(docRef, {
            ...sanitizedData,
            id: idToUse, // ensure id is set
            updatedAt: serverTimestamp(),
            ...(!productId && { createdAt: serverTimestamp() }),
        }, { merge: true });

        toast({
            title: 'Thành công!',
            description: `Sản phẩm "${data.name}" đã được ${productId ? 'cập nhật' : 'tạo'}.`,
        });
        router.push('/admin/products');
        router.refresh(); // Force fresh data on the list page
    } catch (error) {
        console.error("Error saving product:", error);
        toast({
            variant: "destructive",
            title: "Có lỗi xảy ra",
            description: "Không thể lưu sản phẩm. Vui lòng thử lại.",
        });
    } finally {
        setIsSaving(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <input type="file" ref={colorImageInputRef} onChange={handleColorImageUpload} className="hidden" accept="image/*" />
        <input type="file" ref={featureImageInputRef} onChange={handleFeatureImageUpload} className="hidden" accept="image/*" />
        <input type="file" ref={galleryImageInputRef} onChange={handleGalleryImagesUpload} className="hidden" accept="image/*" />
        <input type="file" ref={certificateImageInputRef} onChange={handleCertificateImagesUpload} className="hidden" accept="image/*" />
        <input type="file" ref={coverImageInputRef} onChange={handleCoverImageUpload} className="hidden" accept="image/*" />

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

        <Tabs defaultValue="info" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="info">Thông tin Sản phẩm</TabsTrigger>
            <TabsTrigger value="media">Quản lý Ảnh</TabsTrigger>
            <TabsTrigger value="features">Quản lý Tính năng</TabsTrigger>
          </TabsList>
          
          <TabsContent value="info" className="mt-6">
             <div className="space-y-6">
                <Card>
                    <CardHeader><CardTitle>Thông tin chung</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem><FormLabel>Tên sản phẩm</FormLabel><FormControl><Input {...field} onChange={handleTitleChange} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="slug" render={({ field }) => (
                                <FormItem><FormLabel>Slug (URL)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="category" render={({ field }) => (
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

                 <Card>
                    <CardHeader>
                        <CardTitle>Quản lý màu sắc</CardTitle>
                        <CardDescription>Thêm các màu sắc cho sản phẩm và tải lên ảnh tương ứng.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                        {colorFields.map((field, index) => (
                            <div key={field.id} className="flex items-center gap-4 p-3 border rounded-lg">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
                                    <FormField
                                        control={form.control}
                                        name={`colors.${index}.name`}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Tên màu</FormLabel>
                                                <FormControl><Input placeholder="VD: Xanh ngọc" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name={`colors.${index}.hex`}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Mã Hex</FormLabel>
                                                <div className="flex items-center gap-2">
                                                    <Controller
                                                        name={`colors.${index}.hex`}
                                                        control={form.control}
                                                        render={({ field: controllerField }) => (
                                                            <>
                                                                <Input placeholder="#FFFFFF" {...controllerField} />
                                                                <div className="w-8 h-8 rounded-md border" style={{ backgroundColor: controllerField.value }}></div>
                                                            </>
                                                        )}
                                                    />
                                                </div>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                   {form.watch(`colors.${index}.imageUrl`) ? (
                                        <div className="relative w-16 h-16">
                                            <Image src={form.watch(`colors.${index}.imageUrl`)!} alt={field.name} fill className="rounded-md object-cover" />
                                            <Button type="button" variant="secondary" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full z-10" onClick={() => triggerColorImageUpload(index)}>
                                                <Upload className="h-3 w-3" />
                                            </Button>
                                        </div>
                                   ) : (
                                    <Button type="button" variant="outline" size="sm" onClick={() => triggerColorImageUpload(index)}>
                                        <Upload className="mr-2 h-4 w-4" /> Tải ảnh
                                    </Button>
                                   )}
                                    <Button type="button" variant="destructive" size="icon" onClick={() => removeColor(index)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                        </div>
                        <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => appendColor({ name: '', hex: '#000000', imageUrl: '' })}>
                            <Plus className="mr-2 h-4 w-4" /> Thêm màu
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Thông số nổi bật</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <FormField control={form.control} name="highlights.maxSpeed" render={({ field }) => (
                            <FormItem><FormLabel>Tốc độ tối đa</FormLabel><FormControl><Input placeholder="VD: 39 km/h" {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="highlights.range" render={({ field }) => (
                            <FormItem><FormLabel>Quãng đường</FormLabel><FormControl><Input placeholder="VD: 70 km" {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="highlights.trunkCapacity" render={({ field }) => (
                            <FormItem><FormLabel>Độ rộng cốp</FormLabel><FormControl><Input placeholder="VD: 14 lít" {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle>Thông số kỹ thuật chi tiết</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <FormField control={form.control} name="detailedSpecs.weight" render={({ field }) => (<FormItem><FormLabel>Khối lượng (kg)</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.dimensions" render={({ field }) => (<FormItem><FormLabel>Kích thước tổng thể (mm)</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.wheelbase" render={({ field }) => (<FormItem><FormLabel>Chiều dài cơ sở (mm)</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.tires" render={({ field }) => (<FormItem><FormLabel>Lốp</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.motor" render={({ field }) => (<FormItem><FormLabel>Động cơ</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.brakes" render={({ field }) => (<FormItem><FormLabel>Hệ thống phanh</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.display" render={({ field }) => (<FormItem><FormLabel>Đồng hồ</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.maxSpeed" render={({ field }) => (<FormItem><FormLabel>Tốc độ tối đa (km/h)</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.charger" render={({ field }) => (<FormItem><FormLabel>Sạc</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="detailedSpecs.battery" render={({ field }) => (<FormItem><FormLabel>Ắc qui</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl></FormItem>)} />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle>Mô tả chi tiết</CardTitle></CardHeader>
                    <CardContent>
                        <FormField control={form.control} name="description" render={({ field }) => (
                            <FormItem><FormLabel>Nội dung mô tả</FormLabel><FormControl><Textarea {...field} rows={10} placeholder="Viết mô tả sản phẩm ở đây..." value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </CardContent>
                </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="media" className="mt-6">
             <div className="space-y-6">
                <Card>
                    <CardHeader><CardTitle>Ảnh bìa</CardTitle><CardDescription>Dành cho hình ảnh đại diện, hiển thị ở các trang danh sách.</CardDescription></CardHeader>
                    <CardContent>
                        <Button type="button" variant="outline" className="w-full" onClick={() => coverImageInputRef.current?.click()}>
                           <Upload className="mr-2 h-4 w-4" /> Tải ảnh lên
                        </Button>
                        {form.watch('coverImage') && (
                             <div className="mt-4 relative w-48 h-48">
                                <Image src={form.watch('coverImage')!} alt="Cover preview" fill className="rounded-md object-cover" />
                                <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-7 w-7 rounded-full z-10" onClick={() => form.setValue('coverImage', '')}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Ảnh trang chi tiết</CardTitle><CardDescription>Dành cho các hình ảnh sẽ được hiển thị trên trang chi tiết sản phẩm.</CardDescription></CardHeader>
                    <CardContent>
                        <Button type="button" variant="outline" className="w-full" onClick={() => galleryImageInputRef.current?.click()}>
                            <Upload className="mr-2 h-4 w-4" /> Tải ảnh
                        </Button>
                        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                            {galleryImages.map((url, index) => (
                                <div key={url} className="relative aspect-square">
                                    <Image src={url} alt={`Gallery image ${index + 1}`} fill className="rounded-md object-cover" />
                                    <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-7 w-7 rounded-full z-10" onClick={() => removeGalleryImage(index)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Ảnh Chứng Chỉ</CardTitle>
                        <CardDescription>Tải lên các ảnh chứng nhận, kiểm định chất lượng cho sản phẩm. (Tối đa 2 ảnh)</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button type="button" variant="outline" className="w-full" onClick={() => certificateImageInputRef.current?.click()} disabled={certificateImages.length >= 2}>
                            <Upload className="mr-2 h-4 w-4" /> Tải ảnh
                        </Button>
                        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                            {certificateImages.map((url, index) => (
                                <div key={url} className="relative aspect-square">
                                    <Image src={url} alt={`Certificate image ${index + 1}`} fill className="rounded-md object-cover" />
                                    <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-7 w-7 rounded-full z-10" onClick={() => removeCertificateImage(index)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                        <FormMessage>{form.formState.errors.certificateImages?.message}</FormMessage>
                    </CardContent>
                </Card>
                {Object.keys(uploadProgress).length > 0 && (
                    <Card>
                        <CardHeader><CardTitle>Đang tải lên...</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            {Object.entries(uploadProgress).map(([id, progress]) => (
                               <div key={id} className="space-y-1">
                                    <p className="text-sm text-muted-foreground truncate w-full max-w-xs">{id.substring(id.indexOf('-') + 1)}</p>
                                    <Progress value={progress} className="w-full" />
                               </div>
                            ))}
                        </CardContent>
                    </Card>
                )}
            </div>
          </TabsContent>
          <TabsContent value="features" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featureFields.map((field, index) => (
                <Card key={field.id}>
                    <CardHeader>
                        <CardTitle>Tính năng {index + 1}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name={`productFeatures.${index}.imageUrl`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Ảnh tính năng</FormLabel>
                                    <FormControl>
                                        <div 
                                            onClick={() => triggerFeatureImageUpload(index)}
                                            className="w-full aspect-video border-2 border-dashed rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors cursor-pointer relative"
                                        >
                                            {field.value ? (
                                                <Image src={field.value} alt={`Feature ${index+1}`} fill className="object-cover rounded-md" />
                                            ) : (
                                                <div className="flex flex-col items-center">
                                                    <Upload className="h-8 w-8 mb-2" />
                                                    <span>Tải ảnh lên</span>
                                                </div>
                                            )}
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name={`productFeatures.${index}.title`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Tiêu đề</FormLabel>
                                    <FormControl><Input placeholder="VD: Cốp siêu rộng" {...field} value={field.value ?? ''} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name={`productFeatures.${index}.description`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mô tả</FormLabel>
                                    <FormControl><Textarea placeholder="Mô tả ngắn gọn" {...field} value={field.value ?? ''} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </form>
    </Form>
  );
}
