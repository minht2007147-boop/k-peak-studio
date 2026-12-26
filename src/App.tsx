import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CommandPalette } from './components/CommandPalette';
import { ExamRoom } from './components/ExamRoom';
import { GrammarExamRoom } from './components/GrammarExamRoom';
import { GrammarView } from './components/GrammarView';
import { IrregularVerbDrillModal } from './components/IrregularVerbDrillModal';
import { Navbar, type MainNavTab } from './components/Navbar';
import { PocketSprintModal } from './components/PocketSprintModal';
import { PricingPage } from './components/PricingPage';
import { SmartMistakeExamModal } from './components/SmartMistakeExamModal';
import { SpeakingExamRoom } from './components/SpeakingExamRoom';
import { SrsProfileView } from './components/SrsProfileView';
import { TrackLibraryView } from './components/TrackLibraryView';
import { UnitLibrary } from './components/UnitLibrary';
import { UnitPackModal } from './components/UnitPackModal';
import {
  VipCheckoutModal,
  type CheckoutPlanInfo,
} from './components/VipCheckoutModal';
import { GRAMMAR_MOCK_PACK, GRAMMAR_UNIT_PACKS } from './data/grammarUnits';
import { SPEAKING_UNIT_PACKS } from './data/speakingUnits';
import { useKPeakStore } from './hooks/useKPeakStore';
import { useSpeech } from './hooks/useSpeech';
import type {
  GrammarUnitPack,
  SpeakingUnitPack,
  UnitPack,
} from './types';

function getInitialTabFromPath(): MainNavTab {
  if (typeof window !== 'undefined' && window.location.pathname === '/pricing') {
    return 'pricing';
  }
  return 'library';
}

