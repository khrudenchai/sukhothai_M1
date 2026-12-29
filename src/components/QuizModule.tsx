import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronRight, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../types';
import { shuffleArray } from '../utils/shuffle';
import { playCompleteChime, playCorrectSound, playWrongSound } from '../utils/audio';
import { SpeakButton } from './SpeakButton';

interface QuizModuleProps {
  lessonTitle: string;
  questions: QuizQuestion[];
  attemptSeed: number;
  onCelebrate: (intensity?: 'normal' | 'celebration') => void;
  onFinish: (score: number, total: number) => void;
}

const THAI_CHOICE_LABELS = ['ก', 'ข', 'ค', 'ง'];

export function QuizModule({
  lessonTitle,
  questions,
  attemptSeed,
  onCelebrate,
  onFinish,
}: QuizModuleProps) {
  // Always freshly shuffle options for every quiz question on every attempt
  const preparedQuestions = useMemo(() => {
    return questions.map((q) => ({
      ...q,
      shuffledOptions: shuffleArray(
        q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correctIndex,
        }))
      ),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, attemptSeed]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const current = preparedQuestions[currentIdx];
  const answered = selectedOpt !== null;
  const totalQuestions = Math.max(preparedQuestions.length, 1);
  const progressPct = Math.round(((currentIdx + (answered ? 1 : 0)) / totalQuestions) * 100);

  if (!current) {
    return (
      <div className="rounded-[28px] border border-black/[0.06] bg-white p-8 text-center space-y-4">
        <p className="text-sm text-[#515154]">ไม่พบข้อสอบสำหรับบทเรียนนี้ กรุณากดส่งคำตอบเพื่อดูสรุปผล</p>
        <button
          type="button"
          onClick={() => onFinish(score, totalQuestions)}
          className="h-11 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] cursor-pointer"
        >
          ดูสรุปคะแนน
        </button>
      </div>
    );
  }

  const handleSelect = (optIdx: number) => {
    if (answered || !current.shuffledOptions[optIdx]) return;
    setSelectedOpt(optIdx);
    const isCorrect = current.shuffledOptions[optIdx].isCorrect;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      playCorrectSound();
      onCelebrate('normal');
    } else {
      playWrongSound();
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < preparedQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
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
      onFinish(score, preparedQuestions.length);
    }
  };

  return (
    <div className="space-y-6 animate-apple-reveal">
      {/* Clean quiz progress header */}
      <div className="rounded-[24px] bg-white border border-black/[0.06] px-5 py-4 space-y-3 shadow-[0_4px_20px_rgba(0,0,0,0.025)]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73]">
          <span className="font-semibold text-[#1D1D1F]">แบบทดสอบเก็บคะแนน · {lessonTitle}</span>
          <span className="tabular-nums font-medium text-[#0071E3]">
            ข้อ {currentIdx + 1} / {preparedQuestions.length}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-black/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#0071E3] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div
        key={`${current.id}-${attemptSeed}`}
        className="animate-gentle-fade rounded-[28px] border border-black/[0.06] bg-white p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#9A6B25] tabular-nums">
              ข้อที่ {currentIdx + 1}
            </p>
            <h3 className="font-display text-xl md:text-2xl font-semibold text-[#1D1D1F] leading-snug text-balance">
              {current.question}
            </h3>
          </div>
          <SpeakButton
            id={`quiz-q-${current.id}`}
            text={`ข้อที่ ${currentIdx + 1} ${current.question}`}
            label="ฟังโจทย์"
          />
        </div>

        <div className="grid grid-cols-1 gap-3">
          {current.shuffledOptions.map((opt, idx) => {
            const isPicked = selectedOpt === idx;
            let style =
              'bg-[#F5F5F7] text-[#1D1D1F] border-transparent hover:bg-[#ECECF0]';
            if (answered) {
              if (opt.isCorrect) {
                style = 'bg-[#EFF7F3] text-[#0F7B52] border-[#0F7B52]/30';
              } else if (isPicked && !opt.isCorrect) {
                style = 'bg-[#FDF2F2] text-[#C43E3E] border-[#C43E3E]/30 animate-subtle-shake';
              } else {
                style = 'bg-[#F5F5F7]/60 text-[#86868B] border-transparent';
              }
            }

            return (
              <div
                key={`${current.id}-opt-${idx}`}
                className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-150 ${style}`}
              >
                <button
                  type="button"
                  onClick={() => handleSelect(idx)}
                  disabled={answered}
                  className="flex-1 flex items-center gap-3.5 text-left min-h-[32px] cursor-pointer disabled:cursor-default"
                >
                  <span className="w-8 h-8 rounded-full bg-white text-[#1D1D1F] text-sm font-semibold flex items-center justify-center shrink-0 shadow-xs">
                    {THAI_CHOICE_LABELS[idx] || idx + 1}
                  </span>
                  <span className="text-[15px] md:text-base leading-snug">{opt.text}</span>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  {answered && opt.isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-[#0F7B52]" />
                  )}
                  {answered && isPicked && !opt.isCorrect && (
                    <XCircle className="w-5 h-5 text-[#C43E3E]" />
                  )}
                  <SpeakButton
                    id={`quiz-${current.id}-opt-${idx}`}
                    text={`${THAI_CHOICE_LABELS[idx] || ''} ${opt.text}`}
                    size="xs"
                    variant="quiet"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {answered && (
          <div className="space-y-4 pt-2 animate-gentle-fade">
            <div
              className={`rounded-2xl p-4 text-sm leading-relaxed ${
                current.shuffledOptions[selectedOpt].isCorrect
                  ? 'bg-[#EFF7F3] text-[#1D1D1F]'
                  : 'bg-[#FDF2F2] text-[#1D1D1F]'
              }`}
            >
              <p className="font-semibold mb-1">
                {current.shuffledOptions[selectedOpt].isCorrect
                  ? 'ตอบถูกต้อง!'
                  : 'ยังไม่ถูกต้อง ลองอ่านคำอธิบายเพิ่มเติมนะ'}
              </p>
              <p className="text-[#515154]">{current.explanation}</p>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="h-12 px-7 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] inline-flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
              >
                <span>
                  {currentIdx + 1 < preparedQuestions.length
                    ? 'ไปข้อถัดไป'
                    : 'ส่งคำตอบและดูการ์ดสรุปคะแนน'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
