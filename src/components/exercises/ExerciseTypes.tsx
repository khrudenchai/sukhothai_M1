import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type {
  FillBlankExerciseData,
  GroupingExerciseData,
  MatchingExerciseData,
  MultipleChoiceExerciseData,
  OrderingExerciseData,
  ReflectExerciseData,
  ShortAnswerExerciseData,
} from '../../types';
import { shuffleArray, shuffleDifferent } from '../../utils/shuffle';
import { playSoftTap } from '../../utils/audio';
import { SpeakButton } from '../SpeakButton';

interface CommonExerciseProps {
  attemptKey: number;
  onResult: (isCorrect: boolean) => void;
}

/* 1. คำถามชวนคิด พร้อมแนวการตอบ */
export function ReflectExercise({
  item,
  onResult,
}: { item: ReflectExerciseData } & CommonExerciseProps) {
  const [thought, setThought] = useState('');
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    if (revealed) return;
    setRevealed(true);
    onResult(true); // Participating & reflecting earns credit
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#9A6B25]">คำถามชวนคิด</p>
          <h4 className="font-display text-lg md:text-xl font-semibold text-[#1D1D1F] leading-snug">
            {item.prompt}
          </h4>
        </div>
        <SpeakButton id={`${item.id}-prompt`} text={item.prompt} label="ฟังโจทย์" />
      </div>

      <textarea
        value={thought}
        onChange={(e) => setThought(e.target.value)}
        placeholder="ลองพิมพ์ความคิดเห็นของนักเรียนก่อนกดดูแนวการตอบ (ไม่บังคับ)"
        rows={3}
        className="w-full rounded-2xl border border-black/[0.1] bg-[#FBFBFD] px-4 py-3 text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none transition-colors resize-none"
      />

      {!revealed ? (
        <button
          type="button"
          onClick={handleReveal}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3A3A3C] transition-all cursor-pointer active:scale-95"
        >
          <HelpCircle className="w-4 h-4" />
          ดูแนวการตอบ
        </button>
      ) : (
        <div className="animate-gentle-fade rounded-2xl bg-[#EFF7F3] p-5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#0F7B52] font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>แนวการตอบ</span>
            </div>
            <SpeakButton
              id={`${item.id}-sample`}
              text={item.sampleAnswer}
              label="ฟังแนวคำตอบ"
              size="xs"
            />
          </div>
          <p className="text-[15px] text-[#1D1D1F] leading-relaxed">{item.sampleAnswer}</p>
        </div>
      )}
    </div>
  );
}

