import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Crown,
  Gift,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { launchConfetti } from '../engines/confetti';
import type { VipTier } from '../types';

export interface CheckoutPlanInfo {
  tier: VipTier;
  name: string;
  basePrice: number;
  originalPrice: number;
}

interface VipCheckoutModalProps {
  open: boolean;
  plan: CheckoutPlanInfo | null;
  lockedItemTitle?: string | null;
  initialPromo?: string;
  onClose: () => void;
  onActivateVip: (tier: VipTier, promoCode?: string) => void;
}

function formatVnd(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `${safe.toLocaleString('vi-VN')}đ`;
}

export const VipCheckoutModal: React.FC<VipCheckoutModalProps> = ({
  open,
  plan,
  lockedItemTitle,
  initialPromo = '',
  onClose,
  onActivateVip,
}) => {
  const [promoInput, setPromoInput] = useState(initialPromo);
  const [appliedCode, setAppliedCode] = useState(
    (initialPromo || '').trim().toUpperCase(),
  );
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<VipTier>(
    plan?.tier === 'vip_3m' ? 'vip_3m' : 'vip_elite',
  );

  useEffect(() => {
    if (!open) return;
    const cleaned = (initialPromo || '').trim().toUpperCase();
    setPromoInput(cleaned);
    setAppliedCode(cleaned);
    setPromoMsg(null);
    setSelectedTier(plan?.tier === 'vip_3m' ? 'vip_3m' : 'vip_elite');
  }, [open, initialPromo, plan?.tier]);

  if (!open) return null;

  const activePlan: CheckoutPlanInfo =
    plan ??
    (selectedTier === 'vip_3m'
      ? {
          tier: 'vip_3m',
          name: 'Gói VIP Cấp Tốc 3 Tháng',
          basePrice: 99000,
          originalPrice: 199000,
        }
      : {
          tier: 'vip_elite',
          name: 'Gói VIP ELITE Trọn Đời',
          basePrice: 199000,
          originalPrice: 499000,
        });

  const discountRatio =
    appliedCode === 'SINHVIEN50'
      ? 0.5
      : appliedCode === 'KYUNGHEE30'
        ? 0.3
        : 0;
  const finalPrice = Math.round(
    (activePlan?.basePrice ?? 199000) * (1 - discountRatio),
  );

  const handleApplyPromo = (codeRaw?: string) => {
    const code = (codeRaw ?? promoInput).trim().toUpperCase();
    setPromoInput(code);
    if (code === 'KPEAKVIP') {
      launchConfetti();
      onActivateVip('vip_elite', 'KPEAKVIP');
      onClose();
      return;
    }
    if (code === 'SINHVIEN50') {
      setAppliedCode('SINHVIEN50');
      setPromoMsg('Áp dụng thành công SINHVIEN50 — Giảm thêm 50%!');
      return;
    }
    if (code === 'KYUNGHEE30') {
      setAppliedCode('KYUNGHEE30');
      setPromoMsg('Áp dụng thành công KYUNGHEE30 — Giảm thêm 30%!');
      return;
    }
    setAppliedCode('');
    setPromoMsg('Mã không hợp lệ. Thử: KYUNGHEE30, SINHVIEN50 hoặc KPEAKVIP.');
  };

  const handleConfirmTransfer = () => {
    launchConfetti();
    onActivateVip(activePlan.tier, appliedCode || 'VIETQR');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 bg-gradient-to-r from-indigo-50/80 via-white to-amber-50/70 px-6 py-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800">
              <Crown className="h-3 w-3 text-amber-600" />
              Nâng cấp K-Peak VIP
            </div>
            <h3 className="mt-1 text-base font-extrabold text-[#0F172A]">
              {lockedItemTitle
                ? `Mở khóa "${lockedItemTitle}" & Toàn bộ kho VIP`
                : activePlan.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Quick Plan Switcher when opened from a locked card */}
          {!plan && (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedTier('vip_3m')}
                className={`rounded-xl border p-3 text-left transition-all ${
                  selectedTier === 'vip_3m'
                    ? 'border-[#4F46E5] bg-indigo-50/60 ring-1 ring-[#4F46E5]'
                    : 'border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="text-xs font-bold text-[#0F172A]">VIP Cấp Tốc 3 Tháng</div>
                <div className="mt-0.5 font-mono text-sm font-extrabold text-[#4F46E5]">
                  99.000đ
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSelectedTier('vip_elite')}
                className={`rounded-xl border p-3 text-left transition-all ${
                  selectedTier === 'vip_elite'
                    ? 'border-amber-500 bg-amber-50/70 ring-1 ring-amber-400'
                    : 'border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0F172A]">VIP ELITE Trọn Đời</span>
                  <Crown className="h-3.5 w-3.5 text-amber-600" />
                </div>
                <div className="mt-0.5 font-mono text-sm font-extrabold text-amber-700">
                  199.000đ
                </div>
              </button>
            </div>
          )}

          {/* Promo Code Row */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Mã ưu đãi sinh viên (KYUNGHEE30 · SINHVIEN50 · KPEAKVIP)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  id="checkout-promo-input"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Nhập mã ưu đãi..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] py-2 pr-3 pl-9 font-mono text-xs font-bold uppercase focus:border-[#4F46E5] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => handleApplyPromo()}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                Áp dụng
              </button>
            </div>
            {promoMsg && (
              <p className="text-xs font-medium text-[#4F46E5]">{promoMsg}</p>
            )}
          </div>

          {/* Order Summary + VietQR Mockup */}
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-[#F8F9FC] p-4 sm:grid-cols-12">
            {/* VietQR Illustration */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 sm:col-span-5">
              <div className="mb-1.5 text-[10px] font-extrabold tracking-widest text-[#4F46E5]">
                VIETQR · NAPAS 24/7
              </div>
              <svg
                viewBox="0 0 100 100"
                className="h-28 w-28 text-slate-900"
                aria-label="Mã QR chuyển khoản minh họa"
              >
                <rect x="4" y="4" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                <rect x="11" y="11" width="12" height="12" rx="1.5" fill="currentColor" />
                <rect x="70" y="4" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                <rect x="77" y="11" width="12" height="12" rx="1.5" fill="currentColor" />
                <rect x="4" y="70" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                <rect x="11" y="77" width="12" height="12" rx="1.5" fill="currentColor" />
                <rect x="38" y="8" width="6" height="6" fill="currentColor" />
                <rect x="50" y="8" width="10" height="6" fill="currentColor" />
                <rect x="38" y="20" width="12" height="6" fill="currentColor" />
                <rect x="56" y="20" width="6" height="12" fill="currentColor" />
                <rect x="8" y="38" width="12" height="6" fill="currentColor" />
                <rect x="26" y="38" width="10" height="10" fill="#4F46E5" />
                <rect x="42" y="38" width="16" height="16" rx="3" fill="#4F46E5" />
                <rect x="64" y="38" width="12" height="6" fill="currentColor" />
                <rect x="82" y="38" width="12" height="12" fill="currentColor" />
                <rect x="8" y="52" width="10" height="10" fill="currentColor" />
                <rect x="24" y="54" width="12" height="6" fill="currentColor" />
                <rect x="64" y="50" width="10" height="12" fill="currentColor" />
                <rect x="80" y="56" width="14" height="6" fill="currentColor" />
                <rect x="38" y="68" width="8" height="8" fill="currentColor" />
                <rect x="52" y="68" width="14" height="6" fill="currentColor" />
                <rect x="72" y="70" width="10" height="10" fill="currentColor" />
                <rect x="86" y="70" width="8" height="24" fill="currentColor" />
                <rect x="38" y="82" width="16" height="12" fill="currentColor" />
                <rect x="60" y="82" width="18" height="12" fill="currentColor" />
              </svg>
              <div className="mt-1.5 font-mono text-[10px] font-bold text-slate-500">
                KPEAK · {formatVnd(finalPrice)}
              </div>
            </div>

            {/* Order Info */}
            <div className="flex flex-col justify-between space-y-2 text-xs sm:col-span-7">
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Gói dịch vụ</span>
                  <strong className="text-slate-900">{activePlan.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Giá niêm yết</span>
                  <span className="font-mono text-slate-400 line-through">
                    {formatVnd(activePlan.originalPrice)}
                  </span>
                </div>
                {discountRatio > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Mã {appliedCode}</span>
                    <strong className="font-mono">-{Math.round(discountRatio * 100)}%</strong>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-200 pt-2">
                  <span className="font-bold text-slate-900">Tổng thanh toán</span>
                  <span className="font-mono text-lg font-extrabold text-[#4F46E5]">
                    {formatVnd(finalPrice)}
                  </span>
                </div>
              </div>

              <div className="rounded-lg bg-white p-2.5 text-[11px] text-slate-600 ring-1 ring-slate-200/80">
                <div><strong>Ngân hàng:</strong> MB Bank · STK: <code className="font-bold">8888 2026 9999</code></div>
                <div><strong>Nội dung CK:</strong> <code className="font-bold text-[#4F46E5]">KPEAK VIP KYUNGHEE3</code></div>
              </div>
            </div>
          </div>

          {/* Primary Confirm + Instant Owner Shortcut */}
          <div className="space-y-2.5">
            <motion.button
              whileTap={{ scale: 0.98 }}
              id="btn-confirm-vip-transfer"
              type="button"
              onClick={handleConfirmTransfer}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
            >
              <CheckCircle2 className="h-4 w-4" />
              Xác nhận đã chuyển khoản (Kích hoạt ngay)
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              id="btn-instant-kpeakvip"
              type="button"
              onClick={() => handleApplyPromo('KPEAKVIP')}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-5 py-2.5 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100"
            >
              <Gift className="h-4 w-4 text-amber-600" />
              Dùng mã trải nghiệm <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[#4F46E5]">KPEAKVIP</code> — Mở khóa VIP ELITE ngay lập tức
            </motion.button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Kích hoạt tức thì · Đồng bộ Cloud Firestore & lưu vĩnh viễn</span>
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
