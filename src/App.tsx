import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { AuroraCanvas } from './components/AuroraCanvas';
import { ExamRoom } from './components/ExamRoom';
import { Navbar } from './components/Navbar';
import { ProfileSrsDrawer } from './components/ProfileSrsDrawer';
import { Scroll3DStage } from './components/Scroll3DStage';
import { UnitLibrary, type LibraryFilter } from './components/UnitLibrary';
import { UnitPackModal } from './components/UnitPackModal';
import { useKPeakStore } from './hooks/useKPeakStore';
import { useSpeech } from './hooks/useSpeech';
import type { UnitPack } from './types';

export function App() {
  const store = useKPeakStore();
  const speech = useSpeech();

  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('all');
  const [profileOpen, setProfileOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

  const activeUnit: UnitPack | undefined = activeUnitId
    ? store.units.find((u) => u.id === activeUnitId)
    : undefined;

  const loadedTrackCount = Object.keys(store.audioMetaMap).filter((k) =>
    k.startsWith('track:'),
  ).length;

  useEffect(() => {
    if (activeUnit) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [activeUnit]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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

  return (
    <div id="top" className="min-h-screen bg-[#06070A] text-zinc-100">
      <Navbar
        srsCount={store.srsCards.length}
        loadedTrackCount={loadedTrackCount}
        user={store.user}
        onOpenTracks={() => {
          setLibraryFilter('tracks');
          scrollToSection('unit-library');
        }}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenStudio={() => setStudioOpen(true)}
      />

      {/* 1. FULL 100vh MINIMALIST WOW HERO */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-16 sm:px-8">
        <AuroraCanvas />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="kr-text mb-4 text-sm font-semibold tracking-[0.22em] text-zinc-300 uppercase"
          >
            경희 한국어 3
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            K-Peak Studio
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            Phòng luyện thực chiến trọn bộ <strong className="font-semibold text-white">Đọc 3</strong>,{' '}
            <strong className="font-semibold text-white">Nghe 3 Full Audio (160 Tracks)</strong> và{' '}
            <strong className="font-semibold text-white">Ngữ pháp 3</strong> chuẩn giáo trình Đại học Kyunghee.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <button
              id="btn-hero-start"
              type="button"
              onClick={() => scrollToSection('unit-library')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.98] sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" />
              Vào phòng luyện ngay
            </button>
            <button
              id="btn-hero-preview"
              type="button"
              onClick={() => scrollToSection('stage-3d')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/[0.09] sm:w-auto"
            >
              Xem phòng thi 3D
              <ArrowDown className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. SCROLL-DRIVEN 3D STAGE */}
      <Scroll3DStage />

      {/* 3. KYUNGHEE 3 UNIT LIBRARY + GRAMMAR 3 + FULL 160 TRACKS */}
      <UnitLibrary
        filter={libraryFilter}
        onChangeFilter={setLibraryFilter}
        units={store.units}
        progressMap={store.progressMap}
        audioMetaMap={store.audioMetaMap}
        bookmarkedTracks={store.bookmarkedTracks}
        onToggleBookmark={store.toggleTrackBookmark}
        onImportTrackFolder={store.importTrackFolder}
        onOpenUnit={(unit) => {
          setActiveUnitId(unit.id);
          window.scrollTo({ top: 0 });
        }}
        onSpeakText={speech.speakText}
        onStopSpeech={speech.stop}
        speakingId={speech.speakingId}
        onRecordGrammarHistory={store.recordHistory}
      />

      {/* DRAWERS & MODALS */}
      <ProfileSrsDrawer
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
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
      />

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