/* 2A. ปรนัยเลือกตอบ (สุ่มตัวเลือกใหม่เสมอ) */
export function MultipleChoiceExercise({
  item,
  attemptKey,
  onResult,
}: { item: MultipleChoiceExerciseData } & CommonExerciseProps) {
  const shuffledOptions = useMemo(() => {
    const tagged = item.options.map((text, idx) => ({
      text,
      isCorrect: idx === item.correctIndex,
    }));
    return shuffleArray(tagged);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, attemptKey]);

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const answered = selectedIdx !== null;

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelectedIdx(idx);
    onResult(shuffledOptions[idx].isCorrect);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#0071E3]">คำถามปรนัยเลือกตอบ</p>
          <h4 className="font-display text-lg md:text-xl font-semibold text-[#1D1D1F] leading-snug">
            {item.prompt}
          </h4>
        </div>
        <SpeakButton id={`${item.id}-prompt`} text={item.prompt} label="ฟังโจทย์" />
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {shuffledOptions.map((opt, idx) => {
          const isPicked = selectedIdx === idx;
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
              key={`${item.id}-opt-${idx}`}
              className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-150 ${style}`}
            >
              <button
                type="button"
                onClick={() => handleSelect(idx)}
                disabled={answered}
                className="flex-1 flex items-center gap-3 text-left min-h-[28px] cursor-pointer disabled:cursor-default"
              >
                <span className="w-7 h-7 rounded-full bg-white text-[#1D1D1F] text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums shadow-xs">
                  {idx + 1}
                </span>
                <span className="text-[15px] leading-snug">{opt.text}</span>
              </button>
              <div className="flex items-center gap-1.5 shrink-0">
                {answered && opt.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-[#0F7B52]" aria-label="คำตอบถูกต้อง" />
                )}
                {answered && isPicked && !opt.isCorrect && (
                  <XCircle className="w-5 h-5 text-[#C43E3E]" aria-label="คำตอบไม่ถูกต้อง" />
                )}
                <SpeakButton
                  id={`${item.id}-opt-${idx}`}
                  text={opt.text}
                  size="xs"
                  variant="quiet"
                />
              </div>
            </div>
          );
        })}
      </div>

      {answered && (
        <div
          className={`animate-gentle-fade rounded-2xl p-4 text-sm leading-relaxed ${
            shuffledOptions[selectedIdx].isCorrect
              ? 'bg-[#EFF7F3] text-[#1D1D1F]'
              : 'bg-[#FDF2F2] text-[#1D1D1F]'
          }`}
        >
          <p className="font-semibold mb-1">
            {shuffledOptions[selectedIdx].isCorrect ? 'ยอดเยี่ยม! ตอบถูกต้อง' : 'ยังไม่ตรงนะ ลองดูคำอธิบายนี้'}
          </p>
          <p className="text-[#515154]">{item.explanation}</p>
        </div>
      )}
    </div>
  );
}

/* 2B. อัตนัยพิมพ์ตอบ */
export function ShortAnswerExercise({
  item,
  onResult,
}: { item: ShortAnswerExerciseData } & CommonExerciseProps) {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const handleCheck = () => {
    if (status !== 'idle') return;
    const normalized = value.trim().toLowerCase();
    if (!normalized) return;
    const matched = item.keywords.some((kw) => normalized.includes(kw.toLowerCase()));
    setStatus(matched ? 'correct' : 'wrong');
    onResult(matched);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#0071E3]">คำถามอัตนัยพิมพ์ตอบ</p>
          <h4 className="font-display text-lg md:text-xl font-semibold text-[#1D1D1F] leading-snug">
            {item.prompt}
          </h4>
        </div>
        <SpeakButton id={`${item.id}-prompt`} text={item.prompt} label="ฟังโจทย์" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={value}
          disabled={status !== 'idle'}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleCheck();
          }}
          placeholder={item.placeholder || 'พิมพ์คำตอบของนักเรียน...'}
          className="flex-1 h-12 rounded-2xl border border-black/[0.12] bg-[#FBFBFD] px-4 text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none disabled:opacity-70"
        />
        {status === 'idle' && (
          <button
            type="button"
            onClick={handleCheck}
            disabled={!value.trim()}
            className="h-12 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] disabled:opacity-40 transition-all cursor-pointer active:scale-95 whitespace-nowrap"
          >
            ตรวจคำตอบ
          </button>
        )}
      </div>

      {status !== 'idle' && (
        <div
          className={`animate-gentle-fade rounded-2xl p-4 text-sm leading-relaxed space-y-1 ${
            status === 'correct' ? 'bg-[#EFF7F3]' : 'bg-[#FDF2F2]'
          }`}
        >
          <p className={`font-semibold flex items-center gap-2 ${status === 'correct' ? 'text-[#0F7B52]' : 'text-[#C43E3E]'}`}>
            {status === 'correct' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            {status === 'correct' ? 'ถูกต้อง!' : `แนวคำตอบที่ถูกต้องคือ: ${item.sampleAnswer}`}
          </p>
          <p className="text-[#515154]">{item.explanation}</p>
        </div>
      )}
    </div>
  );
}

/* 3. จับคู่คำตอบที่ถูกต้องและลากวาง (รองรับทั้ง Drag & Drop และแตะเลือกบนมือถือ) */
export function MatchingExercise({
  item,
  attemptKey,
  onResult,
}: { item: MatchingExerciseData } & CommonExerciseProps) {
  const leftOrder = useMemo(() => shuffleArray(item.pairs), [item.id, attemptKey]);
  const rightOrder = useMemo(() => shuffleDifferent(item.pairs), [item.id, attemptKey]);

  // matches maps leftPairId -> rightPairId
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [draggingRightId, setDraggingRightId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const usedRightIds = new Set(Object.values(matches));
  const allMatched = Object.keys(matches).length === item.pairs.length;

  const assignPair = (leftId: string, rightId: string) => {
    if (checked) return;
    playSoftTap();
    setMatches((prev) => {
      const next = { ...prev };
      // remove rightId if previously assigned elsewhere
      Object.keys(next).forEach((k) => {
        if (next[k] === rightId) delete next[k];
      });
      next[leftId] = rightId;
      return next;
    });
    setSelectedLeft(null);
  };

  const unassignLeft = (leftId: string) => {
    if (checked) return;
    playSoftTap();
    setMatches((prev) => {
      const next = { ...prev };
      delete next[leftId];
      return next;
    });
  };

  const handleCheck = () => {
    if (!allMatched || checked) return;
    setChecked(true);
    const isAllCorrect = item.pairs.every((p) => matches[p.id] === p.id);
    onResult(isAllCorrect);
  };

  const handleReset = () => {
    setMatches({});
    setSelectedLeft(null);
    setChecked(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#2E6B62]">จับคู่และลากวาง</p>
          <h4 className="font-display text-lg md:text-xl font-semibold text-[#1D1D1F] leading-snug">
            {item.prompt}
          </h4>
          <p className="text-xs text-[#6E6E73]">
            ลากคำตอบทางขวาไปวางในช่องซ้าย หรือแตะเลือกข้อซ้ายแล้วแตะคำตอบทางขวา
          </p>
        </div>
        <SpeakButton id={`${item.id}-prompt`} text={item.prompt} label="ฟังโจทย์" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left targets */}
        <div className="space-y-2.5">
          {leftOrder.map((pair) => {
            const matchedRightId = matches[pair.id];
            const matchedRight = item.pairs.find((p) => p.id === matchedRightId);
            const isSelected = selectedLeft === pair.id;
            const isCorrect = checked && matchedRightId === pair.id;
            const isWrong = checked && matchedRightId !== pair.id;

            return (
              <div
                key={`l-${pair.id}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggingRightId) {
                    assignPair(pair.id, draggingRightId);
                    setDraggingRightId(null);
                  }
                }}
                onClick={() => {
                  if (checked) return;
                  if (matchedRight) {
                    unassignLeft(pair.id);
                  } else {
                    playSoftTap();
                    setSelectedLeft(isSelected ? null : pair.id);
                  }
                }}
                className={`rounded-2xl border p-3.5 transition-all cursor-pointer ${
                  isCorrect
                    ? 'bg-[#EFF7F3] border-[#0F7B52]/30'
                    : isWrong
                      ? 'bg-[#FDF2F2] border-[#C43E3E]/30'
                      : isSelected
                        ? 'bg-[#EEF5FA] border-[#0071E3]'
                        : 'bg-[#F5F5F7] border-transparent hover:border-black/[0.1]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#1D1D1F]">{pair.left}</span>
                  <SpeakButton id={`${item.id}-l-${pair.id}`} text={pair.left} size="xs" variant="quiet" />
                </div>
                <div className="mt-2 min-h-[38px] rounded-xl bg-white px-3 py-2 text-xs sm:text-sm flex items-center justify-between gap-2">
                  {matchedRight ? (
                    <>
                      <span className={isCorrect ? 'text-[#0F7B52]' : isWrong ? 'text-[#C43E3E]' : 'text-[#0071E3] font-medium'}>
                        {matchedRight.right}
                      </span>
                      {!checked && <span className="text-[11px] text-[#86868B] shrink-0">แตะเพื่อยกเลิก</span>}
                    </>
                  ) : (
                    <span className="text-[#86868B]">
                      {isSelected ? 'เลือกคำตอบทางขวาเลย...' : 'วางหรือเลือกคำตอบที่นี่'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right draggable options */}
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-[#6E6E73] px-1">ตัวเลือกคำตอบ (สลับลำดับแล้ว)</p>
          {rightOrder.map((pair) => {
            const isUsed = usedRightIds.has(pair.id);
            return (
              <div
                key={`r-${pair.id}`}
                draggable={!isUsed && !checked}
                onDragStart={() => setDraggingRightId(pair.id)}
                onDragEnd={() => setDraggingRightId(null)}
                onClick={() => {
                  if (checked || isUsed) return;
                  const target =
                    selectedLeft ??
                    leftOrder.find((lp) => !matches[lp.id])?.id ??
                    null;
                  if (target) assignPair(target, pair.id);
                }}
                className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 transition-all ${
                  isUsed
                    ? 'bg-[#F5F5F7]/50 border-transparent text-[#A1A1A6] opacity-55'
                    : 'bg-white border-black/[0.08] text-[#1D1D1F] hover:border-[#0071E3]/50 shadow-[0_2px_8px_rgba(0,0,0,0.03)] cursor-grab active:cursor-grabbing'
                }`}
              >
                <GripVertical className="w-4 h-4 text-[#A1A1A6] shrink-0" />
                <span className="flex-1 text-sm leading-snug">{pair.right}</span>
                <SpeakButton id={`${item.id}-r-${pair.id}`} text={pair.right} size="xs" variant="quiet" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {!checked ? (
          <>
            <button
              type="button"
              onClick={handleCheck}
              disabled={!allMatched}
              className="h-11 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] disabled:opacity-40 transition-all cursor-pointer active:scale-95"
            >
              ตรวจการจับคู่
            </button>
            {Object.keys(matches).length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="h-11 px-4 rounded-full text-sm font-medium text-[#515154] hover:bg-black/[0.05] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                เริ่มจับคู่ใหม่
              </button>
            )}
          </>
        ) : (
          <div className="w-full animate-gentle-fade rounded-2xl p-4 text-sm leading-relaxed bg-[#F5F5F7]">
            <p className="font-semibold mb-1 text-[#1D1D1F]">
              {item.pairs.every((p) => matches[p.id] === p.id)
                ? 'จับคู่ถูกต้องทั้งหมด ยอดเยี่ยมมาก!'
                : 'มีบางคู่ที่ยังไม่ตรงนะ ดูเฉลยที่ถูกต้องได้เลย:'}
            </p>
            <p className="text-[#515154]">{item.explanation}</p>
            {!item.pairs.every((p) => matches[p.id] === p.id) && (
              <ul className="mt-2.5 space-y-1 text-xs text-[#1D1D1F]">
                {item.pairs.map((p) => (
                  <li key={p.id}>• {p.left} → {p.right}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* 4. โจทย์ให้เรียงลำดับ (Drag & Drop + ปุ่มเลื่อนขึ้น/ลง) */
export function OrderingExercise({
  item,
  attemptKey,
  onResult,
}: { item: OrderingExerciseData } & CommonExerciseProps) {
  const [list, setList] = useState<string[]>(() => shuffleDifferent(item.items));
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const move = (from: number, to: number) => {
    if (checked || to < 0 || to >= list.length) return;
    playSoftTap();
    setList((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const handleCheck = () => {
    if (checked) return;
    setChecked(true);
    const isAllCorrect = list.every((val, idx) => val === item.items[idx]);
    onResult(isAllCorrect);
  };

  const allCorrect = checked && list.every((val, idx) => val === item.items[idx]);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#9A6B25]">เรียงลำดับเหตุการณ์ / ขั้นตอน</p>
          <h4 className="font-display text-lg md:text-xl font-semibold text-[#1D1D1F] leading-snug">
            {item.prompt}
          </h4>
          <p className="text-xs text-[#6E6E73]">ลากวางหรือกดปุ่มลูกศรขึ้น–ลงเพื่อจัดลำดับให้ถูกต้อง</p>
        </div>
        <SpeakButton id={`${item.id}-prompt`} text={item.prompt} label="ฟังโจทย์" />
      </div>

      <div className="space-y-2.5">
        {list.map((text, idx) => {
          const isSlotCorrect = checked && text === item.items[idx];
          const isSlotWrong = checked && text !== item.items[idx];
          return (
            <div
              key={`${item.id}-${text}`}
              draggable={!checked}
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null && dragIdx !== idx) {
                  move(dragIdx, idx);
                }
                setDragIdx(null);
              }}
              className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-all ${
                isSlotCorrect
                  ? 'bg-[#EFF7F3] border-[#0F7B52]/30'
                  : isSlotWrong
                    ? 'bg-[#FDF2F2] border-[#C43E3E]/30'
                    : 'bg-[#F5F5F7] border-transparent hover:border-black/[0.08] cursor-grab active:cursor-grabbing'
              }`}
            >
              <GripVertical className="w-4 h-4 text-[#A1A1A6] shrink-0 hidden sm:block" />
              <span className="w-7 h-7 rounded-full bg-white text-[#1D1D1F] text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums shadow-xs">
                {idx + 1}
              </span>
              <span className="flex-1 text-sm sm:text-[15px] text-[#1D1D1F] leading-snug">{text}</span>
              <SpeakButton id={`${item.id}-ord-${idx}`} text={text} size="xs" variant="quiet" />
              {!checked && (
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="เลื่อนขึ้น"
                    disabled={idx === 0}
                    onClick={() => move(idx, idx - 1)}
                    className="w-8 h-8 rounded-full bg-white text-[#1D1D1F] flex items-center justify-center disabled:opacity-30 hover:bg-[#0071E3] hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="เลื่อนลง"
                    disabled={idx === list.length - 1}
                    onClick={() => move(idx, idx + 1)}
                    className="w-8 h-8 rounded-full bg-white text-[#1D1D1F] flex items-center justify-center disabled:opacity-30 hover:bg-[#0071E3] hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!checked ? (
        <button
          type="button"
          onClick={handleCheck}
          className="h-11 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] transition-all cursor-pointer active:scale-95"
        >
          ตรวจลำดับ
        </button>
      ) : (
        <div
          className={`animate-gentle-fade rounded-2xl p-4 text-sm leading-relaxed ${
            allCorrect ? 'bg-[#EFF7F3]' : 'bg-[#FDF2F2]'
          }`}
        >
          <p className={`font-semibold mb-1 ${allCorrect ? 'text-[#0F7B52]' : 'text-[#C43E3E]'}`}>
            {allCorrect ? 'เรียงลำดับถูกต้องเป๊ะ!' : 'ลำดับยังไม่ตรง ลองดูลำดับที่ถูกต้องนะ'}
          </p>
          <p className="text-[#515154] mb-2">{item.explanation}</p>
          {!allCorrect && (
            <ol className="list-decimal list-inside space-y-1 text-xs text-[#1D1D1F]">
              {item.items.map((correctText) => (
                <li key={correctText}>{correctText}</li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}

/* 5. การจัดกลุ่มคำตอบ (Drag & Drop + แตะเลือกหมวด) */
export function GroupingExercise({
  item,
  attemptKey,
  onResult,
}: { item: GroupingExerciseData } & CommonExerciseProps) {
  const shuffledItems = useMemo(() => shuffleArray(item.items), [item.id, attemptKey]);
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const unplaced = shuffledItems.filter((it) => !placements[it.id]);
  const allPlaced = unplaced.length === 0;

  const placeItem = (itemId: string, groupId: string) => {
    if (checked) return;
    playSoftTap();
    setPlacements((prev) => ({ ...prev, [itemId]: groupId }));
    setActiveItemId(null);
  };

  const removeItem = (itemId: string) => {
    if (checked) return;
    playSoftTap();
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const handleCheck = () => {
    if (!allPlaced || checked) return;
    setChecked(true);
    const ok = item.items.every((it) => placements[it.id] === it.groupId);
    onResult(ok);
  };

  const allCorrect = checked && item.items.every((it) => placements[it.id] === it.groupId);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#2E6B62]">จัดกลุ่มคำตอบ</p>
          <h4 className="font-display text-lg md:text-xl font-semibold text-[#1D1D1F] leading-snug">
            {item.prompt}
          </h4>
          <p className="text-xs text-[#6E6E73]">ลากรายการไปวางในกลุ่มที่ถูกต้อง หรือแตะรายการแล้วแตะกลุ่ม</p>
        </div>
        <SpeakButton id={`${item.id}-prompt`} text={item.prompt} label="ฟังโจทย์" />
      </div>

      {/* Item pool */}
      {unplaced.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {unplaced.map((it) => {
            const isPicked = activeItemId === it.id;
            return (
              <div
                key={it.id}
                draggable={!checked}
                onDragStart={() => setDraggingId(it.id)}
                onDragEnd={() => setDraggingId(null)}
                onClick={() => {
                  playSoftTap();
                  setActiveItemId(isPicked ? null : it.id);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-all cursor-grab active:cursor-grabbing ${
                  isPicked
                    ? 'bg-[#0071E3] text-white border-[#0071E3] shadow-sm'
                    : 'bg-white text-[#1D1D1F] border-black/[0.1] hover:border-[#0071E3]/50'
                }`}
              >
                <span>{it.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Group buckets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {item.groups.map((grp) => {
          const members = shuffledItems.filter((it) => placements[it.id] === grp.id);
          return (
            <div
              key={grp.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggingId) {
                  placeItem(draggingId, grp.id);
                  setDraggingId(null);
                }
              }}
              onClick={() => {
                if (activeItemId && !checked) {
                  placeItem(activeItemId, grp.id);
                }
              }}
              className={`min-h-[120px] rounded-2xl border p-4 transition-all ${
                activeItemId
                  ? 'bg-[#EEF5FA]/60 border-[#0071E3]/40 cursor-pointer'
                  : 'bg-[#F5F5F7] border-transparent'
              }`}
            >
              <p className="font-display text-sm font-semibold text-[#1D1D1F] mb-3">{grp.title}</p>
              <div className="flex flex-wrap gap-2">
                {members.length === 0 ? (
                  <p className="text-xs text-[#86868B]">วางรายการในกลุ่มนี้...</p>
                ) : (
                  members.map((m) => {
                    const isRight = checked && m.groupId === grp.id;
                    const isWrong = checked && m.groupId !== grp.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeItem(m.id);
                        }}
                        disabled={checked}
                        className={`rounded-xl px-3 py-1.5 text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer disabled:cursor-default ${
                          isRight
                            ? 'bg-[#EFF7F3] text-[#0F7B52] border border-[#0F7B52]/30'
                            : isWrong
                              ? 'bg-[#FDF2F2] text-[#C43E3E] border border-[#C43E3E]/30'
                              : 'bg-white text-[#1D1D1F] shadow-xs hover:bg-[#ECECF0]'
                        }`}
                      >
                        <span>{m.label}</span>
                        {isRight && <CheckCircle2 className="w-3.5 h-3.5" />}
                        {isWrong && <XCircle className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {!checked ? (
        <button
          type="button"
          onClick={handleCheck}
          disabled={!allPlaced}
          className="h-11 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] disabled:opacity-40 transition-all cursor-pointer active:scale-95"
        >
          ตรวจการจัดกลุ่ม
        </button>
      ) : (
        <div
          className={`animate-gentle-fade rounded-2xl p-4 text-sm leading-relaxed ${
            allCorrect ? 'bg-[#EFF7F3]' : 'bg-[#FDF2F2]'
          }`}
        >
          <p className={`font-semibold mb-1 ${allCorrect ? 'text-[#0F7B52]' : 'text-[#C43E3E]'}`}>
            {allCorrect ? 'จัดกลุ่มถูกต้องครบทุกข้อ!' : 'มีบางรายการอยู่ผิดกลุ่มนะ'}
          </p>
          <p className="text-[#515154]">{item.explanation}</p>
        </div>
      )}
    </div>
  );
}

/* 6. เติมคำในช่องว่าง (สุ่มคลังคำเสมอ) */
export function FillBlankExercise({
  item,
  attemptKey,
  onResult,
}: { item: FillBlankExerciseData } & CommonExerciseProps) {
  const bank = useMemo(
    () => shuffleArray([item.correctAnswer, ...item.distractors]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item.id, attemptKey]
  );

  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    if (!picked || checked) return;
    setChecked(true);
    onResult(picked === item.correctAnswer);
  };

  const isCorrect = checked && picked === item.correctAnswer;

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#0071E3]">เติมคำในช่องว่าง</p>
          <h4 className="font-display text-lg md:text-xl font-semibold text-[#1D1D1F] leading-snug">
            {item.prompt}
          </h4>
        </div>
        <SpeakButton
          id={`${item.id}-prompt`}
          text={`${item.sentenceBefore} จุด จุด จุด ${item.sentenceAfter}`}
          label="ฟังประโยค"
        />
      </div>

      <div className="rounded-2xl bg-[#F5F5F7] p-5 text-[16px] md:text-[17px] leading-loose text-[#1D1D1F]">
        <span>{item.sentenceBefore} </span>
        <span
          className={`inline-flex items-center justify-center min-w-[110px] px-3 py-0.5 mx-1 rounded-xl border-b-2 font-semibold transition-all ${
            checked
              ? isCorrect
                ? 'bg-[#EFF7F3] text-[#0F7B52] border-[#0F7B52]'
                : 'bg-[#FDF2F2] text-[#C43E3E] border-[#C43E3E]'
              : picked
                ? 'bg-white text-[#0071E3] border-[#0071E3]'
                : 'bg-white/70 text-[#86868B] border-black/20'
          }`}
        >
          {picked || 'เลือกคำตอบ'}
        </span>
        <span> {item.sentenceAfter}</span>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {bank.map((word) => {
          const active = picked === word;
          return (
            <button
              key={word}
              type="button"
              disabled={checked}
              onClick={() => {
                playSoftTap();
                setPicked(word);
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${
                active
                  ? 'bg-[#0071E3] text-white border-[#0071E3] shadow-sm'
                  : 'bg-white text-[#1D1D1F] border-black/[0.1] hover:border-[#0071E3]/50'
              }`}
            >
              <span>{word}</span>
              <SpeakButton id={`${item.id}-wb-${word}`} text={word} size="xs" variant="quiet" />
            </button>
          );
        })}
      </div>

      {!checked ? (
        <button
          type="button"
          onClick={handleCheck}
          disabled={!picked}
          className="h-11 px-6 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] disabled:opacity-40 transition-all cursor-pointer active:scale-95"
        >
          ตรวจคำตอบ
        </button>
      ) : (
        <div
          className={`animate-gentle-fade rounded-2xl p-4 text-sm leading-relaxed ${
            isCorrect ? 'bg-[#EFF7F3]' : 'bg-[#FDF2F2]'
          }`}
        >
          <p className={`font-semibold mb-1 ${isCorrect ? 'text-[#0F7B52]' : 'text-[#C43E3E]'}`}>
            {isCorrect ? 'ถูกต้อง! เติมคำได้แม่นยำมาก' : `คำที่ถูกต้องคือ “${item.correctAnswer}”`}
          </p>
          <p className="text-[#515154]">{item.explanation}</p>
        </div>
      )}
    </div>
  );
}
