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

export type TimelineEraId = 'era-0' | 'era-1' | 'era-2' | 'era-3';

export type TimelineCategoryId =
  | 'congress'
  | 'conference'
  | 'event'
  | 'policy';

export interface TimelineEra {
  id: TimelineEraId;
  title: string;
  shortTitle: string;
  range: string;
  description: string;
}

export interface TimelineCategory {
  id: TimelineCategoryId;
  label: string;
  icon: string;
  colorKey: 'crimson' | 'blue' | 'green' | 'amber';
}

export interface TimelineMilestoneSeed {
  id: string;
  eraId: TimelineEraId;
  category: TimelineCategoryId;
  year: number;
  dateDisplay: string;
  title: string;
  subtitle: string;
  location?: string;
  leaders?: string[];
  context: string;
  keyDecisions: string[];
  policiesAndGoals: string[];
  significance: string;
  examTips?: string;
  keywords: string[];
  sourceNote: string;
  quizMatchPatterns: string[];
}

export interface TimelineMilestoneView
  extends Omit<TimelineMilestoneSeed, 'quizMatchPatterns'> {
  relatedQuestionIds: number[];
  relatedQuestionCount: number;
}

export interface TimelineCongressRow {
  numberRoman: string;
  milestoneId: string;
  dateDisplay: string;
  location: string;
  delegatesInfo: string;
  generalSecretary: string;
  themeOrTitle: string;
  economicAndCnhLine: string;
  keyGoalsAndPlans: string;
  foreignPolicyLine: string;
  breakthroughs: string;
}

export interface TimelineComparisonPack {
  id: string;
  title: string;
  subtitle: string;
  columns: string[];
  rows: Array<{
    label: string;
    cells: string[];
  }>;
  examTrapNote: string;
}

export interface SubjectTimelinePayload {
  subject: {
    slug: string;
    name: string;
    totalQuestions: number;
  };
  eras: TimelineEra[];
  categories: TimelineCategory[];
  milestones: TimelineMilestoneView[];
  congresses: TimelineCongressRow[];
  comparisons: TimelineComparisonPack[];
}

export type TaskColor = 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'teal';

export type TaskType =
  | 'study'
  | 'review_yesterday'
  | 'wrong_review'
  | 'exam'
  | 'custom';

export type TaskRepeatRule = 'none' | 'daily' | 'next_day_review' | 'weekly';

export interface StudyTaskRecord {
  id: number;
  title: string;
  description: string;
  taskDate: string;
  startTime: string | null;
  endTime: string | null;
  allDay: boolean;
  color: TaskColor;
  taskType: TaskType;
  repeatRule: TaskRepeatRule;
  subjectSlug: string | null;
  subjectName: string | null;
  quizId: number | null;
  quizTitle: string | null;
  targetQuestions: number | null;
  isCompleted: boolean;
  completedAt: string | null;
  sourceSessionId: string | null;
  sourceTaskId: number | null;
  remindTomorrow: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DailyStudySessionSummary {
  id: string;
  date: string;
  startTime: string;
  subjectSlug: string;
  subjectName: string;
  quizId: number | null;
  quizTitle: string;
  mode: QuizMode;
  answeredCount: number;
  totalQuestions: number;
  score: number | null;
  submittedAt: string | null;
}

export interface YesterdayReviewItem {
  key: string;
  kind: 'session' | 'task_review' | 'task_carryover';
  title: string;
  subtitle: string;
  subjectSlug: string | null;
  subjectName: string | null;
  quizId: number | null;
  quizTitle: string | null;
  sourceSessionId: string | null;
  sourceTaskId: number | null;
  wrongCount: number;
  answeredCount: number;
  totalQuestions: number;
  score: number | null;
  alreadyScheduledToday: boolean;
  reviewedToday: boolean;
  scheduledTaskId: number | null;
}

export interface TasksSummaryCounts {
  todayTotal: number;
  todayCompleted: number;
  todayPending: number;
  overdueCount: number;
  yesterdayReminderCount: number;
  badgeCount: number;
}

export interface TasksOverviewPayload {
  timezone: string;
  todayDate: string;
  yesterdayDate: string;
  nowLocalTime: string;
  range: {
    from: string;
    to: string;
  };
  tasks: StudyTaskRecord[];
  dailySessions: DailyStudySessionSummary[];
  yesterdayReminders: YesterdayReviewItem[];
  summary: TasksSummaryCounts;
}

export type MediaJobMode = 'audio_and_text' | 'audio_only';

export type MediaJobStatus =
  | 'queued'
  | 'extracting'
  | 'transcribing'
  | 'done'
  | 'failed';

export interface MediaTranscriptSegment {
  startSec: number;
  endSec: number;
  text: string;
}

export interface MediaModelOption {
  id: string;
  label: string;
  note: string;
}

export interface MediaConfigView {
  hasApiKey: boolean;
  maskedKey: string | null;
  keySource: 'db' | 'env' | 'none';
  model: string;
  availableModels: MediaModelOption[];
  ffmpegAvailable: boolean;
  ffprobeAvailable: boolean;
  maxUploadMb: number;
}

export interface MediaJobDiagram {
  id: string;
  jobId: string;
  originalName: string;
  caption: string;
  imageUrl: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
}

export interface MediaJobSummary {
  id: string;
  originalName: string;
  mediaKind: 'video' | 'audio';
  mode: MediaJobMode;
  language: string;
  model: string;
  status: MediaJobStatus;
  progress: number;
  stageLabel: string;
  sourceSizeBytes: number;
  hasAudio: boolean;
  audioSizeBytes: number;
  durationSec: number | null;
  hasTranscript: boolean;
  diagramCount: number;
  errorMessage: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaJobDetail extends MediaJobSummary {
  transcriptText: string;
  segments: MediaTranscriptSegment[];
  transcriptSrt: string;
  diagrams: MediaJobDiagram[];
}

export type AudioReviewCategoryId = 'part1' | 'part2' | 'part3';

export interface AudioReviewCategory {
  id: AudioReviewCategoryId;
  label: string;
  description: string;
}

export interface AudioReviewDiagram {
  title: string;
  imageUrl: string;
  caption?: string;
}

export interface AudioReviewItem {
  id: string;
  code: string;
  categoryId: AudioReviewCategoryId;
  prompt: string;
  audioUrl: string;
  durationSec: number;
  note: string;
  transcript: string;
  diagrams: AudioReviewDiagram[];
  mastered: boolean;
  playCount: number;
  lastPlayedAt: string | null;
}

export interface AudioReviewSummary {
  total: number;
  masteredCount: number;
  totalDurationSec: number;
  totalPlays: number;
}

export interface AudioReviewOverview {
  subjectSlug: string;
  subjectName: string;
  title: string;
  subtitle: string;
  categories: AudioReviewCategory[];
  items: AudioReviewItem[];
  summary: AudioReviewSummary;
}
