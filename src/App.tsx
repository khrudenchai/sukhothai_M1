import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  UserRound,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALL_LESSONS, getLessonById } from './data/lessons';
import type { AppProgressMap, LessonProgress, StudentProfile } from './types';
import {
  isSoundMuted,
  playSoftTap,
  toggleSoundMuted,
  unlockAudio,
} from './utils/audio';
import { ConfettiBurst } from './components/ConfettiBurst';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LessonVisual } from './components/LessonVisuals';
import { LessonView } from './components/LessonView';
import { StudentModal } from './components/StudentModal';

const STUDENT_KEY = 'sukhothai_student_v1';
const PROGRESS_KEY = 'sukhothai_progress_v1';

const EMPTY_LESSON_PROGRESS: LessonProgress = {
  subStepScores: {},
  exercisesCompleted: false,
  quizUnlocked: false,
  quizCompletedInSession: false,
};

function loadStudent(): StudentProfile {
  try {
    const raw = localStorage.getItem(STUDENT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudentProfile>;
      if (parsed && typeof parsed === 'object') {
        return {
          fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
          className: typeof parsed.className === 'string' && parsed.className ? parsed.className : 'ม.1/1',
          studentNumber: typeof parsed.studentNumber === 'string' ? parsed.studentNumber : '',
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return { fullName: '', className: 'ม.1/1', studentNumber: '' };
}

function loadProgress(): AppProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, Partial<LessonProgress>>;
      if (parsed && typeof parsed === 'object') {
        const clean: AppProgressMap = {};
        Object.entries(parsed).forEach(([key, val]) => {
          const id = Number(key);
          if (!Number.isFinite(id) || !val || typeof val !== 'object') return;
          clean[id] = {
            subStepScores: val.subStepScores && typeof val.subStepScores === 'object' ? val.subStepScores : {},
            exercisesCompleted: Boolean(val.exercisesCompleted),
            exerciseSummary: val.exerciseSummary,
            quizUnlocked: Boolean(val.quizUnlocked || val.exercisesCompleted),
            quizCompletedInSession: Boolean(val.quizCompletedInSession),
            latestQuizAttempt: val.latestQuizAttempt,
            bestQuizScore: typeof val.bestQuizScore === 'number' ? val.bestQuizScore : undefined,
          };
        });
        return clean;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

export default function App() {
  const [student, setStudent] = useState<StudentProfile>(loadStudent);
  const [progressMap, setProgressMap] = useState<AppProgressMap>(loadProgress);
  const [activeLessonId, setActiveLessonId] = useState<number | null>(null);
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());
  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiIntensity, setConfettiIntensity] = useState<'normal' | 'celebration'>('normal');

  const pendingAfterStudentRef = useRef<(() => void) | null>(null);

  // Unlock Web Audio on first user interaction anywhere on the page
  useEffect(() => {
    const handleFirstGesture = () => {
      unlockAudio();
      window.removeEventListener('pointerdown', handleFirstGesture);
    };
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    return () => window.removeEventListener('pointerdown', handleFirstGesture);
  }, []);

  // Persist student profile & immediately resume pending quiz launch if waiting
  const handleSaveStudent = useCallback((next: StudentProfile) => {
    setStudent(next);
    try {
      localStorage.setItem(STUDENT_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    const callback = pendingAfterStudentRef.current;
    pendingAfterStudentRef.current = null;
    if (callback) {
      setTimeout(() => callback(), 0);
    }
  }, []);

  // Persist lesson progress
  const handleUpdateLessonProgress = useCallback(
    (lessonId: number, next: LessonProgress) => {
      setProgressMap((prev) => {
        const updated = { ...prev, [lessonId]: next };
        try {
          localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
        } catch {
          // ignore storage errors
        }
        return updated;
      });
    },
    []
  );

  const handleCelebrate = useCallback((intensity: 'normal' | 'celebration' = 'normal') => {
    setConfettiIntensity(intensity);
    setConfettiKey((prev) => prev + 1);
  }, []);

  const handleToggleMute = () => {
    const nextMuted = toggleSoundMuted();
    setMuted(nextMuted);
  };

  const handleRequireStudent = useCallback(
    (onReady?: () => void) => {
      if (!student.fullName.trim() || !student.studentNumber.trim()) {
        pendingAfterStudentRef.current = onReady ?? null;
        setStudentModalOpen(true);
        return false;
      }
      return true;
    },
    [student]
  );

  const activeLesson = activeLessonId !== null ? getLessonById(activeLessonId) : undefined;

  const stats = useMemo(() => {
    const completedLessons = ALL_LESSONS.filter(
      (l) => progressMap[l.id]?.latestQuizAttempt !== undefined
    ).length;
    const totalBestScore = ALL_LESSONS.reduce(
      (sum, l) => sum + (progressMap[l.id]?.bestQuizScore ?? 0),
      0
    );
    const exercisesDoneCount = ALL_LESSONS.filter(
      (l) => progressMap[l.id]?.exercisesCompleted
    ).length;
    return { completedLessons, totalBestScore, exercisesDoneCount };
  }, [progressMap]);

  const openLesson = (id: number) => {
    playSoftTap();
    setActiveLessonId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    playSoftTap();
    setActiveLessonId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] flex flex-col">
      {/* Global non-blocking ribbon confetti overlay */}
      <ConfettiBurst triggerKey={confettiKey} intensity={confettiIntensity} />

      {/* Top Bar Contract: clean single-row glass bar respecting iOS/Android safe areas */}
      <header className="sticky top-0 z-40 bg-[#FBFBFD]/85 backdrop-blur-xl border-b border-black/[0.06] safe-top-header pb-3">
        <div className="mx-auto max-w-6xl flex items-center justify-between gap-6">
          {/* Zone 1: Single-line wordmark */}
          <button
            type="button"
            onClick={goHome}
            className="font-display text-base md:text-lg font-bold tracking-tight text-[#1D1D1F] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
          >
            ประวัติศาสตร์สุโขทัย
          </button>

          {/* Zone 2: Concise single-line nav links (desktop) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#515154]">
            <button
              type="button"
              onClick={goHome}
              className="hover:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              หน้าหลัก
            </button>
            <a
              href="#lessons-grid"
              onClick={(e) => {
                if (activeLessonId !== null) {
                  e.preventDefault();
                  goHome();
                  setTimeout(() => {
                    document.getElementById('lessons-grid')?.scrollIntoView({ behavior: 'smooth' });
                  }, 60);
                }
              }}
              className="hover:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0"
            >
              บทเรียนทั้ง 9
            </a>
            <a
              href="#progress-summary"
              onClick={(e) => {
                if (activeLessonId !== null) {
                  e.preventDefault();
                  goHome();
                  setTimeout(() => {
                    document.getElementById('progress-summary')?.scrollIntoView({ behavior: 'smooth' });
                  }, 60);
                }
              }}
              className="hover:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0"
            >
              ความก้าวหน้า
            </a>
            <button
              type="button"
              onClick={() => setStudentModalOpen(true)}
              className="hover:text-[#0071E3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {student.fullName ? `${student.fullName}` : 'ข้อมูลผู้เรียน'}
            </button>
          </nav>

          {/* Zone 3: Top-right compact audio mute/unmute speaker icon button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setStudentModalOpen(true)}
              aria-label="แก้ไขข้อมูลผู้เรียน"
              className="md:hidden h-9 w-9 rounded-full bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center hover:bg-[#E8E8ED] transition-colors cursor-pointer"
            >
              <UserRound className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'เปิดเสียงเอฟเฟกต์' : 'ปิดเสียงเอฟเฟกต์'}
              title={muted ? 'เปิดเสียงเอฟเฟกต์' : 'ปิดเสียงเอฟเฟกต์'}
              className={`h-9 w-9 rounded-full flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
                muted
                  ? 'bg-[#F5F5F7] text-[#86868B] hover:bg-[#E8E8ED]'
                  : 'bg-[#EEF5FA] text-[#0071E3] hover:bg-[#DCEAF7]'
              }`}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <ErrorBoundary key={activeLessonId ?? 'home'} onResetHome={goHome}>
          {activeLesson ? (
            <LessonView
              lesson={activeLesson}
              progress={progressMap[activeLesson.id] ?? EMPTY_LESSON_PROGRESS}
              student={student}
              onUpdateProgress={(next) => handleUpdateLessonProgress(activeLesson.id, next)}
              onCelebrate={handleCelebrate}
              onRequireStudent={handleRequireStudent}
              onEditStudent={() => setStudentModalOpen(true)}
              onBackHome={goHome}
              onSelectLesson={openLesson}
            />
          ) : (
          <div className="mx-auto max-w-6xl px-4 md:px-8 pt-10 md:pt-16 space-y-20 safe-page-bottom">
            {/* Hero Section — Balanced Apple-editorial split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center animate-apple-reveal">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs md:text-sm font-medium text-[#6E6E73]">
                  ประวัติศาสตร์ไทย · ส21104 · ชั้นมัธยมศึกษาปีที่ 1 · หน่วยการเรียนรู้ที่ 4
                </p>
                <h1 className="font-display text-4xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-[#1D1D1F] leading-[1.1] text-balance">
                  พัฒนาการของ
                  <br />
                  อาณาจักรสุโขทัย
                </h1>
                <p className="text-base md:text-lg text-[#515154] leading-relaxed max-w-xl">
                  เรียนรู้ประวัติศาสตร์กว่า 200 ปีของราชธานีแห่งแรกของไทยผ่านบทเรียนทั้ง 9 เรื่อง แบบเล่าเรื่องทีละขั้นตอน พร้อมแบบฝึกทักษะเชิงโต้ตอบ เสียงบรรยาย และแบบทดสอบเก็บคะแนนส่งครูทาง D-Classroom
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openLesson(1)}
                    className="h-12 px-7 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] inline-flex items-center gap-2 transition-all cursor-pointer active:scale-95 whitespace-nowrap"
                  >
                    <span>เริ่มเรียนบทที่ 1</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudentModalOpen(true)}
                    className="h-12 px-6 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-sm font-semibold hover:bg-[#E8E8ED] transition-all cursor-pointer whitespace-nowrap"
                  >
                    {student.fullName
                      ? `${student.fullName} · ${student.className}`
                      : 'กรอกชื่อ–ชั้น–เลขที่'}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <LessonVisual sceneId="wat_mahathat_hero" compact />
              </div>
            </section>

            {/* Progress Summary Strip */}
            <section
              id="progress-summary"
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-7 border-y border-black/[0.06]"
            >
              <div className="space-y-1">
                <p className="text-xs text-[#6E6E73]">บทเรียนที่ทำแบบทดสอบแล้ว</p>
                <p className="font-display text-3xl font-bold text-[#1D1D1F] tabular-nums">
                  {stats.completedLessons}
                  <span className="text-lg font-medium text-[#86868B]"> / 9 บท</span>
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#6E6E73]">บทเรียนที่ฝึกทักษะครบทุกขั้น</p>
                <p className="font-display text-3xl font-bold text-[#1D1D1F] tabular-nums">
                  {stats.exercisesDoneCount}
                  <span className="text-lg font-medium text-[#86868B]"> / 9 บท</span>
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#6E6E73]">คะแนนสะสมสูงสุดรวม</p>
                <p className="font-display text-3xl font-bold text-[#0071E3] tabular-nums">
                  {stats.totalBestScore}
                  <span className="text-lg font-medium text-[#86868B]"> / 90 คะแนน</span>
                </p>
              </div>
            </section>

            {/* 9 Lessons Curriculum Grid */}
            <section id="lessons-grid" className="space-y-8 scroll-mt-24">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-[#0071E3]">โครงสร้างหน่วยการเรียนรู้</p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#1D1D1F] text-balance">
                  บทเรียนครบทั้ง 9 เรื่อง
                </h2>
                <p className="text-sm md:text-base text-[#515154]">
                  เลือกเข้าเรียนตามลำดับ แต่ละบทมีแบบฝึกทักษะครบทุกขั้นตอนย่อย และปิดท้ายด้วยแบบทดสอบเก็บคะแนน 10 ข้อ
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {ALL_LESSONS.map((lesson) => {
                  const prog = progressMap[lesson.id];
                  const hasQuiz = prog?.latestQuizAttempt !== undefined;
                  const subDone = lesson.subSteps.filter((s) =>
                    Boolean(prog?.subStepScores[s.id])
                  ).length;

                  const accentText =
                    lesson.accentTone === 'heritage'
                      ? 'text-[#9A6B25]'
                      : lesson.accentTone === 'celadon'
                        ? 'text-[#2E6B62]'
                        : 'text-[#0071E3]';

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => openLesson(lesson.id)}
                      className="group text-left rounded-[24px] border border-black/[0.06] bg-white p-6 flex flex-col justify-between gap-5 shadow-[0_4px_20px_rgba(0,0,0,0.025)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className={`font-semibold tabular-nums ${accentText}`}>
                            {lesson.numberLabel}
                          </span>
                          <span className="text-[#6E6E73] tabular-nums">
                            {lesson.subSteps.length} ขั้นย่อย · {lesson.durationMinutes} นาที
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#1D1D1F] leading-snug group-hover:text-[#0071E3] transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-sm text-[#515154] leading-relaxed line-clamp-2">
                          {lesson.subtitle}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs">
                        {hasQuiz ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F7B52] tabular-nums">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>สูงสุด {prog?.bestQuizScore}/10</span>
                          </span>
                        ) : subDone > 0 ? (
                          <span className="text-[#0071E3] font-medium tabular-nums">
                            กำลังเรียน {subDone}/{lesson.subSteps.length} ขั้น
                          </span>
                        ) : (
                          <span className="text-[#6E6E73]">ยังไม่เริ่มเรียน</span>
                        )}
                        <span className="font-medium text-[#1D1D1F] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                          เข้าเรียน
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Quiet Footer */}
            <footer className="pt-8 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E6E73]">
              <p>สื่อการเรียนการสอนวิชาประวัติศาสตร์ไทย รหัส ส21104 ระดับชั้น ม.1</p>
              <p>หน่วยการเรียนรู้ที่ 4 · พัฒนาการของอาณาจักรสุโขทัย</p>
            </footer>
          </div>
        )}
        </ErrorBoundary>
      </main>

      {/* Student Profile Modal */}
      <StudentModal
        key={`${student.fullName}-${student.className}-${student.studentNumber}-${studentModalOpen}`}
        open={studentModalOpen}
        initialProfile={student}
        onClose={() => {
          pendingAfterStudentRef.current = null;
          setStudentModalOpen(false);
        }}
        onSave={handleSaveStudent}
      />
    </div>
  );
}
