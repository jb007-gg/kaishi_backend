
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
} from 'lucide-react';

export type MenuItem = {
  label: string;
  icon: React.ElementType;
  path: string;
  children?: MenuItem[];
};

export const MENU_ITEMS: MenuItem[] = [
  {
    label: 'Thống kê',
    icon: LayoutDashboard,
    path: '/admin/dashboard',
  },
  {
    label: 'Bán hàng',
    icon: ShoppingCart,
    path: '/admin/orders',
  },
  {
    label: 'Quản lý sản phẩm',
    icon: Package,
    path: '/admin/products',
    children: [
      {
        label: 'Tất cả sản phẩm',
        icon: Package, // Placeholder, can be more specific
        path: '/admin/products',
      },
      {
        label: 'Tồn kho',
        icon: Package,
        path: '/admin/products/inventory',
      },
      {
        label: 'Bộ sưu tập',
        icon: Package,
        path: '/admin/products/collections',
      },
    ],
  },
  {
    label: 'Quản lý thuộc tính',
    icon: Tags,
    path: '/admin/attributes',
    children: [
      {
        label: 'Màu sắc',
        icon: Tags,
        path: '/admin/attributes/colors',
      },
      {
        label: 'Loại Pin',
        icon: Tags,
        path: '/admin/attributes/battery-types',
      },
      {
        label: 'Thông số động cơ',
        icon: Tags,
        path: '/admin/attributes/motor-specs',
      },
    ],
  },
  {
    label: 'Quản lý khuyến mãi',
    icon: Megaphone,
    path: '/admin/marketing',
    children: [
      {
        label: 'Mã giảm giá',
        icon: Megaphone,
        path: '/admin/marketing/discounts',
      },
      {
        label: 'Chiến dịch',
        icon: Megaphone,
        path: '/admin/marketing/campaigns',
      },
      {
        label: 'Flash Sales',
        icon: Megaphone,
        path: '/admin/marketing/flash-sales',
      },
    ],
  },
  {
    label: 'Quản lý nội dung',
    icon: FileText,
    path: '/admin/content',
    children: [
      {
        label: 'Tin tức/Blogs',
        icon: FileText,
        path: '/admin/content/blogs',
      },
      {
        label: 'Page Banners',
        icon: FileText,
        path: '/admin/content/banners',
      },
      {
        label: 'Thông tin Giới thiệu',
        icon: FileText,
        path: '/admin/content/about-us',
      },
    ],
  },
  {
    label: 'Quản lý người dùng',
    icon: Users,
    path: '/admin/customers',
    children: [
      {
        label: 'Danh sách khách hàng',
        icon: Users,
        path: '/admin/customers',
      },
      {
        label: 'Vai trò Admin',
        icon: Users,
        path: '/admin/customers/roles',
      },
    ],
  },
  {
    label: 'Cấu hình hệ thống',
    icon: Settings,
    path: '/admin/settings',
  },
];
