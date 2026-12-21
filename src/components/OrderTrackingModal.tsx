import React, { useState } from 'react';
import { CheckCircle2, Clock, PackageCheck, Search, Truck, X } from 'lucide-react';
import { Order, OrderStatus } from '../types/bakery';

interface OrderTrackingModalProps {
  isOpen: boolean;
  orders: Order[];
  activeOrderId: string | null;
  onClose: () => void;
  onSelectOrder: (orderId: string) => void;
}

const STATUS_STEPS: { key: OrderStatus; label: string; description: string }[] = [
  { key: 'confirmed', label: 'รับออเดอร์แล้ว', description: 'ร้านได้รับรายการสั่งซื้อและคิวอบเรียบร้อย' },
  { key: 'baking', label: 'กำลังอบและแต่งหน้าเค้ก', description: 'เชฟกำลังอบสดใหม่ด้วยเนยแท้ฝรั่งเศส' },
  { key: 'delivering', label: 'กำลังจัดส่งควบคุมความเย็น', description: 'รถควบคุมอุณหภูมิ 2–5°C กำลังเดินทาง' },
  { key: 'completed', label: 'จัดส่งสำเร็จ', description: 'ส่งมอบความอร่อยถึงมือคุณเรียบร้อย' },
];

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  orders,
  activeOrderId,
  onClose,
  onSelectOrder,
}) => {
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');

  if (!isOpen) return null;

  const selectedOrder =
    orders.find((o) => o.orderId === activeOrderId) ?? orders[0] ?? null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    const code = lookupInput.trim().toUpperCase();
    if (!code) return;
    const found = orders.find((o) => o.orderId.toUpperCase() === code);
    if (found) {
      onSelectOrder(found.orderId);
      setLookupInput('');
    } else {
      setLookupError(`ไม่พบหมายเลขออเดอร์ "${code}" ในประวัติการสั่งซื้อของคุณ`);
    }
  };

  const currentStepIndex = selectedOrder
    ? STATUS_STEPS.findIndex((s) => s.key === selectedOrder.status)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-tracking-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E7E3DB] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างติดตามออเดอร์"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E3DB] bg-white text-[#1E1B18] hover:bg-[#F3F1EC] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium text-[#7A2E2E]">สถานะคำสั่งซื้อ · ร้านแก้มเบเกอร์รี่</p>
        <h2 id="order-tracking-title" className="mt-1 font-serif text-2xl font-bold text-[#1E1B18]">
          ตรวจสอบและติดตามออเดอร์
        </h2>

        {/* Lookup Bar */}
        <form onSubmit={handleSearch} className="mt-5 flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="กรอกรหัสออเดอร์ เช่น GB-261042"
              className="h-10 w-full rounded-lg border border-[#DDD7CD] bg-white pl-9 pr-3 font-mono text-sm text-[#1E1B18] focus:border-[#7A2E2E] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-10 rounded-lg bg-[#1E1B18] px-4 text-xs font-medium text-white hover:bg-[#3A3530] transition-colors cursor-pointer"
          >
            ค้นหา
          </button>
        </form>
        {lookupError && <p className="mt-2 text-xs text-[#B91C1C]">{lookupError}</p>}

        {/* Recent Order Tabs if multiple */}
        {orders.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {orders.slice(0, 5).map((ord) => (
              <button
                key={ord.orderId}
                type="button"
                onClick={() => onSelectOrder(ord.orderId)}
                className={`rounded-md border px-3 py-1 font-mono text-xs transition-colors cursor-pointer ${
                  selectedOrder?.orderId === ord.orderId
                    ? 'border-[#7A2E2E] bg-[#7A2E2E] text-white'
                    : 'border-[#DDD7CD] bg-white text-[#5A534C] hover:text-[#1E1B18]'
                }`}
              >
                {ord.orderId}
              </button>
            ))}
          </div>
        )}

        {/* Order Receipt & Progress */}
        {!selectedOrder ? (
          <div className="mt-6 rounded-xl border border-[#E7E3DB] bg-white p-8 text-center">
            <Clock className="mx-auto h-10 w-10 text-[#B8B0A4]" strokeWidth={1.5} />
            <p className="mt-3 font-serif text-base font-semibold text-[#1E1B18]">
              ยังไม่มีคำสั่งซื้อในระบบขณะนี้
            </p>
            <p className="mt-1 text-xs text-[#6B645C]">
              เมื่อคุณยืนยันคำสั่งซื้อ หมายเลขออเดอร์และสถานะการจัดส่งจะแสดงที่นี่ทันที
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {/* Order Header Banner */}
            <div className="rounded-xl border border-[#E7E3DB] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE6] pb-3.5">
                <div>
                  <span className="text-xs text-[#6B645C]">หมายเลขคำสั่งซื้อ</span>
                  <p className="font-mono text-lg font-bold text-[#7A2E2E] tabular-nums">
                    {selectedOrder.orderId}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#6B645C]">กำหนดรับ / จัดส่ง</span>
                  <p className="text-sm font-semibold text-[#1E1B18]">
                    {selectedOrder.deliveryDate} · {selectedOrder.deliverySlot}
                  </p>
                </div>
              </div>

              {/* Status Stepper */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-4">
                {STATUS_STEPS.map((step, index) => {
                  const isDone = index <= currentStepIndex;
                  const Icon =
                    index === 0
                      ? CheckCircle2
                      : index === 1
                        ? Clock
                        : index === 2
                          ? Truck
                          : PackageCheck;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-lg border p-3 ${
                        isDone
                          ? 'border-[#7A2E2E]/40 bg-[#FAF6F5]'
                          : 'border-[#EFECE6] bg-[#FAF9F6] opacity-60'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${isDone ? 'text-[#7A2E2E]' : 'text-[#8E867D]'}`}
                      />
                      <p className="mt-2 text-xs font-semibold text-[#1E1B18]">{step.label}</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#6B645C]">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Itemized Receipt */}
            <div className="rounded-xl border border-[#E7E3DB] bg-white p-5">
              <h3 className="text-xs font-semibold text-[#1E1B18]">รายการขนมและข้อมูลจัดส่ง</h3>
              <div className="mt-3 divide-y divide-[#F0ECE4]">
                {selectedOrder.items.map((item) => (
                  <div key={item.cartItemId} className="flex justify-between gap-4 py-2.5 text-xs">
                    <div>
                      <p className="font-semibold text-[#1E1B18]">
                        {item.name} × {item.quantity}
                      </p>
                      <p className="text-[#6B645C]">
                        {item.selectedSizeLabel} · {item.selectedFlavor}
                      </p>
                      {item.inscription && (
                        <p className="text-[#7A2E2E]">ข้อความหน้าเค้ก: “{item.inscription}”</p>
                      )}
                    </div>
                    <span className="font-mono font-semibold text-[#1E1B18] tabular-nums shrink-0">
                      ฿{(item.unitPrice * item.quantity).toLocaleString('th-TH')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 space-y-1 border-t border-[#E7E3DB] pt-3 text-xs text-[#5A534C]">
                <div className="flex justify-between">
                  <span>ผู้รับ: {selectedOrder.customerName}</span>
                  <span className="font-mono">{selectedOrder.customerPhone}</span>
                </div>
                <p>ที่อยู่จัดส่ง: {selectedOrder.customerAddress}</p>
                <div className="flex justify-between pt-2 text-sm font-bold text-[#1E1B18]">
                  <span>
                    ยอดรวมสุทธิ (
                    {selectedOrder.paymentMethod === 'promptpay' ? 'โอนเงิน / PromptPay' : 'เก็บเงินปลายทาง'})
                  </span>
                  <span className="font-mono text-[#7A2E2E] tabular-nums">
                    ฿{selectedOrder.total.toLocaleString('th-TH')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
