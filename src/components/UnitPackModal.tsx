import React, { useRef, useState } from 'react';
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

  if (!open) return null;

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
          : 'Không tìm thấy file nào khớp mẫu tên Track *.mp3.',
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">
              Nạp Audio MP3 & Học liệu JSON
            </h2>
            <p className="text-xs text-[#64748B]">
              Lưu 160 file Track *.mp3 offline vào IndexedDB hoặc nhập thêm bài học JSON
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-3">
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
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] hover:underline"
            >
              <Download className="h-3.5 w-3.5" />
              Tải JSON mẫu
            </button>
          )}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {progress && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3.5 text-xs text-indigo-900">
              <div className="flex justify-between font-semibold">
                <span>Đang lưu vào IndexedDB...</span>
                <span>
                  {progress.done}/{progress.total} (Khớp {progress.matched})
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-indigo-200">
                <div
                  className="h-full bg-[#4F46E5] transition-all"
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
              className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs ${
                status.type === 'ok'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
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
                  if (e.dataTransfer.files) handleBulkFolder(e.dataTransfer.files);
                }}
                className="rounded-2xl border-2 border-dashed border-indigo-200 bg-[#F8F9FC] p-6 text-center"
              >
                <FolderOpen className="mx-auto h-8 w-8 text-[#4F46E5]" />
                <h3 className="mt-2.5 text-sm font-bold text-[#0F172A]">
                  Nạp 1 lượt cả 160 file Track *.mp3 vào IndexedDB
                </h3>
                <p className="mx-auto mt-1 max-w-md text-xs text-[#64748B]">
                  Tự động nhận diện <code>Track 1.mp3</code>, <code>Track 01.mp3</code>, <code>Track 115.mp3</code>...
                </p>
                <button
                  type="button"
                  onClick={() => folderRef.current?.click()}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA]"
                >
                  <FolderOpen className="h-3.5 w-3.5" />
                  Chọn thư mục chứa Track *.mp3
                </button>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                  Gắn lẻ từng bài Listening 3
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
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-[#F8F9FC] px-4 py-2.5"
                    >
                      <div>
                        <div className="kr-text text-xs font-bold text-[#0F172A]">
                          {u.isMockExam ? u.titleKr : `${u.unitNumber}과 · ${u.titleKr}`}
                        </div>
                        <div className="text-[11px] text-[#64748B]">
                          {activeMeta ? (
                            <span className="font-medium text-emerald-700">
                              ✓ {activeMeta.fileName} ({formatBytes(activeMeta.size)})
                            </span>
                          ) : (
                            <span>Mặc định khớp Track {u.trackNumber ?? '?'} · TTS dự phòng</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#4F46E5] ring-1 ring-slate-200 hover:bg-indigo-50">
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
                            className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600"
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
                <span className="text-xs text-[#64748B]">
                  Dán đối tượng <code>UnitPack</code> hoặc mảng <code>UnitPack[]</code>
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Chọn file .json
                  </button>
                  <button
                    id="btn-fill-sample-unit"
                    type="button"
                    onClick={() => setJsonInput(SAMPLE_UNIT_JSON_STRING)}
                    className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-[#4F46E5] hover:bg-indigo-100"
                  >
                    Dán thử JSON mẫu
                  </button>
                </div>
              </div>

              <textarea
                id="unitpack-json-textarea"
                rows={10}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder='{\n  "id": "kh3-custom-01",\n  "unitNumber": 11,\n  "titleKr": "...",\n  "skill": "reading",\n  "questions": [...]\n}'
                className="w-full rounded-xl border border-slate-200 bg-[#F8F9FC] p-4 font-mono text-xs leading-relaxed text-slate-800 focus:border-[#4F46E5] focus:outline-none"
              />

              <div className="flex justify-end">
                <button
                  id="btn-import-unitpack"
                  type="button"
                  disabled={!jsonInput.trim()}
                  onClick={() => processJson(jsonInput)}
                  className="rounded-full bg-[#4F46E5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA] disabled:opacity-40"
                >
                  Nạp vào Kho đề ngay
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
