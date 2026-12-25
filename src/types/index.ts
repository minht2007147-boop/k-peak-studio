export interface UnitParagraphSentence {
  id: string;
  text: string;
}

export interface UnitParagraph {
  id: string;
  slotBefore?: {
    slotId: string;
    label: string;
  };
  sentences: UnitParagraphSentence[];
}

export interface ListeningNoteSlot {
  slotId: string;
  label: string;
  promptLabel: string;
}

export interface TranscriptLine {
  id: string;
  speaker: string;
  startSec: number;
  endSec: number;
  kr: string;
  vn: string;
  clozeKeyword?: string;
}

export interface UnitQuestionOption {
  key: string;
  text: string;
}

export interface DetailedExplanation {
  whyCorrect: string;
  distractorAnalysis: { key: string; reason: string }[];
  formulaTip: string;
  fullTranslation: string;
  keyPhrases: { kr: string; vn: string; context: string }[];
}

export interface UnitQuestion {
  id: string;
  number: number;
  type: 'cross_pane_match' | 'mcq' | 'ox';
  slotId?: string;
  promptKr: string;
  promptVn?: string;
  options: UnitQuestionOption[];
  correctKey: string;
  explanationVn: string;
  detailedExplanation?: DetailedExplanation;
  evidenceSentenceId?: string;
  evidenceAudio?: {
    startSec: number;
    endSec: number;
    transcriptId: string;
  };
}

export interface UnitPack {
  id: string;
  unitNumber: number; // 1..10, or 0 for comprehensive mock exam
  isMockExam?: boolean;
  titleKr: string;
  titleVn: string;
  skill: 'reading' | 'listening';
  level: string;
  estimatedMinutes: number;
  paragraphs?: UnitParagraph[];
  trackNumber?: number;
  audioFileName?: string;
  noteSlots?: ListeningNoteSlot[];
  transcript?: TranscriptLine[];
  questions: UnitQuestion[];
}

export interface GrammarPattern {
  id: string;
  unitNumber: number;
  pattern: string;
  meaning: string;
  conjugation: string;
  examples: { kr: string; vn: string }[];
  confusePair: string;
}

export interface GrammarQuestion {
  id: string;
  number: number;
  unitNumber: number;
  category: 'context' | 'dialogue' | 'error_spot' | 'combine' | 'cross_pane_match';
  slotId?: string;
  dialogueA?: string;
  promptKr: string;
  promptVn?: string;
  options: { key: string; text: string }[];
  correctKey: string;
  explanationVn: string;
  formulaTip?: string;
  fullTranslation?: string;
}

export interface GrammarContextBlank {
  slotId: string;
  label: string; // e.g., "㉠", "㉡"
  speaker?: string;
  beforeKr: string;
  afterKr: string;
  vn: string;
}

export interface GrammarUnitPack {
  id: string;
  unitNumber: number; // 1..10 or 0 for MOCK-G3
  isMockExam?: boolean;
  code: string; // KH3-G01..KH3-G10 or MOCK-G3
  titleKr: string;
  titleVn: string;
  estimatedMinutes: number;
  contextTitleKr: string;
  contextBlanks: GrammarContextBlank[];
  patterns: GrammarPattern[];
  questions: GrammarQuestion[];
}

export interface UnitVocabItem {
  id: string;
  unitNumber: number;
  kr: string;
  vn: string;
  pos: string;
  exampleKr: string;
  exampleVn: string;
}

export interface TrackItem {
  trackNumber: number;
  unitNumber: number;
  titleKr: string;
  titleVn: string;
  section: string;
}

export interface HighlightSpan {
  id: string;
  start: number;
  end: number;
  level: 1 | 2;
  note?: string;
}

export type SrsStatus = 'forgot' | 'hard' | 'mastered';

export interface SrsCard {
  id: string;
  phrase: string;
  contextSentence: string;
  note?: string;
  unitId: string;
  unitTitle: string;
  status: SrsStatus;
  createdAt: string;
  lastReviewedAt?: string;
}

export type ExamTheme = 'paper' | 'sepia' | 'slate';

export type VipTier = 'free' | 'vip_3m' | 'vip_elite';

export interface VipStatus {
  tier: VipTier;
  activatedAt?: string;
  promoCode?: string;
}

export interface UnitProgress {
  unitId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  answers: Record<string, string>;
  lockedCorrectIds: string[];
  submitted: boolean;
  bestScore?: number;
  lastScore?: number;
  scratchpadNote?: string;
  lastUpdatedAt: string;
}

export interface AttemptHistoryItem {
  id: string;
  unitId: string;
  unitTitle: string;
  skill: 'reading' | 'listening' | 'grammar';
  correct: number;
  total: number;
  scorePercent: number;
  durationSec: number;
  timestamp: string;
}
