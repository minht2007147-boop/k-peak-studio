import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, Sparkles, X } from 'lucide-react';
import { convertScoreToUniversityAndTopik } from '../engines/gradeConverter';

interface StoryCardModalProps {
  open: boolean;
  onClose: () => void;
  examTitleKr: string;
  examTitleVn: string;
  skillLabel: string;
  correctCount: number;
  totalQuestions: number;
  durationSec: number;
  isMastered: boolean;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

/**
 * Generates a crisp 1080x1920px 9:16 PNG Story Result Card purely client-side via HTML5 Canvas.
 */
export const StoryCardModal: React.FC<StoryCardModalProps> = ({
  open,
  onClose,
  examTitleKr,
  examTitleVn,
  skillLabel,
  correctCount,
  totalQuestions,
  durationSec,
  isMastered,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const scorePercent = Math.round(
    (correctCount / Math.max(totalQuestions, 1)) * 100,
  );
  const grade = convertScoreToUniversityAndTopik(scorePercent);
  const mins = Math.floor(durationSec / 60);
  const secs = durationSec % 60;
  const timeFormatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  useEffect(() => {
    if (!open) return;

    const renderCanvas = async () => {
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // ignore
        }
      }

      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Deep Royal Indigo -> Navy Background Gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1920);
      bgGrad.addColorStop(0, '#1E1B4B');
      bgGrad.addColorStop(0.5, '#312E81');
      bgGrad.addColorStop(1, '#0F172A');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 1920);

      // 2. Subtle Hanok Window Lattice (전통 창살) Pattern
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
      ctx.lineWidth = 2;
      const cell = 108;
      for (let x = 0; x <= 1080; x += cell) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 1920);
        ctx.stroke();
      }
      for (let y = 0; y <= 1920; y += cell) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1080, y);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Ambient Gold & Indigo Radial Glows
      const glow1 = ctx.createRadialGradient(180, 260, 20, 180, 260, 480);
      glow1.addColorStop(0, 'rgba(245, 158, 11, 0.28)');
      glow1.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, 1080, 1920);

      const glow2 = ctx.createRadialGradient(900, 1620, 20, 900, 1620, 520);
      glow2.addColorStop(0, 'rgba(99, 102, 241, 0.34)');
      glow2.addColorStop(1, 'rgba(99, 102, 241, 0)');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, 1080, 1920);

      // 4. Outer Brushed Gold Ornamental Frame
      const goldGrad = ctx.createLinearGradient(60, 60, 1020, 1860);
      goldGrad.addColorStop(0, '#FDE68A');
      goldGrad.addColorStop(0.5, '#F59E0B');
      goldGrad.addColorStop(1, '#D97706');
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, 56, 56, 968, 1808, 48);
      ctx.stroke();

      // 5. Top Crest Logo ("경희 3 · K-PEAK STUDIO")
      drawRoundedRect(ctx, 430, 130, 220, 74, 20);
      ctx.fillStyle = '#BE123C';
      ctx.fill();
      ctx.strokeStyle = '#FDA4AF';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#FFF1F2';
      ctx.font = '900 34px Pretendard, "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('경희 3', 540, 179);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 54px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText('K-PEAK STUDIO', 540, 286);

      ctx.fillStyle = '#FDE68A';
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillText('KYUNGHEE 3 · PRECISION EXAM REPORT', 540, 334);

      // 6. Skill Pill & Exam Title
      drawRoundedRect(ctx, 355, 390, 370, 56, 28);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.fill();
      ctx.fillStyle = '#E0E7FF';
      ctx.font = '800 24px "Be Vietnam Pro", sans-serif';
      ctx.fillText(skillLabel.toUpperCase(), 540, 427);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 44px Pretendard, "Noto Sans KR", sans-serif';
      const krLines = wrapTextLines(ctx, examTitleKr, 860, 2);
      krLines.forEach((line, i) => {
        ctx.fillText(line, 540, 520 + i * 60);
      });

      ctx.fillStyle = '#C7D2FE';
      ctx.font = '600 28px "Be Vietnam Pro", sans-serif';
      const vnLines = wrapTextLines(ctx, examTitleVn, 840, 2);
      vnLines.forEach((line, i) => {
        ctx.fillText(line, 540, 650 + i * 42);
      });

      // 7. Central Frosted Glass Score Ring Card
      drawRoundedRect(ctx, 110, 750, 860, 620, 42);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Donut Progress Ring
      const cx = 540;
      const cy = 995;
      const radius = 162;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 24;
      ctx.stroke();

      const startAngle = -Math.PI / 2;
      const endAngle = startAngle + (Math.PI * 2 * Math.max(scorePercent, 3)) / 100;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 24;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Big Percentage + 10-point score inside Ring
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 94px "JetBrains Mono", monospace';
      ctx.fillText(`${scorePercent}%`, cx, cy + 16);

      ctx.fillStyle = '#FDE68A';
      ctx.font = '800 30px "JetBrains Mono", monospace';
      ctx.fillText(`${grade.score10} / 10`, cx, cy + 72);

      // University Letter Grade & TOPIK Pill
      drawRoundedRect(ctx, 190, 1215, 700, 108, 28);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#FDE68A';
      ctx.font = '900 40px "Be Vietnam Pro", sans-serif';
      ctx.fillText(`Xếp loại: ${grade.letterGrade}`, 540, 1265);

      ctx.fillStyle = '#E0E7FF';
      ctx.font = '700 26px "Be Vietnam Pro", sans-serif';
      ctx.fillText(`Ước lượng năng lực: ${grade.topikEstimate}`, 540, 1306);

      // 8. Bottom Stats Row (Correct Count + Duration)
      const statCards = [
        { label: 'SỐ CÂU ĐÚNG', value: `${correctCount} / ${totalQuestions}` },
        { label: 'THỜI GIAN LÀM BÀI', value: timeFormatted },
      ];
      statCards.forEach((sc, idx) => {
        const bx = idx === 0 ? 110 : 560;
        drawRoundedRect(ctx, bx, 1415, 410, 155, 28);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#A5B4FC';
        ctx.font = '700 22px "Be Vietnam Pro", sans-serif';
        ctx.fillText(sc.label, bx + 205, 1468);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 48px "JetBrains Mono", monospace';
        ctx.fillText(sc.value, bx + 205, 1534);
      });

      // 9. Optional Golden MASTERED Seal
      if (isMastered) {
        drawRoundedRect(ctx, 290, 1615, 500, 74, 37);
        ctx.fillStyle = goldGrad;
        ctx.fill();
        ctx.fillStyle = '#451A03';
        ctx.font = '900 30px "JetBrains Mono", monospace';
        ctx.fillText('✓ VOCAB MASTERED SEAL', 540, 1662);
      }

      // 10. Footer Branding
      ctx.fillStyle = 'rgba(224, 231, 255, 0.72)';
      ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
      ctx.fillText('Luyện thi Tiếng Hàn Kyunghee 3 Thực Chiến', 540, 1756);

      ctx.fillStyle = '#FDE68A';
      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText('kpeak-studio.cloud.run', 540, 1802);

      setPreviewUrl(canvas.toDataURL('image/png'));
    };

    renderCanvas();
  }, [
    open,
    examTitleKr,
    examTitleVn,
    skillLabel,
    correctCount,
    totalQuestions,
    scorePercent,
    grade.score10,
    grade.letterGrade,
    grade.topikEstimate,
    timeFormatted,
    isMastered,
  ]);

  if (!open) return null;

  const handleDownload = () => {
    if (!previewUrl) return;
    const link = document.createElement('a');
    link.download = 'KPeak-Result-9x16.png';
    link.href = previewUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        id="story-card-modal"
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Share2 className="h-4 w-4 text-[#4F46E5]" />
            <div>
              <h3 className="text-sm font-extrabold text-[#0F172A]">
                Thẻ Khoe Điểm Story 9:16
              </h3>
              <p className="text-[11px] text-slate-500">
                1080 × 1920px sắc nét · Chuẩn Story Facebook / TikTok / Zalo
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Hidden high-res canvas */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Live Scaled Preview */}
        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto bg-[#F7F8FC] p-4">
          {previewUrl ? (
            <img
              data-testid="story-card-preview-img"
              src={previewUrl}
              alt="K-Peak Story Result Card 9:16"
              className="max-h-[58vh] w-auto rounded-2xl border border-indigo-200/80 shadow-xl"
            />
          ) : (
            <div className="flex h-64 items-center justify-center gap-2 text-xs font-semibold text-slate-500">
              <Sparkles className="h-4 w-4 animate-pulse text-[#4F46E5]" />
              Đang vẽ thẻ kết quả độ phân giải cao...
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
          >
            Đóng
          </button>
          <button
            id="btn-download-story-png"
            type="button"
            onClick={handleDownload}
            disabled={!previewUrl}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#312E81] px-5 py-2 text-xs font-extrabold text-white shadow-sm hover:brightness-105 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Tải ảnh PNG (9:16)</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
