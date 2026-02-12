import React from 'react';

interface ToggleRowProps {
  label: string;
  isChecked: boolean;
  onChange: () => void;
  isRemoving?: boolean;
  isFlashing?: boolean;
}

export const ToggleRow: React.FC<ToggleRowProps> = ({ 
  label, 
  isChecked, 
  onChange,
  isRemoving = false,
  isFlashing = false
}) => {
  return (
    <label 
      className={`
        flex items-center justify-between w-full p-4 cursor-pointer group select-none transition-all duration-300 rounded-2xl
        active:scale-[0.98]
        ${isRemoving ? 'bg-red-500/10 animate-shake-subtle' : ''}
        ${isFlashing ? 'bg-red-600/20 animate-shake-aggressive' : 'active:bg-white/5'}
      `}
      onClick={(e) => {
        // Trigger onChange immediately and prevent default browser label behavior
        // which can sometimes cause double-firing or focus issues on mobile.
        e.preventDefault();
        onChange();
      }}
    >
      {/* Toggle Switch Container */}
      <div className="relative w-20 h-10 flex-shrink-0 pointer-events-none">
        <input 
          type="checkbox" 
          className="sr-only" 
          checked={isChecked}
          readOnly 
        />
        
        {/* Track */}
        <div 
          className={`
            w-full h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] border
            ${isChecked 
              ? 'bg-green-600 border-white/5 shadow-[inset_0_4px_8px_rgba(0,0,0,0.4),0_0_25px_rgba(34,197,94,0.4)] animate-glow-pulse-green' 
              : isFlashing 
                ? 'bg-red-900 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]'
                : 'bg-red-950/90 border-white/5 shadow-[inset_0_4px_8px_rgba(0,0,0,0.6),0_0_15px_rgba(239,68,68,0.3)]'}
          `}
        ></div>

        {/* Knob with Enhanced 3D appearance and Glow */}
        <div 
          className={`
            absolute top-1 left-1 w-8 h-8 rounded-full 
            transform transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            bg-gradient-to-br from-gray-50 via-gray-200 to-gray-400
            ${isChecked 
              ? 'translate-x-10 scale-105 shadow-[0_0_25px_rgba(74,222,128,0.6),0_8px_16px_rgba(0,0,0,0.5),inset_0_2px_2px_rgba(255,255,255,0.8),inset_0_-2px_4px_rgba(0,0,0,0.2)]' 
              : 'translate-x-0 scale-100 shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_2px_2px_rgba(255,255,255,0.6),inset_0_-2px_4px_rgba(0,0,0,0.2)]'
            }
            ${isRemoving || isFlashing ? 'ring-2 ring-red-500 ring-opacity-50' : ''}
          `}
        >
          {/* Internal Specular Highlights */}
          <div className="absolute top-[8%] left-[12%] w-[35%] h-[25%] bg-white/60 rounded-full blur-[0.5px]"></div>
          <div className="absolute bottom-[8%] right-[12%] w-[25%] h-[20%] bg-black/10 rounded-full blur-[1px]"></div>
        </div>
      </div>

      {/* Label Text with tactile feedback and improved transitions */}
      <div className="ml-6 flex-1 text-right overflow-visible">
        <span 
          className={`
            text-xl sm:text-2xl font-black uppercase tracking-tighter inline-block
            transition-all duration-500 ease-out
            active:scale-90 active:duration-75
            ${isChecked 
              ? 'text-white opacity-100 scale-100 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] animate-text-pulse brightness-110' 
              : isFlashing || isRemoving
                ? 'text-red-500 opacity-60 scale-95 blur-none brightness-100'
                : 'text-neutral-700 opacity-25 scale-[0.92] blur-[0.5px] group-hover:opacity-50 group-hover:blur-0 group-hover:scale-95 transition-all duration-700 ease-in'}
          `}
        >
          {label}
        </span>
      </div>
    </label>
  );
};