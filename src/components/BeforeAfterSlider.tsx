import { useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
  initialPosition?: number;
  aspectClassName?: string;
  afterLabelRightClass?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  title,
  initialPosition = 50,
  aspectClassName = 'aspect-[4/3]',
  afterLabelRightClass = 'right-3',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);

  const showBeforeBadge = position > 16;
  const showAfterBadge = position < 84;

  return (
    <div
      className={`relative w-full ${aspectClassName} overflow-hidden bg-[#E3EAE0] select-none`}
    >
      {/* APRÈS (base layer — right side revealed as slider moves left) */}
      <ResilientImage
        src={afterSrc}
        alt={afterAlt}
        fallbackTitle={title}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* AVANT (top clipped layer — left side visible up to slider position) */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <ResilientImage
          src={beforeSrc}
          alt={beforeAlt}
          fallbackTitle={`Avant — ${title}`}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Labels */}
      <span
        className={`pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide rounded-md bg-[#182C22]/85 text-[#F9FAF7] transition-opacity duration-150 ${
          showBeforeBadge ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Avant
      </span>
      <span
        className={`pointer-events-none absolute top-3 ${afterLabelRightClass} z-10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide rounded-md bg-[#2A6B4A]/92 text-white transition-opacity duration-150 ${
          showAfterBadge ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Après
      </span>

      {/* Divider line & circular grab handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(24,44,34,0.45)]"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-white border-2 border-[#2A6B4A] text-[#182C22] shadow-[0_4px_14px_rgba(24,44,34,0.28)]">
          <ChevronsLeftRight className="w-4 h-4 text-[#2A6B4A]" />
        </span>
      </div>

      {/* Native accessible range overlay for mouse, touch & keyboard dragging */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        aria-label={`Comparer avant et après : ${title}`}
        onChange={(e) => setPosition(Number(e.target.value))}
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize touch-pan-y m-0"
      />

      {/* Subtle bottom drag cue */}
      <span className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 text-[10px] font-medium rounded-md bg-[#182C22]/75 text-white/95 whitespace-nowrap">
        Glisser pour comparer
      </span>
    </div>
  );
}
