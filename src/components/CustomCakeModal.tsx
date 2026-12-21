import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { CartItem } from '../types/bakery';

interface CustomCakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

const CAKE_SIZES = [
  { id: '1p', label: '1 ปอนด์ (6 นิ้ว)', note: '4–6 ท่าน', price: 790 },
  { id: '2p', label: '2 ปอนด์ (8 นิ้ว)', note: '8–12 ท่าน', price: 1490 },
  { id: '3p', label: '3 ปอนด์ (9 นิ้ว)', note: '14–18 ท่าน', price: 2150 },
  { id: '2tier', label: 'เค้ก 2 ชั้น (1+2 ปอนด์)', note: '20–25 ท่าน', price: 2690 },
];

const SPONGE_FLAVORS = [
  'วานิลลาเบิร์นบีน (นุ่มละมุน)',
  'ดาร์กช็อกโกแลตเบลเยียม',
  'ใบเตยมะพร้าวอ่อน',
  'ชาไทยเข้มข้น',
  'มัทฉะอุจิเกียวโต',
];

const FROSTING_STYLES = [
  'ครีมสดมาสคาร์โปเน (หวานน้อย)',
  'ครีมชีสวานิลลา',
  'ช็อกโกแลตกานาช',
  'บัตเตอร์ครีมเนยแท้สไตล์มินิมอล',
];

const TOPPING_OPTIONS = [
  { label: 'สตรอว์เบอร์รีสดและบลูเบอร์รี', extraPrice: 120 },
  { label: 'ดอกไม้ทานได้สไตล์มินิมอล', extraPrice: 100 },
  { label: 'ช็อกโกแลตครัมเบิลและทองคำเปลว', extraPrice: 90 },
  { label: 'ตกแต่งครีมเรียบหรู (ไม่มีท็อปปิ้งเพิ่ม)', extraPrice: 0 },
];

