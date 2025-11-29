
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  collection,
  query,
  orderBy,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  PlusCircle,
  MoreHorizontal,
  Pencil,
  Trash2,
  Image as ImageIcon,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface NewsArticle {
  id: string;
  title: string;
  authorName: string;
  createdAt: { seconds: number; nanoseconds: number };
  thumbnailUrl: string;
}

export default function AdminNewsListPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null
  );

  const newsCollectionRef = useMemoFirebase(
    () => collection(firestore, 'news'),
    [firestore]
  );
  const newsQuery = useMemoFirebase(
    () => newsCollectionRef && query(newsCollectionRef, orderBy('createdAt', 'desc')),
    [newsCollectionRef]
  );

  const {
    data: articles,
    isLoading,
    error,
  } = useCollection<NewsArticle>(newsQuery);

  const handleDeleteClick = (article: NewsArticle) => {
    setSelectedArticle(article);
    setShowDeleteAlert(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedArticle) return;

    try {
      await deleteDoc(doc(firestore, 'news', selectedArticle.id));
      toast({
        title: 'Thành công',
        description: `Đã xóa bài viết "${selectedArticle.title}".`,
      });
    } catch (e) {
      console.error('Error deleting document: ', e);
      toast({
        variant: 'destructive',
        title: 'Có lỗi xảy ra',
        description: 'Không thể xóa bài viết. Vui lòng thử lại.',
      });
    } finally {
      setShowDeleteAlert(false);
      setSelectedArticle(null);
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Quản lý Tin tức</h1>
          <Button asChild>
            <Link href="/admin/content/news/create">
              <PlusCircle className="mr-2 h-4 w-4" />
              Viết bài mới
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Danh sách bài viết</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Ảnh bìa</TableHead>
                  <TableHead>Tiêu đề</TableHead>
                  <TableHead>Tác giả</TableHead>
                  <TableHead>Ngày tạo</TableHead>
                  <TableHead className="text-right">Hành động</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading &&
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton className="h-12 w-12 rounded-md" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-3/4" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-1/2" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-2/3" />
                      </TableCell>
                      <TableCell className="text-right">
                        <Skeleton className="h-8 w-8 ml-auto" />
                      </TableCell>
                    </TableRow>
                  ))}
                {!isLoading && articles && articles.length > 0 &&
                  articles.map((article) => (
                    <TableRow key={article.id}>
                      <TableCell>
                        {article.thumbnailUrl ? (
                          <Image
                            src={article.thumbnailUrl}
                            alt={article.title}
                            width={64}
                            height={64}
                            className="rounded-md object-cover aspect-square"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-md bg-muted flex items-center justify-center">
                            <ImageIcon className="w-6 h-6 text-muted-foreground" />
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="font-medium">
                        {article.title}
                      </TableCell>
                      <TableCell>{article.authorName}</TableCell>
                      <TableCell>
                        {article.createdAt
                          ? format(
                              new Date(article.createdAt.seconds * 1000),
                              'dd/MM/yyyy'
                            )
                          : 'N/A'}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Mở menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/admin/content/news/${article.id}/edit`}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Chỉnh sửa
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleDeleteClick(article)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Xóa
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                 {!isLoading && (!articles || articles.length === 0) && (
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                        Chưa có bài viết nào.
                        </TableCell>
                    </TableRow>
                )}
              </TableBody>
            </Table>
             {error && (
                <div className="mt-4 text-center text-red-500">
                    <p>Đã xảy ra lỗi khi tải dữ liệu.</p>
                </div>
             )}
          </CardContent>
        </Card>
      </div>
      <AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bạn có chắc chắn muốn xóa?</AlertDialogTitle>
            <AlertDialogDescription>
              Hành động này không thể được hoàn tác. Bài viết &quot;{selectedArticle?.title}&quot; sẽ bị xóa vĩnh viễn.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90">
              Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
