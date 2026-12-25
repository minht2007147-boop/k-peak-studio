import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileAudio,
  FileJson,
  FolderOpen,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { SAMPLE_UNIT_JSON_STRING } from '../data/sampleUnitJson';
import type { StoredAudioMeta } from '../engines/audioIndexedDB';
import type { UnitPack } from '../types';

interface UnitPackModalProps {
  open: boolean;
  onClose: () => void;
  units: UnitPack[];
  audioMetaMap: Record<string, StoredAudioMeta>;
  onImportUnits: (packs: UnitPack[]) => number;
  onAttachUnitAudio: (unitId: string, file: File) => Promise<void>;
  onImportTrackFolder: (
    files: FileList | File[],
    onProgress?: (done: number, total: number, matched: number) => void,
  ) => Promise<{ imported: number; skipped: number; trackNumbers: number[] }>;
  onRemoveAudioKey: (key: string) => Promise<void>;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const UnitPackModal: React.FC<UnitPackModalProps> = ({
  open,
  onClose,
  units,
  audioMetaMap,
  onImportUnits,
  onAttachUnitAudio,
  onImportTrackFolder,
  onRemoveAudioKey,
}) => {
  const [tab, setTab] = useState<'mp3' | 'json'>('mp3');
  const [jsonInput, setJsonInput] = useState('');
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );
  const [progress, setProgress] = useState<{
    done: number;
    total: number;
    matched: number;
  } | null>(null);

  const jsonFileRef = useRef<HTMLInputElement | null>(null);
  const folderRef = useRef<HTMLInputElement | null>(null);

  const listeningUnits = units.filter((u) => u.skill === 'listening');
  const storedTracksCount = Object.keys(audioMetaMap).filter((k) =>
    k.startsWith('track:'),
  ).length;

  const processJson = (raw: string) => {
    setStatus(null);
    try {
      const parsed = JSON.parse(raw);
      const list: UnitPack[] = Array.isArray(parsed) ? parsed : [parsed];
      const count = onImportUnits(list);
      if (count === 0) {
        setStatus({
          type: 'err',
          text: 'JSON không khớp chuẩn UnitPack (cần id, titleKr, skill: "reading"|"listening", và questions).',
        });
        return;
      }
      setJsonInput('');
      setStatus({
        type: 'ok',
        text: `Đã nạp thành công ${count} bài học vào Kho đề Kyunghee 3.`,
      });
    } catch {
      setStatus({
        type: 'err',
        text: 'Lỗi cú pháp JSON. Hãy kiểm tra lại dấu ngoặc hoặc tải file JSON mẫu.',
      });
    }
  };

