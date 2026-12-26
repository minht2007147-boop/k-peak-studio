export interface GrammarXRayItem {
  surface: string; // exact substring in sentence/paragraph
  pattern: string; // e.g. "-(으)ㄴ/는 편이다"
  meaningVn: string;
  conjugation: string;
  confuseNote?: string;
}

export interface PronunciationTip {
  word: string; // e.g. "심리학"
  phonetic: string; // e.g. "[심니학]"
  ruleVn?: string; // e.g. "Biến âm mũi hóa ㅁ + ㄹ -> ㅁ + ㄴ"
}

export interface UnitParagraphSentence {
  id: string;
  text: string;
  vn?: string;
  chunksKr?: string; // e.g. "우리는 처음 만나는 사람을 볼 때 / 불과 3~5초 사이에 / 첫인상을 결정한다고 합니다."
  grammarXRay?: GrammarXRayItem[];
  pronunciationTips?: PronunciationTip[];
}

export interface UnitParagraph {
  id: string;
  slotBefore?: {
    slotId: string;
    label: string;
  };
  sentences: UnitParagraphSentence[];
  paragraphTranslationVn?: string;
  evidencePhrasesVn?: string[]; // phrases bolded inside paragraphTranslationVn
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
  chunksKr?: string;
}

export interface UnitQuestionOption {
  key: string;
  text: string;
}

export interface ParaphrasePair {
  questionPhrase: string;
  passagePhrase: string;
  noteVn: string;
}

export interface QuestionTypeStat {
  correct: number;
  total: number;
}

export interface DetailedExplanation {
  whyCorrect: string;
  distractorAnalysis: { key: string; reason: string }[];
  formulaTip: string;
  fullTranslation: string;
  keyPhrases: { kr: string; vn: string; context: string }[];
  paraphrasePairs?: ParaphrasePair[];
}

export type ExtendedQuestionType =
  | 'cross_pane_match'
  | 'mcq'
  | 'ox'
  | 'matrix'
  | 'inline_input'
  | 'flow_chart'
  | 'diagram_label'
  | 'summary_drag';

export interface UnitQuestion {
  id: string;
  number: number;
  type: ExtendedQuestionType;
  slotId?: string;
  promptKr: string;
  promptVn?: string;
  options: UnitQuestionOption[];
  correctKey: string;
  explanationVn: string;
  detailedExplanation?: DetailedExplanation;
  paraphrasePairs?: ParaphrasePair[];
  evidenceSentenceId?: string;
  evidenceAudio?: {
    startSec: number;
    endSec: number;
    transcriptId: string;
  };
  // Optional fields for Real-Exams extended renderers
  matrixColumns?: string[]; // e.g. ["A", "B", "C", "D"]
  inlinePrefixKr?: string;
  inlineSuffixKr?: string;
  acceptedAnswers?: string[]; // case-insensitive / trimmed variants for inline_input / flow_chart
  flowSteps?: { labelKr: string; blankIndex?: number }[];
  diagramNodeLabel?: string; // e.g., "A", "B" zone on SVG map/plan
  summaryBeforeKr?: string;
  summaryAfterKr?: string;
}

export interface UnitDiagram {
  titleKr: string;
  titleVn: string;
  zones: { id: string; x: number; y: number; w: number; h: number; label: string }[];
}

export interface UnitPack {
  id: string;
  codeOverride?: string; // e.g. "KH3-R01+", "TOPIK-R01"
  unitNumber: number; // 1..10, or 0 for comprehensive mock exam
  isMockExam?: boolean;
  isBonusPlus?: boolean; // 1과+ .. 8과+ Bonus Extended Reading
  isTopikSim?: boolean; // TOPIK II Intermediate Simulation
  isFreeOverride?: boolean;
  titleKr: string;
  titleVn: string;
  skill: 'reading' | 'listening';
  level: string;
  estimatedMinutes: number;
  unitRange?: string; // e.g. "1-5", "6-10", "bonus", "topik", "mock"
  questionTypes?: string[]; // optional explicit tags for sidebar filtering
  paragraphs?: UnitParagraph[];
  trackNumber?: number;
  audioFileName?: string;
  noteSlots?: ListeningNoteSlot[];
  transcript?: TranscriptLine[];
  diagram?: UnitDiagram;
  vocabList?: UnitVocabItem[];
  grammarXRay?: GrammarXRayItem[];
  pronunciationTips?: PronunciationTip[];
  questions: UnitQuestion[];
}

export interface SpeakingPart1Question {
  id: string;
  number: number;
  questionKr: string;
  questionVn: string;
  sampleOutlineVn: string[];
  sampleAnswerKr: string;
  vocabChips: { kr: string; vn: string }[];
}

export interface SpeakingPart2CueCard {
  topicKr: string;
  topicVn: string;
  situationVn: string;
  bulletsKr: string[];
  bulletsVn: string[];
  prepSeconds: number; // default 60
  speakSeconds: number; // default 120
  modelAnswerKr: string;
  modelAnswerVn: string;
  keyExpressions: { kr: string; vn: string }[];
}

export interface SpeakingPart3Discussion {
  id: string;
  number: number;
  questionKr: string;
  questionVn: string;
  structureHint: {
    reason1: string;
    example: string;
    conclusion: string;
  };
  modelAnswerKr: string;
  modelAnswerVn: string;
}

export interface SpeakingUnitPack {
  id: string;
  code: string; // KH3-S01, KH3-S04...
  unitNumber: number;
  titleKr: string;
  titleVn: string;
  topicTag: string;
  estimatedMinutes: number;
  isFree: boolean;
  part1: SpeakingPart1Question[];
  part2: SpeakingPart2CueCard;
  part3: SpeakingPart3Discussion[];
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
  isConfusablePack?: boolean;
  isFreeOverride?: boolean;
  code: string; // KH3-G01..KH3-G10, KH3-GC01, or MOCK-G3
  titleKr: string;
  titleVn: string;
  estimatedMinutes: number;
  contextTitleKr: string;
  contextBlanks: GrammarContextBlank[];
  patterns: GrammarPattern[];
  vocabList?: UnitVocabItem[];
  questions: GrammarQuestion[];
}

export interface UnitVocabItem {
  id: string;
  unitNumber: number;
  kr: string;
  phonetic?: string; // e.g. "[첫인상 -> 처딘상]" or "[심니학]"
  vn: string;
  pos: string;
  exampleKr: string;
  exampleVn: string;
}

export interface MistakeQuestionRecord {
  key: string; // `${sourceId}::${questionId}`
  sourceId: string;
  sourceTitle: string;
  skill: 'reading' | 'listening' | 'grammar';
  wrongCount: number;
  promptKr: string;
  promptVn?: string;
  dialogueA?: string;
  options: { key: string; text: string }[];
  correctKey: string;
  explanationVn: string;
  formulaTip?: string;
  lastWrongAt: string;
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
  skill: 'reading' | 'listening' | 'grammar' | 'speaking';
  correct: number;
  total: number;
  scorePercent: number;
  durationSec: number;
  timestamp: string;
}
