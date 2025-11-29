
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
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
  Bold,
  Italic,
  Strikethrough,
  Underline,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Link as LinkIcon,
  ImageIcon,
  Trash2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { toast as sonnerToast } from 'sonner';
import { useEditor, EditorContent, type Editor, Node } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TiptapLink from '@tiptap/extension-link';
import TiptapImage from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import UnderlineExtension from '@tiptap/extension-underline';
import Heading from '@tiptap/extension-heading';
import { cn } from '@/lib/utils';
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

interface TocItem {
    id: string;
    level: number;
    text: string;
    children: TocItem[];
}

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

const EditorToolbar = ({ editor }: { editor: Editor | null }) => {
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
  
  const handleImageClick = () => {
    document.getElementById('content-image-upload')?.click();
  }

  return (
     <div className="border-b bg-background sticky top-20 z-10 p-2">
      <TooltipProvider delayDuration={0}>
        <div className="flex flex-wrap items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button type="button" variant={editor.isActive('heading', { level: 1 }) ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
                <Heading1 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Heading 1</TooltipContent>
          </Tooltip>
           <Tooltip>
            <TooltipTrigger asChild>
              <Button type="button" variant={editor.isActive('heading', { level: 2 }) ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
                <Heading2 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Heading 2</TooltipContent>
          </Tooltip>
           <Tooltip>
            <TooltipTrigger asChild>
              <Button type="button" variant={editor.isActive('heading', { level: 3 }) ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
                <Heading3 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Heading 3</TooltipContent>
          </Tooltip>
          <div className="h-6 border-l mx-2"/>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('bold') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleBold().run()}><Bold /></Button></TooltipTrigger><TooltipContent>Bold</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('italic') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleItalic().run()}><Italic /></Button></TooltipTrigger><TooltipContent>Italic</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('underline') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleUnderline().run()}><Underline /></Button></TooltipTrigger><TooltipContent>Underline</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('strike') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleStrike().run()}><Strikethrough /></Button></TooltipTrigger><TooltipContent>Strikethrough</TooltipContent></Tooltip>
          <div className="h-6 border-l mx-2"/>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive({ textAlign: 'left' }) ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().setTextAlign('left').run()}><AlignLeft /></Button></TooltipTrigger><TooltipContent>Align Left</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive({ textAlign: 'center' }) ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().setTextAlign('center').run()}><AlignCenter /></Button></TooltipTrigger><TooltipContent>Align Center</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive({ textAlign: 'right' }) ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().setTextAlign('right').run()}><AlignRight /></Button></TooltipTrigger><TooltipContent>Align Right</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive({ textAlign: 'justify' }) ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().setTextAlign('justify').run()}><AlignJustify /></Button></TooltipTrigger><TooltipContent>Align Justify</TooltipContent></Tooltip>
          <div className="h-6 border-l mx-2"/>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('bulletList') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleBulletList().run()}><List /></Button></TooltipTrigger><TooltipContent>Bullet List</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('orderedList') ? 'secondary' : 'ghost'} size="icon" onClick={() => editor.chain().focus().toggleOrderedList().run()}><ListOrdered /></Button></TooltipTrigger><TooltipContent>Ordered List</TooltipContent></Tooltip>
          <div className="h-6 border-l mx-2"/>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant={editor.isActive('link') ? 'secondary' : 'ghost'} size="icon" onClick={setLink}><LinkIcon /></Button></TooltipTrigger><TooltipContent>Insert Link</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><Button type="button" variant="ghost" size="icon" onClick={handleImageClick}><ImageIcon /></Button></TooltipTrigger><TooltipContent>Insert Image</TooltipContent></Tooltip>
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
  const coverImageUploadRef = useRef<HTMLInputElement>(null);
  const contentImageUploadRef = useRef<HTMLInputElement>(null);
  const [tocItems, setTocItems] = useState<TocItem[]>([]);

  const form = useForm<NewsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', slug: '', content: '', thumbnailUrl: '' },
  });

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: false }),
      Heading.configure({ levels: [1, 2, 3] }).extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            id: {
              default: null,
              parseHTML: (element) => element.getAttribute('id'),
              renderHTML: (attributes) => {
                if (!attributes.id) {
                  return {};
                }
                return { id: attributes.id };
              },
            },
          };
        },
        onCreate() {
            // This is a bit of a hack to ensure new headings get an ID immediately.
            // A more robust solution might involve a custom command or transaction listener.
            if (!this.editor.state.selection.$from.parent.attrs.id) {
                this.editor.state.tr.setNodeMarkup(this.editor.state.selection.from - 1, undefined, {
                    ...this.editor.state.selection.$from.parent.attrs,
                    id: uuidv4(),
                });
            }
        },
      }),
      UnderlineExtension,
      TiptapImage.configure({ inline: false }),
      TiptapLink.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Bắt đầu viết nội dung ở đây...' }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    content: form.getValues('content') || '',
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      form.setValue('content', html, { shouldValidate: true, shouldDirty: true });
      
      const transaction = editor.state.tr;
      const headings: { text: string; level: number; id: string }[] = [];
      
      editor.state.doc.descendants((node, pos) => {
          if (node.type.name === 'heading' && [1, 2, 3].includes(node.attrs.level)) {
              let id = node.attrs.id;
              if (!id) {
                  id = slugify(node.textContent) || uuidv4();
                  transaction.setNodeMarkup(pos, undefined, { ...node.attrs, id });
              }
              headings.push({
                  level: node.attrs.level,
                  text: node.textContent,
                  id: id,
              });
          }
      });
      
      if(transaction.docChanged){
          editor.view.dispatch(transaction);
      }
      
      // New, more robust TOC generation logic
      const buildToc = (headings: { text: string; level: number; id: string }[]): TocItem[] => {
          const root: TocItem = { id: 'root', level: 0, text: 'Root', children: [] };
          const stack: TocItem[] = [root];

          for (const heading of headings) {
              const item: TocItem = { ...heading, children: [] };
              
              // Go up the stack to find the correct parent
              while (stack[stack.length - 1].level >= item.level) {
                  stack.pop();
              }
              
              // Add the current item to its parent's children
              stack[stack.length - 1].children.push(item);
              
              // Push the current item onto the stack to be a potential parent for subsequent items
              stack.push(item);
          }
          return root.children;
      };

      setTocItems(buildToc(headings));
    },
    editorProps: {
      attributes: {
        class: 'prose dark:prose-invert max-w-none focus:outline-none p-1',
      },
    },
  });

  useEffect(() => {
    if (editor && !editor.isDestroyed) {
        const currentContent = form.getValues('content');
        const editorContent = editor.getHTML();
        if (currentContent !== editorContent) {
            editor.commands.setContent(currentContent || '', false);
        }
    }
  }, [form.watch('content'), editor]);


  useEffect(() => {
    if (articleId && firestore) {
      const fetchArticle = async () => {
        setIsLoading(true);
        try {
          const docRef = doc(firestore, 'news', articleId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            form.reset(data as NewsFormValues);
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
  }, [articleId, firestore, router, form]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    form.setValue('title', title);
    if (!form.formState.dirtyFields.slug) {
      form.setValue('slug', slugify(title), { shouldValidate: true });
    }
  };
  
  const uploadImage = async (file: File): Promise<string> => {
    const { storage } = initializeFirebase();
    const uniqueId = uuidv4();
    const fileRef = storageRef(storage, `news_images/${uniqueId}-${file.name}`);
    const toastId = sonnerToast.loading('Đang tải ảnh lên...');
    try {
      await uploadBytes(fileRef, file);
      const downloadURL = await getDownloadURL(fileRef);
      sonnerToast.success('Thành công', { id: toastId, description: 'Ảnh đã được tải lên.' });
      return downloadURL;
    } catch (error) {
      console.error('Image upload failed:', error);
      sonnerToast.error('Lỗi', { id: toastId, description: 'Tải ảnh thất bại.' });
      throw error;
    }
  };

  const handleCoverImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const downloadURL = await uploadImage(file);
      form.setValue('thumbnailUrl', downloadURL, { shouldValidate: true, shouldDirty: true });
    } finally {
      if (coverImageUploadRef.current) coverImageUploadRef.current.value = '';
    }
  };
  
  const handleContentImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!editor) return;
    const file = event.target.files?.[0];
    if (!file) return;
    try {
        const downloadURL = await uploadImage(file);
        editor.chain().focus().setImage({ src: downloadURL }).run();
    } finally {
        if(contentImageUploadRef.current) contentImageUploadRef.current.value = '';
    }
  }

  const removeCoverImage = () => {
    form.setValue('thumbnailUrl', '', { shouldValidate: true, shouldDirty: true });
  }

  async function onSubmit(values: NewsFormValues) {
    if (!user || !editor) return;
    setIsSaving(true);
    try {
      const finalHtml = editor.getHTML();

      const articleData = {
        ...values,
        content: finalHtml,
        authorId: user.uid,
        authorName: user.displayName || user.email,
        updatedAt: serverTimestamp(),
        ...(!articleId && { createdAt: serverTimestamp() }),
      };
      
      const idToUse = articleId || uuidv4();
      const docRef = doc(firestore, 'news', idToUse);
      
      if(!articleData.slug) {
        articleData.slug = slugify(articleData.title);
      }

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
  
  const handleTocClick = (id: string) => {
    // Find the editor's content area
    const editorElement = document.querySelector('.ProseMirror');
    if (!editorElement) return;

    // Find the heading within the editor's content area
    const element = editorElement.querySelector(`[id="${id}"]`);
    if (element) {
        const toolbar = document.querySelector('.sticky.top-20'); // Adjust selector if needed
        const toolbarHeight = toolbar?.clientHeight || 80; // Fallback height
        
        const elementRect = element.getBoundingClientRect();
        const absoluteElementTop = elementRect.top + window.scrollY;
        
        const scrollToPosition = absoluteElementTop - toolbarHeight - 20; // 20px extra space

        window.scrollTo({
            top: scrollToPosition,
            behavior: 'smooth',
        });
    }
  };
  
  const TocList = ({ items }: { items: TocItem[] }) => {
    return (
        <ul className="space-y-2">
            {items.map((item) => (
                <li key={item.id}>
                    <button
                        type="button"
                        onClick={() => handleTocClick(item.id)}
                        className={cn("text-sm text-left text-muted-foreground hover:text-primary transition-colors w-full", {
                            "pl-4": item.level === 2,
                            "pl-8": item.level === 3,
                        })}
                    >
                        {item.text}
                    </button>
                    {item.children.length > 0 && (
                        <div className="mt-2">
                           <TocList items={item.children} />
                        </div>
                    )}
                </li>
            ))}
        </ul>
    );
};


  if (isLoading) {
    return (
      <div className="p-8">
        <div className="space-y-4">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-8 w-full" />
            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8 space-y-4">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-[500px] w-full" />
                </div>
                <div className="col-span-4 space-y-4">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col h-full">
        <input id="cover-image-upload" type="file" ref={coverImageUploadRef} onChange={handleCoverImageUpload} accept="image/*" className="hidden" />
        <input id="content-image-upload" type="file" ref={contentImageUploadRef} onChange={handleContentImageUpload} accept="image/*" className="hidden" />
        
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
        
        <div className="flex-grow grid grid-cols-12 gap-8 bg-gray-50 dark:bg-gray-900/50 p-8">
            <main className="col-span-12 lg:col-span-9">
                <div className="bg-background shadow rounded-lg h-full flex flex-col">
                    <div className="p-6">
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
                    </div>
                    <EditorToolbar editor={editor} />
                    <div className="flex-grow p-6 overflow-y-auto">
                        <EditorContent editor={editor} />
                    </div>
                </div>
            </main>

            <aside className="col-span-12 lg:col-span-3 space-y-6">
                 {/* Table of Contents */}
                 <div className="sticky top-24">
                    <div className="bg-background shadow rounded-lg p-6">
                        <h3 className="font-semibold text-lg mb-4">Mục lục</h3>
                        {tocItems.length > 0 ? (
                           <TocList items={tocItems} />
                        ) : (
                            <p className="text-xs text-muted-foreground">Chưa có tiêu đề nào trong bài viết.</p>
                        )}
                    </div>
                </div>
                <div className="bg-background shadow rounded-lg p-6">
                    <h3 className="font-semibold text-lg mb-4">Ảnh bìa (Thumbnail)</h3>
                    <FormField
                        control={form.control}
                        name="thumbnailUrl"
                        render={({ field }) => (
                            <FormItem>
                                {field.value ? (
                                    <div className="relative group">
                                        <Image src={field.value} alt="Cover image preview" width={500} height={300} className="w-full h-auto rounded-md object-cover" />
                                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <Button type="button" size="icon" variant="destructive" onClick={removeCoverImage}>
                                                <Trash2 />
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <button 
                                        type="button" 
                                        onClick={() => coverImageUploadRef.current?.click()}
                                        className="w-full aspect-[16/9] border-2 border-dashed rounded-md flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors"
                                    >
                                        <ImageIcon className="h-8 w-8 mb-2" />
                                        <span>Tải ảnh lên</span>
                                    </button>
                                )}
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <div className="bg-background shadow rounded-lg p-6">
                     <h3 className="font-semibold text-lg mb-4">Cấu hình</h3>
                     <FormField
                      control={form.control}
                      name="slug"
                      render={({ field }) => (
                         <FormItem className="mt-2">
                            <label className="text-sm font-medium">Slug (URL)</label>
                            <FormControl>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                                <span className="flex-shrink-0">/news/</span>
                                <Input className="border-gray-200 p-1 focus-visible:ring-1 shadow-none h-auto flex-grow" {...field} />
                              </div>
                            </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
            </aside>
        </div>
      </form>
    </Form>
  );
}

    