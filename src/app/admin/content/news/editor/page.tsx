'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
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
import { useFirestore, useUser } from '@/firebase';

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
import {
  ArrowLeft,
  Loader2,
  UploadCloud,
  Bold,
  Italic,
  Strikethrough,
  List,
  ListOrdered,
  Link as LinkIcon,
  ImageIcon,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { toast as sonnerToast } from 'sonner';
import {
  useEditor,
  EditorContent,
  BubbleMenu,
  FloatingMenu,
  type Editor,
} from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TiptapLink from '@tiptap/extension-link';
import TiptapImage from '@tiptap/extension-image';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  title: z.string().min(3, 'Tiêu đề phải có ít nhất 3 ký tự.'),
  slug: z.string().min(3, 'Slug phải có ít nhất 3 ký tự.'),
  content: z.string().optional(),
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
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

const TiptapMenuBar = ({ editor }: { editor: Editor | null }) => {
  if (!editor) {
    return null;
  }

  const handleImageUpload = async () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (file) {
        // This is a placeholder for your actual upload logic
        sonnerToast.info('Đang tải ảnh lên...');
        const storage = getStorage();
        const fileExtension = file.name.split('.').pop();
        const fileName = `${uuidv4()}.${fileExtension}`;
        const storageRef = ref(storage, `news_images/${fileName}`);
        try {
          const snapshot = await uploadBytes(storageRef, file);
          const downloadURL = await getDownloadURL(snapshot.ref);
          editor.chain().focus().setImage({ src: downloadURL }).run();
          sonnerToast.success('Tải ảnh lên thành công!');
        } catch (error) {
          console.error('Error uploading file:', error);
          sonnerToast.error('Tải ảnh lên thất bại.');
        }
      }
    };
  };

  return (
    <div className="flex flex-wrap items-center gap-2 p-2 border-b">
      <Button
        type="button"
        variant={editor.isActive('bold') ? 'secondary' : 'ghost'}
        size="icon"
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold />
      </Button>
      <Button
        type="button"
        variant={editor.isActive('italic') ? 'secondary' : 'ghost'}
        size="icon"
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic />
      </Button>
      <Button
        type="button"
        variant={editor.isActive('strike') ? 'secondary' : 'ghost'}
        size="icon"
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough />
      </Button>
      <Button
        type="button"
        variant={editor.isActive('bulletList') ? 'secondary' : 'ghost'}
        size="icon"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List />
      </Button>
      <Button
        type="button"
        variant={editor.isActive('orderedList') ? 'secondary' : 'ghost'}
        size="icon"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered />
      </Button>
      <Button type="button" variant="ghost" size="icon" onClick={handleImageUpload}>
        <ImageIcon />
      </Button>
    </div>
  );
};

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

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Viết nội dung ở đây...',
      }),
      TiptapLink.configure({
        openOnClick: false,
        autolink: true,
      }),
      TiptapImage.configure({
        inline: true,
      }),
    ],
    content: '',
    editorProps: {
      attributes: {
        class:
          'prose dark:prose-invert prose-sm sm:prose-base lg:prose-lg xl:prose-2xl m-5 focus:outline-none min-h-[400px]',
      },
    },
    onUpdate: ({ editor }) => {
      form.setValue('content', editor.getHTML(), { shouldValidate: true });
    },
    immediatelyRender: false,
  });

  const storage = getStorage();

  useEffect(() => {
    if (articleId && firestore && editor) {
      const fetchArticle = async () => {
        try {
          const docRef = doc(firestore, 'news', articleId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            const formData = {
              title: data.title,
              slug: data.slug,
              thumbnailUrl: data.thumbnailUrl,
              content: data.content,
            };
            form.reset(formData);
            if (data.content) {
                editor.commands.setContent(data.content);
            }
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
  }, [articleId, firestore, form, router, toast, editor]);
  
    useEffect(() => {
    return () => {
      editor?.destroy();
    };
  }, [editor]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    form.setValue('title', title);
    const currentSlug = form.getValues('slug');
    if (
      !articleId ||
      currentSlug === '' ||
      slugify(form.getValues('title')) === currentSlug
    ) {
      form.setValue('slug', slugify(title), { shouldValidate: true });
    }
  };

  const handleFileUpload = async (file: File): Promise<string | null> => {
    if (!file) return null;
    setIsUploading(true);
    sonnerToast.info('Đang tải ảnh lên...');
    try {
      const fileExtension = file.name.split('.').pop();
      const fileName = `${uuidv4()}.${fileExtension}`;
      const storageRef = ref(storage, `news_images/${fileName}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      sonnerToast.success('Tải lên thành công!');
      return downloadURL;
    } catch (error) {
      console.error('Error uploading file:', error);
      sonnerToast.error('Tải lên thất bại. Vui lòng thử lại.');
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const handleThumbnailUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const downloadURL = await handleFileUpload(file);
      if (downloadURL) {
        setThumbnailPreview(downloadURL);
        form.setValue('thumbnailUrl', downloadURL, { shouldValidate: true });
      }
    }
  };

  const onSubmit = async (values: NewsFormValues) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Chưa xác thực',
        description: 'Bạn phải đăng nhập để thực hiện hành động này.',
      });
      return;
    }
    const contentIsEmpty = !values.content || values.content === '<p></p>';
    if (contentIsEmpty) {
      sonnerToast.error('Nội dung không được để trống.');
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
        const docRef = doc(firestore, 'news', articleId);
        await setDoc(docRef, dataToSave, { merge: true });
        toast({ title: 'Thành công', description: 'Đã cập nhật bài viết.' });
      } else {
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

  if (isLoading && articleId) {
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
            <Button type="submit" disabled={isSubmitting || isUploading}>
              {(isSubmitting || isUploading) && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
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
                        <Input placeholder="tieu-de-bai-viet" {...field} />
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
                        <div className="w-full rounded-md border border-input bg-background">
                          <TiptapMenuBar editor={editor} />
                          <EditorContent editor={editor} />
                        </div>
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
                  render={() => (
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
                              <p className="mt-2 text-sm text-gray-500">
                                Kéo thả hoặc nhấp để tải lên
                              </p>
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
