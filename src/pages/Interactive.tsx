import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CHAPLET_SEQUENCE } from '../data/chapletData';
import { ChevronRight, ChevronLeft, RotateCcw, Play, Pause, Settings2, Music, Volume2, Bell } from 'lucide-react';
import { playSoftBell } from '../utils/audio';
import { useTranslation } from 'react-i18next';
import useBoundStore from '../store/useBoundStore';

type Pace = 'slow' | 'normal' | 'group';

const PACE_MULTIPLIER = {
  slow: 1.5,
  normal: 1.0,
  group: 0.8
};

export default function Interactive() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const currentIndex = useBoundStore((state) => state.beadingIndex);
  const setCurrentIndex = useBoundStore((state) => state.setBeadingIndex);

  const [isTimingMode, setIsTimingMode] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [pace, setPace] = useState<Pace>('normal');
  const [useBell, setUseBell] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  
  // Background music state
  const [bgMusic, setBgMusic] = useState<string | null>(null);
  const [bgVolume, setBgVolume] = useState(0.2);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Audio Context for Bell
  const audioCtxRef = useRef<AudioContext | null>(null);

  const currentPrayer = CHAPLET_SEQUENCE[currentIndex];
  const isFinished = currentIndex === CHAPLET_SEQUENCE.length - 1;
  const isFirst = currentIndex === 0;

  // Init audio context on user interaction
  const initAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex < CHAPLET_SEQUENCE.length - 1) {
      setCurrentIndex(currentIndex + 1);
      
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      // Haptics if allowed
      if (typeof navigator !== 'undefined' && navigator.vibrate && !prefersReducedMotion) {
        const nextPrayerType = CHAPLET_SEQUENCE[currentIndex + 1].type;
        if (nextPrayerType === 'eternal_father') {
          navigator.vibrate([80, 30, 80]); // Heavier for large bead
        } else {
          navigator.vibrate(40); // Light tap
        }
      }
    }
  }, [currentIndex]);

  // Timing Mode Logic
  useEffect(() => {
    if (!isTimingMode) return;
    
    // Set initial duration when prayer changes or mode activates
    const duration = currentPrayer.baseDurationMs * PACE_MULTIPLIER[pace];
    setTimeRemaining(duration);
  }, [currentIndex, isTimingMode, pace, currentPrayer.baseDurationMs]);

  useEffect(() => {
    if (!isTimingMode || isPaused || isFinished) return;

    const tickMs = 100;
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= tickMs) {
          // Play bell when time is up
          if (useBell && currentIndex < CHAPLET_SEQUENCE.length - 1) {
             playSoftBell(audioCtxRef.current);
          }
          handleNext();
          return 0; // Will be reset by the other effect
        }
        return prev - tickMs;
      });
    }, tickMs);

    return () => clearInterval(interval);
  }, [isTimingMode, isPaused, isFinished, handleNext, useBell, currentIndex]);

  // Background Music Logic
  const handleMusicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (bgMusic) URL.revokeObjectURL(bgMusic);
      const url = URL.createObjectURL(file);
      setBgMusic(url);
    }
  };

  useEffect(() => {
    if (audioRef.current && bgMusic) {
      audioRef.current.volume = bgVolume;
      if (!isPaused && (isTimingMode || !isTimingMode)) {
        // Just play if we have it and not explicitly paused globally. 
        // We will tie BG music play state to overall pause state.
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [bgMusic, isPaused, bgVolume, isTimingMode]);

  useEffect(() => {
    // Cleanup generated Object URL
    return () => {
      if (bgMusic) URL.revokeObjectURL(bgMusic);
    };
  }, [bgMusic]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex, setCurrentIndex]);
  
  const handleReset = useCallback(() => {
    if (window.confirm(t('interactive.reset_confirm'))) {
      setCurrentIndex(0);
      setIsTimingMode(false);
      setIsPaused(false);
    }
  }, [setCurrentIndex, t]);

  const toggleTimingMode = () => {
    initAudioCtx();
    if (!isTimingMode) {
      setIsTimingMode(true);
      setIsPaused(false);
    } else {
      setIsPaused(!isPaused);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'Backspace') {
        e.preventDefault();
        handlePrev();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        handleReset();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, handleReset]);

  // Progress Ring Calculation
  const progressPercent = ((currentIndex) / (CHAPLET_SEQUENCE.length - 1)) * 100;
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  // Timing Ring Calculation
  const currentDurationMs = currentPrayer.baseDurationMs * PACE_MULTIPLIER[pace];
  const timingPercent = isTimingMode ? (timeRemaining / currentDurationMs) * 100 : 0;
  
  return (
    <div className="flex flex-col h-full inset-0 fixed bg-zinc-50 dark:bg-zinc-950 z-50 overflow-hidden">
      {/* Background Audio */}
      {bgMusic && <audio ref={audioRef} src={bgMusic} loop />}

      {/* Top Navigation */}
      <div className="flex items-center justify-between p-4 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-sm relative z-20">
        <button 
          type="button"
          onClick={() => navigate('/')}
          className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 font-medium text-sm transition-colors"
          aria-label="Exit interactive mode"
        >
          {t('interactive.close')}
        </button>

        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 flex items-center justify-center">
            {/* Background Ring */}
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 56 56">
              <circle
                className="text-zinc-200 dark:text-zinc-800"
                strokeWidth="4"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="28"
                cy="28"
              />
              {/* Progress Ring */}
              <circle
                className="text-red-700 dark:text-red-500 transition-all duration-300 ease-out"
                strokeWidth="4"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="28"
                cy="28"
              />
            </svg>
            <span className="absolute text-xs font-bold text-zinc-700 dark:text-zinc-300">
              {currentIndex + 1}
            </span>
          </div>
          <div className="hidden sm:flex flex-col text-xs text-zinc-500">
            <span className="font-semibold">{currentIndex + 1} of {CHAPLET_SEQUENCE.length}</span>
            <span>{CHAPLET_SEQUENCE.length - (currentIndex + 1)} remaining</span>
          </div>
        </div>

        <div className="flex gap-1">
          <button 
            type="button"
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            aria-label="Timing Settings"
          >
            <Settings2 size={20} />
          </button>
          <button 
            type="button"
            onClick={handleReset}
            className="p-2 text-zinc-400 hover:text-red-600 transition-colors"
            aria-label="Reset Chaplet"
            title="Reset (R)"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {/* Settings Drawer */}
      {showSettings && (
        <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 p-4 shadow-md absolute w-full z-10 animate-in slide-in-from-top-2">
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex justify-between items-center bg-zinc-100 dark:bg-zinc-800 p-3 rounded-lg">
              <div>
                <p className="text-sm font-semibold">Timing Pace</p>
                <p className="text-xs text-zinc-500">Auto-advance speed</p>
              </div>
              <div className="flex gap-2">
                {(['slow', 'normal', 'group'] as Pace[]).map(p => (
                  <button 
                    key={p} 
                    onClick={() => setPace(p)}
                    className={`px-3 py-1 text-xs rounded-md capitalize ${pace === p ? 'bg-zinc-800 text-white dark:bg-zinc-200 dark:text-black' : 'bg-zinc-200 dark:bg-zinc-700'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="flex w-full justify-between items-center bg-zinc-100 dark:bg-zinc-800 p-3 rounded-lg text-left focus:outline-none focus:ring-2 focus:ring-red-600"
              onClick={() => setUseBell(!useBell)}
              role="switch"
              aria-checked={useBell}
            >
               <div className="flex items-center gap-2">
                <Bell size={18} className={useBell ? 'text-red-600' : 'text-zinc-400'} />
                <div>
                  <p className="text-sm font-semibold">Transition Bell</p>
                  <p className="text-xs text-zinc-500">Soft sound between prayers</p>
                </div>
              </div>
              <div className={`w-10 h-5 rounded-full relative transition-colors ${useBell ? 'bg-red-600' : 'bg-zinc-300 dark:bg-zinc-600'}`}>
                <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${useBell ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
            </button>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Music size={18} className={bgMusic ? 'text-blue-500' : 'text-zinc-400'} />
                  <div>
                    <p className="text-sm font-semibold">Background Music</p>
                    <p className="text-xs text-zinc-500">Select local audio file</p>
                  </div>
                </div>
                <label className="px-3 py-1 bg-zinc-200 dark:bg-zinc-700 text-xs rounded-md cursor-pointer hover:bg-zinc-300 dark:hover:bg-zinc-600">
                  Choose File
                  <input type="file" accept="audio/*" className="hidden" onChange={handleMusicUpload} />
                </label>
              </div>
              {bgMusic && (
                <div className="flex items-center gap-3">
                  <Volume2 size={16} className="text-zinc-500" />
                  <input 
                    type="range" min="0" max="1" step="0.05" 
                    value={bgVolume} 
                    onChange={(e) => setBgVolume(parseFloat(e.target.value))}
                    className="flex-1 accent-blue-500"
                  />
                  <button type="button" onClick={() => setBgMusic(null)} className="text-xs text-red-500">Remove</button>
                </div>
              )}
            </div>
            
            <button type="button" onClick={() => setShowSettings(false)} className="w-full py-2 text-center text-sm font-medium text-zinc-500 hover:text-zinc-900 border-t border-zinc-200 dark:border-zinc-700 mt-2 pt-4">
               Close Settings
            </button>
          </div>
        </div>
      )}

      {/* Main Interactive Tap Area */}
      <button 
        className="flex-1 overflow-y-auto w-full max-w-4xl mx-auto flex flex-col justify-center items-center text-center cursor-pointer px-6 relative mt-4 appearance-none outline-none focus-visible:ring-4 focus-visible:ring-red-500 rounded-2xl"
        onClick={() => {
           if(isTimingMode && !isPaused) toggleTimingMode(); // tap to pause if running
           else handleNext(); // double as next if not auto
        }}
        aria-label={`Current prayer: ${currentPrayer.title}. ${isFinished ? 'Chaplet completed' : 'Tap or press space to advance.'}`}
      >
        {isTimingMode && !isFinished && (
           <div className="absolute top-4 w-full max-w-md mx-auto h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden" aria-hidden="true">
             <div 
               className={`h-full bg-red-600 transition-all duration-100 ease-linear motion-reduce:transition-none ${isPaused ? 'opacity-50' : 'opacity-100'}`}
               style={{ width: `${timingPercent}%` }}
             />
           </div>
        )}
        <div aria-live="assertive" className="sr-only">
          {currentPrayer.title}. {currentPrayer.text}. Bead {currentIndex + 1} of {CHAPLET_SEQUENCE.length}. {isTimingMode ? (isPaused ? 'Paused.' : 'Timing auto advance playing.') : ''}
        </div>

        <div className="space-y-8 animate-in fade-in zoom-in-95 motion-reduce:animate-none duration-500 max-w-2xl" aria-hidden="true">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-700 dark:text-red-400">
            {currentPrayer.title}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-zinc-900 dark:text-zinc-50 leading-snug md:leading-tight">
            {currentPrayer.text}
          </h2>
          
          {(currentPrayer.id === 'opening_2' || currentPrayer.id === 'holy_god') && (
            <p className="text-zinc-600 dark:text-zinc-300 font-serif italic text-lg opacity-80">
              (Repeat three times)
            </p>
          )}

          {isFinished && (
            <div className="pt-8 text-zinc-600 dark:text-zinc-300 text-sm font-medium">
              You have completed the Chaplet.
            </div>
          )}
        </div>
      </button>

      {/* Bottom Controls */}
      <div className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 p-4 pb-safe z-20">
        <div className="max-w-md mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={isFirst}
            className="flex-1 py-4 flex items-center justify-center gap-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium active:scale-[0.98]"
            aria-label="Previous step"
            title="Previous (Backspace)"
          >
            <ChevronLeft size={20} />
            <span className="hidden sm:inline">Back</span>
          </button>
          
          <button
            type="button"
            onClick={toggleTimingMode}
            disabled={isFinished}
            className={`w-16 h-16 rounded-full flex flex-shrink-0 items-center justify-center transition-all ${isTimingMode && !isPaused ? 'bg-zinc-800 text-white dark:bg-zinc-200 dark:text-black shadow-inner shadow-black/20' : 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800'} disabled:opacity-50`}
            aria-label={isTimingMode && !isPaused ? "Pause Timing Mode" : "Start Timing Mode"}
          >
             {isTimingMode && !isPaused ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={isFinished}
            className="flex-1 py-4 flex items-center justify-center gap-2 rounded-xl bg-red-700 hover:bg-red-800 disabled:bg-zinc-300 dark:disabled:bg-zinc-800 disabled:text-zinc-500 text-white disabled:cursor-not-allowed transition-colors font-medium shadow-md shadow-red-700/20 active:scale-[0.98]"
            aria-label="Next step"
            title="Next (Space/Enter)"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
