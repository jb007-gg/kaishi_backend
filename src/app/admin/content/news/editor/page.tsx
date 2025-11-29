
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { v4 as uuidv4 } from 'uuid';

import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
} from 'firebase/storage';
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  collection,
} from 'firebase/firestore';
import { useFirestore, useUser, initializeFirebase } from '@/firebase';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import {
  ArrowLeft,
  Loader2,
  Heading1,
  Heading2,
  Heading3,
  Pilcrow,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Link as LinkIcon,
  ImageIcon,
  Table,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { toast as sonnerToast } from 'sonner';
import {
  useEditor,
  EditorContent,
  type Editor,
} from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TiptapLink from '@tiptap/extension-link';
import TiptapImage from '@tiptap/extension-image';
import TiptapTable from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import TextAlign from '@tiptap/extension-text-align';
import UnderlineExtension from '@tiptap/extension-underline';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const formSchema = z.object({
  title: z.string().min(1, 'Tiêu đề không được để trống.'),
  slug: z.string().min(1, 'Slug không được để trống.'),
  content: z.string().optional(),
  thumbnailUrl: z.string().optional(),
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

const EditorToolbar = ({ editor, onImageUploadClick }: { editor: Editor | null, onImageUploadClick: () => void }) => {
  if (!editor) return null;

  const setLink = useCallback(() => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  return (
    <div className="sticky top-[80px] z-10 bg-background/80 backdrop-blur-sm border-b border-border p-2">
      <TooltipProvider delayDuration={0}>
        <div className="flex flex-wrap items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="ghost" size="sm" className="w-28 justify-start">
                {editor.isActive('heading', { level: 1 }) && <><Heading1 className="mr-2 h-4 w-4" /> Heading 1</>}
                {editor.isActive('heading', { level: 2 }) && <><Heading2 className="mr-2 h-4 w-4" /> Heading 2</>}
                {editor.isActive('heading', { level: 3 }) && <><Heading3 className="mr-2 h-4 w-4" /> Heading 3</>}
                {!editor.isActive('heading') && <><Pilcrow className="mr-2 h-4 w-4" /> Normal</>}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => editor.chain().focus().setParagraph().run()}>
                <Pilcrow className="mr-2 h-4 w-4" /> Normal
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
                <Heading1 className="mr-2 h-4 w-4" /> Heading 1
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
                <Heading2 className="mr-2 h-4 w-4" /> Heading 2
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
                <Heading3 className="mr-2 h-4 w-4" /> Heading 3
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="h-6 border-l mx-2"/>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('bold') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleBold().run()}><Bold /></Button></TooltipTrigger><TooltipContent>Bold</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('italic') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleItalic().run()}><Italic /></Button></TooltipTrigger><TooltipContent>Italic</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('underline') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleUnderline().run()}><Underline /></Button></TooltipTrigger><TooltipContent>Underline</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('strike') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleStrike().run()}><Strikethrough /></Button></TooltipTrigger><TooltipContent>Strikethrough</TooltipContent></Tooltip>
          <div className="h-6 border-l mx-2"/>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button type="button" variant="ghost" size="icon" ><AlignLeft /></Button></DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => editor.chain().focus().setTextAlign('left').run()}><AlignLeft className="mr-2 h-4 w-4"/> Left</DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().setTextAlign('center').run()}><AlignCenter className="mr-2 h-4 w-4"/> Center</DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().setTextAlign('right').run()}><AlignRight className="mr-2 h-4 w-4"/> Right</DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().setTextAlign('justify').run()}><AlignJustify className="mr-2 h-4 w-4"/> Justify</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="h-6 border-l mx-2"/>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('bulletList') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleBulletList().run()}><List /></Button></TooltipTrigger><TooltipContent>Bullet List</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('orderedList') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleOrderedList().run()}><ListOrdered /></Button></TooltipTrigger><TooltipContent>Ordered List</TooltipContent></Tooltip>
          <div className="h-6 border-l mx-2"/>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('link') ? 'secondary' : 'ghost'} size="icon" onClick={setLink}><LinkIcon /></Button></TooltipTrigger><TooltipContent>Insert Link</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant="ghost" size="icon" onClick={onImageUploadClick}><ImageIcon /></Button></TooltipTrigger><TooltipContent>Insert Image</TooltipContent></Tooltip>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button type="button" variant="ghost" size="icon"><Table /></Button></DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>Insert Table</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => editor.chain().focus().addColumnBefore().run()} disabled={!editor.can().addColumnBefore()}>Add Column Before</DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().addColumnAfter().run()} disabled={!editor.can().addColumnAfter()}>Add Column After</DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().deleteColumn().run()} disabled={!editor.can().deleteColumn()}>Delete Column</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => editor.chain().focus().addRowBefore().run()} disabled={!editor.can().addRowBefore()}>Add Row Before</DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().addRowAfter().run()} disabled={!editor.can().addRowAfter()}>Add Row After</DropdownMenuItem>
              <DropdownMenuItem onClick={() => editor.chain().focus().deleteRow().run()} disabled={!editor.can().deleteRow()}>Delete Row</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => editor.chain().focus().deleteTable().run()} disabled={!editor.can().deleteTable()}>Delete Table</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TooltipProvider>
    </div>
  );
};