  const handleBulkFolder = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return;
    setStatus(null);
    setProgress({ done: 0, total: files.length, matched: 0 });
    const res = await onImportTrackFolder(files, (done, total, matched) => {
      setProgress({ done, total, matched });
    });
    setProgress(null);
    setStatus({
      type: res.imported > 0 ? 'ok' : 'err',
      text:
        res.imported > 0
          ? `Đã ánh xạ và lưu thành công ${res.imported} file Track *.mp3 vào IndexedDB (bỏ qua ${res.skipped} file).`
          : 'Không tìm thấy file nào khớp mẫu tên Track *.mp3 (VD: Track 1.mp3, Track 015.mp3).',
    });
  };

  const handleDownloadSample = () => {
    const blob = new Blob([SAMPLE_UNIT_JSON_STRING], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'k-peak-unitpack-template.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0D0F14] text-zinc-100 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <h2 className="text-base font-bold text-white">
                    Import Studio · Nạp Audio MP3 & JSON Học liệu
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Nạp hàng loạt 160 file Track *.mp3 vào IndexedDB hoặc nhập thêm bài học JSON
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 px-6 py-3">
                <div className="flex gap-2">
                  <button
                    id="studio-tab-mp3"
                    type="button"
                    onClick={() => {
                      setTab('mp3');
                      setStatus(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      tab === 'mp3'
                        ? 'bg-white text-zinc-950'
                        : 'bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <FileAudio className="h-3.5 w-3.5" />
                    Nạp Track MP3 ({storedTracksCount}/160)
                  </button>
                  <button
                    id="studio-tab-json"
                    type="button"
                    onClick={() => {
                      setTab('json');
                      setStatus(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      tab === 'json'
                        ? 'bg-white text-zinc-950'
                        : 'bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <FileJson className="h-3.5 w-3.5" />
                    Nạp bài học JSON
                  </button>
                </div>

                {tab === 'json' && (
                  <button
                    type="button"
                    onClick={handleDownloadSample}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400 hover:text-rose-300"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Tải JSON mẫu
                  </button>
                )}
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                {progress && (
                  <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 text-xs text-sky-200">
                    <div className="flex justify-between font-semibold">
                      <span>Đang lưu vào IndexedDB...</span>
                      <span>
                        {progress.done}/{progress.total} (Khớp {progress.matched})
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full bg-sky-400 transition-all"
                        style={{
                          width: `${Math.round(
                            (progress.done / Math.max(progress.total, 1)) * 100,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {status && (
                  <div
                    role="alert"
                    className={`flex items-start gap-2 rounded-2xl border p-3.5 text-xs ${
                      status.type === 'ok'
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                        : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
                    }`}
                  >
                    {status.type === 'ok' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                {tab === 'mp3' ? (
                  <div className="space-y-4">
                    {/* Bulk folder drop/pick zone */}
                    <input
                      ref={folderRef}
                      type="file"
                      multiple
                      webkitdirectory=""
                      onChange={(e) => {
                        if (e.target.files) handleBulkFolder(e.target.files);
                        e.target.value = '';
                      }}
                      className="hidden"
                    />
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files) {
                          handleBulkFolder(e.dataTransfer.files);
                        }
                      }}
                      className="rounded-2xl border-2 border-dashed border-sky-500/40 bg-sky-500/8 p-6 text-center"
                    >
                      <FolderOpen className="mx-auto h-8 w-8 text-sky-400" />
                      <h3 className="mt-2.5 text-sm font-bold text-white">
                        Nạp 1 lượt cả 160 file Track *.mp3 vào IndexedDB
                      </h3>
                      <p className="mx-auto mt-1 max-w-md text-xs text-zinc-400">
                        Tự động nhận diện mọi tên file <code>Track 1.mp3</code>,{' '}
                        <code>Track 01.mp3</code>, <code>Track 115.mp3</code>... hoặc bạn có thể giải nén vào thư mục tĩnh <code>public/audio/</code>.
                      </p>
                      <button
                        type="button"
                        onClick={() => folderRef.current?.click()}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold text-zinc-950 hover:bg-zinc-200"
                      >
                        <FolderOpen className="h-3.5 w-3.5" />
                        Chọn thư mục chứa Track *.mp3
                      </button>
                    </div>

                    {/* Per-unit audio overrides */}
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
                        Gắn lẻ từng bài Listening 3 ({listeningUnits.length} bài)
                      </h4>
                      {listeningUnits.map((u) => {
                        const unitMeta = audioMetaMap[`unit:${u.id}`];
                        const trackMeta = u.trackNumber
                          ? audioMetaMap[`track:${u.trackNumber}`]
                          : undefined;
                        const activeMeta = unitMeta || trackMeta;

                        return (
                          <div
                            key={u.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3"
                          >
                            <div>
                              <div className="kr-text text-xs font-bold text-white">
                                {u.isMockExam ? u.titleKr : `${u.unitNumber}과 · ${u.titleKr}`}
                              </div>
                              <div className="mt-0.5 text-[11px] text-zinc-400">
                                {activeMeta ? (
                                  <span className="text-emerald-400">
                                    ✓ {activeMeta.fileName} ({formatBytes(activeMeta.size)})
                                  </span>
                                ) : (
                                  <span>
                                    Mặc định khớp Track {u.trackNumber ?? '?'} · đang dùng TTS dự phòng
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-white/20">
                                <Upload className="h-3 w-3" />
                                Gắn MP3
                                <input
                                  type="file"
                                  accept="audio/*"
                                  onChange={async (e) => {
                                    const f = e.target.files?.[0];
                                    if (f) {
                                      await onAttachUnitAudio(u.id, f);
                                      setStatus({
                                        type: 'ok',
                                        text: `Đã gắn "${f.name}" cho ${u.titleKr}.`,
                                      });
                                    }
                                    e.target.value = '';
                                  }}
                                  className="hidden"
                                />
                              </label>
                              {unitMeta && (
                                <button
                                  type="button"
                                  onClick={() => onRemoveAudioKey(`unit:${u.id}`)}
                                  className="rounded-lg p-1.5 text-zinc-400 hover:text-rose-400"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-zinc-400">
                        Dán 1 đối tượng <code>UnitPack</code> hoặc mảng <code>UnitPack[]</code>
                      </span>
                      <div className="flex gap-2">
                        <input
                          ref={jsonFileRef}
                          type="file"
                          accept=".json,application/json"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const reader = new FileReader();
                            reader.onload = () => {
                              const txt = String(reader.result || '');
                              setJsonInput(txt);
                              processJson(txt);
                            };
                            reader.readAsText(f, 'utf-8');
                            e.target.value = '';
                          }}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => jsonFileRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/10"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          Chọn file .json
                        </button>
                        <button
                          id="btn-fill-sample-unit"
                          type="button"
                          onClick={() => setJsonInput(SAMPLE_UNIT_JSON_STRING)}
                          className="rounded-lg bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/25"
                        >
                          Dán thử JSON mẫu
                        </button>
                      </div>
                    </div>

                    <textarea
                      id="unitpack-json-textarea"
                      rows={11}
                      value={jsonInput}
                      onChange={(e) => setJsonInput(e.target.value)}
                      placeholder='{\n  "id": "kh3-custom-01",\n  "unitNumber": 11,\n  "titleKr": "...",\n  "skill": "reading",\n  "questions": [...]\n}'
                      className="w-full rounded-2xl border border-white/12 bg-black/40 p-4 font-mono text-xs leading-relaxed text-zinc-200 focus:border-rose-500 focus:outline-none"
                    />

                    <div className="flex justify-end">
                      <button
                        id="btn-import-unitpack"
                        type="button"
                        disabled={!jsonInput.trim()}
                        onClick={() => processJson(jsonInput)}
                        className="rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200 disabled:opacity-40"
                      >
                        Nạp vào Kho đề ngay
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
