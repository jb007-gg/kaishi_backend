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
  Pilcrow,
  Heading1,
  Heading2,
  Table,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { toast as sonnerToast } from 'sonner';
// import {
//   useEditor,
//   EditorContent,
//   BubbleMenu,
//   FloatingMenu,
//   type Editor,
// } from '@tiptap/react';
// import StarterKit from '@tiptap/starter-kit';
// import Placeholder from '@tiptap/extension-placeholder';
// import TiptapLink from '@tiptap/extension-link';
// import TiptapImage from '@tiptap/extension-image';
// import TiptapTable from '@tiptap/extension-table';
// import TableRow from '@tiptap/extension-table-row';
// import TableCell from '@tiptap/extension-table-cell';
// import TableHeader from '@tiptap/extension-table-header';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';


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

const TiptapMenuBar = ({ editor }: { editor: any | null }) => {
  if (!editor) {
    return (
        <div className="flex flex-wrap items-center gap-1 p-2 border-b">
            <p className="text-sm text-muted-foreground">Editor loading...</p>
        </div>
    );
  }
  
  const setLink = useCallback(() => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);

    if (url === null) {
      return;
    }
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);


  const handleImageUpload = async () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (file) {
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
    <div className="flex flex-wrap items-center gap-1 p-2 border-b">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button type="button" variant="ghost" size="sm" className="w-28 justify-start">
                {editor.isActive('heading', { level: 1 }) && 'Heading 1'}
                {editor.isActive('heading', { level: 2 }) && 'Heading 2'}
                {!editor.isActive('heading') && 'Normal'}
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
                <Heading1 className="mr-2"/> Heading 1
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
                <Heading2 className="mr-2"/> Heading 2
            </DropdownMenuItem>
             <DropdownMenuItem onClick={() => editor.chain().focus().setParagraph().run()}>
                <Pilcrow className="mr-2"/> Normal
            </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        type="button"
        variant={editor.isActive('bold') ? 'secondary' : 'ghost'}
        size="icon"
        title="Bold"
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold />
      </Button>
      <Button
        type="button"
        variant={editor.isActive('italic') ? 'secondary' : 'ghost'}
        size="icon"
        title="Italic"
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic />
      </Button>
      <Button
        type="button"
        variant={editor.isActive('strike') ? 'secondary' : 'ghost'}
        size="icon"
        title="Strikethrough"
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough />
      </Button>
      
       <Button
        type="button"
        variant={editor.isActive('link') ? 'secondary' : 'ghost'}
        size="icon"
        title="Link"
        onClick={setLink}
      >
        <LinkIcon />
      </Button>

      <div className="h-6 border-l mx-2"/>

      <Button
        type="button"
        variant={editor.isActive('bulletList') ? 'secondary' : 'ghost'}
        size="icon"
        title="Bullet List"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List />
      </Button>
      <Button
        type="button"
        variant={editor.isActive('orderedList') ? 'secondary' : 'ghost'}
        size="icon"
        title="Ordered List"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered />
      </Button>
      <Button type="button" variant="ghost" size="icon" title="Insert Image" onClick={handleImageUpload}>
        <ImageIcon />
      </Button>
      
      <div className="h-6 border-l mx-2"/>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button type="button" variant="ghost" size="icon" title="Table">
               <Table />
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>Insert Table</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().addColumnBefore().run()} disabled={!editor.can().addColumnBefore()}>Add Column Before</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().addColumnAfter().run()} disabled={!editor.can().addColumnAfter()}>Add Column After</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().deleteColumn().run()} disabled={!editor.can().deleteColumn()}>Delete Column</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().addRowBefore().run()} disabled={!editor.can().addRowBefore()}>Add Row Before</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().addRowAfter().run()} disabled={!editor.can().addRowAfter()}>Add Row After</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().deleteRow().run()} disabled={!editor.can().deleteRow()}>Delete Row</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().deleteTable().run()} disabled={!editor.can().deleteTable()}>Delete Table</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().mergeOrSplit().run()} disabled={!editor.can().mergeOrSplit()}>Merge/Split Cell</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeaderColumn().run()} disabled={!editor.can().toggleHeaderColumn()}>Toggle Header Column</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeaderRow().run()} disabled={!editor.can().toggleHeaderRow()}>Toggle Header Row</DropdownMenuItem>
            <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeaderCell().run()} disabled={!editor.can().toggleHeaderCell()}>Toggle Header Cell</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export function NewsEditor({ articleId }: NewsEditorProps) {
  const router = useRouter();
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(!!articleId);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);

  const form = useForm<NewsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      slug: '',
      content: '',
      thumbnailUrl: '',
    },
  });

  const editor = null; // Tiptap is temporarily disabled
  // const editor = useEditor({
  //   extensions: [
  //     StarterKit,
  //     Placeholder.configure({ placeholder: 'Bắt đầu viết tin tức của bạn ở đây...' }),
  //     TiptapLink.configure({ openOnClick: false, autolink: true }),
  //     TiptapImage.configure({ inline: false }),
  //     TiptapTable.configure({ resizable: true }),
  //     TableRow,
  //     TableHeader,
  //     TableCell,
  //   ],
  //   content: '',
  //   onUpdate: ({ editor }) => {
  //     form.setValue('content', editor.getHTML());
  //   },
  //   editorProps: {
  //     attributes: {
  //       class:
  //         'prose dark:prose-invert min-h-[400px] max-w-none rounded-b-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  //     },
  //   },
  // });

  useEffect(() => {
    if (articleId && firestore) {
      const fetchArticle = async () => {
        setIsLoading(true);
        const docRef = doc(firestore, 'news', articleId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          form.reset({
            title: data.title || '',
            slug: data.slug || '',
            content: data.content || '',
            thumbnailUrl: data.thumbnailUrl || '',
          });
          setThumbnailPreview(data.thumbnailUrl || null);
          // editor?.commands.setContent(data.content || '');
        } else {
          toast({
            variant: 'destructive',
            title: 'Lỗi',
            description: 'Không tìm thấy bài viết.',
          });
          router.push('/admin/content/news');
        }
        setIsLoading(false);
      };
      fetchArticle();
    }
  }, [articleId, firestore, router, form, toast]);


  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    form.setValue('title', title);
    form.setValue('slug', slugify(title));
  };


  const handleThumbnailUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      sonnerToast.info('Đang tải ảnh bìa lên...');
      const storage = getStorage();
      const fileExtension = file.name.split('.').pop();
      const fileName = `${uuidv4()}.${fileExtension}`;
      const storageRef = ref(storage, `news_thumbnails/${fileName}`);
      try {
        const snapshot = await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);
        form.setValue('thumbnailUrl', downloadURL);
        setThumbnailPreview(downloadURL);
        sonnerToast.success('Tải ảnh bìa lên thành công!');
      } catch (error) {
        console.error('Error uploading file:', error);
        sonnerToast.error('Tải ảnh bìa lên thất bại.');
      }
    }
  };

  async function onSubmit(values: NewsFormValues) {
    if (!user) return; // Removed editor check

    setIsSaving(true);
    try {
      const articleData = {
        ...values,
        authorId: user.uid,
        authorName: user.displayName || user.email,
        updatedAt: serverTimestamp(),
        // Only set createdAt if it's a new article
        ...(articleId ? {} : { createdAt: serverTimestamp() }),
      };

      const docRef = articleId
        ? doc(firestore, 'news', articleId)
        : doc(collection(firestore, 'news')); // Creates a new doc ref if no ID

      // If it's a new article, we need to add the generated ID to the data
      if (!articleId) {
        articleData.slug = slugify(values.title || docRef.id);
        if (!values.slug) {
            form.setValue('slug', articleData.slug);
        }
      }

      await setDoc(docRef, articleData, { merge: true });

      toast({
        title: 'Thành công!',
        description: `Bài viết đã được ${
          articleId ? 'cập nhật' : 'tạo'
        } thành công.`,
      });
      router.push('/admin/content/news');
      router.refresh();
    } catch (error) {
      console.error('Error saving article:', error);
      toast({
        variant: 'destructive',
        title: 'Có lỗi xảy ra',
        description: 'Không thể lưu bài viết. Vui lòng thử lại.',
      });
    } finally {
      setIsSaving(false);
    }
  }
  
    if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-8">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-64 w-full" />
             <div className="flex justify-end gap-4">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
             </div>
          </CardContent>
        </Card>
      </div>
    );
  }


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
          <Button type="button" variant="outline" size="sm" asChild>
            <Link href="/admin/content/news">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại danh sách
            </Link>
          </Button>
          <div className="flex items-center gap-4">
            <Button
              type="submit"
              disabled={isSaving}
              className="min-w-[120px]"
            >
              {isSaving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {isSaving ? 'Đang lưu...' : 'Lưu bài viết'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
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
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nội dung chính</FormLabel>
                      <FormControl>
                        <div className="border rounded-md">
                          <TiptapMenuBar editor={editor} />
                          {/* <EditorContent editor={editor} /> */}
                          <div className="prose dark:prose-invert min-h-[400px] max-w-none rounded-b-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                            Tiptap editor is temporarily disabled due to dependency issues.
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Cấu hình SEO</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="slug"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>URL Slug</FormLabel>
                      <FormControl>
                        <Input placeholder="tieu-de-bai-viet" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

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
                            <div className="text-center text-gray-500">
                              <UploadCloud className="mx-auto h-12 w-12" />
                              <p>Kéo thả hoặc nhấn để tải ảnh lên</p>
                            </div>
                          )}
                          <Input
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            accept="image/*"
                            onChange={handleThumbnailUpload}
                          />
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