export function NewsEditor({ articleId }: NewsEditorProps) {
  const router = useRouter();
  const firestore = useFirestore();
  const { user } = useUser();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(!!articleId);
  const imageUploadRef = useRef<HTMLInputElement>(null);

  const form = useForm<NewsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', slug: '', content: '', thumbnailUrl: '' },
  });

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] }, table: false }),
      UnderlineExtension,
      TiptapImage,
      TiptapLink.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Bắt đầu viết...' }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      TiptapTable.configure({ resizable: true }), TableRow, TableHeader, TableCell,
    ],
    content: '',
    onUpdate: ({ editor }) => {
      form.setValue('content', editor.getHTML(), { shouldValidate: true });
    },
    editorProps: {
      attributes: {
        class: 'prose dark:prose-invert max-w-none focus:outline-none',
      },
    },
  });

  useEffect(() => {
    if (articleId && firestore && editor) {
      const fetchArticle = async () => {
        setIsLoading(true);
        try {
          const docRef = doc(firestore, 'news', articleId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            form.reset(data as NewsFormValues);
            editor.commands.setContent(data.content || '');
            if (!form.getValues('thumbnailUrl') && data.content) {
                const firstImage = (new DOMParser().parseFromString(data.content, 'text/html')).querySelector('img');
                if(firstImage) form.setValue('thumbnailUrl', firstImage.src);
            }
          } else {
            sonnerToast.error('Lỗi', { description: 'Không tìm thấy bài viết.' });
            router.push('/admin/content/news');
          }
        } catch (error) {
          console.error(error);
          sonnerToast.error('Lỗi', { description: 'Không thể tải bài viết.' });
        } finally {
          setIsLoading(false);
        }
      };
      fetchArticle();
    }
  }, [articleId, firestore, router, form, editor]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    form.setValue('title', title);
    form.setValue('slug', slugify(title), { shouldValidate: true });
  };
  
  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!editor) return;
    const file = event.target.files?.[0];
    if (!file) return;

    const { storage } = initializeFirebase();
    const uniqueId = uuidv4();
    const fileRef = storageRef(storage, `news_images/${uniqueId}-${file.name}`);
    const toastId = sonnerToast.loading('Đang tải ảnh lên...', { description: 'Vui lòng chờ.' });
    
    try {
      await uploadBytes(fileRef, file);
      const downloadURL = await getDownloadURL(fileRef);
      editor.chain().focus().setImage({ src: downloadURL }).run();
      
      // Set as thumbnail if it's the first image uploaded
      if (!form.getValues('thumbnailUrl')) {
          form.setValue('thumbnailUrl', downloadURL);
      }

      sonnerToast.success('Thành công', { id: toastId, description: 'Ảnh đã được tải lên.' });
    } catch (error) {
      console.error('Image upload failed:', error);
      sonnerToast.error('Lỗi', { id: toastId, description: 'Tải ảnh thất bại. Vui lòng thử lại.' });
    } finally {
       if(imageUploadRef.current) imageUploadRef.current.value = '';
    }
  };

  async function onSubmit(values: NewsFormValues) {
    if (!user || !editor) return;
    setIsSaving(true);
    try {
      // Auto-set thumbnail from first image if not set
      if (!values.thumbnailUrl && values.content) {
          const firstImage = (new DOMParser().parseFromString(values.content, 'text/html')).querySelector('img');
          if (firstImage) {
              values.thumbnailUrl = firstImage.src;
          }
      }
        
      const articleData = {
        ...values,
        authorId: user.uid,
        authorName: user.displayName || user.email,
        updatedAt: serverTimestamp(),
        ...(!articleId && {createdAt: serverTimestamp()}),
      };
      
      const docRef = articleId ? doc(firestore, 'news', articleId) : doc(collection(firestore, 'news'));
      await setDoc(docRef, articleData, { merge: true });

      sonnerToast.success('Thành công!', { description: `Bài viết đã được ${articleId ? 'cập nhật' : 'tạo'} thành công.` });
      router.push('/admin/content/news');
      router.refresh();
    } catch (error) {
      console.error('Error saving article:', error);
      sonnerToast.error('Có lỗi xảy ra', { description: 'Không thể lưu bài viết. Vui lòng thử lại.' });
    } finally {
      setIsSaving(false);
    }
  }
  
  if (isLoading) {
    return (
      <div className="p-8"><Skeleton className="h-10 w-48 mb-6" /><div className="bg-background border rounded-lg p-8 space-y-6"><Skeleton className="h-12 w-full" /><Skeleton className="h-[500px] w-full" /></div></div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col h-full">
        <input type="file" ref={imageUploadRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
        <div className="flex items-center justify-between p-4 border-b">
          <Button type="button" variant="outline" size="sm" asChild>
            <Link href="/admin/content/news"><ArrowLeft className="mr-2 h-4 w-4" />Quay lại danh sách</Link>
          </Button>
          <div className="flex items-center gap-4">
            <Button type="submit" disabled={isSaving} className="min-w-[120px]">
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSaving ? 'Đang lưu...' : (articleId ? 'Cập nhật' : 'Xuất bản')}
            </Button>
          </div>
        </div>
        
        <EditorToolbar editor={editor} onImageUploadClick={() => imageUploadRef.current?.click()} />
        
        <div className="flex-grow bg-gray-100 dark:bg-gray-900 p-4 sm:p-8 overflow-y-auto">
            <div className="mx-auto max-w-4xl bg-background shadow rounded-lg p-8 md:p-12">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Tiêu đề bài viết..."
                          className="border-none text-3xl md:text-4xl font-bold p-0 focus-visible:ring-0 shadow-none h-auto"
                          {...field}
                          onChange={handleTitleChange}
                        />
                      </FormControl>
                      <FormMessage className="mt-2" />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="slug"
                  render={({ field }) => (
                     <FormItem className="mt-2">
                        <FormControl>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <span>/news/</span>
                            <Input className="border-none p-0 focus-visible:ring-0 shadow-none h-auto" {...field} />
                          </div>
                        </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="mt-8">
                    <EditorContent editor={editor} />
                </div>
            </div>
        </div>
      </form>
    </Form>
  );
}
