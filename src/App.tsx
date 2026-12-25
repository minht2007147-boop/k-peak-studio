import { useEffect, useState } from 'react';
import { ArrowRight, Award, BookOpen, ClipboardCheck, Headphones, X } from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { ExamRoom } from './components/ExamRoom';
import { GrammarView } from './components/GrammarView';
import { Navbar, type MainNavTab } from './components/Navbar';
import { SrsProfileView } from './components/SrsProfileView';
import { TrackLibraryView } from './components/TrackLibraryView';
import { UnitLibrary } from './components/UnitLibrary';
import { UnitPackModal } from './components/UnitPackModal';
import { useKPeakStore } from './hooks/useKPeakStore';
import { useSpeech } from './hooks/useSpeech';
import type { ExamTheme, UnitPack } from './types';

export function App() {
  const store = useKPeakStore();
  const speech = useSpeech();

  const [activeTab, setActiveTab] = useState<MainNavTab>('library');
  const [grammarInitialMode, setGrammarInitialMode] = useState<'guide' | 'exam'>('guide');
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mockPickerOpen, setMockPickerOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

  const activeUnit: UnitPack | undefined = activeUnitId
    ? store.units.find((u) => u.id === activeUnitId)
    : undefined;

  const mockReading = store.units.find((u) => u.isMockExam && u.skill === 'reading');
  const mockListening = store.units.find((u) => u.isMockExam && u.skill === 'listening');

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    if (activeUnit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMockPickerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeUnit]);

  const cycleTheme = () => {
    const order: ExamTheme[] = ['paper', 'sepia', 'slate'];
    const idx = order.indexOf(store.examTheme);
    store.setExamTheme(order[(idx + 1) % order.length]);
  };

  const openUnit = (unit: UnitPack) => {
    setActiveUnitId(unit.id);
    window.scrollTo({ top: 0 });
  };

  const openGrammarExam = () => {
    setGrammarInitialMode('exam');
    setActiveTab('grammar');
    setMockPickerOpen(false);
    window.scrollTo({ top: 0 });
  };

  if (activeUnit) {
    return (
      <ExamRoom
        unit={activeUnit}
        progress={store.progressMap[activeUnit.id]}
        examTheme={store.examTheme}
        onChangeTheme={store.setExamTheme}
        highlightsMap={store.highlightsMap}
        onUpdateSentenceHighlights={store.setSentenceHighlights}
        onSaveProgress={store.saveUnitProgress}
        onRecordHistory={store.recordHistory}
        onSaveSrs={(phrase, contextSentence, note) =>
          store.addSrsCard({
            phrase,
            contextSentence,
            note,
            unitId: activeUnit.id,
            unitTitle: activeUnit.isMockExam
              ? activeUnit.titleKr
              : `${activeUnit.unitNumber}과 · ${activeUnit.titleKr}`,
          })
        }
        onAttachAudio={store.attachUnitAudio}
        onSpeakText={speech.speakText}
        onSpeakSequence={speech.speakTranscriptSequence}
        onStopSpeech={speech.stop}
        speakingId={speech.speakingId}
        onExit={() => setActiveUnitId(null)}
      />
    );
  }

  const appThemeClass =
    store.examTheme === 'sepia'
      ? 'app-theme-sepia'
      : store.examTheme === 'slate'
        ? 'app-theme-slate'
        : 'app-theme-paper';

  return (
    <div
      className={`${appThemeClass} min-h-screen transition-colors duration-200`}
      style={{
        backgroundColor: 'var(--app-bg)',
        color: 'var(--app-text)',
      }}
    >
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'grammar') setGrammarInitialMode('guide');
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={store.examTheme}
        onCycleTheme={cycleTheme}
        srsCount={store.srsCards.length}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMockPicker={() => setMockPickerOpen(true)}
      />

      <main className="pb-16">
        {(activeTab === 'library' ||
          activeTab === 'reading' ||
          activeTab === 'listening') && (
          <UnitLibrary
            mode={activeTab}
            theme={store.examTheme}
            units={store.units}
            progressMap={store.progressMap}
            audioMetaMap={store.audioMetaMap}
            onOpenUnit={openUnit}
            onOpenGrammarExam={openGrammarExam}
            onOpenImportStudio={() => setStudioOpen(true)}
          />
        )}

        {activeTab === 'grammar' && (
          <GrammarView
            initialMode={grammarInitialMode}
            theme={store.examTheme}
            onSpeakText={speech.speakText}
            speakingId={speech.speakingId}
            onRecordHistory={store.recordHistory}
          />
        )}

        {activeTab === 'tracks' && (
          <TrackLibraryView
            theme={store.examTheme}
            audioMetaMap={store.audioMetaMap}
            bookmarkedTracks={store.bookmarkedTracks}
            onToggleBookmark={store.toggleTrackBookmark}
            onImportTrackFolder={store.importTrackFolder}
            onSpeakText={speech.speakText}
            onStopSpeech={speech.stop}
          />
        )}

        {activeTab === 'srs' && (
          <SrsProfileView
            theme={store.examTheme}
            user={store.user}
            syncState={store.syncState}
            authMessage={store.authMessage}
            standaloneSignInUrl={store.standaloneSignInUrl}
            onSignInGoogle={store.handleSignInGoogle}
            onSignOut={store.handleSignOut}
            units={store.units}
            progressMap={store.progressMap}
            srsCards={store.srsCards}
            bookmarkedTracks={store.bookmarkedTracks}
            history={store.history}
            onRateSrs={store.rateSrsCard}
            onDeleteSrs={store.deleteSrsCard}
            onSpeakText={speech.speakText}
            speakingId={speech.speakingId}
            onOpenImportStudio={() => setStudioOpen(true)}
          />
        )}
      </main>

      {/* Command Palette (Ctrl+K) */}
      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        units={store.units}
        onSelectUnit={openUnit}
        onJumpGrammar={() => setActiveTab('grammar')}
        onJumpTrack={() => setActiveTab('tracks')}
      />

      {/* Quick Mock Exam Picker Modal (Thi thử ngay ->) */}
      {mockPickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs"
          onClick={() => setMockPickerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#4F46E5]" />
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Chọn Đề thi Tổng hợp Kyunghee 3
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMockPickerOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 p-5">
              {mockReading && (
                <button
                  type="button"
                  onClick={() => {
                    setMockPickerOpen(false);
                    openUnit(mockReading);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-indigo-400 hover:bg-indigo-50/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#0F172A]">
                        Đề thi Tổng hợp Đọc 3
                      </div>
                      <div className="font-mono text-xs text-[#64748B]">
                        MOCK-R3 · 30 phút · 15 câu
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#4F46E5]" />
                </button>
              )}

              {mockListening && (
                <button
                  type="button"
                  onClick={() => {
                    setMockPickerOpen(false);
                    openUnit(mockListening);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-indigo-400 hover:bg-indigo-50/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
                      <Headphones className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#0F172A]">
                        Đề thi Tổng hợp Nghe 3
                      </div>
                      <div className="font-mono text-xs text-[#64748B]">
                        MOCK-L3 · 25 phút · 15 câu
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#4F46E5]" />
                </button>
              )}

              <button
                type="button"
                onClick={openGrammarExam}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-indigo-400 hover:bg-indigo-50/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#7E22CE]">
                    <ClipboardCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      Đề thi Tổng hợp Ngữ pháp 3
                    </div>
                    <div className="font-mono text-xs text-[#64748B]">
                      MOCK-G3 · 25 phút · 25 câu
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#4F46E5]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Studio Modal */}
      <UnitPackModal
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        units={store.units}
        audioMetaMap={store.audioMetaMap}
        onImportUnits={store.upsertUnitPacks}
        onAttachUnitAudio={store.attachUnitAudio}
        onImportTrackFolder={store.importTrackFolder}
        onRemoveAudioKey={store.removeAudioKey}
      />
    </div>
  );
}

export default App;
