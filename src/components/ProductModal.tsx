import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { CartItem, Product } from '../types/bakery';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedSizeId, setSelectedSizeId] = useState('');
  const [selectedFlavor, setSelectedFlavor] = useState('');
  const [inscription, setInscription] = useState('');
  const [includeCandles, setIncludeCandles] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSizeId(product.sizes[0]?.id ?? '');
      setSelectedFlavor(product.flavors[0] ?? '');
      setInscription('');
      setIncludeCandles(product.allowInscription);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const activeSize = product.sizes.find((s) => s.id === selectedSizeId) ?? product.sizes[0];
  const totalPrice = (activeSize?.price ?? product.basePrice) * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart({
      cartItemId: `${product.id}-${activeSize.id}-${selectedFlavor}-${inscription}-${includeCandles}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      categoryLabel: product.categoryLabel,
      imageUrl: product.imageUrl,
      svgVariant: product.svgVariant,
      selectedSizeLabel: activeSize.label,
      selectedFlavor,
      inscription: product.allowInscription && inscription.trim() ? inscription.trim() : undefined,
      includeCandles: product.allowInscription ? includeCandles : undefined,
      unitPrice: activeSize.price,
      quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E7E3DB] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่าง"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E3DB] bg-white text-[#1E1B18] hover:bg-[#F3F1EC] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual & Ingredient Notes */}
          <div className="bg-[#F3F1EC] p-6 lg:col-span-5 lg:p-7">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E7E3DB]">
              <ProductVisual
                name={product.name}
                imageUrl={product.imageUrl}
                svgVariant={product.svgVariant}
                className="h-full w-full"
              />
            </div>

            <div className="mt-6 space-y-4 text-xs leading-relaxed text-[#5A534C]">
              <div>
                <p className="font-semibold text-[#1E1B18]">ส่วนผสมหลัก</p>
                <p className="mt-1">{product.ingredients}</p>
              </div>
              <div className="border-t border-[#E3DED4] pt-3">
                <p className="font-semibold text-[#1E1B18]">การเก็บรักษา</p>
                <p className="mt-1">{product.shelfLife}</p>
              </div>
              <div className="border-t border-[#E3DED4] pt-3">
                <p className="font-semibold text-[#1E1B18]">เวลาเตรียมอบ</p>
                <p className="mt-1">{product.prepTime}</p>
              </div>
            </div>
          </div>

          {/* Right Purchase Module */}
          <form onSubmit={handleSubmit} className="flex flex-col p-6 lg:col-span-7 lg:p-8">
            <div className="pr-8">
              <div className="flex items-center gap-2 text-xs text-[#6B645C]">
                <span>{product.categoryLabel}</span>
                {product.highlightTag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#7A2E2E]">{product.highlightTag}</span>
                  </>
                )}
              </div>
              <h2
                id="product-modal-title"
                className="mt-1.5 font-serif text-2xl font-bold text-[#1E1B18]"
              >
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5A534C]">
                {product.fullDescription}
              </p>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <label className="block text-xs font-semibold text-[#1E1B18]">
                1. เลือกขนาด / รูปแบบ
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {product.sizes.map((size) => {
                  const isSelected = size.id === activeSize.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSizeId(size.id)}
                      className={`flex flex-col items-start rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#7A2E2E] bg-white ring-1 ring-[#7A2E2E]'
                          : 'border-[#DDD7CD] bg-white hover:border-[#A89F94]'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#1E1B18]">{size.label}</span>
                      {size.subLabel && (
                        <span className="mt-0.5 text-[11px] text-[#6B645C]">{size.subLabel}</span>
                      )}
                      <span className="mt-2 font-mono text-sm font-semibold text-[#7A2E2E] tabular-nums">
                        ฿{size.price.toLocaleString('th-TH')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Flavor Selector */}
            <div className="mt-5">
              <label className="block text-xs font-semibold text-[#1E1B18]">
                2. เลือกรสชาติ / ความหวาน
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.flavors.map((flavor) => {
                  const isSelected = flavor === selectedFlavor;
                  return (
                    <button
                      key={flavor}
                      type="button"
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#7A2E2E] bg-[#7A2E2E] text-white'
                          : 'border-[#DDD7CD] bg-white text-[#1E1B18] hover:border-[#7A2E2E]'
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5" />}
                      <span>{flavor}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Birthday Inscription */}
            {product.allowInscription && (
              <div className="mt-5 space-y-3 rounded-xl border border-[#E7E3DB] bg-white p-4">
                <div>
                  <label
                    htmlFor="cake-inscription"
                    className="block text-xs font-semibold text-[#1E1B18]"
                  >
                    ข้อความเขียนหน้าเค้ก (ฟรี · ไม่เกิน 40 ตัวอักษร)
                  </label>
                  <input
                    id="cake-inscription"
                    type="text"
                    maxLength={40}
                    value={inscription}
                    onChange={(e) => setInscription(e.target.value)}
                    placeholder="เช่น Happy Birthday คุณแม่, สุขสันต์วันเกิด"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#DDD7CD] bg-[#FAF9F6] px-3 text-sm text-[#1E1B18] placeholder:text-[#8E867D] focus:border-[#7A2E2E] focus:outline-none"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs text-[#1E1B18] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeCandles}
                    onChange={(e) => setIncludeCandles(e.target.checked)}
                    className="h-4 w-4 rounded border-[#DDD7CD] accent-[#7A2E2E]"
                  />
                  <span>รับเทียนวันเกิดและมีดตัดเค้กฟรี</span>
                </label>
              </div>
            )}

            {/* Quantity & Submit Bar */}
            <div className="mt-auto flex flex-col gap-4 border-t border-[#E7E3DB] pt-5 mt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#6B645C]">จำนวน</span>
                <div className="inline-flex items-center rounded-lg border border-[#DDD7CD] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="ลดจำนวน"
                    className="flex h-10 w-10 items-center justify-center text-[#1E1B18] hover:bg-[#F3F1EC] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center font-mono text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="เพิ่มจำนวน"
                    className="flex h-10 w-10 items-center justify-center text-[#1E1B18] hover:bg-[#F3F1EC] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#7A2E2E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5E2222] transition-colors cursor-pointer sm:flex-initial"
              >
                <span>เพิ่มลงตะกร้า</span>
                <span className="font-mono tabular-nums">
                  · ฿{totalPrice.toLocaleString('th-TH')}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
