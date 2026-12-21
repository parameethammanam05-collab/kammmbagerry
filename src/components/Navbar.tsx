import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenCustomCake: () => void;
  onOpenTracking: () => void;
  onSelectCategory: (category: 'all' | 'pound-cake') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenCustomCake,
  onOpenTracking,
  onSelectCategory,
}) => {
  const handleScrollToCatalog = (category: 'all' | 'pound-cake') => {
    onSelectCategory(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E3DB] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-bold tracking-tight text-[#1E1B18] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E] rounded-sm"
        >
          แก้มเบเกอร์รี่
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A534C]"
        >
          <button
            type="button"
            onClick={() => handleScrollToCatalog('all')}
            className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            เมนูทั้งหมด
          </button>
          <button
            type="button"
            onClick={() => handleScrollToCatalog('pound-cake')}
            className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            เค้กวันเกิด
          </button>
          <button
            type="button"
            onClick={onOpenCustomCake}
            className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            สั่งทำเค้กพิเศษ
          </button>
          <button
            type="button"
            onClick={onOpenTracking}
            className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ติดตามออเดอร์
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#7A2E2E] px-4 py-2 text-sm font-medium text-white hover:bg-[#5E2222] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
            <span>ตะกร้าสินค้า</span>
            <span className="font-mono text-xs tabular-nums opacity-90">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
