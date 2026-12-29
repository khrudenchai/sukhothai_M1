export interface StudentProfile {
  fullName: string;
  className: string;
  studentNumber: string;
}

export interface LearningObjectives {
  knowledge: string; // ด้านความรู้ (K)
  process: string; // ด้านทักษะ/กระบวนการ (P)
  attitude: string; // ด้านคุณลักษณะ/เจตคติ (A)
}

export interface StoryFact {
  label: string;
  value: string;
}

export type ExerciseKind =
  | 'reflect'
  | 'multiple_choice'
  | 'short_answer'
  | 'matching'
  | 'ordering'
  | 'grouping'
  | 'fill_blank';

export interface ReflectExerciseData {
  id: string;
  kind: 'reflect';
  prompt: string;
  sampleAnswer: string;
}

export interface MultipleChoiceExerciseData {
  id: string;
  kind: 'multiple_choice';
  prompt: string;
  options: string[];
  correctIndex: number; // index inside original `options`
  explanation: string;
}

export interface ShortAnswerExerciseData {
  id: string;
  kind: 'short_answer';
  prompt: string;
  placeholder?: string;
  keywords: string[]; // at least one group or keyword hit counts as correct
  sampleAnswer: string;
  explanation: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingExerciseData {
  id: string;
  kind: 'matching';
  prompt: string;
  pairs: MatchingPair[];
  explanation: string;
}

export interface OrderingExerciseData {
  id: string;
  kind: 'ordering';
  prompt: string;
  items: string[]; // stored in the CORRECT order
  explanation: string;
}

export interface GroupingItem {
  id: string;
  label: string;
  groupId: string;
}

export interface GroupingExerciseData {
  id: string;
  kind: 'grouping';
  prompt: string;
  groups: { id: string; title: string }[];
  items: GroupingItem[];
  explanation: string;
}

export interface FillBlankExerciseData {
  id: string;
  kind: 'fill_blank';
  prompt: string; // e.g., "เติมคำในช่องว่างให้สมบูรณ์"
  sentenceBefore: string;
  sentenceAfter: string;
  correctAnswer: string;
  distractors: string[];
  explanation: string;
}

export type ExerciseItem =
  | ReflectExerciseData
  | MultipleChoiceExerciseData
  | ShortAnswerExerciseData
  | MatchingExerciseData
  | OrderingExerciseData
  | GroupingExerciseData
  | FillBlankExerciseData;

export type VisualSceneId =
  | 'wat_mahathat_hero'
  | 'founding_factors'
  | 'kings_dynasty'
  | 'geography_water'
  | 'civilization_blend'
  | 'father_vs_dhamma'
  | 'kingdom_map'
  | 'city_administration'
  | 'economic_factors'
  | 'economy_trio'
  | 'society_pyramid'
  | 'laws_stone'
  | 'art_architecture'
  | 'language_literature'
  | 'religion_traditions'
  | 'diplomacy_purposes'
  | 'diplomacy_map'
  | 'wisdom_intro'
  | 'wisdom_showcase'
  | 'decline_causes'
  | 'sukhothai_timeline';

export interface SubStep {
  id: string;
  label: string; // e.g., "1.1"
  title: string;
  lead: string;
  paragraphs: string[];
  facts?: StoryFact[];
  visualId: VisualSceneId;
  visualCaption: string;
  exercises: ExerciseItem[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number; // index inside original `options`
  explanation: string;
}

export interface LessonData {
  id: number; // 1..9
  slug: string;
  numberLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  durationMinutes: number;
  accentTone: 'azure' | 'heritage' | 'celadon';
  coverVisual: VisualSceneId;
  objectives: LearningObjectives;
  subSteps: SubStep[];
  quiz: QuizQuestion[]; // strictly 10 questions
}

export interface ExerciseResultRecord {
  earned: number;
  total: number;
  completedAt: string;
}

export interface QuizAttemptRecord {
  score: number;
  total: number;
  percentage: number;
  gradeLabel: string;
  completedAt: string;
}

export interface LessonProgress {
  subStepScores: Record<string, { earned: number; total: number }>;
  exercisesCompleted: boolean;
  exerciseSummary?: ExerciseResultRecord;
  quizUnlocked: boolean;
  quizCompletedInSession: boolean;
  latestQuizAttempt?: QuizAttemptRecord;
  bestQuizScore?: number;
}

export type AppProgressMap = Record<number, LessonProgress>;
