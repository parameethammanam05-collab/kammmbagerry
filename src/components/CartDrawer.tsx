import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, DeliveryMethod, Order, PaymentMethod } from '../types/bakery';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onPlaceOrder: (order: Order) => void;
}

const FREE_DELIVERY_THRESHOLD = 1200;
const STANDARD_DELIVERY_FEE = 80;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  // Checkout fields
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [deliverySlot, setDeliverySlot] = useState('09:00 – 12:00 น. (รอบเช้า)');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('promptpay');
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  let discount = 0;
  if (appliedPromo === 'GAM10') {
    discount = Math.round(subtotal * 0.1);
  } else if (appliedPromo === 'CAKE100' && subtotal >= 1000) {
    discount = 100;
  }

  const deliveryFee =
    deliveryMethod === 'pickup' || subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;

  const total = Math.max(0, subtotal - discount + deliveryFee);
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    setPromoError('');
    if (!code) return;
    if (code === 'GAM10') {
      setAppliedPromo('GAM10');
      setPromoInput('');
    } else if (code === 'CAKE100') {
      if (subtotal < 1000) {
        setPromoError('โค้ด CAKE100 ใช้ได้เมื่อสั่งครบ ฿1,000 ขึ้นไป');
      } else {
        setAppliedPromo('CAKE100');
        setPromoInput('');
      }
    } else {
      setPromoError('ไม่พบโค้ดส่วนลดนี้ (ลองใช้ GAM10)');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim()) {
      setFormError('กรุณากรอกชื่อผู้รับขนม');
      return;
    }
    if (!customerPhone.trim() || customerPhone.replace(/\D/g, '').length < 9) {
      setFormError('กรุณากรอกเบอร์โทรศัพท์ติดต่อที่ถูกต้อง');
      return;
    }
    if (deliveryMethod === 'delivery' && !customerAddress.trim()) {
      setFormError('กรุณากรอกที่อยู่สำหรับจัดส่งควบคุมอุณหภูมิ');
      return;
    }

    const orderNumber = `GB-${new Date().getFullYear().toString().slice(-2)}${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const newOrder: Order = {
      orderId: orderNumber,
      createdAt: new Date().toISOString(),
      items: [...items],
      subtotal,
      discount,
      promoCode: appliedPromo ?? undefined,
      deliveryFee,
      total,
      deliveryMethod,
      deliveryDate,
      deliverySlot,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress:
        deliveryMethod === 'pickup'
          ? 'รับสินค้าเองที่ร้านแก้มเบเกอร์รี่ (ซอยอารีย์ 4 ฝั่งเหนือ)'
          : customerAddress.trim(),
      paymentMethod,
      status: 'confirmed',
    };

    onPlaceOrder(newOrder);
    setStep('cart');
    setAppliedPromo(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="ตะกร้าสินค้าและการชำระเงิน"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-[#E7E3DB] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7E3DB] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="ย้อนกลับไปตะกร้าสินค้า"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E3DB] text-[#1E1B18] hover:bg-[#F3F1EC] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-serif text-lg font-bold text-[#1E1B18]">
              {step === 'cart' ? 'ตะกร้าสินค้าของคุณ' : 'ข้อมูลจัดส่งและชำระเงิน'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดตะกร้าสินค้า"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E3DB] text-[#1E1B18] hover:bg-[#F3F1EC] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="h-12 w-12 text-[#B8B0A4]" strokeWidth={1.4} />
            <p className="mt-4 font-serif text-lg font-semibold text-[#1E1B18]">
              ตะกร้าสินค้ายังว่างอยู่
            </p>
            <p className="mt-1.5 max-w-xs text-sm text-[#6B645C]">
              เลือกเค้กวันเกิด ครัวซองต์เนยสด หรือขนมอบสดใหม่จากเมนูของเราได้เลย
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#7A2E2E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#5E2222] transition-colors cursor-pointer"
            >
              ไปเลือกเมนูขนม
            </button>
          </div>
        ) : step === 'cart' ? (
          <>
            {/* Free Delivery Progress */}
            <div className="border-b border-[#E7E3DB] bg-[#F3F1EC] px-5 py-3">
              {remainingForFreeDelivery > 0 ? (
                <p className="text-xs text-[#5A534C]">
                  สั่งเพิ่มอีก{' '}
                  <span className="font-mono font-semibold text-[#7A2E2E] tabular-nums">
                    ฿{remainingForFreeDelivery.toLocaleString('th-TH')}
                  </span>{' '}
                  รับสิทธิ์จัดส่งรถควบคุมความเย็นฟรี (ครบ ฿1,200)
                </p>
              ) : (
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#2E6B47]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>คุณได้รับสิทธิ์จัดส่งรถควบคุมอุณหภูมิฟรีแล้ว</span>
                </p>
              )}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E3DED4]">
                <div
                  className="h-full bg-[#7A2E2E] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex gap-3.5 rounded-xl border border-[#E7E3DB] bg-white p-3.5"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#EFECE6]">
                    <ProductVisual
                      name={item.name}
                      imageUrl={item.imageUrl}
                      svgVariant={item.svgVariant}
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-sm font-semibold text-[#1E1B18]">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartItemId)}
                        aria-label={`ลบ ${item.name}`}
                        className="text-[#8E867D] hover:text-[#7A2E2E] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-0.5 text-xs text-[#6B645C]">
                      {item.selectedSizeLabel} · {item.selectedFlavor}
                    </p>

                    {item.inscription && (
                      <p className="mt-1 text-xs text-[#7A2E2E]">
                        ข้อความหน้าเค้ก: “{item.inscription}”
                      </p>
                    )}

                    {item.includeCandles && (
                      <p className="mt-0.5 text-[11px] text-[#6B645C]">+ เทียนวันเกิดและมีดตัดเค้ก</p>
                    )}

                    {item.specialNote && (
                      <p className="mt-0.5 text-[11px] text-[#6B645C]">หมายเหตุ: {item.specialNote}</p>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-[#DDD7CD]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                          aria-label="ลดจำนวน"
                          className="flex h-8 w-8 items-center justify-center text-[#1E1B18] hover:bg-[#F3F1EC] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                          aria-label="เพิ่มจำนวน"
                          className="flex h-8 w-8 items-center justify-center text-[#1E1B18] hover:bg-[#F3F1EC] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-[#1E1B18] tabular-nums">
                        ฿{(item.unitPrice * item.quantity).toLocaleString('th-TH')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Box */}
              <div className="rounded-xl border border-[#E7E3DB] bg-white p-3.5">
                <label htmlFor="promo-code" className="block text-xs font-medium text-[#1E1B18]">
                  โค้ดส่วนลด (เช่น GAM10 ลด 10%)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="กรอกโค้ดส่วนลด"
                    className="h-9 flex-1 rounded-lg border border-[#DDD7CD] bg-[#FAF9F6] px-3 font-mono text-xs uppercase text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="h-9 rounded-lg border border-[#7A2E2E] px-3.5 text-xs font-medium text-[#7A2E2E] hover:bg-[#7A2E2E] hover:text-white transition-colors cursor-pointer"
                  >
                    ใช้โค้ด
                  </button>
                </div>
                {promoError && <p className="mt-1.5 text-xs text-[#B91C1C]">{promoError}</p>}
                {appliedPromo && (
                  <div className="mt-2 flex items-center justify-between text-xs text-[#2E6B47]">
                    <span>ใช้โค้ด {appliedPromo} สำเร็จ</span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="underline cursor-pointer"
                    >
                      ยกเลิก
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Cart Summary Footer */}
            <div className="border-t border-[#E7E3DB] bg-white p-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#5A534C]">
                  <span>ยอดรวมค่าขนม</span>
                  <span className="font-mono tabular-nums">฿{subtotal.toLocaleString('th-TH')}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#2E6B47]">
                    <span>ส่วนลด ({appliedPromo})</span>
                    <span className="font-mono tabular-nums">-฿{discount.toLocaleString('th-TH')}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5A534C]">
                  <span>ค่าจัดส่งรถควบคุมความเย็น</span>
                  <span className="font-mono tabular-nums">
                    {deliveryFee === 0 ? 'ฟรี' : `฿${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#EFECE6] pt-2.5 text-base font-bold text-[#1E1B18]">
                  <span>ยอดสุทธิ</span>
                  <span className="font-mono text-lg text-[#7A2E2E] tabular-nums">
                    ฿{total.toLocaleString('th-TH')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#7A2E2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5E2222] transition-colors cursor-pointer"
              >
                ดำเนินการสั่งซื้อและกรอกที่อยู่จัดส่ง
              </button>
            </div>
          </>
        ) : (
          /* Checkout Form Step */
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {/* Delivery Method */}
              <div>
                <label className="block text-xs font-semibold text-[#1E1B18]">
                  1. รูปแบบการรับสินค้า
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      deliveryMethod === 'delivery'
                        ? 'border-[#7A2E2E] bg-white ring-1 ring-[#7A2E2E]'
                        : 'border-[#DDD7CD] bg-white'
                    }`}
                  >
                    <span className="block text-xs font-semibold text-[#1E1B18]">
                      จัดส่งควบคุมอุณหภูมิ
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#6B645C]">
                      {subtotal >= FREE_DELIVERY_THRESHOLD ? 'ส่งฟรีในเขต กทม.' : 'ค่าส่ง ฿80'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      deliveryMethod === 'pickup'
                        ? 'border-[#7A2E2E] bg-white ring-1 ring-[#7A2E2E]'
                        : 'border-[#DDD7CD] bg-white'
                    }`}
                  >
                    <span className="block text-xs font-semibold text-[#1E1B18]">
                      รับเองที่หน้าร้าน
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#6B645C]">
                      ซอยอารีย์ 4 (ไม่มีค่าจัดส่ง)
                    </span>
                  </button>
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="delivery-date" className="block text-xs font-semibold text-[#1E1B18]">
                    วันที่ต้องการรับขนม
                  </label>
                  <input
                    id="delivery-date"
                    type="date"
                    value={deliveryDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#DDD7CD] bg-white px-3 text-xs text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="delivery-slot" className="block text-xs font-semibold text-[#1E1B18]">
                    ช่วงเวลา
                  </label>
                  <select
                    id="delivery-slot"
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#DDD7CD] bg-white px-3 text-xs text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
                  >
                    <option>09:00 – 12:00 น. (รอบเช้า)</option>
                    <option>13:00 – 16:00 น. (รอบบ่าย)</option>
                    <option>16:30 – 19:00 น. (รอบเย็น)</option>
                  </select>
                </div>
              </div>

              {/* Customer Info */}
              <div className="space-y-3 rounded-xl border border-[#E7E3DB] bg-white p-4">
                <p className="text-xs font-semibold text-[#1E1B18]">2. ข้อมูลผู้สั่ง / ผู้รับ</p>
                <div>
                  <label htmlFor="cust-name" className="block text-xs text-[#5A534C]">
                    ชื่อ-นามสกุลผู้รับ *
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="เช่น คุณกานดา ใจดี"
                    className="mt-1 h-10 w-full rounded-lg border border-[#DDD7CD] bg-[#FAF9F6] px-3 text-sm text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cust-phone" className="block text-xs text-[#5A534C]">
                    เบอร์โทรศัพท์ติดต่อ *
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="08X-XXX-XXXX"
                    className="mt-1 h-10 w-full rounded-lg border border-[#DDD7CD] bg-[#FAF9F6] px-3 font-mono text-sm text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
                  />
                </div>

                {deliveryMethod === 'delivery' && (
                  <div>
                    <label htmlFor="cust-address" className="block text-xs text-[#5A534C]">
                      ที่อยู่จัดส่ง (บ้านเลขที่ / อาคาร / จุดสังเกต) *
                    </label>
                    <textarea
                      id="cust-address"
                      rows={3}
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="กรอกที่อยู่โดยละเอียดเพื่อให้พนักงานจัดส่งได้ถูกต้อง"
                      className="mt-1 w-full rounded-lg border border-[#DDD7CD] bg-[#FAF9F6] p-3 text-sm text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="space-y-3 rounded-xl border border-[#E7E3DB] bg-white p-4">
                <p className="text-xs font-semibold text-[#1E1B18]">3. วิธีชำระเงิน</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('promptpay')}
                    className={`rounded-lg border p-2.5 text-left text-xs font-medium cursor-pointer ${
                      paymentMethod === 'promptpay'
                        ? 'border-[#7A2E2E] bg-[#FAF9F6] text-[#1E1B18] ring-1 ring-[#7A2E2E]'
                        : 'border-[#DDD7CD] text-[#5A534C]'
                    }`}
                  >
                    โอนเงิน / PromptPay
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`rounded-lg border p-2.5 text-left text-xs font-medium cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#7A2E2E] bg-[#FAF9F6] text-[#1E1B18] ring-1 ring-[#7A2E2E]'
                        : 'border-[#DDD7CD] text-[#5A534C]'
                    }`}
                  >
                    เก็บเงินปลายทาง (COD)
                  </button>
                </div>

                {paymentMethod === 'promptpay' ? (
                  <div className="rounded-lg bg-[#F3F1EC] p-3 text-xs text-[#5A534C]">
                    <p className="font-semibold text-[#1E1B18]">บัญชีร้านแก้มเบเกอร์รี่ (กสิกรไทย)</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-[#7A2E2E] tabular-nums">
                      048-3-91827-4
                    </p>
                    <p className="mt-0.5">ชื่อบัญชี: บจก. แก้มเบเกอร์รี่ สตูดิโอ</p>
                  </div>
                ) : (
                  <p className="text-xs text-[#6B645C]">
                    ชำระเงินสดหรือสแกนจ่ายกับพนักงานจัดส่งเมื่อได้รับขนมเรียบร้อยแล้ว
                  </p>
                )}
              </div>

              {formError && (
                <p className="rounded-lg bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}
            </div>

            {/* Submit Footer */}
            <div className="border-t border-[#E7E3DB] bg-white p-5">
              <div className="mb-3 flex items-center justify-between text-sm font-bold text-[#1E1B18]">
                <span>ยอดชำระทั้งสิ้น</span>
                <span className="font-mono text-lg text-[#7A2E2E] tabular-nums">
                  ฿{total.toLocaleString('th-TH')}
                </span>
              </div>
              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#7A2E2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5E2222] transition-colors cursor-pointer"
              >
                ยืนยันคำสั่งซื้อ
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