export const CustomCakeModal: React.FC<CustomCakeModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const [sizeId, setSizeId] = useState('1p');
  const [sponge, setSponge] = useState(SPONGE_FLAVORS[0]);
  const [frosting, setFrosting] = useState(FROSTING_STYLES[0]);
  const [toppingIndex, setToppingIndex] = useState(0);
  const [inscription, setInscription] = useState('');
  const [specialNote, setSpecialNote] = useState('');
  const [includeCandles, setIncludeCandles] = useState(true);

  if (!isOpen) return null;

  const selectedSize = CAKE_SIZES.find((s) => s.id === sizeId) ?? CAKE_SIZES[0];
  const selectedTopping = TOPPING_OPTIONS[toppingIndex];
  const unitPrice = selectedSize.price + selectedTopping.extraPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart({
      cartItemId: `custom-cake-${Date.now()}`,
      productId: 'custom-bespoke-cake',
      name: `เค้กสั่งทำพิเศษ (${sponge.split(' ')[0]})`,
      categoryLabel: 'เค้กสั่งทำพิเศษ',
      imageUrl: '/src/assets/images/cake_strawberry_shortcake_1796004807116.jpg',
      selectedSizeLabel: selectedSize.label,
      selectedFlavor: `${sponge} · ${frosting} · ${selectedTopping.label}`,
      inscription: inscription.trim() || undefined,
      includeCandles,
      specialNote: specialNote.trim() || undefined,
      unitPrice,
      quantity: 1,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-cake-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E7E3DB] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างสั่งทำเค้ก"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E3DB] bg-white text-[#1E1B18] hover:bg-[#F3F1EC] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium text-[#7A2E2E]">บริการออกแบบเค้กเฉพาะคุณ</p>
        <h2 id="custom-cake-title" className="mt-1 font-serif text-2xl font-bold text-[#1E1B18]">
          สั่งทำเค้กพิเศษ ร้านแก้มเบเกอร์รี่
        </h2>
        <p className="mt-1.5 text-sm text-[#5A534C]">
          เลือกขนาด เนื้อเค้ก ครีมสด และการตกแต่งตามโอกาสสำคัญของคุณ (พร้อมส่งภายใน 24 ชม.)
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Step 1: Size */}
          <div>
            <label className="block text-xs font-semibold text-[#1E1B18]">
              1. เลือกขนาดเค้ก
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CAKE_SIZES.map((s) => {
                const active = s.id === sizeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSizeId(s.id)}
                    className={`flex items-center justify-between rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#7A2E2E] bg-white ring-1 ring-[#7A2E2E]'
                        : 'border-[#DDD7CD] bg-white hover:border-[#A89F94]'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-semibold text-[#1E1B18]">{s.label}</span>
                      <span className="text-[11px] text-[#6B645C]">{s.note}</span>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#7A2E2E] tabular-nums">
                      ฿{s.price.toLocaleString('th-TH')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Sponge */}
          <div>
            <label className="block text-xs font-semibold text-[#1E1B18]">
              2. เลือกเนื้อเค้ก
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {SPONGE_FLAVORS.map((item) => {
                const active = item === sponge;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSponge(item)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#7A2E2E] bg-[#7A2E2E] text-white'
                        : 'border-[#DDD7CD] bg-white text-[#1E1B18] hover:border-[#7A2E2E]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Frosting */}
          <div>
            <label className="block text-xs font-semibold text-[#1E1B18]">
              3. เลือกครีมปาดเค้ก
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {FROSTING_STYLES.map((item) => {
                const active = item === frosting;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFrosting(item)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#7A2E2E] bg-[#7A2E2E] text-white'
                        : 'border-[#DDD7CD] bg-white text-[#1E1B18] hover:border-[#7A2E2E]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Topping */}
          <div>
            <label className="block text-xs font-semibold text-[#1E1B18]">
              4. การตกแต่งหน้าเค้ก
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {TOPPING_OPTIONS.map((opt, idx) => {
                const active = idx === toppingIndex;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setToppingIndex(idx)}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border-[#7A2E2E] bg-white font-semibold text-[#1E1B18] ring-1 ring-[#7A2E2E]'
                        : 'border-[#DDD7CD] bg-white text-[#5A534C] hover:border-[#A89F94]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="ml-2 font-mono text-[#7A2E2E] tabular-nums shrink-0">
                      {opt.extraPrice > 0 ? `+฿${opt.extraPrice}` : 'ฟรี'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 5: Message & Notes */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E7E3DB] bg-white p-4 sm:grid-cols-2">
            <div>
              <label htmlFor="custom-inscription" className="block text-xs font-semibold text-[#1E1B18]">
                ข้อความบนหน้าเค้ก
              </label>
              <input
                id="custom-inscription"
                type="text"
                maxLength={45}
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                placeholder="เช่น Happy Anniversary"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#DDD7CD] bg-[#FAF9F6] px-3 text-sm text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="custom-note" className="block text-xs font-semibold text-[#1E1B18]">
                หมายเหตุโทนสี / แพ้อาหาร
              </label>
              <input
                id="custom-note"
                type="text"
                value={specialNote}
                onChange={(e) => setSpecialNote(e.target.value)}
                placeholder="เช่น โทนสีครีมพาสเทล ไม่ใส่ถั่ว"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#DDD7CD] bg-[#FAF9F6] px-3 text-sm text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2.5 text-xs text-[#1E1B18] sm:col-span-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeCandles}
                onChange={(e) => setIncludeCandles(e.target.checked)}
                className="h-4 w-4 rounded border-[#DDD7CD] accent-[#7A2E2E]"
              />
              <span>รับชุดเทียนวันเกิดและมีดตัดเค้กฟรี</span>
            </label>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#E7E3DB] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="block text-xs text-[#6B645C]">ราคารวมเค้กสั่งทำ</span>
              <span className="font-mono text-2xl font-bold text-[#1E1B18] tabular-nums">
                ฿{unitPrice.toLocaleString('th-TH')}
              </span>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#7A2E2E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5E2222] transition-colors cursor-pointer"
            >
              เพิ่มเค้กสั่งทำลงตะกร้า
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
