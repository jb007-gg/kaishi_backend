
'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  collection,
  query,
  orderBy,
  deleteDoc,
  doc,
  writeBatch,
  serverTimestamp
} from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
  Upload,
  Loader2,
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
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import * as XLSX from 'xlsx';
import type { DetailedSpecs } from '@/lib/types';


// Define the structure of a Product, mirroring the Firestore schema
interface Product {
  id: string;
  name: string;
  category?: string;
  coverImage?: string;
}

// Slugify function
function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-'); // Replace multiple - with single -
}

// ImportExcelButton Component
function ImportExcelButton() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      parseAndImport(file);
    }
  };

  const parseAndImport = (file: File) => {
    setIsImporting(true);
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json: any[] = XLSX.utils.sheet_to_json(worksheet);

        if (json.length === 0) {
          toast({ variant: 'destructive', title: 'Lỗi', description: 'File Excel rỗng hoặc không có dữ liệu.' });
          return;
        }

        const batch = writeBatch(firestore);

        json.forEach(row => {
          if (!row.name) return; // Skip rows without a name

          const slug = slugify(row.name);
          const productRef = doc(collection(firestore, 'products'), slug);
          
          const detailedSpecs: Partial<DetailedSpecs> = {};
          const productData: any = {
            name: row.name,
            slug: slug,
            coverImage: "",
            galleryImages: [],
            category: row.category || 'scooter',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };

          // Map spec columns to nested detailedSpecs object
          Object.keys(row).forEach(key => {
            if (key.startsWith('spec_')) {
              const specKey = key.substring(5) as keyof DetailedSpecs;
              detailedSpecs[specKey] = row[key];
            }
          });
          
          productData.detailedSpecs = detailedSpecs;

          batch.set(productRef, productData);
        });

        await batch.commit();
        
        toast({
          title: 'Thành công!',
          description: `Đã nhập thành công ${json.length} sản phẩm.`,
        });

      } catch (error) {
        console.error("Error importing products:", error);
        toast({
          variant: 'destructive',
          title: 'Đã xảy ra lỗi',
          description: 'Không thể nhập sản phẩm. Vui lòng kiểm tra file và thử lại.',
        });
      } finally {
        setIsImporting(false);
        if (fileInputRef.current) {
          fileInputRef.current.value = ''; // Reset file input
        }
      }
    };
    
    reader.onerror = () => {
        toast({ variant: 'destructive', title: 'Lỗi', description: 'Không thể đọc file.' });
        setIsImporting(false);
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".xlsx, .xls"
      />
      <Button
        onClick={() => fileInputRef.current?.click()}
        disabled={isImporting}
        className="bg-green-600 hover:bg-green-700"
      >
        {isImporting ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-2 h-4 w-4" />
        )}
        {isImporting ? 'Đang nhập...' : 'Import Excel'}
      </Button>
    </>
  );
}


export default function AdminProductsPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const productsCollectionRef = useMemoFirebase(
    () => collection(firestore, 'products'),
    [firestore]
  );
  const productsQuery = useMemoFirebase(
    () => productsCollectionRef && query(productsCollectionRef, orderBy('name', 'asc')),
    [productsCollectionRef]
  );

  const {
    data: products,
    isLoading,
    error,
  } = useCollection<Product>(productsQuery);

  const handleDeleteClick = (product: Product) => {
    setSelectedProduct(product);
    setShowDeleteAlert(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedProduct || !firestore) return;

    try {
      await deleteDoc(doc(firestore, 'products', selectedProduct.id));
      toast({
        title: 'Success',
        description: `Product "${selectedProduct.name}" has been deleted.`,
      });
    } catch (e) {
      console.error('Error deleting document: ', e);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Could not delete the product. Please try again.',
      });
    } finally {
      setShowDeleteAlert(false);
      setSelectedProduct(null);
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Quản lý Sản phẩm</h1>
            <p className="text-muted-foreground">
              Thêm mới, chỉnh sửa, và quản lý tất cả sản phẩm của bạn.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ImportExcelButton />
            <Button asChild>
              <Link href="/admin/products/create">
                <PlusCircle className="mr-2 h-4 w-4" />
                Thêm sản phẩm
              </Link>
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Danh sách sản phẩm</CardTitle>
            <CardDescription>
              Tổng cộng có {products?.length ?? '...'} sản phẩm.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Ảnh</TableHead>
                  <TableHead>Tên sản phẩm</TableHead>
                  <TableHead>Phân loại</TableHead>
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
                        <Skeleton className="h-6 w-20" />
                      </TableCell>
                      <TableCell className="text-right">
                        <Skeleton className="h-8 w-8 ml-auto" />
                      </TableCell>
                    </TableRow>
                  ))}
                {!isLoading && products && products.length > 0 &&
                  products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        {product.coverImage ? (
                          <Image
                            src={product.coverImage}
                            alt={product.name}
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
                        {product.name}
                      </TableCell>
                      <TableCell>
                        {product.category ? <Badge variant="secondary">{product.category}</Badge> : '-'}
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
                              <Link href={`/admin/products/${product.id}/edit`}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Chỉnh sửa
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleDeleteClick(product)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Xóa
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                 {!isLoading && (!products || products.length === 0) && (
                    <TableRow>
                        <TableCell colSpan={4} className="h-24 text-center">
                        Chưa có sản phẩm nào.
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
              Hành động này không thể được hoàn tác. Sản phẩm &quot;{selectedProduct?.name}&quot; sẽ bị xóa vĩnh viễn.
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
