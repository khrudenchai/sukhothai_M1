import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Lock,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import type {
  LessonData,
  LessonProgress,
  QuizAttemptRecord,
  StudentProfile,
} from '../types';
import { getEvaluationInfo } from '../utils/shuffle';
import { playCompleteChime } from '../utils/audio';
import { stopSpeech } from '../utils/speech';
import { LessonVisual } from './LessonVisuals';
import { SpeakButton } from './SpeakButton';
import { ExerciseRunner } from './exercises/ExerciseRunner';
import { QuizModule } from './QuizModule';
import { SummaryCard } from './SummaryCard';

type LessonPhase = 'learn' | 'practice_summary' | 'quiz' | 'result';

interface LessonViewProps {
  lesson: LessonData;
  progress: LessonProgress;
  student: StudentProfile;
  onUpdateProgress: (next: LessonProgress) => void;
  onCelebrate: (intensity?: 'normal' | 'celebration') => void;
  onRequireStudent: (onReady?: () => void) => boolean;
  onEditStudent: () => void;
  onBackHome: () => void;
  onSelectLesson: (id: number) => void;
}

export function LessonView({
  lesson,
  progress,
  student,
  onUpdateProgress,
  onCelebrate,
  onRequireStudent,
  onEditStudent,
  onBackHome,
  onSelectLesson,
}: LessonViewProps) {
  const [phase, setPhase] = useState<LessonPhase>('learn');
  const [activeSubIdx, setActiveSubIdx] = useState(0);
  const [showExercise, setShowExercise] = useState(false);
  const [attemptKey, setAttemptKey] = useState(1);
  const [quizSeed, setQuizSeed] = useState(1);
  const topRef = useRef<HTMLDivElement | null>(null);

  const safeScrollTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      try {
        window.scrollTo(0, 0);
      } catch {
        // ignore scroll errors
      }
    }
  };

  // Stop speech when leaving lesson or changing phase
  useEffect(() => {
    return () => stopSpeech();
  }, [lesson.id]);

  useEffect(() => {
    stopSpeech();
    safeScrollTop();
  }, [phase, activeSubIdx, lesson.id]);

  // Reset local step when switching to a different lesson
  useEffect(() => {
    setPhase('learn');
    setActiveSubIdx(0);
    setShowExercise(false);
    setAttemptKey((prev) => prev + 1);
  }, [lesson.id]);

  const safeScores = progress.subStepScores ?? {};
  const currentSubStep = lesson.subSteps[activeSubIdx] ?? lesson.subSteps[0];
  const isLastSubStep = activeSubIdx >= lesson.subSteps.length - 1;

  const totalExercisesInLesson = lesson.subSteps.reduce(
    (sum, s) => sum + s.exercises.length,
    0
  );

  const completedSubStepCount = lesson.subSteps.filter(
    (s) => Boolean(safeScores[s.id])
  ).length;

  const totalEarnedExercises = lesson.subSteps.reduce(
    (sum, s) => sum + (safeScores[s.id]?.earned ?? 0),
    0
  );

  const handleSubStepComplete = (subStepId: string, earned: number, total: number) => {
    const nextScores = {
      ...safeScores,
      [subStepId]: { earned, total },
    };
    const allDone = lesson.subSteps.every((s) => Boolean(nextScores[s.id]));
    const sumEarned = lesson.subSteps.reduce((acc, s) => acc + (nextScores[s.id]?.earned ?? 0), 0);
    const sumTotal = lesson.subSteps.reduce((acc, s) => acc + (nextScores[s.id]?.total ?? s.exercises.length), 0);

    onUpdateProgress({
      ...progress,
      subStepScores: nextScores,
      exercisesCompleted: allDone || progress.exercisesCompleted,
      exerciseSummary: allDone
        ? {
            earned: sumEarned,
            total: sumTotal,
            completedAt: new Date().toISOString(),
          }
        : progress.exerciseSummary,
      quizUnlocked: allDone || progress.quizUnlocked,
    });
  };

  const handleNextFromExercise = () => {
    setShowExercise(false);
    if (!isLastSubStep) {
      setActiveSubIdx((prev) => prev + 1);
    } else {
      try {
        playCompleteChime();
      } catch {
        // ignore audio error
      }
      try {
        onCelebrate('celebration');
      } catch {
        // ignore confetti error
      }
      // Guarantee summary & quiz tabs unlock when finishing the final sub-step
      if (!progress.exercisesCompleted || !progress.quizUnlocked) {
        onUpdateProgress({
          ...progress,
          subStepScores: safeScores,
          exercisesCompleted: true,
          quizUnlocked: true,
        });
      }
      setPhase('practice_summary');
    }
  };

  const enterQuizPhase = () => {
    setQuizSeed((prev) => prev + 1);
    setPhase('quiz');
    safeScrollTop();
  };

  const handleStartQuiz = () => {
    if (!onRequireStudent(enterQuizPhase)) return;
    enterQuizPhase();
  };

  const handleQuizFinish = (score: number, total: number) => {
    const safeTotal = Math.max(total, 1);
    const percentage = Math.round((score / safeTotal) * 100);
    const evalInfo = getEvaluationInfo(percentage);
    const attempt: QuizAttemptRecord = {
      score,
      total: safeTotal,
      percentage,
      gradeLabel: evalInfo.label,
      completedAt: new Date().toISOString(),
    };
    onUpdateProgress({
      ...progress,
      subStepScores: safeScores,
      exercisesCompleted: true,
      quizUnlocked: true,
      quizCompletedInSession: true,
      latestQuizAttempt: attempt,
      bestQuizScore: Math.max(progress.bestQuizScore ?? 0, score),
    });
    setPhase('result');
    safeScrollTop();
  };

  // Re-enter lesson in sequence so the student can retry the graded quiz
  const handleRestartFullSequence = () => {
    onUpdateProgress({
      ...progress,
      subStepScores: {},
      exercisesCompleted: false,
      quizUnlocked: false,
      quizCompletedInSession: false,
    });
    setAttemptKey((prev) => prev + 1);
    setQuizSeed((prev) => prev + 1);
    setActiveSubIdx(0);
    setShowExercise(false);
    setPhase('learn');
    safeScrollTop();
  };

  const storyTextForSpeech = currentSubStep
    ? [currentSubStep.title, currentSubStep.lead, ...currentSubStep.paragraphs].join(' ')
    : lesson.title;

  return (
    <div ref={topRef} className="mx-auto max-w-5xl px-4 md:px-8 pt-6 md:pt-8 space-y-8 safe-page-bottom">
      {/* Sub-navigation back + quiet lesson indicator */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#515154] hover:text-[#1D1D1F] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับหน้าบทเรียนทั้ง 9</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-[#6E6E73] tabular-nums">
          <span>{lesson.numberLabel}</span>
          <span aria-hidden="true">·</span>
          <span>ฝึกแล้ว {completedSubStepCount}/{lesson.subSteps.length} ขั้น</span>
          {progress.bestQuizScore !== undefined && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#0F7B52] font-medium">
                คะแนนสูงสุด {progress.bestQuizScore}/10
              </span>
            </>
          )}
        </div>
      </div>

      {/* Lesson Hero Header */}
      <header className="space-y-4 pb-6 border-b border-black/[0.06]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73]">
          <span className="font-semibold text-[#0071E3]">{lesson.numberLabel} จาก 9</span>
          <span aria-hidden="true">·</span>
          <span>ประวัติศาสตร์ไทย ส21104</span>
          <span aria-hidden="true">·</span>
          <span>ประมาณ {lesson.durationMinutes} นาที</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1D1D1F] leading-tight text-balance">
              {lesson.title}
            </h1>
            <p className="text-base md:text-lg text-[#515154] leading-relaxed">
              {lesson.subtitle}
            </p>
          </div>
          <SpeakButton
            id={`lesson-header-${lesson.id}`}
            text={`${lesson.numberLabel} ${lesson.title} ${lesson.subtitle}`}
            label="ฟังหัวข้อ"
            className="hidden sm:inline-flex mt-1"
          />
        </div>

        {/* K / P / A Objectives (clean unboxed grid) */}
        {phase === 'learn' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
            <div className="rounded-2xl bg-[#F5F5F7] p-4 space-y-1">
              <p className="text-xs font-semibold text-[#0071E3]">ด้านความรู้ (K)</p>
              <p className="text-xs sm:text-[13px] text-[#515154] leading-relaxed">
                {lesson.objectives.knowledge}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] p-4 space-y-1">
              <p className="text-xs font-semibold text-[#2E6B62]">ด้านทักษะ/กระบวนการ (P)</p>
              <p className="text-xs sm:text-[13px] text-[#515154] leading-relaxed">
                {lesson.objectives.process}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] p-4 space-y-1">
              <p className="text-xs font-semibold text-[#9A6B25]">ด้านคุณลักษณะ (A)</p>
              <p className="text-xs sm:text-[13px] text-[#515154] leading-relaxed">
                {lesson.objectives.attitude}
              </p>
            </div>
          </div>
        )}
      </header>

      {/* Step Navigation Bar */}
      <nav aria-label="ขั้นตอนในบทเรียน" className="flex flex-wrap items-center gap-2">
        {lesson.subSteps.map((step, idx) => {
          const isDone = Boolean(safeScores[step.id]);
          const isActive = phase === 'learn' && activeSubIdx === idx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                setPhase('learn');
                setActiveSubIdx(idx);
                setShowExercise(false);
              }}
              className={`h-10 px-4 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#1D1D1F] text-white'
                  : isDone
                    ? 'bg-[#EFF7F3] text-[#0F7B52]'
                    : 'bg-[#F5F5F7] text-[#515154] hover:bg-[#E8E8ED]'
              }`}
            >
              {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
              <span>ขั้นที่ {step.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            if (progress.exercisesCompleted) {
              setPhase('practice_summary');
            }
          }}
          disabled={!progress.exercisesCompleted}
          className={`h-10 px-4 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all whitespace-nowrap ${
            phase === 'practice_summary'
              ? 'bg-[#1D1D1F] text-white'
              : progress.exercisesCompleted
                ? 'bg-[#EFF7F3] text-[#0F7B52] cursor-pointer'
                : 'bg-[#F5F5F7]/60 text-[#A1A1A6] cursor-not-allowed'
          }`}
        >
          <span>สรุปฝึกทักษะ</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (progress.quizUnlocked && (!progress.quizCompletedInSession || !progress.latestQuizAttempt)) {
              handleStartQuiz();
            } else if (progress.latestQuizAttempt && progress.quizCompletedInSession) {
              setPhase('result');
            }
          }}
          disabled={!progress.quizUnlocked}
          className={`h-10 px-4 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all whitespace-nowrap ${
            phase === 'quiz' || phase === 'result'
              ? 'bg-[#0071E3] text-white'
              : progress.quizUnlocked
                ? 'bg-[#EEF5FA] text-[#0071E3] hover:bg-[#DCEAF7] cursor-pointer'
                : 'bg-[#F5F5F7]/60 text-[#A1A1A6] cursor-not-allowed'
          }`}
        >
          {!progress.quizUnlocked ? (
            <Lock className="w-3.5 h-3.5" />
          ) : (
            <Trophy className="w-3.5 h-3.5" />
          )}
          <span>แบบทดสอบ 10 ข้อ</span>
        </button>
      </nav>

      {/* PHASE 1: SCROLLYTELLING + INLINE EXERCISES */}
      {phase === 'learn' && currentSubStep && (
        <div key={currentSubStep.id} className="space-y-8 animate-apple-reveal">
          {/* Two-column Apple scrollytelling split on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Narrative story column */}
            <article className="lg:col-span-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0071E3] tabular-nums">
                    เนื้อหาข้อย่อย {currentSubStep.label}
                  </p>
                  <h2 className="font-display text-2xl md:text-[28px] font-bold text-[#1D1D1F] leading-snug text-balance">
                    {currentSubStep.title}
                  </h2>
                </div>
                <SpeakButton
                  id={`story-${currentSubStep.id}`}
                  text={storyTextForSpeech}
                  label="ฟังเนื้อหา"
                />
              </div>

              <p className="text-base md:text-[17px] font-medium text-[#1D1D1F] leading-relaxed">
                {currentSubStep.lead}
              </p>

              <div className="space-y-4 text-[15px] md:text-[16px] text-[#515154] leading-[1.8]">
                {currentSubStep.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {currentSubStep.facts && currentSubStep.facts.length > 0 && (
                <div className="pt-4 border-t border-black/[0.06] space-y-2.5">
                  {currentSubStep.facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-sm">
                      <span className="text-[#6E6E73]">{fact.label}</span>
                      <span className="font-medium text-[#1D1D1F]">{fact.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </article>

            {/* Sticky visual stage column */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <LessonVisual
                sceneId={currentSubStep.visualId}
                caption={currentSubStep.visualCaption}
              />
            </div>
          </div>

          {/* Interactive Skill Exercise Gate */}
          <div className="pt-4">
            {!showExercise ? (
              <div className="rounded-[28px] bg-[#F5F5F7] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#0071E3] tabular-nums">
                    พร้อมฝึกทักษะข้อย่อย {currentSubStep.label} แล้วหรือยัง?
                  </p>
                  <h3 className="font-display text-lg md:text-xl font-semibold text-[#1D1D1F]">
                    แบบฝึกทักษะเชิงโต้ตอบจำนวน {currentSubStep.exercises.length} ข้อ
                  </h3>
                  <p className="text-sm text-[#515154]">
                    สลับตัวเลือกใหม่ทุกครั้ง พร้อมเสียงอ่านและเฉลยอธิบายครบถ้วน
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {safeScores[currentSubStep.id] && (
                    <button
                      type="button"
                      onClick={handleNextFromExercise}
                      className="h-12 px-5 rounded-full bg-white text-[#1D1D1F] text-sm font-semibold hover:bg-[#E8E8ED] transition-all cursor-pointer"
                    >
                      {isLastSubStep ? 'ไปหน้าสรุปคะแนน' : 'ข้ามไปขั้นถัดไป'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowExercise(true)}
                    className="h-12 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] inline-flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>
                      {safeScores[currentSubStep.id]
                        ? 'ทำแบบฝึกซ้ำ'
                        : 'เริ่มทำแบบฝึกทักษะ'}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <ExerciseRunner
                key={`${currentSubStep.id}-${attemptKey}`}
                subStepLabel={currentSubStep.label}
                exercises={currentSubStep.exercises}
                attemptKey={attemptKey}
                existingScore={safeScores[currentSubStep.id]}
                onCelebrate={() => onCelebrate('normal')}
                onComplete={(earned, total) =>
                  handleSubStepComplete(currentSubStep.id, earned, total)
                }
                onNextStep={handleNextFromExercise}
                isLastSubStep={isLastSubStep}
              />
            )}
          </div>
        </div>
      )}

      {/* PHASE 2: FULL PRACTICE SUMMARY BEFORE FINAL QUIZ */}
      {phase === 'practice_summary' && (
        <div className="mx-auto max-w-2xl space-y-6 animate-apple-reveal">
          <div className="rounded-[32px] border border-black/[0.06] bg-white p-7 md:p-9 shadow-[0_12px_40px_rgba(0,0,0,0.04)] text-center space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0F7B52]">ฝึกทักษะครบทุกขั้นตอนแล้ว!</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#1D1D1F]">
                สรุปคะแนนการฝึกทักษะทั้งหมด
              </h2>
              <p className="text-sm text-[#6E6E73]">
                {lesson.numberLabel}: {lesson.title}
              </p>
            </div>

            <div className="py-2">
              <p className="font-display text-5xl font-bold text-[#1D1D1F] tabular-nums">
                {totalEarnedExercises}
                <span className="text-2xl font-medium text-[#86868B]">
                  {' '}/ {totalExercisesInLesson}
                </span>
              </p>
              <p className="text-sm text-[#515154] mt-1 tabular-nums">
                คิดเป็นร้อยละ{' '}
                {totalExercisesInLesson > 0
                  ? Math.round((totalEarnedExercises / totalExercisesInLesson) * 100)
                  : 0}
              </p>
            </div>

            <div className="space-y-2 text-left">
              {lesson.subSteps.map((s) => {
                const sc = safeScores[s.id];
                return (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[#F5F5F7] px-4 py-3 text-sm"
                  >
                    <span className="text-[#1D1D1F] truncate">
                      {s.label} · {s.title}
                    </span>
                    <span className="font-semibold text-[#0F7B52] tabular-nums shrink-0">
                      {sc ? `${sc.earned} / ${sc.total}` : 'ยังไม่ทำ'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleRestartFullSequence}
                className="w-full sm:w-auto h-12 px-5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-sm font-semibold hover:bg-[#E8E8ED] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                เรียนและฝึกซ้ำอีกครั้ง
              </button>

              {!progress.quizCompletedInSession || !progress.latestQuizAttempt ? (
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="w-full sm:w-auto h-12 px-7 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95"
                >
                  <span>เริ่มทำแบบทดสอบเก็บคะแนน (10 ข้อ)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPhase('result')}
                  className="w-full sm:w-auto h-12 px-7 rounded-full bg-[#0F7B52] text-white text-sm font-semibold hover:bg-[#0C6845] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>ดูการ์ดสรุปคะแนนล่าสุด</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: GRADED 10-QUESTION QUIZ */}
      {phase === 'quiz' && (
        <QuizModule
          key={`${lesson.id}-${quizSeed}`}
          lessonTitle={lesson.title}
          questions={lesson.quiz}
          attemptSeed={quizSeed}
          onCelebrate={onCelebrate}
          onFinish={handleQuizFinish}
        />
      )}

      {/* PHASE 4: SCREENSHOT-READY D-CLASSROOM SUMMARY CARD */}
      {phase === 'result' && (
        progress.latestQuizAttempt ? (
          <SummaryCard
            student={student}
            lesson={lesson}
            attempt={progress.latestQuizAttempt}
            exerciseEarned={totalEarnedExercises}
            exerciseTotal={totalExercisesInLesson}
            onEditStudent={onEditStudent}
            onRestartLessonSequence={handleRestartFullSequence}
            onBackHome={onBackHome}
          />
        ) : (
          <div className="mx-auto max-w-md rounded-[28px] border border-black/[0.06] bg-white p-8 text-center space-y-4">
            <p className="text-sm text-[#515154]">ยังไม่มีผลคะแนนแบบทดสอบในรอบนี้ กรุณาทำแบบทดสอบเพื่อดูการ์ดสรุปคะแนน</p>
            <button
              type="button"
              onClick={handleStartQuiz}
              className="h-11 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] cursor-pointer"
            >
              เริ่มทำแบบทดสอบ 10 ข้อ
            </button>
          </div>
        )
      )}

      {/* Quick next/prev lesson footer navigation (when learning) */}
      {phase === 'learn' && (
        <div className="pt-8 border-t border-black/[0.06] flex items-center justify-between gap-4">
          {lesson.id > 1 ? (
            <button
              type="button"
              onClick={() => onSelectLesson(lesson.id - 1)}
              className="text-sm font-medium text-[#515154] hover:text-[#1D1D1F] transition-colors cursor-pointer"
            >
              ← บทที่ {lesson.id - 1}
            </button>
          ) : (
            <span />
          )}
          {lesson.id < 9 && (
            <button
              type="button"
              onClick={() => onSelectLesson(lesson.id + 1)}
              className="text-sm font-medium text-[#0071E3] hover:underline transition-colors cursor-pointer"
            >
              ไปบทที่ {lesson.id + 1} →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
