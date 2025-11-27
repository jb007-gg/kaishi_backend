'use client';

import { useState, useEffect, useMemo, useCallback, forwardRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { v4 as uuidv4 } from 'uuid';

import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from 'firebase/storage';
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  collection,
  addDoc,
} from 'firebase/firestore';
import { useFirestore, useUser, useMemoFirebase } from '@/firebase';

import 'react-quill/dist/quill.snow.css';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Loader2, UploadCloud } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type ReactQuill from 'react-quill';

// Define props for the wrapper
interface QuillWrapperProps {
  forwardedRef: React.Ref<ReactQuill>;
  [key: string]: any;
}

// Create a wrapper for ReactQuill that forwards the ref
const QuillWrapper = forwardRef<ReactQuill, QuillWrapperProps>(
  ({ forwardedRef, ...props }, ref) => {
    const ReactQuill = require('react-quill');
    return <ReactQuill ref={forwardedRef} {...props} />;
  }
);
QuillWrapper.displayName = 'QuillWrapper';

// Dynamically import the wrapper to avoid SSR issues
const DynamicQuill = dynamic(
  () =>
    new Promise((resolve) =>
      resolve(
        ({ forwardedRef, ...props }: QuillWrapperProps) => (
          <QuillWrapper forwardedRef={forwardedRef as React.Ref<ReactQuill>} {...props} />
        )
      )
    ),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[400px] w-full rounded-md" />,
  }
);


const formSchema = z.object({
  title: z.string().min(3, 'Tiêu đề phải có ít nhất 3 ký tự.'),
  slug: z.string().min(3, 'Slug phải có ít nhất 3 ký tự.'),
  content: z.string().min(50, 'Nội dung phải có ít nhất 50 ký tự.'),
  thumbnailUrl: z.string().url('Phải có một ảnh bìa hợp lệ.'),
});

type NewsFormValues = z.infer<typeof formSchema>;

interface NewsEditorProps {
  articleId?: string;
}

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-'); // Replace multiple - with single -
}

export function NewsEditor({ articleId }: NewsEditorProps) {
  const router = useRouter();
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(!!articleId);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const form = useForm<NewsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      slug: '',
      content: '',
      thumbnailUrl: '',
    },
    mode: 'onChange',
  });

  const storage = getStorage();

  useEffect(() => {
    if (articleId) {
      const fetchArticle = async () => {
        try {
          const docRef = doc(firestore, 'news', articleId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data() as NewsFormValues;
            form.reset(data);
            if (data.thumbnailUrl) {
              setThumbnailPreview(data.thumbnailUrl);
            }
          } else {
            toast({
              variant: 'destructive',
              title: 'Không tìm thấy bài viết',
            });
            router.push('/admin/content/news');
          }
        } catch (error) {
          console.error('Error fetching article:', error);
          toast({
            variant: 'destructive',
            title: 'Lỗi tải dữ liệu',
          });
        } finally {
          setIsLoading(false);
        }
      };
      fetchArticle();
    }
  }, [articleId, firestore, form, router, toast]);

  const handleTitleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const title = e.target.value;
    form.setValue('title', title);
    const currentSlug = form.getValues('slug');
    if (!articleId || currentSlug === '' || slugify(form.getValues('title')) === currentSlug) {
      form.setValue('slug', slugify(title), { shouldValidate: true });
    }
  };

  const handleFileUpload = async (file: File): Promise<string | null> => {
    if (!file) return null;
    setIsUploading(true);
    try {
      const fileExtension = file.name.split('.').pop();
      const fileName = `${uuidv4()}.${fileExtension}`;
      const storageRef = ref(storage, `news_images/${fileName}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return downloadURL;
    } catch (error) {
      console.error('Error uploading file:', error);
      toast({
        variant: 'destructive',
        title: 'Tải lên thất bại',
        description: 'Đã có lỗi xảy ra khi tải tệp lên.',
      });
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const downloadURL = await handleFileUpload(file);
      if (downloadURL) {
        setThumbnailPreview(downloadURL);
        form.setValue('thumbnailUrl', downloadURL, { shouldValidate: true });
      }
    }
  };
  
  const imageHandler = useCallback(() => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (file) {
        const url = await handleFileUpload(file);
        if (url) {
          const quill = (form.control as any)._fields.content._f.ref;
          if (quill) {
            const range = quill.getEditorSelection();
            quill.getEditor().insertEmbed(range.index, 'image', url);
          }
        }
      }
    };
  }, [form.control, handleFileUpload]);


  const modules = useMemo(() => ({
    toolbar: {
      container: [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image', 'video'],
        ['clean'],
      ],
       handlers: {
        image: imageHandler,
      },
    },
  }), [imageHandler]);

  const onSubmit = async (values: NewsFormValues) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Chưa xác thực',
        description: 'Bạn phải đăng nhập để thực hiện hành động này.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const dataToSave = {
        ...values,
        authorId: user.uid,
        authorName: user.displayName || user.email,
        updatedAt: serverTimestamp(),
      };

      if (articleId) {
        // Update existing document
        const docRef = doc(firestore, 'news', articleId);
        await setDoc(docRef, dataToSave, { merge: true });
        toast({ title: 'Thành công', description: 'Đã cập nhật bài viết.' });
      } else {
        // Create new document
        const collectionRef = collection(firestore, 'news');
        await addDoc(collectionRef, {
          ...dataToSave,
          createdAt: serverTimestamp(),
        });
        toast({ title: 'Thành công', description: 'Đã tạo bài viết mới.' });
      }
      router.push('/admin/content/news');
      router.refresh();
    } catch (error) {
      console.error('Error saving article:', error);
      toast({
        variant: 'destructive',
        title: 'Lỗi lưu bài',
        description: 'Đã có lỗi xảy ra. Vui lòng thử lại.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-40" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-[400px] w-full" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-40 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
          <Button variant="outline" asChild>
            <Link href="/admin/content/news">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại
            </Link>
          </Button>
          <div className="flex items-center gap-4">
            <Button
              type="submit"
              disabled={isSubmitting || isUploading}
            >
              {(isSubmitting || isUploading) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {articleId ? 'Cập nhật' : 'Xuất bản'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Nội dung bài viết</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tiêu đề</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Tiêu đề bài viết..."
                          {...field}
                          onChange={handleTitleChange}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="slug"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Slug (URL)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="tieu-de-bai-viet"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nội dung</FormLabel>
                      <FormControl>
                         <DynamicQuill
                          forwardedRef={field.ref}
                          theme="snow"
                          value={field.value}
                          onChange={field.onChange}
                          modules={modules}
                          className="bg-white dark:bg-gray-900"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Ảnh bìa</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="thumbnailUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="w-full aspect-video rounded-md border-2 border-dashed border-gray-300 flex items-center justify-center relative">
                          {thumbnailPreview ? (
                            <Image
                              src={thumbnailPreview}
                              alt="Thumbnail Preview"
                              fill
                              className="object-cover rounded-md"
                            />
                          ) : (
                             <div className="text-center">
                                <UploadCloud className="mx-auto h-10 w-10 text-gray-400" />
                                <p className="mt-2 text-sm text-gray-500">Kéo thả hoặc nhấp để tải lên</p>
                            </div>
                          )}
                           <Input
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            accept="image/*"
                            onChange={handleThumbnailUpload}
                            disabled={isUploading}
                          />
                          {isUploading && (
                            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                                <Loader2 className="h-8 w-8 animate-spin" />
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </Form>
  );
}

    