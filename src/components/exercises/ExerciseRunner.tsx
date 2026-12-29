import { useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import type { ExerciseItem } from '../../types';
import { playCorrectSound, playWrongSound } from '../../utils/audio';
import {
  FillBlankExercise,
  GroupingExercise,
  MatchingExercise,
  MultipleChoiceExercise,
  OrderingExercise,
  ReflectExercise,
  ShortAnswerExercise,
} from './ExerciseTypes';

interface ExerciseRunnerProps {
  subStepLabel: string;
  exercises: ExerciseItem[];
  attemptKey: number;
  existingScore?: { earned: number; total: number };
  onComplete: (earned: number, total: number) => void;
  onCelebrate: () => void;
  onNextStep: () => void;
  isLastSubStep: boolean;
}

export function ExerciseRunner({
  subStepLabel,
  exercises,
  attemptKey,
  existingScore,
  onComplete,
  onCelebrate,
  onNextStep,
  isLastSubStep,
}: ExerciseRunnerProps) {
  const [index, setIndex] = useState(0);
  const [earned, setEarned] = useState(0);
  const [answeredCurrent, setAnsweredCurrent] = useState(false);
  const [finished, setFinished] = useState(false);
  const [localRetry, setLocalRetry] = useState(0);

  const currentItem = exercises[index];
  const combinedKey = attemptKey * 100 + localRetry;

  if (!finished && !currentItem) {
    return (
      <div className="rounded-[28px] border border-black/[0.06] bg-white p-8 text-center space-y-4">
        <p className="text-sm text-[#515154]">ทำแบบฝึกทักษะขั้นตอนย่อยนี้ครบเรียบร้อยแล้ว</p>
        <button
          type="button"
          onClick={onNextStep}
          className="h-11 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] cursor-pointer"
        >
          {isLastSubStep ? 'ดูสรุปคะแนนการฝึกทั้งหมด' : 'ไปยังขั้นตอนถัดไป'}
        </button>
      </div>
    );
  }

  const handleResult = (isCorrect: boolean) => {
    if (answeredCurrent) return;
    setAnsweredCurrent(true);
    if (isCorrect) {
      setEarned((prev) => prev + 1);
      playCorrectSound();
      onCelebrate();
    } else {
      playWrongSound();
    }
  };

  const handleAdvance = () => {
    if (index + 1 < exercises.length) {
      setIndex((prev) => prev + 1);
      setAnsweredCurrent(false);
    } else {
      setFinished(true);
      onComplete(earned, exercises.length);
    }
  };

  const handleRetrySubStep = () => {
    setIndex(0);
    setEarned(0);
    setAnsweredCurrent(false);
    setFinished(false);
    setLocalRetry((prev) => prev + 1);
  };

  if (finished) {
    const pct = Math.round((earned / exercises.length) * 100);
    return (
      <div className="animate-apple-reveal rounded-[28px] border border-black/[0.06] bg-white p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] text-center space-y-5">
        <p className="text-xs font-medium text-[#0071E3]">
          สรุปแบบฝึกทักษะขั้นตอนย่อย {subStepLabel}
        </p>
        <div className="space-y-1">
          <p className="font-display text-4xl md:text-5xl font-bold text-[#1D1D1F] tabular-nums">
            {earned} / {exercises.length}
          </p>
          <p className="text-sm text-[#6E6E73] tabular-nums">คะแนนคิดเป็นร้อยละ {pct}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRetrySubStep}
            className="h-11 px-5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-sm font-semibold hover:bg-[#E8E8ED] inline-flex items-center gap-2 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            ฝึกทักษะข้อย่อยนี้ซ้ำ
          </button>
          <button
            type="button"
            onClick={onNextStep}
            className="h-11 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] inline-flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
          >
            <span>{isLastSubStep ? 'ดูสรุปคะแนนการฝึกทั้งหมด' : 'ไปยังขั้นตอนถัดไป'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] border border-black/[0.06] bg-white p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] space-y-6">
      {/* Header & progress */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
        <div className="flex items-center gap-2 text-xs text-[#6E6E73] tabular-nums">
          <span className="font-semibold text-[#1D1D1F]">แบบฝึกทักษะ {subStepLabel}</span>
          <span aria-hidden="true">·</span>
          <span>ข้อ {index + 1} จาก {exercises.length}</span>
          {existingScore && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#0F7B52]">เคยได้ {existingScore.earned}/{existingScore.total}</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1">
          {exercises.map((ex, i) => (
            <span
              key={ex.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i < index
                  ? 'w-5 bg-[#0F7B52]'
                  : i === index
                    ? 'w-7 bg-[#0071E3]'
                    : 'w-2.5 bg-black/[0.08]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Active Exercise */}
      <div key={`${currentItem.id}-${combinedKey}`} className="animate-gentle-fade">
        {currentItem.kind === 'reflect' && (
          <ReflectExercise item={currentItem} attemptKey={combinedKey} onResult={handleResult} />
        )}
        {currentItem.kind === 'multiple_choice' && (
          <MultipleChoiceExercise item={currentItem} attemptKey={combinedKey} onResult={handleResult} />
        )}
        {currentItem.kind === 'short_answer' && (
          <ShortAnswerExercise item={currentItem} attemptKey={combinedKey} onResult={handleResult} />
        )}
        {currentItem.kind === 'matching' && (
          <MatchingExercise item={currentItem} attemptKey={combinedKey} onResult={handleResult} />
        )}
        {currentItem.kind === 'ordering' && (
          <OrderingExercise item={currentItem} attemptKey={combinedKey} onResult={handleResult} />
        )}
        {currentItem.kind === 'grouping' && (
          <GroupingExercise item={currentItem} attemptKey={combinedKey} onResult={handleResult} />
        )}
        {currentItem.kind === 'fill_blank' && (
          <FillBlankExercise item={currentItem} attemptKey={combinedKey} onResult={handleResult} />
        )}
      </div>

      {/* Next button */}
      {answeredCurrent && (
        <div className="pt-4 border-t border-black/[0.06] flex justify-end animate-gentle-fade">
          <button
            type="button"
            onClick={handleAdvance}
            className="h-11 px-6 rounded-full bg-[#1D1D1F] text-white text-sm font-semibold hover:bg-[#3A3A3C] inline-flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
          >
            <span>{index + 1 < exercises.length ? 'ข้อถัดไป' : 'สรุปคะแนนข้อย่อยนี้'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
