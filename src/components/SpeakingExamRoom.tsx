import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BookmarkPlus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { launchConfetti } from '../engines/confetti';
import type { ExamTheme, SpeakingUnitPack } from '../types';

interface SpeakingExamRoomProps {
  pack: SpeakingUnitPack;
  examTheme: ExamTheme;
  onChangeTheme: (t: ExamTheme) => void;
  onSaveSrs: (phrase: string, contextSentence: string, note?: string) => void;
  onSpeakText: (text: string, id: string, rate?: number) => void;
  onStopSpeech: () => void;
  speakingId: string | null;
  onCompleteSpeaking: (durationSec: number) => void;
  onExit: () => void;
}

type SpeakingPartTab = 'part1' | 'part2' | 'part3';

export const SpeakingExamRoom: React.FC<SpeakingExamRoomProps> = ({
  pack,
  examTheme,
  onSaveSrs,
  onSpeakText,
  onStopSpeech,
  speakingId,
  onCompleteSpeaking,
  onExit,
}) => {
  const [activePart, setActivePart] = useState<SpeakingPartTab>('part1');
  const [openOutlines, setOpenOutlines] = useState<Record<string, boolean>>({});
  const [showPart2Model, setShowPart2Model] = useState(false);
  const [scratchpad, setScratchpad] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  // Part 2 Timers: 01:00 Prep & 02:00 Speak
  const [prepLeft, setPrepLeft] = useState(pack.part2.prepSeconds || 60);
  const [prepRunning, setPrepRunning] = useState(false);
  const [speakLeft, setSpeakLeft] = useState(pack.part2.speakSeconds || 120);
  const [speakRunning, setSpeakRunning] = useState(false);

  // MediaRecorder Voice Recording
  const [isRecording, setIsRecording] = useState(false);
  const [recordError, setRecordError] = useState<string | null>(null);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordedDurationSec, setRecordedDurationSec] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const sessionStartRef = useRef<number>(Date.now());

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    if (!prepRunning) return;
    const t = window.setInterval(() => {
      setPrepLeft((prev) => {
        if (prev <= 1) {
          setPrepRunning(false);
          showToast('Hết 01:00 chuẩn bị — Bắt đầu ghi âm trình bày 02:00!');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [prepRunning]);

  useEffect(() => {
    if (!speakRunning) return;
    const t = window.setInterval(() => {
      setSpeakLeft((prev) => {
        if (prev <= 1) {
          setSpeakRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [speakRunning]);

  useEffect(() => {
    if (!isRecording) return;
    const t = window.setInterval(() => {
      setRecordedDurationSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(t);
  }, [isRecording]);

  useEffect(() => {
    return () => {
      onStopSpeech();
      mediaStreamRef.current?.getTracks().forEach((tr) => tr.stop());
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startRecording = async () => {
    setRecordError(null);
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setRecordError(
        'Trình duyệt hiện tại chưa hỗ trợ MediaRecorder. Bạn vẫn có thể luyện nói cùng đồng hồ 02:00 và bài mẫu.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        stream.getTracks().forEach((tr) => tr.stop());
      };

      setRecordedDurationSec(0);
      recorder.start();
      setIsRecording(true);
      setSpeakRunning(true);
    } catch {
      setRecordError(
        'Không thể truy cập micro (chưa cấp quyền hoặc không có thiết bị thu). Hãy kiểm tra quyền micro của trình duyệt.',
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    setSpeakRunning(false);
  };

  const handleSaveChip = (kr: string, vn: string, context: string) => {
    onSaveSrs(kr, context, vn);
    showToast(`Đã lưu "${kr}" vào Sổ SRS!`);
  };

  const handleMarkComplete = () => {
    if (!completed) {
      setCompleted(true);
      launchConfetti();
      const durationSec = Math.max(
        30,
        Math.round((Date.now() - sessionStartRef.current) / 1000),
      );
      onCompleteSpeaking(durationSec);
      showToast('Chúc mừng! Đã ghi nhận hoàn thành buổi luyện Nói 3!');
    }
  };

  const fmt = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  const isSlate = examTheme === 'slate';
  const themeClass =
    examTheme === 'sepia'
      ? 'exam-theme-sepia'
      : isSlate
        ? 'exam-theme-slate'
        : 'exam-theme-paper';

  return (
    <div
      className={`${themeClass} flex min-h-screen flex-col`}
      style={{
        backgroundColor: 'var(--exam-left-bg, #F8FAFC)',
        color: 'var(--exam-text)',
      }}
    >
      {/* Slim 48px Speaking Studio Header */}
      <header
        className="sticky top-0 z-30 flex h-12 items-center justify-between gap-2 border-b px-4 sm:px-6"
        style={{
          backgroundColor: 'var(--exam-bg)',
          borderColor: 'var(--exam-border)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            id="btn-exit-speaking"
            type="button"
            onClick={() => {
              onStopSpeech();
              onExit();
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold hover:border-[#E11D48] hover:text-[#E11D48]"
            style={{ borderColor: 'var(--exam-border)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kho đề
          </button>
          <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-rose-700">
            {pack.code}
          </span>
          <h1 className="kr-text truncate text-xs font-extrabold sm:text-sm">
            {pack.titleKr} — {pack.titleVn}
          </h1>
        </div>

        <button
          id="btn-complete-speaking"
          type="button"
          onClick={handleMarkComplete}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold text-white transition-colors ${
            completed
              ? 'bg-emerald-600'
              : 'bg-[#E11D48] hover:bg-[#BE123C]'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {completed ? 'Đã hoàn thành' : 'Hoàn thành buổi nói'}
        </button>
      </header>

      {/* Main Content Container */}
      <div className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-6 sm:px-6">
        {/* 3-Part Stepper Tabs */}
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900">
          {(
            [
              { id: 'part1', label: 'Phần 1 · Phỏng vấn ngắn', kr: '짧은 질문' },
              { id: 'part2', label: 'Phần 2 · Cue Card & Ghi âm', kr: '상황 말하기' },
              { id: 'part3', label: 'Phần 3 · Thảo luận mở rộng', kr: '심화 토론' },
            ] as { id: SpeakingPartTab; label: string; kr: string }[]
          ).map((tab) => {
            const active = activePart === tab.id;
            return (
              <button
                key={tab.id}
                id={`speaking-tab-${tab.id}`}
                type="button"
                onClick={() => setActivePart(tab.id)}
                className={`rounded-xl px-3 py-2.5 text-left transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#E11D48] to-[#F43F5E] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <div className="text-xs font-extrabold">{tab.label}</div>
                <div className={`kr-text text-[10px] ${active ? 'text-rose-100' : 'text-slate-400'}`}>
                  {tab.kr}
                </div>
              </button>
            );
          })}
        </div>

        {/* PART 1: Short Interview Questions */}
        {activePart === 'part1' && (
          <div className="space-y-4">
            {pack.part1.map((q) => {
              const isOpen = Boolean(openOutlines[q.id]);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="inline-flex rounded-md bg-rose-50 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700">
                        QUESTION 1.{q.number}
                      </span>
                      <h2 className="kr-text text-base font-extrabold text-slate-900 dark:text-white">
                        {q.questionKr}
                      </h2>
                      <p className="text-xs text-slate-500">{q.questionVn}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSpeakText(q.questionKr, q.id, 0.95)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        speakingId === q.id
                          ? 'border-rose-500 bg-rose-500 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-rose-400 hover:text-rose-600'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Nghe hỏi mẫu
                    </button>
                  </div>

                  {/* Vocab / Expression Chips with + Lưu SRS */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {q.vocabChips.map((chip) => (
                      <button
                        key={chip.kr}
                        type="button"
                        onClick={() =>
                          handleSaveChip(chip.kr, chip.vn, q.sampleAnswerKr)
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-[#4F46E5] transition-colors hover:bg-indigo-100"
                        title="Bấm để lưu vào Sổ SRS"
                      >
                        <span className="kr-text font-bold">{chip.kr}</span>
                        <span className="text-[11px] text-slate-500">· {chip.vn}</span>
                        <BookmarkPlus className="h-3 w-3 text-[#BE185D]" />
                      </button>
                    ))}
                  </div>

                  {/* Toggleable Intermediate Sample Outline & Model Answer */}
                  <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenOutlines((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#4F46E5] hover:underline"
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                      {isOpen ? 'Ẩn dàn ý & câu trả lời mẫu' : 'Xem dàn ý & câu trả lời mẫu Trung cấp'}
                    </button>

                    {isOpen && (
                      <div className="mt-3 space-y-3 rounded-xl bg-[#F8FAFC] p-4 dark:bg-slate-800/70">
                        <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                          {q.sampleOutlineVn.map((line, i) => (
                            <li key={i}>• {line}</li>
                          ))}
                        </ul>
                        <div className="rounded-lg border border-indigo-100 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                          <div className="mb-1 flex items-center justify-between">
                            <span className="text-[10px] font-extrabold tracking-wider text-[#4F46E5] uppercase">
                              Câu trả lời mẫu (Trung cấp Kyunghee 3)
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onSpeakText(q.sampleAnswerKr, `${q.id}-ans`, 0.92)
                              }
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline"
                            >
                              <Play className="h-3 w-3 fill-current" />
                              Nghe mẫu
                            </button>
                          </div>
                          <p className="kr-text text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                            {q.sampleAnswerKr}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* PART 2: Cue Card + 01:00 Prep / 02:00 Speak Timers + MediaRecorder */}
        {activePart === 'part2' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left: Cue Card + Scratchpad */}
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border-2 border-rose-200 bg-white p-5 shadow-xs dark:border-rose-900/60 dark:bg-slate-900">
                <span className="inline-flex rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-rose-700">
                  CUE CARD · 상황 말하기
                </span>
                <h2 className="kr-text mt-2 text-lg font-extrabold text-slate-900 dark:text-white">
                  {pack.part2.topicKr}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {pack.part2.topicVn} — {pack.part2.situationVn}
                </p>

                <ul className="mt-4 space-y-2 rounded-xl bg-[#F8FAFC] p-4 text-sm dark:bg-slate-800">
                  {pack.part2.bulletsKr.map((b, i) => (
                    <li key={i} className="space-y-0.5">
                      <div className="kr-text font-semibold text-slate-800 dark:text-slate-100">
                        {i + 1}. {b}
                      </div>
                      <div className="text-xs text-slate-500">
                        {pack.part2.bulletsVn[i]}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bullet Scratchpad */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-900">
                <label className="mb-2 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Khung ghi nhanh gạch đầu dòng (1 phút chuẩn bị)
                </label>
                <textarea
                  rows={4}
                  value={scratchpad}
                  onChange={(e) => setScratchpad(e.target.value)}
                  placeholder="- Ai / Khi nào gặp?&#10;- Ấn tượng đầu tiên: ...&#10;- Kỷ niệm đáng nhớ: ...&#10;- Bài học / Kết luận: ..."
                  className="kr-text w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm leading-relaxed text-slate-800 focus:border-[#4F46E5] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            {/* Right: Timers + MediaRecorder Voice Recorder */}
            <div className="space-y-4 lg:col-span-5">
              {/* Dual Timers */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-xs dark:border-slate-700 dark:bg-slate-900">
                  <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-amber-500" />
                    Chuẩn bị (01:00)
                  </div>
                  <div className="mt-1 font-mono text-2xl font-extrabold text-amber-600">
                    {fmt(prepLeft)}
                  </div>
                  <div className="mt-2 flex justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPrepRunning((r) => !r)}
                      className="rounded-lg bg-amber-500 px-3 py-1 text-[11px] font-bold text-white hover:bg-amber-600"
                    >
                      {prepRunning ? 'Dừng' : 'Bắt đầu'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPrepRunning(false);
                        setPrepLeft(pack.part2.prepSeconds || 60);
                      }}
                      className="rounded-lg border border-slate-200 p-1 text-slate-500 hover:text-slate-800"
                      title="Đặt lại 01:00"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-xs dark:border-slate-700 dark:bg-slate-900">
                  <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-slate-500">
                    <Mic className="h-3.5 w-3.5 text-rose-500" />
                    Trình bày (02:00)
                  </div>
                  <div className="mt-1 font-mono text-2xl font-extrabold text-rose-600">
                    {fmt(speakLeft)}
                  </div>
                  <div className="mt-2 flex justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSpeakRunning((r) => !r)}
                      className="rounded-lg bg-rose-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-rose-700"
                    >
                      {speakRunning ? 'Dừng' : 'Đếm giờ'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSpeakRunning(false);
                        setSpeakLeft(pack.part2.speakSeconds || 120);
                      }}
                      className="rounded-lg border border-slate-200 p-1 text-slate-500 hover:text-slate-800"
                      title="Đặt lại 02:00"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Browser MediaRecorder Studio */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold tracking-wider text-slate-700 uppercase dark:text-slate-200">
                    🎙️ Phòng thu âm trực tiếp
                  </h3>
                  {isRecording && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-rose-700">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-rose-600" />
                      REC {fmt(recordedDurationSec)}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-3">
                  {!isRecording ? (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      id="btn-start-voice-record"
                      type="button"
                      onClick={startRecording}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E11D48] to-[#F43F5E] py-3 text-xs font-bold text-white shadow-sm hover:from-[#BE123C] hover:to-[#E11D48]"
                    >
                      <Mic className="h-4 w-4" />
                      Bắt đầu ghi âm giọng nói của bạn
                    </motion.button>
                  ) : (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      id="btn-stop-voice-record"
                      type="button"
                      onClick={stopRecording}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-xs font-bold text-white shadow-sm hover:bg-slate-800"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" />
                      Dừng ghi âm & nghe lại
                    </motion.button>
                  )}

                  {recordError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs font-medium text-amber-800"
                    >
                      <MicOff className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{recordError}</span>
                    </div>
                  )}

                  {recordedUrl && (
                    <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                      <div className="text-[11px] font-bold text-emerald-800">
                        Bản thu của bạn ({fmt(recordedDurationSec)}) — Nghe lại để tự chấm phát âm & ngữ điệu:
                      </div>
                      <audio
                        controls
                        src={recordedUrl}
                        className="h-9 w-full"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Key Expressions + Model Answer Toggle */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-900">
                <div className="mb-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                  Biểu hiện ăn điểm (+ Lưu SRS)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {pack.part2.keyExpressions.map((ex) => (
                    <button
                      key={ex.kr}
                      type="button"
                      onClick={() =>
                        handleSaveChip(ex.kr, ex.vn, pack.part2.modelAnswerKr)
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-[#4F46E5] hover:bg-indigo-100"
                    >
                      <span className="kr-text font-bold">{ex.kr}</span>
                      <span className="text-slate-500">· {ex.vn}</span>
                      <BookmarkPlus className="h-3 w-3 text-[#BE185D]" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowPart2Model((v) => !v)}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#4F46E5] hover:underline"
                >
                  {showPart2Model ? 'Ẩn bài mẫu 2 phút' : 'Xem bài mẫu 2 phút song ngữ Hàn–Việt'}
                </button>

                {showPart2Model && (
                  <div className="mt-2.5 space-y-2 rounded-xl bg-[#F8FAFC] p-3.5 text-xs dark:bg-slate-800">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          onSpeakText(pack.part2.modelAnswerKr, 'part2-model', 0.9)
                        }
                        className="inline-flex items-center gap-1 font-bold text-rose-600 hover:underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Nghe bài mẫu
                      </button>
                    </div>
                    <p className="kr-text text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                      {pack.part2.modelAnswerKr}
                    </p>
                    <p className="leading-relaxed text-slate-500">
                      {pack.part2.modelAnswerVn}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PART 3: Extended Discussion */}
        {activePart === 'part3' && (
          <div className="space-y-4">
            {pack.part3.map((d) => (
              <div
                key={d.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex rounded-md bg-violet-100 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-700">
                      DISCUSSION 3.{d.number}
                    </span>
                    <h2 className="kr-text mt-1.5 text-base font-extrabold text-slate-900 dark:text-white">
                      {d.questionKr}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">{d.questionVn}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeakText(d.questionKr, d.id, 0.95)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-violet-400 hover:text-violet-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe câu hỏi
                  </button>
                </div>

                {/* Structured Idea Framework: Lý do 1 - Ví dụ - Kết luận */}
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl bg-indigo-50/70 p-3 text-xs">
                    <div className="font-extrabold text-[#4F46E5]">1. Lý do chính</div>
                    <p className="mt-1 text-slate-700">{d.structureHint.reason1}</p>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 p-3 text-xs">
                    <div className="font-extrabold text-amber-700">2. Ví dụ thực tế</div>
                    <p className="mt-1 text-slate-700">{d.structureHint.example}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 p-3 text-xs">
                    <div className="font-extrabold text-emerald-700">3. Kết luận</div>
                    <p className="mt-1 text-slate-700">{d.structureHint.conclusion}</p>
                  </div>
                </div>

                {/* Bilingual Model Answer */}
                <div className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-800/60">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[10px] font-extrabold tracking-wider text-violet-700 uppercase">
                      Bài mẫu Thảo luận Song ngữ Hàn–Việt
                    </span>
                    <button
                      type="button"
                      onClick={() => onSpeakText(d.modelAnswerKr, `${d.id}-m`, 0.92)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      Nghe bài mẫu
                    </button>
                  </div>
                  <p className="kr-text text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                    {d.modelAnswerKr}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {d.modelAnswerVn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {toast && (
        <div className="fixed right-5 bottom-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
};
