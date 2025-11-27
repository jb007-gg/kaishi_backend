
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useUser } from '@/firebase/provider';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminDashboardPage() {
  const { user, isUserLoading } = useUser();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Doanh thu tháng này</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">1,250,000,000 VNĐ</p>
            <p className="text-xs text-muted-foreground mt-1">
              +15.2% so với tháng trước
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Đơn hàng mới</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">32</p>
            <p className="text-xs text-muted-foreground mt-1">
              +5 so với hôm qua
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Khách hàng mới</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">150</p>
            <p className="text-xs text-muted-foreground mt-1">
              +10.1% so với tháng trước
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Sản phẩm tồn kho</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">1,204</p>
            <p className="text-xs text-muted-foreground mt-1">
              Cần nhập thêm 50 Zgoo
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Firebase Connection Status</CardTitle>
          </CardHeader>
          <CardContent>
            {isUserLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            ) : user ? (
              <div>
                <p className="text-sm font-medium">
                  Logged In User:
                  <span className="font-normal text-muted-foreground ml-2">
                    {user.email}
                  </span>
                </p>
                <p className="text-sm font-medium mt-1">
                  User ID:
                  <span className="font-normal text-muted-foreground ml-2">
                    {user.uid}
                  </span>
                </p>
              </div>
            ) : (
              <p className="text-sm text-destructive">Not logged in.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Chưa có hoạt động nào.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
