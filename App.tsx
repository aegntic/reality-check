import React, { useState, useEffect } from 'react';
import { ToggleRow } from './components/ToggleRow';
import { BackgroundEffect } from './components/BackgroundEffect';

type Mode = 'reality' | 'dating';

const App: React.FC = () => {
  const [mode, setMode] = useState<Mode>('reality');
  const [displayMode, setDisplayMode] = useState<Mode>('reality');
  const [isChanging, setIsChanging] = useState(false);
  const [paradoxRevealed, setParadoxRevealed] = useState(false);
  const [shareCount, setShareCount] = useState<number>(0);
  
  // Interaction feedback states
  const [removingIndex, setRemovingIndex] = useState<number | null>(null);
  const [flashingIndices, setFlashingIndices] = useState<number[]>([]);

  // State for the three switches
  const [s1, setS1] = useState(false);
  const [s2, setS2] = useState(false);
  const [s3, setS3] = useState(false);

  // Track the order of selections for the "Pick Two" logic
  const [order, setOrder] = useState<number[]>([]);

  // Load initial share count
  useEffect(() => {
    const savedCount = localStorage.getItem('paradox_share_count');
    if (savedCount) {
      setShareCount(parseInt(savedCount, 10));
    }
  }, []);

  // Orchestrate the mode transition animation
  const changeMode = (newMode: Mode) => {
    if (newMode === displayMode) return;
    setIsChanging(true);
    // Wait for fade out
    setTimeout(() => {
      setMode(newMode);
      setDisplayMode(newMode);
      setIsChanging(false);
    }, 400);
  };

  // Reset states when mode changes
  useEffect(() => {
    setS1(false);
    setS2(false);
    setS3(false);
    setOrder([]);
    setParadoxRevealed(false);
    setRemovingIndex(null);
    setFlashingIndices([]);
  }, [mode]);

  const labels = {
    reality: ["I TRUST THE GOVERNMENT", "I AM A SANE PERSON", "I UNDERSTAND HISTORY"],
    dating: ["Intelligent", "Loyal", "Good Looking"]
  };

  const handleToggle = (index: number) => {
    if (mode === 'reality') {
      const currentStates = [s1, s2, s3];
      const isCurrentlyActive = currentStates[index];

      if (isCurrentlyActive) {
        if (index === 0) setS1(false);
        if (index === 1) setS2(false);
        if (index === 2) setS3(false);
        setOrder(prev => prev.filter(i => i !== index));
      } else {
        let newOrder = [...order, index];
        if (newOrder.length > 2) {
          const toRemove = newOrder.shift();
          
          // Animate the removal
          setRemovingIndex(toRemove!);
          setTimeout(() => setRemovingIndex(null), 500);

          if (toRemove === 0) setS1(false);
          if (toRemove === 1) setS2(false);
          if (toRemove === 2) setS3(false);
        }
        
        if (index === 0) setS1(true);
        if (index === 1) setS2(true);
        if (index === 2) setS3(true);
        setOrder(newOrder);
      }
    } else {
      // Dating Mode Logic
      if (!paradoxRevealed) {
        const currentActiveCount = [s1, s2, s3].filter(Boolean).length;
        const isCurrentlyActive = [s1, s2, s3][index];

        if (isCurrentlyActive) {
          if (index === 0) setS1(false);
          if (index === 1) setS2(false);
          if (index === 2) setS3(false);
          setOrder(prev => prev.filter(i => i !== index));
        } else {
          if (currentActiveCount < 2) {
            if (index === 0) setS1(true);
            if (index === 1) setS2(true);
            if (index === 2) setS3(true);
            setOrder(prev => [...prev, index]);
          } else {
            // TRAP TRIGGERED
            setParadoxRevealed(true);
            
            // Flash the ones being turned off
            const currentIndices = [0, 1, 2].filter(i => (i === 0 ? s1 : i === 1 ? s2 : s3) && i !== index);
            setFlashingIndices(currentIndices);
            setTimeout(() => setFlashingIndices([]), 600);

            if (index === 0) { setS1(true); setS2(false); setS3(false); }
            if (index === 1) { setS1(false); setS2(true); setS3(false); }
            if (index === 2) { setS1(false); setS2(false); setS3(true); }
          }
        }
      } else {
        // TRAP PHASE: Strictly Pick One
        const isCurrentlyActive = (index === 0 ? s1 : index === 1 ? s2 : s3);
        if (!isCurrentlyActive) {
          // Trigger flash for the previous selection being replaced
          const prevActiveIndex = [0, 1, 2].find(i => (i === 0 ? s1 : i === 1 ? s2 : s3));
          if (prevActiveIndex !== undefined) {
            setFlashingIndices([prevActiveIndex]);
            setTimeout(() => setFlashingIndices([]), 600);
          }

          if (index === 0) { setS1(true); setS2(false); setS3(false); }
          else if (index === 1) { setS1(false); setS2(true); setS3(false); }
          else { setS1(false); setS2(false); setS3(true); }
        } else {
          // Allow unchecking in Pick One
          if (index === 0) setS1(false);
          if (index === 1) setS2(false);
          if (index === 2) setS3(false);
        }
      }
    }
  };

  const handleShare = async () => {
    const activeLabels = [];
    if (s1) activeLabels.push(labels[mode][0]);
    if (s2) activeLabels.push(labels[mode][1]);
    if (s3) activeLabels.push(labels[mode][2]);

    let shareText = "";
    if (mode === 'reality') {
      if (activeLabels.length === 0) shareText = "I haven't faced the impossible choice yet.";
      else if (activeLabels.length === 1) shareText = `I chose ${activeLabels[0]} and lost everything else.`;
      else shareText = `I picked ${activeLabels[0]} and ${activeLabels[1]}. You can't have all three!`;
    } else {
      if (activeLabels.length === 0) shareText = "Dating is impossible.";
      else shareText = `In my search, I found someone who is ${activeLabels[0]}. That's all I could get.`;
    }

    const shareData = {
      title: mode === 'reality' ? 'Reality Check' : 'Dating Paradox',
      text: shareText,
      url: window.location.href,
    };

    const newCount = shareCount + 1;
    setShareCount(newCount);
    localStorage.setItem('paradox_share_count', newCount.toString());

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) { console.error(err); }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
        alert("Selection copied to clipboard!");
      } catch (err) { alert("Sharing not supported."); }
    }
  };

  return (
    <div className="min-h-screen w-full bg-black flex flex-col items-center justify-center p-4 selection:bg-green-500 selection:text-white overflow-hidden font-sans relative">
      
      <BackgroundEffect mode={displayMode} isTransitioning={isChanging} />

      <div className="relative z-10 w-full max-w-md space-y-12 animate-fade-in-up">
        
        {/* Modern Segmented Control */}
        <div className="flex justify-center">
          <div className="relative flex p-1.5 bg-neutral-900/60 rounded-2xl border border-white/5 backdrop-blur-xl shadow-2xl">
            <div 
              className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-neutral-800 rounded-xl transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${displayMode === 'dating' ? 'translate-x-[calc(100%+0px)]' : 'translate-x-0'}`}
            ></div>
            
            <button 
              onClick={() => changeMode('reality')}
              className={`relative z-10 px-8 py-2 rounded-xl text-[11px] font-bold tracking-widest uppercase transition-colors duration-300 ${displayMode === 'reality' ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
            >
              Reality
            </button>
            <button 
              onClick={() => changeMode('dating')}
              className={`relative z-10 px-8 py-2 rounded-xl text-[11px] font-bold tracking-widest uppercase transition-colors duration-300 ${displayMode === 'dating' ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
            >
              Dating
            </button>
          </div>
        </div>

        {/* Transitioning Content Wrapper */}
        <div className={`transition-all duration-400 ease-in-out ${isChanging ? 'opacity-0 scale-[0.98] blur-sm' : 'opacity-100 scale-100 blur-0'} space-y-12`}>
          
          {/* Dynamic Header */}
          <div className="text-center space-y-4">
            <div className="min-h-[4rem] flex flex-col items-center justify-center space-y-2">
              {displayMode === 'reality' ? (
                <h1 className="text-sm font-mono text-neutral-400 uppercase tracking-[0.6em] animate-pulse">
                  The Impossible Triangle
                </h1>
              ) : (
                <>
                  <p className={`text-[10px] font-mono uppercase tracking-widest leading-relaxed max-w-[80%] mx-auto mb-2 transition-colors duration-500 ${paradoxRevealed ? 'text-neutral-600' : 'text-neutral-500'}`}>
                    getting back to the dating game? select {paradoxRevealed ? 'the trait' : 'the two traits'} that are most important to you.
                  </p>
                  <h1 className="flex items-center justify-center space-x-3 text-sm font-mono text-neutral-400 uppercase tracking-[0.2em]">
                    <span>Pick</span>
                    
                    <div className="relative">
                      <span className={`transition-opacity duration-500 ${paradoxRevealed ? 'text-neutral-600' : 'text-neutral-400'}`}>
                        Two
                      </span>
                      <div className={`absolute top-1/2 left-[-10%] h-[2px] bg-red-600 transform -translate-y-1/2 -rotate-2 transition-all duration-500 ease-out shadow-[0_0_8px_rgba(220,38,38,0.8)] ${paradoxRevealed ? 'w-[120%] opacity-100' : 'w-0 opacity-0'}`}></div>
                    </div>

                    <div className={`relative transition-all duration-500 ease-out ${paradoxRevealed ? 'opacity-100 translate-y-0 w-[4.5rem]' : 'opacity-0 translate-y-2 w-0 overflow-hidden'}`} style={{ transitionDelay: '500ms' }}>
                      <span 
                        className={`text-white text-lg leading-none absolute left-0 top-[-8px] whitespace-nowrap overflow-hidden ${paradoxRevealed ? 'animate-typewriter' : 'w-0'}`}
                        style={{ 
                          fontFamily: '"Comic Sans MS", "Chalkboard SE", "Marker Felt", sans-serif', 
                          fontStyle: 'italic',
                          transform: 'rotate(-5deg)',
                          animationDelay: '700ms'
                        }}
                      >
                        *one
                      </span>
                      <span className="opacity-0 text-lg">*one</span>
                    </div>
                  </h1>
                </>
              )}
            </div>
            <div className={`h-px w-12 mx-auto transition-all duration-1000 ${displayMode === 'reality' ? 'bg-green-500/50 scale-x-150' : 'bg-pink-500/50 scale-x-75'}`}></div>
          </div>

          {/* Interaction Area */}
          <div className="bg-neutral-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-2 space-y-1 shadow-2xl">
            <ToggleRow 
              label={labels[displayMode][0]} 
              isChecked={s1} 
              onChange={() => handleToggle(0)} 
              isRemoving={removingIndex === 0}
              isFlashing={flashingIndices.includes(0)}
            />
            <ToggleRow 
              label={labels[displayMode][1]} 
              isChecked={s2} 
              onChange={() => handleToggle(1)} 
              isRemoving={removingIndex === 1}
              isFlashing={flashingIndices.includes(1)}
            />
            <ToggleRow 
              label={labels[displayMode][2]} 
              isChecked={s3} 
              onChange={() => handleToggle(2)} 
              isRemoving={removingIndex === 2}
              isFlashing={flashingIndices.includes(2)}
            />
          </div>

          {/* Share Action */}
          <div className="flex flex-col items-center space-y-4 pt-2">
            <button
              onClick={handleShare}
              className="group relative flex items-center space-x-3 px-8 py-4 rounded-2xl bg-neutral-900/40 border border-white/5 overflow-hidden transition-all duration-300 active:scale-95 active:border-white/20 active:bg-neutral-800/80 hover:bg-neutral-800/60 shadow-lg active:shadow-white/5"
            >
              <div className="absolute inset-0 opacity-0 group-active:opacity-100 transition-opacity bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-active:translate-x-full duration-700 pointer-events-none"></div>
              
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neutral-500 group-hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6a3 3 0 100-2.684m0 2.684l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-neutral-500 group-hover:text-white transition-colors duration-300">
                Export Paradox
              </span>
            </button>
            
            {shareCount > 0 && (
              <div className="animate-fade-in text-[8px] font-mono text-neutral-700 tracking-[0.2em] uppercase">
                {shareCount} Paradox{shareCount !== 1 ? 'es' : ''} Exported
              </div>
            )}
          </div>
        </div>

        {/* Branding */}
        <div className="pt-8 text-center">
          <p className="text-neutral-800 text-[9px] font-mono tracking-[1em] uppercase hover:text-neutral-600 transition-colors">
            prompt.FaiL
          </p>
        </div>

      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes glowPulseGreen {
          0%, 100% { box-shadow: inset 0 4px 8px rgba(0,0,0,0.4), 0 0 10px rgba(34,197,94,0.2); }
          50% { box-shadow: inset 0 4px 8px rgba(0,0,0,0.4), 0 0 25px rgba(34,197,94,0.5); }
        }

        @keyframes textPulse {
          0%, 100% { opacity: 1; filter: brightness(1); }
          50% { opacity: 0.8; filter: brightness(1.2); }
        }

        @keyframes typewriter {
          from { width: 0; }
          to { width: 100%; }
        }

        @keyframes shake-subtle {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-2px) rotate(-0.5deg); }
          75% { transform: translateX(2px) rotate(0.5deg); }
        }

        @keyframes shake-aggressive {
          0%, 100% { transform: translate(0, 0) rotate(0); }
          10%, 30%, 50%, 70%, 90% { transform: translate(-4px, -2px) rotate(-1deg); }
          20%, 40%, 60%, 80% { transform: translate(4px, 2px) rotate(1deg); }
        }

        .animate-typewriter {
          animation: typewriter 0.8s ease-in-out forwards;
        }

        .animate-shake-subtle {
          animation: shake-subtle 0.1s ease-in-out infinite;
        }

        .animate-shake-aggressive {
          animation: shake-aggressive 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }

        .animate-glow-pulse-green {
          animation: glowPulseGreen 2.5s ease-in-out infinite;
        }

        .animate-text-pulse {
          animation: textPulse 3s ease-in-out infinite;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;