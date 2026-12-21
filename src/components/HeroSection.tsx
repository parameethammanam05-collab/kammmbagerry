import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onBrowseCatalog: () => void;
  onOpenCustomCake: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBrowseCatalog,
  onOpenCustomCake,
}) => {
  return (
    <section id="top" className="border-b border-[#E7E3DB] bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#7A2E2E]">
              ร้านแก้มเบเกอร์รี่ · ซอยอารีย์ กรุงเทพฯ · อบสดใหม่ตั้งแต่ 06:00 น.
            </p>

            <h1
              className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.18] text-[#1E1B18]"
              style={{ textWrap: 'balance' }}
            >
              ความละเมียดละไมจากเตาอบ สู่ทุกช่วงเวลาสำคัญของคุณ
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#5A534C]">
              รังสรรค์เค้กวันเกิดและเบเกอร์รี่โฮมเมดจากเนยสดฝรั่งเศส AOP ครีมสดฮอกไกโด
              และผลไม้สดคัดพิเศษประจำฤดูกาล ปราศจากมาการีนและวัตถุกันเสีย พร้อมบริการเขียนหน้าเค้กและจัดส่งควบคุมอุณหภูมิถึงหน้าบ้าน
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7A2E2E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5E2222] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E] focus-visible:ring-offset-2"
              >
                <span>เลือกสั่งขนมเลย</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={onOpenCustomCake}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4CEC3] bg-white px-5 py-3 text-sm font-medium text-[#1E1B18] hover:border-[#7A2E2E] hover:text-[#7A2E2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E]"
              >
                <Sparkles className="h-4 w-4 text-[#7A2E2E]" strokeWidth={1.8} />
                <span>สั่งทำเค้กตามแบบ</span>
              </button>
            </div>
          </div>

          {/* Right Media Showcase Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-[#E7E3DB] bg-[#EFECE6]">
              <img
                src="/src/assets/images/hero_gam_bakery_cake_1796004806722.jpg"
                alt="เค้กสตรอว์เบอร์รีครีมสดและครัวซองต์เนยสดอบใหม่จากร้านแก้มเบเกอร์รี่"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover lg:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-white/85">
                  เมนูแนะนำประจำวัน · จัดส่งภายใน 3 ชั่วโมง
                </p>
                <p className="mt-1 font-serif text-lg font-semibold text-white">
                  เค้กสตรอว์เบอร์รีครีมสดญี่ปุ่น &amp; ครัวซองต์เนยสดฝรั่งเศส
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Storefront Trust Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E7E3DB] pt-7 md:grid-cols-4">
          <div>
            <p className="font-mono text-xs font-semibold text-[#7A2E2E] tabular-nums">01 / 06:00 น.</p>
            <p className="mt-1 text-sm font-semibold text-[#1E1B18]">อบสดใหม่ทุกเช้า</p>
            <p className="mt-0.5 text-xs text-[#6B645C]">ไม่ใช้ขนมค้างคืน รอบอบใหม่ทุกวัน</p>
          </div>
          <div>
            <p className="font-mono text-xs font-semibold text-[#7A2E2E] tabular-nums">02 / 100% AOP</p>
            <p className="mt-1 text-sm font-semibold text-[#1E1B18]">เนยแท้ฝรั่งเศส</p>
            <p className="mt-0.5 text-xs text-[#6B645C]">ปราศจากไขมันทรานส์และมาการีน</p>
          </div>
          <div>
            <p className="font-mono text-xs font-semibold text-[#7A2E2E] tabular-nums">03 / 2–5°C</p>
            <p className="mt-1 text-sm font-semibold text-[#1E1B18]">ส่งรถควบคุมความเย็น</p>
            <p className="mt-0.5 text-xs text-[#6B645C]">ส่งฟรีเมื่อสั่งครบ ฿1,200 ในกทม.</p>
          </div>
          <div>
            <p className="font-mono text-xs font-semibold text-[#7A2E2E] tabular-nums">04 / ฟรี</p>
            <p className="mt-1 text-sm font-semibold text-[#1E1B18]">บริการเขียนหน้าเค้ก</p>
            <p className="mt-0.5 text-xs text-[#6B645C]">พร้อมเทียนวันเกิดและมีดตัดเค้ก</p>
          </div>
        </div>
      </div>
    </section>
  );
};
