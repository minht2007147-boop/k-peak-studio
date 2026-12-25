import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Clock,
  Crown,
  Gift,
  Minus,
  Sparkles,
  Tag,
} from 'lucide-react';
import { launchConfetti } from '../engines/confetti';
import type { ExamTheme, VipStatus, VipTier } from '../types';
import { AnimatedCounter } from './AnimatedCounter';
import { HolographicVipCard } from './HolographicVipCard';
import { SpotlightCard } from './SpotlightCard';
import type { CheckoutPlanInfo } from './VipCheckoutModal';

interface PricingPageProps {
  theme: ExamTheme;
  holderName: string;
  vipStatus: VipStatus;
  onActivateVip: (tier: VipTier, promoCode?: string) => void;
  onSelectPlanCheckout: (plan: CheckoutPlanInfo, promoCode: string) => void;
}

const COMPARISON_ROWS: {
  feature: string;
  free: string | boolean;
  vip3m: string | boolean;
  elite: string | boolean;
}[] = [
  { feature: 'Bài Đọc 3 · Nghe 3 · Ngữ pháp 3 (1과–3과)', free: true, vip3m: true, elite: true },
  { feature: 'Toàn bộ 10 bài Đọc 3 + 10 bài Nghe 3 + 10 bài Ngữ pháp 3', free: false, vip3m: true, elite: true },
  { feature: 'Bộ máy Highlight 2 tầng 0px giật chữ + Kéo thả xuyên cột', free: true, vip3m: true, elite: true },
  { feature: 'Kho 160 Track MP3 Listening 3 (Offline IndexedDB)', free: true, vip3m: true, elite: true },
  { feature: 'Giải thích chuyên sâu 4 lớp & Quiz Từ vựng Chốt bài', free: '1과–3과', vip3m: true, elite: true },
  { feature: '3 Đề thi Flagship Tổng hợp (MOCK-R3 · MOCK-L3 · MOCK-G3)', free: false, vip3m: '1 lượt thử', elite: 'Không giới hạn' },
  { feature: 'Sổ Từ vựng SRS đồng bộ Cloud Firestore', free: 'Tối đa 50 thẻ', vip3m: 'Không giới hạn', elite: 'Không giới hạn' },
  { feature: 'Tải đề cương PDF/JSON & Cập nhật đề mới trọn đời', free: false, vip3m: false, elite: true },
  { feature: 'Huy hiệu 👑 VIP ELITE & Thẻ thành viên Holographic', free: false, vip3m: false, elite: true },
];

