
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MENU_ITEMS, type MenuItem } from '@/lib/admin-menu';
import { Button } from '@/components/ui/button';

const SidebarMenu = ({
  item,
  activePath,
}: {
  item: MenuItem;
  activePath: string;
}) => {
  const [isOpen, setIsOpen] = useState(() => {
    if (!item.children) return false;
    // Open the parent menu if any of its children is the active path
    return item.children.some(child => activePath.startsWith(child.path));
  });

  const isParentActive =
    !item.children && activePath.startsWith(item.path) && item.path !== '/';

  if (item.children) {
    const isChildActive = item.children.some(child => activePath.startsWith(child.path));
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'w-full flex items-center justify-between text-left px-3 py-2.5 rounded-lg transition-colors text-sm',
             isChildActive
              ? 'text-primary'
              : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50'
          )}
        >
          <div className="flex items-center gap-3">
            <item.icon className="h-5 w-5" />
            <span className="font-medium">{item.label}</span>
          </div>
          <ChevronDown
            className={cn(
              'h-4 w-4 transition-transform duration-200',
              isOpen && 'rotate-180'
            )}
          />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="overflow-hidden pl-4 mt-1"
            >
              <div className="flex flex-col border-l border-gray-200 dark:border-gray-700">
                {item.children.map((child) => {
                  const isActive = activePath === child.path;
                  return (
                    <Link
                      key={child.path}
                      href={child.path}
                      className={cn(
                        'pl-6 pr-3 py-2 text-sm transition-colors block',
                        isActive
                          ? 'text-primary font-semibold'
                          : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50'
                      )}
                    >
                      {child.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      href={item.path}
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm',
        isParentActive
          ? 'bg-primary/10 text-primary font-semibold'
          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50 font-medium'
      )}
    >
      <item.icon className="h-5 w-5" />
      <span>{item.label}</span>
    </Link>
  );
};

export function AdminSidebar({
  className,
  onClose,
}: {
  className?: string;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'flex flex-col bg-white border-r border-gray-200 dark:bg-gray-900 dark:border-gray-800',
        className
      )}
    >
      <div className="flex items-center justify-between h-20 px-4 border-b border-gray-200 dark:border-gray-800 shrink-0">
        <Link href="/" className="flex items-center gap-2" target="_blank">
          <Image
            src="/logo.png"
            alt="Kaishi EV Logo"
            width={120}
            height={38}
            className="h-10 w-auto object-contain"
          />
        </Link>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose} className="lg:hidden">
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {MENU_ITEMS.map((item) => (
          <SidebarMenu key={item.path} item={item} activePath={pathname} />
        ))}
      </nav>
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <p className="text-xs text-gray-500 text-center">
          Kaishi EV Admin &copy; {new Date().getFullYear()}
        </p>
      </div>
    </aside>
  );
}
