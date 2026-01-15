
'use client';

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Settings,
  Megaphone,
  FileText,
  Tags,
  Download,
} from 'lucide-react';

export type MenuItem = {
  label: string;
  icon: React.ElementType;
  path: string;
  children?: MenuItem[];
};

export const MENU_ITEMS: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/admin/dashboard',
  },
  {
    label: 'Đơn hàng',
    icon: ShoppingCart,
    path: '/admin/orders',
  },
  {
    label: 'Sản phẩm',
    icon: Package,
    path: '/admin/products',
  },
  {
    label: 'Nội dung',
    icon: FileText,
    path: '/admin/content',
    children: [
      {
        label: 'Tin tức',
        icon: FileText, // Placeholder
        path: '/admin/content/news',
      },
       {
        label: 'Trang',
        icon: FileText,
        path: '/admin/content/pages',
      },
    ],
  },
  {
    label: 'Khách hàng',
    icon: Users,
    path: '/admin/customers',
  },
  {
    label: 'Marketing',
    icon: Megaphone,
    path: '/admin/marketing',
  },
  {
    label: 'Cài đặt',
    icon: Settings,
    path: '/admin/settings',
    children: [
       {
        label: 'Chung',
        icon: Settings,
        path: '/admin/settings/general',
      },
      {
        label: 'Tải tài nguyên',
        icon: Download,
        path: '/admin/download-assets',
      },
    ]
  },
];
