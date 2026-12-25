import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Eye, GripVertical, Headphones, Play, Sparkles } from 'lucide-react';

export const Scroll3DStage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.65, 0.92, 1]);

  return (
    <section
      id="stage-3d"
      ref={containerRef}
      className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mb-12 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
          Trải nghiệm phòng thi thực chiến
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Tập trung tuyệt đối · 0px giật chữ · Chấm dẫn chứng 1 chạm
        </h2>
      </div>

      <div style={{ perspective: 1400 }}>
        <motion.div
          style={{
            rotateX,
            scale,
            opacity,
            transformOrigin: 'center bottom',
          }}
          className="overflow-hidden rounded-3xl border border-white/12 bg-[#14171E] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.85)]"
        >
          {/* Mock Exam Window Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#181C24] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              </div>
              <span className="kr-text text-xs font-semibold text-zinc-200">
                1과 읽기 · 첫인상과 인간관계의 비밀
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-zinc-300">
                <Eye className="h-3 w-3 text-amber-400" />
                Highlight
              </span>
              <span className="rounded-md bg-white px-2.5 py-1 font-semibold text-zinc-900">
                Paper
              </span>
              <span className="rounded-md bg-[#F7F3E9]/15 px-2.5 py-1 text-amber-200/80">
                Sepia
              </span>
              <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-zinc-300">
                Slate
              </span>
            </div>
          </div>

          {/* Mini Audio Waveform Strip */}
          <div className="flex items-center justify-between gap-4 border-b border-white/8 bg-[#12151B] px-5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-600 text-white">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                <Headphones className="h-3.5 w-3.5 text-sky-400" />
                Kyunghee_Listening3_Unit01.mp3
              </span>
            </div>
            <div className="hidden flex-1 items-center gap-1 px-4 sm:flex">
              {[28, 52, 74, 42, 88, 60, 35, 92, 68, 48, 82, 55, 40, 76, 62, 34, 70, 50, 84, 46, 38, 66, 78, 44].map(
                (h, idx) => (
                  <span
                    key={idx}
                    className={`flex-1 rounded-full ${
                      idx < 10 ? 'bg-rose-500' : 'bg-zinc-700'
                    }`}
                    style={{ height: `${Math.max(6, Math.round(h * 0.24))}px` }}
                  />
                ),
              )}
            </div>
            <span className="font-mono text-[11px] text-zinc-400">00:12 / 00:33 · A–B Loop</span>
          </div>

          {/* 2-Column Exam Preview */}
          <div className="grid grid-cols-1 divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Reading Pane */}
            <div className="space-y-4 bg-[#16181D] p-6 lg:col-span-7">
              {/* Slot [14] filled */}
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5">
                <span className="rounded-md bg-emerald-500 px-2 py-0.5 text-xs font-bold text-zinc-950">
                  14
                </span>
                <span className="kr-text text-xs font-medium text-emerald-200">
                  (i) 첫인상이 결정되는 순간과 비언어적 요소의 힘
                </span>
              </div>

              <p className="kr-text text-sm leading-8 text-zinc-200">
                우리는 처음 만나는 사람을 볼 때 불과 3초에서 5초 사이에 그 사람에 대한{' '}
                <span className="rounded-[2px] bg-amber-500/30 text-amber-100">
                  첫인상을 결정한다고 합니다.
                </span>{' '}
                심리학 연구에 따르면 첫인상을 좌우하는 가장 큰 요소는 말의 내용보다{' '}
                <span className="rounded-[2px] bg-[#BE185D] text-white">
                  표정, 목소리 톤, 그리고 단정한 태도와 같은 비언어적 신호입니다.
                </span>
              </p>

              {/* Slot [15] waiting */}
              <div className="flex items-center justify-between rounded-xl border border-dashed border-rose-400/60 bg-rose-500/8 px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-md bg-rose-500/20 px-2 py-0.5 text-xs font-bold text-rose-300">
                    15
                  </span>
                  <span className="text-xs text-rose-200/90">
                    Kéo thẻ phương án từ cột phải hoặc chạm để đặt vào [15]
                  </span>
                </div>
                <Sparkles className="h-3.5 w-3.5 text-rose-400" />
              </div>

              <p className="kr-text text-sm leading-8 text-zinc-300">
                하지만 좋은 첫인상만으로 오랜 인간관계를 유지할 수 있는 것은 아닙니다. 시간이 지나면서 서로의 성격 차이나 오해가 생기기 마련입니다.
              </p>
            </div>

            {/* Right Questions Pane */}
            <div className="space-y-3.5 bg-[#12141A] p-6 lg:col-span-5">
              <div className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Thẻ tiêu đề kéo thả (Cross-Pane)
              </div>
              {[
                { key: 'ii', text: '신뢰를 쌓고 오래가는 인간관계를 만드는 태도', active: true },
                { key: 'iii', text: '내성적인 성격을 외향적으로 바꾸는 훈련법', active: false },
                { key: 'iv', text: '면접에서 화려한 말솜씨가 가장 중요한 이유', active: false },
              ].map((opt) => (
                <div
                  key={opt.key}
                  className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${
                    opt.active
                      ? 'border-rose-500/40 bg-rose-500/10 text-white'
                      : 'border-white/8 bg-white/[0.03] text-zinc-300'
                  }`}
                >
                  <GripVertical className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                  <span className="font-mono font-bold text-rose-400">{opt.key}</span>
                  <span className="kr-text">{opt.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
