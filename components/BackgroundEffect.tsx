import React from 'react';

interface BackgroundEffectProps {
  mode: 'reality' | 'dating';
  isTransitioning?: boolean;
}

export const BackgroundEffect: React.FC<BackgroundEffectProps> = ({ mode, isTransitioning = false }) => {
  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 transition-opacity duration-500 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      {/* Base overlay to ensure deep black base */}
      <div className="absolute inset-0 bg-black"></div>

      {mode === 'reality' ? (
        // Reality Mode: Swirling Mist / Grainy Atmosphere
        <div className="absolute inset-0 animate-fade-in duration-1000">
          <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] opacity-40 mix-blend-screen overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(34,197,94,0.08)_0%,_transparent_70%)] animate-mist-slow"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,_rgba(100,100,100,0.05)_0%,_transparent_60%)] animate-mist-reverse-slow"></div>
            {/* Grain/Noise texture overlay */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150"></div>
          </div>
          {/* Drifting "fog" patches */}
          <div className="absolute top-1/4 left-0 w-full h-1/2 bg-gradient-to-r from-transparent via-green-900/5 to-transparent blur-[120px] animate-drift"></div>
        </div>
      ) : (
        // Dating Mode: Gentle Pulsing Lights / Bokeh
        <div className="absolute inset-0 animate-fade-in duration-1000">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-[100px] animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] animate-pulse-slow-delay"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-900/5 rounded-full blur-[150px] animate-breathe"></div>
          
          {/* Small floating specs */}
          <div className="absolute inset-0">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white/10 rounded-full blur-[1px] animate-float"
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${20 + Math.random() * 60}%`,
                  animationDelay: `${i * 2}s`,
                  animationDuration: `${15 + Math.random() * 10}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes mist-slow {
          0% { transform: translate(0, 0) scale(1) rotate(0deg); }
          50% { transform: translate(-2%, 2%) scale(1.1) rotate(2deg); }
          100% { transform: translate(0, 0) scale(1) rotate(0deg); }
        }
        @keyframes mist-reverse-slow {
          0% { transform: translate(0, 0) scale(1.1) rotate(0deg); }
          50% { transform: translate(3%, -3%) scale(1) rotate(-3deg); }
          100% { transform: translate(0, 0) scale(1.1) rotate(0deg); }
        }
        @keyframes drift {
          0% { transform: translateX(-20%) skewX(0deg); opacity: 0.3; }
          50% { transform: translateX(20%) skewX(10deg); opacity: 0.6; }
          100% { transform: translateX(-20%) skewX(0deg); opacity: 0.3; }
        }
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.3); opacity: 0.7; }
        }
        @keyframes pulse-slow-delay {
          0%, 100% { transform: scale(1.2); opacity: 0.6; }
          50% { transform: scale(0.9); opacity: 0.3; }
        }
        @keyframes breathe {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.05); }
        }
        @keyframes float {
          0% { transform: translate(0, 0); opacity: 0; }
          20% { opacity: 0.5; }
          80% { opacity: 0.5; }
          100% { transform: translate(40px, -60px); opacity: 0; }
        }
        .animate-mist-slow { animation: mist-slow 20s ease-in-out infinite; }
        .animate-mist-reverse-slow { animation: mist-reverse-slow 25s ease-in-out infinite; }
        .animate-drift { animation: drift 30s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 12s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 15s ease-in-out infinite; }
        .animate-breathe { animation: breathe 8s ease-in-out infinite; }
      `}</style>
    </div>
  );
};