export const PricingPage: React.FC<PricingPageProps> = ({
  theme,
  holderName,
  vipStatus,
  onActivateVip,
  onSelectPlanCheckout,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [promoSecsLeft, setPromoSecsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const t = window.setInterval(
      () => setPromoSecsLeft((s) => (s > 0 ? s - 1 : 0)),
      1000,
    );
    return () => window.clearInterval(t);
  }, []);

  const isSlate = theme === 'slate';
  const cardSurface = isSlate
    ? 'border border-[#2E3340] bg-[#1E2128]'
    : 'border border-[#E5E7EB] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.05)]';

  const discountRatio =
    appliedCode === 'SINHVIEN50'
      ? 0.5
      : appliedCode === 'KYUNGHEE30'
        ? 0.3
        : 0;

  const priceVip3m = Math.round(99000 * (1 - discountRatio));
  const priceElite = Math.round(199000 * (1 - discountRatio));

  const handleApplyPromo = (raw?: string) => {
    const code = (raw ?? promoInput).trim().toUpperCase();
    setPromoInput(code);
    if (code === 'KPEAKVIP') {
      launchConfetti();
      onActivateVip('vip_elite', 'KPEAKVIP');
      setAppliedCode('KPEAKVIP');
      setPromoFeedback({
        type: 'ok',
        text: '👑 Chúc mừng! Mã KPEAKVIP đã kích hoạt trọn đời VIP ELITE ngay lập tức!',
      });
      return;
    }
    if (code === 'SINHVIEN50') {
      setAppliedCode('SINHVIEN50');
      setPromoFeedback({
        type: 'ok',
        text: 'Đã áp dụng mã SINHVIEN50 — Giảm thêm 50% trực tiếp trên bảng giá!',
      });
      return;
    }
    if (code === 'KYUNGHEE30') {
      setAppliedCode('KYUNGHEE30');
      setPromoFeedback({
        type: 'ok',
        text: 'Đã áp dụng mã KYUNGHEE30 — Giảm thêm 30% trực tiếp trên bảng giá!',
      });
      return;
    }
    setAppliedCode('');
    setPromoFeedback({
      type: 'err',
      text: 'Mã chưa đúng. Hãy thử KYUNGHEE30 (-30%), SINHVIEN50 (-50%), hoặc KPEAKVIP (mở khóa ngay).',
    });
  };

  const hh = String(Math.floor(promoSecsLeft / 3600)).padStart(2, '0');
  const mm = String(Math.floor((promoSecsLeft % 3600) / 60)).padStart(2, '0');
  const ss = String(promoSecsLeft % 60).padStart(2, '0');

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Top Hero: Holographic 3D VIP Card + Heading */}
      <section
        className={`grid grid-cols-1 items-center gap-8 rounded-3xl border p-6 sm:p-10 lg:grid-cols-12 ${cardSurface}`}
      >
        <div className="space-y-4 lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-800">
            <Clock className="h-3.5 w-3.5 text-amber-600" />
            <span>Ưu đãi Mùa thi -60% cho Sinh viên Kyunghee 3</span>
            <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[11px] text-amber-900">
              {hh}:{mm}:{ss}
            </span>
          </div>

          <h1
            className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            Nâng cấp <span className="text-[#4F46E5]">K-Peak VIP ELITE</span> · Bứt phá 8+ & TOPIK II
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[#64748B]">
            Mở khóa trọn bộ 30 bài thực chiến (10 Đọc 3 · 10 Nghe 3 · 10 Ngữ pháp 3), 3 Đề thi Flagship, giải thích 4 lớp chuyên sâu và Quiz từ vựng chốt bài không giới hạn.
          </p>

          {/* Interactive Promo Code Bar */}
          <div className="max-w-lg space-y-2 pt-1">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="pricing-promo-input"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleApplyPromo()}
                  placeholder="Mã: KYUNGHEE30, SINHVIEN50, KPEAKVIP"
                  className={`w-full rounded-full border py-2.5 pr-4 pl-10 font-mono text-xs font-bold uppercase focus:border-[#4F46E5] focus:outline-none ${
                    isSlate
                      ? 'border-[#2E3340] bg-[#16181D] text-white'
                      : 'border-slate-200 bg-[#F8F9FC] text-slate-900'
                  }`}
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.96 }}
                id="btn-apply-pricing-promo"
                type="button"
                onClick={() => handleApplyPromo()}
                className="rounded-full bg-[#4F46E5] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#4338CA]"
              >
                Áp dụng
              </motion.button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-[#64748B]">Thử nhanh:</span>
              {['KYUNGHEE30', 'SINHVIEN50', 'KPEAKVIP'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleApplyPromo(code)}
                  className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono font-bold text-[#4F46E5] hover:bg-indigo-100"
                >
                  {code}
                </button>
              ))}
            </div>

            {promoFeedback && (
              <div
                role="alert"
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                  promoFeedback.type === 'ok'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-rose-50 text-rose-700'
                }`}
              >
                {promoFeedback.text}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <HolographicVipCard
            holderName={holderName}
            tierLabel={vipStatus.tier === 'vip_elite' ? 'VIP ELITE ACTIVE' : 'VIP ELITE'}
          />
          <p className="mt-2 text-center text-[11px] text-[#64748B]">
            Rê chuột lên thẻ để xem hiệu ứng ánh kim Holographic 3D
          </p>
        </div>
      </section>

      {/* 3 Pricing Plans */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Plan 1: Free Starter */}
        <SpotlightCard className={cardSurface}>
          <div className="flex h-full flex-col justify-between p-6">
            <div>
              <span className="inline-flex rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                MIỄN PHÍ
              </span>
              <h2
                className={`mt-3 text-lg font-extrabold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Gói Starter
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Làm quen phòng thi thực chiến Kyunghee 3
              </p>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span
                  className={`font-mono text-3xl font-extrabold ${
                    isSlate ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  0đ
                </span>
                <span className="text-xs text-[#64748B]">/ mãi mãi</span>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-[#64748B]">
                {[
                  'Mở khóa Bài 1–3 Đọc 3, Nghe 3, Ngữ pháp 3',
                  'Highlight 2 tầng 0px giật chữ & Kéo thả xuyên cột',
                  'Tối đa 50 thẻ từ vựng Sổ SRS',
                  'Kho 160 Track MP3 Listening 3 (Offline IndexedDB)',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4">
              <div className="w-full rounded-full border border-slate-200 py-2.5 text-center text-xs font-bold text-[#64748B]">
                {vipStatus.tier === 'free' ? 'Gói hiện tại của bạn' : 'Đã bao gồm trong VIP'}
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Plan 2: VIP 3 Months */}
        <SpotlightCard
          borderGlowColor="rgba(79, 70, 229, 0.55)"
          className={cardSurface}
        >
          <div className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-xs font-bold text-[#0284C7]">
                  TIẾT KIỆM 50%
                </span>
                <span className="font-mono text-xs text-[#64748B]">3 THÁNG</span>
              </div>
              <h2
                className={`mt-3 text-lg font-extrabold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Gói VIP Cấp Tốc
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Lý tưởng cho giai đoạn nước rút 1 học kỳ
              </p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-extrabold text-[#4F46E5]">
                  <AnimatedCounter
                    value={priceVip3m}
                    format={(n) => n.toLocaleString('vi-VN')}
                  />
                  đ
                </span>
                <span className="font-mono text-sm text-slate-400 line-through">
                  199.000đ
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-[#64748B]">
                {[
                  'Mở khóa toàn bộ 10 bài Đọc 3 (1과–10과)',
                  'Mở khóa toàn bộ 10 bài Nghe 3 (1과–10과)',
                  'Mở khóa toàn bộ 10 bài Ngữ pháp 3 (1과–10과)',
                  'Giải thích chi tiết 4 lớp + Quiz Từ vựng Chốt bài',
                  'Sổ SRS đồng bộ Cloud Firestore không giới hạn',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4">
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() =>
                  onSelectPlanCheckout(
                    {
                      tier: 'vip_3m',
                      name: 'Gói VIP Cấp Tốc 3 Tháng',
                      basePrice: 99000,
                      originalPrice: 199000,
                    },
                    appliedCode,
                  )
                }
                className="w-full rounded-full border-2 border-[#4F46E5] bg-indigo-50/70 py-2.5 text-xs font-extrabold text-[#4F46E5] transition-colors hover:bg-[#4F46E5] hover:text-white"
              >
                Chọn gói VIP 3 Tháng
              </motion.button>
            </div>
          </div>
        </SpotlightCard>

        {/* Plan 3: VIP ELITE Lifetime (Metallic Gold Highlight) */}
        <SpotlightCard
          spotlightColor="rgba(245, 158, 11, 0.12)"
          borderGlowColor="rgba(217, 119, 6, 0.7)"
          className={`border-2 border-amber-400/90 ring-2 ring-amber-200/60 ${
            isSlate
              ? 'bg-[#1E2128]'
              : 'bg-gradient-to-b from-amber-50/40 via-white to-white shadow-[0_12px_36px_rgba(217,119,6,0.14)]'
          }`}
        >
          <div className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 px-3 py-0.5 text-[11px] font-extrabold text-white shadow-xs">
                  <Crown className="h-3 w-3" />
                  PHỔ BIẾN NHẤT · GIẢM 60%
                </span>
              </div>

              <h2
                className={`mt-3 text-lg font-extrabold ${
                  isSlate ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Gói VIP ELITE Trọn Đời
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Thanh toán 1 lần — mở khóa 100% tính năng & Flagship Mocks
              </p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-extrabold text-amber-600">
                  <AnimatedCounter
                    value={priceElite}
                    format={(n) => n.toLocaleString('vi-VN')}
                  />
                  đ
                </span>
                <span className="font-mono text-sm text-slate-400 line-through">
                  499.000đ
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-[#64748B]">
                {[
                  'Tất cả quyền lợi Gói VIP Cấp Tốc không giới hạn thời gian',
                  'Mở khóa 100% 3 Cuốn Đề Flagship (MOCK-R3 · MOCK-L3 · MOCK-G3)',
                  'Tải đề cương PDF / JSON & Kho từ vựng không giới hạn',
                  'Ưu tiên cập nhật đề thi Kyunghee mới miễn phí',
                  'Huy hiệu 👑 VIP ELITE nổi bật trên Navbar & Thẻ 3D',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span className={isSlate ? 'text-slate-200' : 'text-slate-700'}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-2 pt-4">
              {vipStatus.tier === 'vip_elite' ? (
                <div className="flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-100 py-2.5 text-xs font-extrabold text-emerald-800">
                  <Crown className="h-4 w-4 text-emerald-600" />
                  Đã kích hoạt VIP ELITE Trọn Đời
                </div>
              ) : (
                <>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    id="btn-choose-vip-elite"
                    type="button"
                    onClick={() =>
                      onSelectPlanCheckout(
                        {
                          tier: 'vip_elite',
                          name: 'Gói VIP ELITE Trọn Đời',
                          basePrice: 199000,
                          originalPrice: 499000,
                        },
                        appliedCode,
                      )
                    }
                    className="w-full rounded-full bg-[#4F46E5] py-3 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
                  >
                    Nâng cấp VIP ELITE ngay →
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => handleApplyPromo('KPEAKVIP')}
                    className="flex w-full items-center justify-center gap-1 text-[11px] font-bold text-amber-700 hover:underline"
                  >
                    <Gift className="h-3 w-3" />
                    Hoặc kích hoạt thử bằng mã KPEAKVIP
                  </button>
                </>
              )}
            </div>
          </div>
        </SpotlightCard>
      </section>

      {/* Detailed Comparison Table */}
      <section className={`overflow-hidden rounded-2xl border ${cardSurface}`}>
        <div
          className={`border-b px-6 py-4 ${
            isSlate ? 'border-[#2E3340]' : 'border-slate-100'
          }`}
        >
          <h3
            className={`text-base font-extrabold ${
              isSlate ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            So sánh chi tiết quyền lợi 3 gói
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr
                className={`border-b ${
                  isSlate
                    ? 'border-[#2E3340] bg-[#16181D] text-slate-300'
                    : 'border-slate-100 bg-[#F8F9FC] text-[#64748B]'
                }`}
              >
                <th className="px-6 py-3.5 font-bold">Tính năng & Học liệu</th>
                <th className="px-4 py-3.5 text-center font-bold">Miễn phí</th>
                <th className="px-4 py-3.5 text-center font-bold text-[#4F46E5]">
                  VIP 3 Tháng
                </th>
                <th className="px-4 py-3.5 text-center font-bold text-amber-600">
                  👑 VIP ELITE
                </th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${
                isSlate ? 'divide-[#2E3340]' : 'divide-slate-100'
              }`}
            >
              {COMPARISON_ROWS.map((row) => {
                const renderCell = (v: string | boolean) => {
                  if (v === true) {
                    return <Check className="mx-auto h-4 w-4 text-emerald-600" />;
                  }
                  if (v === false) {
                    return <Minus className="mx-auto h-4 w-4 text-slate-300" />;
                  }
                  return <span className="font-semibold">{v}</span>;
                };
                return (
                  <tr key={row.feature}>
                    <td
                      className={`px-6 py-3.5 font-medium ${
                        isSlate ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      {row.feature}
                    </td>
                    <td className="px-4 py-3.5 text-center text-[#64748B]">
                      {renderCell(row.free)}
                    </td>
                    <td className="px-4 py-3.5 text-center text-[#4F46E5]">
                      {renderCell(row.vip3m)}
                    </td>
                    <td className="px-4 py-3.5 text-center font-semibold text-amber-700 dark:text-amber-400">
                      {renderCell(row.elite)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