export function App() {
  const store = useKPeakStore();
  const speech = useSpeech();

  const [activeTab, setActiveTab] = useState<MainNavTab>(getInitialTabFromPath);
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [activeGrammarId, setActiveGrammarId] = useState<string | null>(null);
  const [activeSpeakingId, setActiveSpeakingId] = useState<string | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [pocketSprintOpen, setPocketSprintOpen] = useState(false);
  const [mistakeExamOpen, setMistakeExamOpen] = useState(false);
  const [irregularDrillOpen, setIrregularDrillOpen] = useState(false);

  // VIP Checkout modal state
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<CheckoutPlanInfo | null>(null);
  const [checkoutLockedTitle, setCheckoutLockedTitle] = useState<string | null>(
    null,
  );
  const [checkoutPromo, setCheckoutPromo] = useState('');

  const activeUnit: UnitPack | undefined = activeUnitId
    ? store.units.find((u) => u.id === activeUnitId)
    : undefined;

  const activeGrammarPack: GrammarUnitPack | undefined = activeGrammarId
    ? activeGrammarId === GRAMMAR_MOCK_PACK.id
      ? GRAMMAR_MOCK_PACK
      : GRAMMAR_UNIT_PACKS.find((g) => g.id === activeGrammarId)
    : undefined;

  const activeSpeakingPack: SpeakingUnitPack | undefined = activeSpeakingId
    ? SPEAKING_UNIT_PACKS.find((s) => s.id === activeSpeakingId)
    : undefined;

  const hasElite = store.vipStatus.tier === 'vip_elite';
  const mistakeCount = Object.keys(store.mistakeBank).length;

  const navigateTab = (tab: MainNavTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const targetPath = tab === 'pricing' ? '/pricing' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle browser Back/Forward for /pricing
  useEffect(() => {
    const onPopState = () => {
      setActiveTab(
        window.location.pathname === '/pricing' ? 'pricing' : 'library',
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    if (activeUnit || activeGrammarPack || activeSpeakingPack) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setCheckoutOpen(false);
        setPocketSprintOpen(false);
        setMistakeExamOpen(false);
        setIrregularDrillOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeUnit, activeGrammarPack, activeSpeakingPack]);

  // Smooth Ivory Light (#F7F8FC) <-> Obsidian Dark (#0B0E17) Toggle
  const toggleLightDark = () => {
    store.setExamTheme(store.examTheme === 'slate' ? 'paper' : 'slate');
  };

  const openUnit = (unit: UnitPack) => {
    setActiveGrammarId(null);
    setActiveSpeakingId(null);
    setActiveUnitId(unit.id);
    window.scrollTo({ top: 0 });
  };

  const openGrammarPack = (pack: GrammarUnitPack) => {
    setActiveUnitId(null);
    setActiveSpeakingId(null);
    setActiveGrammarId(pack.id);
    window.scrollTo({ top: 0 });
  };

  const openSpeakingPack = (pack: SpeakingUnitPack) => {
    setActiveUnitId(null);
    setActiveGrammarId(null);
    setActiveSpeakingId(pack.id);
    window.scrollTo({ top: 0 });
  };

  const openVipUpgradeModal = (lockedTitle: string) => {
    setCheckoutPlan(null);
    setCheckoutLockedTitle(lockedTitle);
    setCheckoutPromo('');
    setCheckoutOpen(true);
  };

  // Reading or Listening Exam Room
  if (activeUnit) {
    return (
      <ExamRoom
        unit={activeUnit}
        progress={store.progressMap[activeUnit.id]}
        examTheme={store.examTheme}
        onChangeTheme={store.setExamTheme}
        onSaveProgress={store.saveUnitProgress}
        onRecordHistory={store.recordHistory}
        onRecordQuestionTypeStats={store.recordQuestionTypeStats}
        onSaveSrs={(phrase, contextSentence, note) =>
          store.addSrsCard({
            phrase,
            contextSentence,
            note,
            unitId: activeUnit.id,
            unitTitle: activeUnit.codeOverride
              ? `${activeUnit.codeOverride} · ${activeUnit.titleKr}`
              : activeUnit.isMockExam
                ? activeUnit.titleKr
                : `${activeUnit.unitNumber}과 · ${activeUnit.titleKr}`,
          })
        }
        onAttachAudio={store.attachUnitAudio}
        onSpeakText={speech.speakText}
        onSpeakSequence={speech.speakTranscriptSequence}
        onStopSpeech={speech.stop}
        speakingId={speech.speakingId}
        vocabMasteredScore={store.vocabMasteredMap[activeUnit.id] ?? 0}
        onMarkVocabMastered={(pct) => store.markVocabMastered(activeUnit.id, pct)}
        onRecordMistakes={store.recordMistakes}
        onExit={() => setActiveUnitId(null)}
      />
    );
  }

  // Grammar Exam Room (Resizable Split-Pane + Cross-Pane Blanks + Universal Highlight + 3-Step Mastery)
  if (activeGrammarPack) {
    return (
      <GrammarExamRoom
        pack={activeGrammarPack}
        progress={store.progressMap[activeGrammarPack.id]}
        examTheme={store.examTheme}
        onChangeTheme={store.setExamTheme}
        onSaveProgress={store.saveUnitProgress}
        onRecordHistory={store.recordHistory}
        onRecordQuestionTypeStats={store.recordQuestionTypeStats}
        onSaveSrs={(phrase, contextSentence, note) =>
          store.addSrsCard({
            phrase,
            contextSentence,
            note,
            unitId: activeGrammarPack.id,
            unitTitle: activeGrammarPack.isMockExam
              ? activeGrammarPack.titleKr
              : `${activeGrammarPack.code} · ${activeGrammarPack.titleKr}`,
          })
        }
        onSpeakText={speech.speakText}
        vocabMasteredScore={store.vocabMasteredMap[activeGrammarPack.id] ?? 0}
        onMarkVocabMastered={(pct) =>
          store.markVocabMastered(activeGrammarPack.id, pct)
        }
        onRecordMistakes={store.recordMistakes}
        onExit={() => setActiveGrammarId(null)}
      />
    );
  }

  // Korean Speaking Studio (말하기 3)
  if (activeSpeakingPack) {
    return (
      <SpeakingExamRoom
        pack={activeSpeakingPack}
        examTheme={store.examTheme}
        onChangeTheme={store.setExamTheme}
        onSaveSrs={(phrase, contextSentence, note) =>
          store.addSrsCard({
            phrase,
            contextSentence,
            note,
            unitId: activeSpeakingPack.id,
            unitTitle: `${activeSpeakingPack.unitNumber}과 말하기 · ${activeSpeakingPack.titleKr}`,
          })
        }
        onSpeakText={(text, id, rate) => speech.speakText(text, rate ?? 0.95, id)}
        onStopSpeech={speech.stop}
        speakingId={speech.speakingId}
        onCompleteSpeaking={(durationSec) => {
          store.saveUnitProgress(activeSpeakingPack.id, (prev) => ({
            ...prev,
            status: 'completed',
            submitted: true,
            lastScore: 100,
            bestScore: 100,
          }));
          store.recordHistory({
            unitId: activeSpeakingPack.id,
            unitTitle: `${activeSpeakingPack.code} · ${activeSpeakingPack.titleKr}`,
            skill: 'speaking',
            correct: 1,
            total: 1,
            scorePercent: 100,
            durationSec,
          });
        }}
        onExit={() => setActiveSpeakingId(null)}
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
        backgroundImage: 'var(--app-bg-image)',
        color: 'var(--app-text)',
      }}
    >
      <Navbar
        activeTab={activeTab}
        onSelectTab={navigateTab}
        theme={store.examTheme}
        onToggleLightDark={toggleLightDark}
        srsCount={store.srsCards.length}
        mistakeCount={mistakeCount}
        vipStatus={store.vipStatus}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenPocketSprint={() => setPocketSprintOpen(true)}
        onOpenMistakeExam={() => setMistakeExamOpen(true)}
      />

      <main className="pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {(activeTab === 'library' ||
              activeTab === 'reading' ||
              activeTab === 'listening' ||
              activeTab === 'speaking') && (
              <UnitLibrary
                mode={activeTab}
                theme={store.examTheme}
                units={store.units}
                speakingUnits={SPEAKING_UNIT_PACKS}
                progressMap={store.progressMap}
                vocabMasteredMap={store.vocabMasteredMap}
                audioMetaMap={store.audioMetaMap}
                questionTypeStats={store.questionTypeStats}
                vipStatus={store.vipStatus}
                examGoal={store.examGoal}
                onUpdateExamGoal={store.updateExamGoal}
                studiedDays={store.studiedDays}
                streakCount={store.streakCount}
                onToggleStudiedDay={store.toggleStudiedDay}
                mistakeCount={mistakeCount}
                history={store.history}
                srsCards={store.srsCards}
                onOpenUnit={openUnit}
                onOpenGrammarPack={openGrammarPack}
                onOpenSpeakingPack={openSpeakingPack}
                onRequestVipUnlock={openVipUpgradeModal}
                onOpenImportStudio={() => setStudioOpen(true)}
                onOpenPocketSprint={() => setPocketSprintOpen(true)}
                onOpenSmartMistakeExam={() => setMistakeExamOpen(true)}
                onOpenIrregularDrill={() => setIrregularDrillOpen(true)}
                onJumpToSrs={() => navigateTab('srs')}
                onJumpToTracks={() => navigateTab('tracks')}
              />
            )}

            {activeTab === 'grammar' && (
              <GrammarView
                theme={store.examTheme}
                vipStatus={store.vipStatus}
                progressMap={store.progressMap}
                vocabMasteredMap={store.vocabMasteredMap}
                onOpenGrammarPack={openGrammarPack}
                onOpenIrregularDrill={() => setIrregularDrillOpen(true)}
                onRequestVipUnlock={openVipUpgradeModal}
                onSpeakText={speech.speakText}
                speakingId={speech.speakingId}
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
                questionTypeStats={store.questionTypeStats}
                onRateSrs={store.rateSrsCard}
                onDeleteSrs={store.deleteSrsCard}
                onSpeakText={speech.speakText}
                speakingId={speech.speakingId}
                onOpenImportStudio={() => setStudioOpen(true)}
              />
            )}

            {activeTab === 'pricing' && (
              <PricingPage
                theme={store.examTheme}
                holderName={store.user?.displayName || 'KYUNGHEE SCHOLAR'}
                vipStatus={store.vipStatus}
                onActivateVip={store.activateVip}
                onSelectPlanCheckout={(plan, promo) => {
                  setCheckoutPlan(plan);
                  setCheckoutLockedTitle(null);
                  setCheckoutPromo(promo);
                  setCheckoutOpen(true);
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Command Palette (Ctrl+K) */}
      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        units={store.units}
        onSelectUnit={(u) => {
          const isFreeUnit =
            Boolean(u.isFreeOverride) ||
            Boolean(u.isBonusPlus) ||
            Boolean(u.isTopikSim) ||
            u.unitNumber <= 3 ||
            u.unitNumber >= 11;
          const isLocked =
            (u.isMockExam && !hasElite) ||
            (!u.isMockExam && !isFreeUnit && store.vipStatus.tier === 'free');
          if (isLocked) openVipUpgradeModal(u.titleKr);
          else openUnit(u);
        }}
        onJumpGrammar={() => navigateTab('grammar')}
        onJumpTrack={() => navigateTab('tracks')}
      />

      {/* 5-Minute Pocket Sprint Modal */}
      <PocketSprintModal
        open={pocketSprintOpen}
        onClose={() => setPocketSprintOpen(false)}
        srsCards={store.srsCards}
        onRateSrsCard={store.rateSrsCard}
        onSpeakText={speech.speakText}
      />

      {/* Smart 15-Question Mistake Exam Modal */}
      <SmartMistakeExamModal
        open={mistakeExamOpen}
        onClose={() => setMistakeExamOpen(false)}
        mistakeBank={store.mistakeBank}
        onResolveMistake={store.resolveMistakeQuestion}
        onRecordMistakes={store.recordMistakes}
      />

      {/* Korean Irregular Conjugation Reflex Drill Modal */}
      <IrregularVerbDrillModal
        open={irregularDrillOpen}
        onClose={() => setIrregularDrillOpen(false)}
        onSpeakText={speech.speakText}
      />

      {/* VIP Checkout / Upgrade Modal */}
      <VipCheckoutModal
        open={checkoutOpen}
        plan={checkoutPlan}
        lockedItemTitle={checkoutLockedTitle}
        initialPromo={checkoutPromo}
        onClose={() => setCheckoutOpen(false)}
        onActivateVip={store.activateVip}
      />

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
