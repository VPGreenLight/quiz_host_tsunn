export type QuestionType = 'single' | 'multiple';

export type QuizMode =
  | 'practice'
  | 'practice_reveal'
  | 'exam'
  | 'random'
  | 'wrong_review';

export type WrongReviewScope = 'current' | 'all_history';

export type UserRole = 'admin' | 'student' | 'guest';

export interface QuizOption {
  id: string;
  origKey: string;
  textMd: string;
}

export interface ParsedQuestion {
  num: number;
  gid: number;
  chapterIndex: number;
  chapterTitle: string;
  questionType: QuestionType;
  stemMd: string;
  options: QuizOption[];
  correctOptionIds: string[];
  correctOrigKeys: string[];
  refMd: string;
  naturalKey: string;
  contentHash: string;
}

export interface ValidationIssue {
  level: 'error' | 'warning';
  questionNum?: number;
  line?: number;
  message: string;
}

export interface ParsedQuizDocument {
  title: string;
  slug: string;
  examQuestionCount: number;
  timeLimitSec: number;
  chapters: Array<{
    chapterIndex: number;
    title: string;
  }>;
  questions: ParsedQuestion[];
  issues: ValidationIssue[];
  contentHash: string;
}

export interface SubjectRecord {
  id: number;
  slug: string;
  name: string;
  description: string;
  sortOrder: number;
  createdAt: string;
}

export interface QuizRecord {
  id: number;
  subjectId: number;
  slug: string;
  title: string;
  sourcePath: string;
  contentHash: string;
  examQuestionCount: number;
  timeLimitSec: number;
  updatedAt: string;
}

export interface ChapterRecord {
  id: number;
  quizId: number;
  chapterIndex: number;
  title: string;
}

export interface QuestionRecord {
  id: number;
  quizId: number;
  chapterId: number;
  num: number;
  questionType: QuestionType;
  stemMd: string;
  options: QuizOption[];
  correctOptionIds: string[];
  refMd: string;
  naturalKey: string;
  contentHash: string;
  isActive: boolean;
}

export interface SessionViewQuestion {
  index: number;
  questionId: number;
  num: number;
  chapterId: number;
  chapterTitle: string;
  questionType: QuestionType;
  stemMd: string;
  options: Array<{
    displayKey: string;
    optionId: string;
    textMd: string;
  }>;
  pickedOptionIds: string[];
  correctOptionIds?: string[];
  refMd?: string;
  isCorrect?: boolean | null;
}

export interface SessionChapterSummary {
  chapterId: number;
  chapterTitle: string;
  total: number;
  answered: number;
  correct: number;
  wrong: number;
}

export type CheckinStatus = 'before' | 'on_time' | 'after';

export type CheckinSource = 'manual' | 'session';

export interface MorningCheckinMeta {
  checkinDate: string;
  checkedInAt: string;
  localTime: string;
  status: CheckinStatus;
  statusLabel: string;
  deltaSeconds: number;
  deltaLabel: string;
  isFirstOfDay?: boolean;
}

export interface MorningCheckinRecord extends MorningCheckinMeta {
  id: number;
  sessionId: string | null;
  subjectId: number | null;
  subjectSlug: string | null;
  subjectName: string;
  quizId: number | null;
  quizTitle: string;
  mode: QuizMode | 'manual';
  source: CheckinSource;
  isFirstOfDay: boolean;
}

export interface MorningCheckinSummary {
  timezone: string;
  targetTime: string;
  onTimeWindowMinutes: number;
  todayDate: string;
  serverNowLocal: string;
  todayCheckin: MorningCheckinRecord | null;
  streak: {
    current: number;
    best: number;
  };
  stats: {
    totalDays: number;
    beforeDays: number;
    onTimeDays: number;
    afterDays: number;
    totalLogs: number;
  };
  encouragement: string;
  logs: MorningCheckinRecord[];
}

export interface ManualCheckinResult {
  created: boolean;
  alreadyCheckedIn: boolean;
  checkin: MorningCheckinRecord;
  summary: MorningCheckinSummary;
}

export interface SessionView {
  id: string;
  quizId: number;
  quizTitle: string;
  subjectSlug: string;
  subjectName: string;
  mode: QuizMode;
  shuffleOptions: boolean;
  startedAt: string;
  expiresAt: string | null;
  submittedAt: string | null;
  serverTime: string;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number | null;
  wrongCount: number | null;
  score: number | null;
  isExpired: boolean;
  checkin: MorningCheckinMeta;
  chapters: SessionChapterSummary[];
  questions: SessionViewQuestion[];
}

export interface SyncQuizResult {
  subjectName: string;
  quizSlug: string;
  title: string;
  status: 'created' | 'updated' | 'unchanged' | 'error';
  totalQuestions: number;
  errors: number;
  warnings: number;
  message?: string;
}

export interface SyncReport {
  subjectsCreated: number;
  subjectsTotal: number;
  quizzesProcessed: number;
  quizzesCreated: number;
  quizzesUpdated: number;
  quizzesUnchanged: number;
  quizzesFailed: number;
  questionsTotal: number;
  details: SyncQuizResult[];
}
