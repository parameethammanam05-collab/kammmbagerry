import React, { useMemo, useState } from 'react';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORY_TABS } from '../data/products';
import { Product, ProductCategory } from '../types/bakery';
import { ProductVisual } from './ProductVisual';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onOpenCustomCake: () => void;
}

type SortOrder = 'popular' | 'price-asc' | 'price-desc';

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  activeCategory,
  onCategoryChange,
  onSelectProduct,
  onQuickAdd,
  onOpenCustomCake,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('popular');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.englishName.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.basePrice - a.basePrice);
    }
    return [...list].sort((a, b) => Number(Boolean(b.isPopular)) - Number(Boolean(a.isPopular)));
  }, [products, activeCategory, searchQuery, sortOrder]);

  return (
    <section id="catalog" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Section Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#7A2E2E]">เมนูแนะนำจากร้านแก้มเบเกอร์รี่</p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1E1B18] sm:text-3xl">
            เลือกเค้กและเบเกอร์รี่อบสด
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenCustomCake}
          className="self-start text-sm font-medium text-[#7A2E2E] underline underline-offset-4 hover:text-[#5E2222] transition-colors whitespace-nowrap shrink-0 cursor-pointer md:self-auto"
        >
          ต้องการเค้กวันเกิดออกแบบเอง? สั่งทำเค้กพิเศษ →
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col gap-4 border-b border-[#E7E3DB] pb-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="หมวดหมู่เบเกอร์รี่"
          className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F3F1EC] p-1"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#1E1B18] shadow-xs'
                    : 'text-[#6B645C] hover:text-[#1E1B18]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาเค้ก ครัวซองต์ มัทฉะ..."
              aria-label="ค้นหาเมนูขนม"
              className="h-10 w-full rounded-lg border border-[#DDD7CD] bg-white pl-9 pr-3 text-sm text-[#1E1B18] placeholder:text-[#8E867D] focus:border-[#7A2E2E] focus:outline-none"
            />
          </div>

          <div className="relative flex items-center">
            <SlidersHorizontal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#6B645C]" />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              aria-label="เรียงลำดับเมนู"
              className="h-10 rounded-lg border border-[#DDD7CD] bg-white pl-8 pr-8 text-xs font-medium text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none cursor-pointer"
            >
              <option value="popular">เรียงตาม: เมนูแนะนำ</option>
              <option value="price-asc">ราคา: น้อยไปมาก</option>
              <option value="price-desc">ราคา: มากไปน้อย</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#E7E3DB] bg-white px-6 py-14 text-center">
          <p className="font-serif text-lg font-semibold text-[#1E1B18]">
            ไม่พบเมนูที่ตรงกับคำค้นหา "{searchQuery}"
          </p>
          <p className="mt-2 text-sm text-[#6B645C]">
            ลองค้นหาด้วยคำอื่น หรือแสดงเมนูทั้งหมดของร้านแก้มเบเกอร์รี่
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onCategoryChange('all');
            }}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#7A2E2E] px-5 py-2 text-sm font-medium text-white hover:bg-[#5E2222] transition-colors cursor-pointer"
          >
            แสดงเมนูทั้งหมด
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E7E3DB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Uniform 4:3 Image Slot */}
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="block aspect-[4/3] w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E]"
              >
                <ProductVisual
                  name={product.name}
                  imageUrl={product.imageUrl}
                  svgVariant={product.svgVariant}
                  className="h-full w-full"
                />
              </button>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-5">
                {/* Unboxed clean metadata with separator */}
                <div className="flex items-center gap-2 text-xs text-[#6B645C]">
                  <span>{product.categoryLabel}</span>
                  {product.highlightTag && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#7A2E2E]">{product.highlightTag}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#1E1B18]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left hover:text-[#7A2E2E] transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#5A534C]">
                  {product.shortDescription}
                </p>

                {/* Price & Actions pinned to bottom baseline */}
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#F0ECE4] pt-4 mt-5">
                  <div>
                    <span className="block text-[11px] text-[#6B645C]">เริ่มต้น</span>
                    <span className="font-mono text-lg font-semibold text-[#1E1B18] tabular-nums">
                      ฿{product.basePrice.toLocaleString('th-TH')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="min-h-[40px] rounded-lg border border-[#DDD7CD] px-3 py-2 text-xs font-medium text-[#1E1B18] hover:border-[#7A2E2E] hover:text-[#7A2E2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      เลือกขนาด
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      aria-label={`เพิ่ม ${product.name} ลงตะกร้า`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#7A2E2E] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#5E2222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                      <span>ใส่ตะกร้า</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
