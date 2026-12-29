import { Award, Camera, Edit3, Home, RotateCcw } from 'lucide-react';
import type { LessonData, QuizAttemptRecord, StudentProfile } from '../types';
import { getEvaluationInfo } from '../utils/shuffle';

interface SummaryCardProps {
  student: StudentProfile;
  lesson: LessonData;
  attempt: QuizAttemptRecord;
  exerciseEarned?: number;
  exerciseTotal?: number;
  onEditStudent: () => void;
  onRestartLessonSequence: () => void;
  onBackHome: () => void;
}

export function SummaryCard({
  student,
  lesson,
  attempt,
  exerciseEarned,
  exerciseTotal,
  onEditStudent,
  onRestartLessonSequence,
  onBackHome,
}: SummaryCardProps) {
  const evalInfo = getEvaluationInfo(attempt.percentage);

  const toneColor =
    evalInfo.tone === 'excellent' || evalInfo.tone === 'verygood'
      ? 'text-[#0F7B52] bg-[#EFF7F3]'
      : evalInfo.tone === 'good'
        ? 'text-[#0071E3] bg-[#EEF5FA]'
        : evalInfo.tone === 'fair'
          ? 'text-[#9A6B25] bg-[#FBF4E7]'
          : 'text-[#C43E3E] bg-[#FDF2F2]';

  let formattedDate = '';
  try {
    formattedDate = new Intl.DateTimeFormat('th-TH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(attempt.completedAt));
  } catch {
    formattedDate = new Date(attempt.completedAt).toLocaleString('th-TH');
  }

  return (
    <div className="space-y-6 animate-apple-reveal">
      {/* Screenshot-friendly Official Summary Card */}
      <section
        aria-label="การ์ดสรุปคะแนนสำหรับส่งครูผู้สอนทาง D-Classroom"
        className="mx-auto max-w-xl rounded-[32px] border border-black/[0.08] bg-white p-7 md:p-9 shadow-[0_16px_48px_rgba(0,0,0,0.06)] space-y-6"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/[0.06]">
          <div className="space-y-1">
            <p className="text-xs text-[#6E6E73]">
              ประวัติศาสตร์ไทย · ส21104 · ชั้นมัธยมศึกษาปีที่ 1
            </p>
            <h2 className="font-display text-xl md:text-2xl font-bold text-[#1D1D1F]">
              การ์ดสรุปผลการเรียน
            </h2>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-[#F5F5F7] flex items-center justify-center shrink-0">
            <Award className="w-5 h-5 text-[#9A6B25]" />
          </div>
        </div>

        {/* Student info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-[#F5F5F7] p-4">
          <div className="sm:col-span-3 flex items-start justify-between gap-2 pb-3 border-b border-black/[0.06]">
            <div>
              <p className="text-[11px] text-[#6E6E73]">ชื่อ - นามสกุล</p>
              <p className="font-display text-base font-semibold text-[#1D1D1F] mt-0.5">
                {student.fullName || 'ยังไม่ได้ระบุชื่อ'}
              </p>
            </div>
            <button
              type="button"
              onClick={onEditStudent}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] hover:underline cursor-pointer shrink-0"
            >
              <Edit3 className="w-3.5 h-3.5" />
              แก้ไขข้อมูล
            </button>
          </div>
          <div>
            <p className="text-[11px] text-[#6E6E73]">ชั้นเรียน</p>
            <p className="text-sm font-semibold text-[#1D1D1F] mt-0.5 tabular-nums">
              {student.className || '-'}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6E6E73]">เลขที่</p>
            <p className="text-sm font-semibold text-[#1D1D1F] mt-0.5 tabular-nums">
              {student.studentNumber || '-'}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6E6E73]">วันที่บันทึกผล</p>
            <p className="text-xs font-medium text-[#515154] mt-1 tabular-nums">
              {formattedDate}
            </p>
          </div>
        </div>

        {/* Lesson info */}
        <div className="space-y-1">
          <p className="text-xs text-[#6E6E73]">เรื่องที่เรียน</p>
          <p className="font-display text-lg font-semibold text-[#1D1D1F]">
            {lesson.numberLabel}: {lesson.title}
          </p>
        </div>

        {/* Big Score & Evaluation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-[#FBFBFD] border border-black/[0.06] p-5">
          <div className="text-center sm:text-left">
            <p className="text-xs text-[#6E6E73]">คะแนนแบบทดสอบเก็บคะแนน</p>
            <p className="font-display text-4xl md:text-5xl font-bold text-[#1D1D1F] tabular-nums mt-1">
              {attempt.score}
              <span className="text-xl font-medium text-[#86868B]"> / {attempt.total}</span>
            </p>
            {typeof exerciseEarned === 'number' && typeof exerciseTotal === 'number' && (
              <p className="text-xs text-[#6E6E73] mt-1.5 tabular-nums">
                คะแนนแบบฝึกทักษะในบทเรียน: {exerciseEarned} / {exerciseTotal}
              </p>
            )}
          </div>
          <div className={`rounded-2xl px-5 py-3.5 text-center sm:text-right ${toneColor}`}>
            <p className="text-[11px] opacity-80">ผลการประเมิน ({attempt.percentage}%)</p>
            <p className="font-display text-2xl font-bold mt-0.5">{evalInfo.label}</p>
          </div>
        </div>

        <p className="text-sm text-[#515154] text-center leading-relaxed">
          {evalInfo.description}
        </p>

        {/* D-Classroom Screenshot Instruction */}
        <div className="rounded-2xl bg-[#EEF5FA] p-4 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 text-[#0071E3]">
            <Camera className="w-4 h-4" />
          </div>
          <div className="text-xs sm:text-sm leading-relaxed text-[#1D1D1F]">
            <p className="font-semibold text-[#0071E3]">คำแนะนำการส่งงานทาง D-Classroom</p>
            <p className="text-[#515154] mt-0.5">
              กรุณาถ่ายภาพหน้าจอ (Screenshot) การ์ดสรุปคะแนนนี้ให้เห็นชื่อ–ชั้น–เลขที่ และคะแนนอย่างชัดเจน แล้วส่งให้ครูผู้สอนผ่านระบบ D-Classroom
            </p>
          </div>
        </div>
      </section>

      {/* Post-quiz actions (note rule: quiz can be retried after re-entering the lesson in sequence) */}
      <div className="mx-auto max-w-xl flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onRestartLessonSequence}
          className="w-full sm:w-auto h-12 px-6 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-sm font-semibold hover:bg-[#E8E8ED] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          เข้าเรียนซ้ำตามลำดับเพื่อทำแบบทดสอบใหม่
        </button>
        <button
          type="button"
          onClick={onBackHome}
          className="w-full sm:w-auto h-12 px-7 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] inline-flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
        >
          <Home className="w-4 h-4" />
          กลับหน้าบทเรียนทั้ง 9
        </button>
      </div>
      <p className="text-center text-xs text-[#6E6E73] max-w-md mx-auto">
        หมายเหตุ: แบบทดสอบเก็บคะแนนจะเปิดให้ทำซ้ำได้อีกครั้ง เมื่อนักเรียนเข้าเรียนบทเรียนและฝึกทักษะตามลำดับใหม่อีกครั้ง
      </p>
    </div>
  );
}
