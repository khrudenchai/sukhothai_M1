import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { getActiveSpeechId, isSpeechSupported, subscribeSpeech, toggleSpeak } from '../utils/speech';
import { playSoftTap } from '../utils/audio';

interface SpeakButtonProps {
  id: string;
  text: string;
  label?: string;
  size?: 'xs' | 'sm' | 'md';
  variant?: 'quiet' | 'soft' | 'inline';
  className?: string;
}

export function SpeakButton({
  id,
  text,
  label,
  size = 'sm',
  variant = 'soft',
  className = '',
}: SpeakButtonProps) {
  const [activeId, setActiveId] = useState<string | null>(() => getActiveSpeechId());
  const supported = isSpeechSupported();

  useEffect(() => {
    return subscribeSpeech(setActiveId);
  }, []);

  if (!supported) return null;

  const isPlaying = activeId === id;

  const sizeStyles =
    size === 'xs'
      ? 'h-8 min-w-8 px-2 text-xs gap-1'
      : size === 'md'
        ? 'h-10 min-w-10 px-3.5 text-sm gap-2'
        : 'h-9 min-w-9 px-2.5 text-xs gap-1.5';

  const variantStyles = isPlaying
    ? 'bg-[#0071E3] text-white shadow-sm'
    : variant === 'quiet'
      ? 'bg-transparent text-[#515154] hover:bg-black/[0.05] hover:text-[#1D1D1F]'
      : variant === 'inline'
        ? 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
        : 'bg-white text-[#1D1D1F] border border-black/[0.08] hover:border-[#0071E3]/40 hover:text-[#0071E3]';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        playSoftTap();
        toggleSpeak(id, text);
      }}
      aria-label={isPlaying ? 'หยุดเสียงบรรยาย' : label || 'ฟังเสียงอ่าน'}
      title={isPlaying ? 'หยุดเสียงบรรยาย' : label || 'ฟังเสียงอ่าน'}
      className={`inline-flex items-center justify-center rounded-full font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${sizeStyles} ${variantStyles} ${className}`}
    >
      {isPlaying ? (
        <Square className="w-3.5 h-3.5 fill-current shrink-0" />
      ) : (
        <Volume2 className={size === 'xs' ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'} />
      )}
      {label && <span className="whitespace-nowrap">{isPlaying ? 'หยุดฟัง' : label}</span>}
    </button>
  );
}
