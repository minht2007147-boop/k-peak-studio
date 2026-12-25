import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Crown,
  Headphones,
  Lock,
  X,
} from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { ExamRoom } from './components/ExamRoom';
import { GrammarExamRoom } from './components/GrammarExamRoom';
import { GrammarView } from './components/GrammarView';
import { Navbar, type MainNavTab } from './components/Navbar';
import { PricingPage } from './components/PricingPage';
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
  ExamTheme,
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
  const [mockPickerOpen, setMockPickerOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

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

  const mockReading = store.units.find((u) => u.isMockExam && u.skill === 'reading');
  const mockListening = store.units.find((u) => u.isMockExam && u.skill === 'listening');
  const hasElite = store.vipStatus.tier === 'vip_elite';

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
    if (activeUnit || activeGrammarPack) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMockPickerOpen(false);
        setCheckoutOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeUnit, activeGrammarPack]);

  const cycleTheme = () => {
    const order: ExamTheme[] = ['paper', 'sepia', 'slate'];
    const idx = order.indexOf(store.examTheme);
    store.setExamTheme(order[(idx + 1) % order.length]);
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

  // Grammar Exam Room (Resizable Split-Pane + Cross-Pane Blanks + Universal Highlight)
  if (activeGrammarPack) {
    return (
      <GrammarExamRoom
        pack={activeGrammarPack}
        progress={store.progressMap[activeGrammarPack.id]}
        examTheme={store.examTheme}
        onChangeTheme={store.setExamTheme}
        highlightsMap={store.highlightsMap}
        onUpdateHighlights={store.setSentenceHighlights}
        onSaveProgress={store.saveUnitProgress}
        onRecordHistory={store.recordHistory}
        onSaveSrs={(phrase, contextSentence, note) =>
          store.addSrsCard({
            phrase,
            contextSentence,
            note,
            unitId: activeGrammarPack.id,
            unitTitle: activeGrammarPack.isMockExam
              ? activeGrammarPack.titleKr
              : `${activeGrammarPack.unitNumber}과 문법 · ${activeGrammarPack.titleKr}`,
          })
        }
        onSpeakText={speech.speakText}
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
        color: 'var(--app-text)',
      }}
    >
      <Navbar
        activeTab={activeTab}
        onSelectTab={navigateTab}
        theme={store.examTheme}
        onCycleTheme={cycleTheme}
        srsCount={store.srsCards.length}
        vipStatus={store.vipStatus}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMockPicker={() => setMockPickerOpen(true)}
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
                audioMetaMap={store.audioMetaMap}
                vipStatus={store.vipStatus}
                examGoal={store.examGoal}
                onUpdateExamGoal={store.updateExamGoal}
                history={store.history}
                srsCards={store.srsCards}
                onOpenUnit={openUnit}
                onOpenGrammarPack={openGrammarPack}
                onOpenSpeakingPack={openSpeakingPack}
                onRequestVipUnlock={openVipUpgradeModal}
                onOpenImportStudio={() => setStudioOpen(true)}
                onJumpToSrs={() => navigateTab('srs')}
                onJumpToTracks={() => navigateTab('tracks')}
              />
            )}

            {activeTab === 'grammar' && (
              <GrammarView
                theme={store.examTheme}
                vipStatus={store.vipStatus}
                progressMap={store.progressMap}
                onOpenGrammarPack={openGrammarPack}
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
          const isLocked =
            (u.isMockExam && !hasElite) ||
            (!u.isMockExam && u.unitNumber > 3 && store.vipStatus.tier === 'free');
          if (isLocked) openVipUpgradeModal(u.titleKr);
          else openUnit(u);
        }}
        onJumpGrammar={() => navigateTab('grammar')}
        onJumpTrack={() => navigateTab('tracks')}
      />

      {/* Quick Mock Exam Picker Modal */}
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
                  Chọn 1 trong 3 Đề thi Flagship Kyunghee 3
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
                    if (hasElite) openUnit(mockReading);
                    else openVipUpgradeModal('Kyunghee 3 Reading Flagship Mock (MOCK-R3)');
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-amber-400 hover:bg-amber-50/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                        <span>Đề thi Tổng hợp Đọc 3</span>
                        {!hasElite && <Crown className="h-3.5 w-3.5 text-amber-500" />}
                      </div>
                      <div className="font-mono text-xs text-[#64748B]">
                        MOCK-R3 · 30 phút · 15 câu
                      </div>
                    </div>
                  </div>
                  {hasElite ? (
                    <ArrowRight className="h-4 w-4 text-[#4F46E5]" />
                  ) : (
                    <Lock className="h-4 w-4 text-amber-500" />
                  )}
                </button>
              )}

              {mockListening && (
                <button
                  type="button"
                  onClick={() => {
                    setMockPickerOpen(false);
                    if (hasElite) openUnit(mockListening);
                    else openVipUpgradeModal('Kyunghee 3 Listening Full Audio Mock (MOCK-L3)');
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-blue-400 hover:bg-blue-50/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
                      <Headphones className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                        <span>Đề thi Tổng hợp Nghe 3</span>
                        {!hasElite && <Crown className="h-3.5 w-3.5 text-amber-500" />}
                      </div>
                      <div className="font-mono text-xs text-[#64748B]">
                        MOCK-L3 · 25 phút · 15 câu
                      </div>
                    </div>
                  </div>
                  {hasElite ? (
                    <ArrowRight className="h-4 w-4 text-[#4F46E5]" />
                  ) : (
                    <Lock className="h-4 w-4 text-amber-500" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMockPickerOpen(false);
                  if (hasElite) openGrammarPack(GRAMMAR_MOCK_PACK);
                  else openVipUpgradeModal('Kyunghee 3 Grammar Intensive Mock (MOCK-G3)');
                }}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-emerald-400 hover:bg-emerald-50/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                    <ClipboardCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                      <span>Đề thi Tổng hợp Ngữ pháp 3</span>
                      {!hasElite && <Crown className="h-3.5 w-3.5 text-amber-500" />}
                    </div>
                    <div className="font-mono text-xs text-[#64748B]">
                      MOCK-G3 · 25 phút · 25 câu
                    </div>
                  </div>
                </div>
                {hasElite ? (
                  <ArrowRight className="h-4 w-4 text-[#4F46E5]" />
                ) : (
                  <Lock className="h-4 w-4 text-amber-500" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}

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
