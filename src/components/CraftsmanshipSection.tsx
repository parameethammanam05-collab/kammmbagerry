import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';

interface CraftsmanshipSectionProps {
  onOpenCustomCake: () => void;
}

export const CraftsmanshipSection: React.FC<CraftsmanshipSectionProps> = ({
  onOpenCustomCake,
}) => {
  return (
    <section className="border-t border-[#E7E3DB] bg-[#F3F1EC]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#7A2E2E]">เบื้องหลังครัวอบขนม</p>
            <h2
              className="mt-2 font-serif text-2xl font-bold text-[#1E1B18] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              ทุกปอนด์อบด้วยความตั้งใจ เหมือนทำให้คนในครอบครัวทาน
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#5A534C]">
              ร้านแก้มเบเกอร์รี่เริ่มต้นจากเตาอบเล็กๆ ในซอยอารีย์ เราคัดเลือกวัตถุดิบธรรมชาติแท้
              ตั้งแต่เนยสดหมักจากฝรั่งเศส ใบเตยหอมคั้นสด มะพร้าวน้ำหอมบ้านแพ้ว
              ไปจนถึงช็อกโกแลตเบลเยียม 70% เพื่อให้ได้รสชาติที่กลมกล่อม หวานพอดี
              และปลอดภัยสำหรับทุกคนในครอบครัว
            </p>

            <div className="mt-6 flex flex-wrap gap-6 text-sm text-[#1E1B18]">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#7A2E2E]" strokeWidth={1.8} />
                <span>เปิดบริการทุกวัน 07:30 – 19:30 น.</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#7A2E2E]" strokeWidth={1.8} />
                <span>ซอยอารีย์ 4 (ฝั่งเหนือ) พญาไท กรุงเทพฯ</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#7A2E2E]" strokeWidth={1.8} />
                <span className="font-mono tabular-nums">02-619-8842</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E7E3DB] bg-white p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-medium text-[#7A2E2E]">บริการสั่งทำล่วงหน้าสำหรับโอกาสพิเศษ</p>
            <h3 className="mt-2 font-serif text-xl font-bold text-[#1E1B18]">
              ออกแบบเค้กวันเกิดและชุดจัดเลี้ยง
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5A534C]">
              เลือกขนาดปอนด์ รสชาติเนื้อเค้ก ครีมสด สูตรหวานน้อย
              พร้อมเขียนคำอวยพรบนหน้าเค้กหรือจัดเซ็ตเบรกประชุมได้ทันที
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onOpenCustomCake}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[#7A2E2E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#5E2222] transition-colors whitespace-nowrap cursor-pointer"
              >
                เริ่มออกแบบเค้กของคุณ
              </button>
            </div>
            <p className="mt-3 text-xs text-[#6B645C]">
              ใส่โค้ด <span className="font-mono font-semibold text-[#1E1B18]">GAM10</span>{' '}
              ในตะกร้าเพื่อรับส่วนลด 10% สำหรับออเดอร์แรก
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FooterProps {
  onOpenTracking: () => void;
  onOpenCustomCake: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTracking, onOpenCustomCake }) => {
  return (
    <footer className="border-t border-[#E7E3DB] bg-[#FAF9F6]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-[#6B645C] sm:flex-row sm:items-center sm:px-6">
        <div>
          <span className="font-serif font-semibold text-[#1E1B18]">แก้มเบเกอร์รี่</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()} Gam Bakery Studio. สงวนลิขสิทธิ์</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href="#catalog" className="hover:text-[#1E1B18] transition-colors">
            เมนูเบเกอร์รี่
          </a>
          <button
            type="button"
            onClick={onOpenCustomCake}
            className="hover:text-[#1E1B18] transition-colors cursor-pointer"
          >
            สั่งทำเค้กพิเศษ
          </button>
          <button
            type="button"
            onClick={onOpenTracking}
            className="hover:text-[#1E1B18] transition-colors cursor-pointer"
          >
            ตรวจสอบสถานะออเดอร์
          </button>
        </div>
      </div>
    </footer>
  );
};
