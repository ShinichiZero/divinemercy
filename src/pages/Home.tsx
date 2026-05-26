import { Link } from 'react-router-dom';
import { Play, Image as ImageIcon, BellDot, HeartPulse, Sparkles, HandHeart, WifiOff } from 'lucide-react';
import { useHourOfMercy } from '../hooks/useHourOfMercy';
import { useTranslation } from 'react-i18next';
import { useMemo, useEffect, useState } from 'react';
import { PROMISES } from '../content/promises';
import useBoundStore from '../store/useBoundStore';

export default function Home() {
  const { timeUntil3PM, isHourOfMercy } = useHourOfMercy();
  const { t } = useTranslation();
  const beadingIndex = useBoundStore((state) => state.beadingIndex);
  const isOffline = useOfflineStatus();
  
  const hasProgress = beadingIndex > 0;
  
  // Random daily promise for today's focus
  const dailyPromise = useMemo(() => {
    const today = new Date().getDate();
    return PROMISES[today % PROMISES.length];
  }, []);

  return (
    <div className="flex flex-col items-center justify-start space-y-10 py-6 h-full font-sans">
      
      {/* Header Section */}
      <div className="text-center space-y-5 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="mx-auto w-16 h-1 bg-mercy-red/20 rounded-full mb-6"></div>
        <h2 className="text-4xl font-serif text-mercy-blue tracking-tight select-all">
          {t('home.trust')}
        </h2>
        <p className="text-mercy-blue-light/80 max-w-[280px] mx-auto text-sm leading-relaxed">
          {t('home.subtitle')}
        </p>
      </div>

      {isOffline && (
        <div className="w-full max-w-md flex items-center justify-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 py-2 rounded-full border border-emerald-200">
          <WifiOff size={14} />
          {t('home.offline_ready')}
        </div>
      )}

      {/* Primary Actions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
        
        {/* Main CTA: Begin or Resume */}
        <Link
          to="/pray"
          className="col-span-1 sm:col-span-2 group relative overflow-hidden flex items-center justify-between p-6 bg-gradient-to-br from-mercy-red to-mercy-red-light text-white rounded-3xl transition-transform active:scale-95 shadow-[0_8px_30px_rgb(197,48,48,0.25)]"
        >
          <div className="absolute inset-0 bg-white/5 opacity-10 mix-blend-overlay pointer-events-none group-hover:opacity-20 transition-opacity"></div>
          <div className="flex flex-col items-start z-10">
            <span className="text-xs font-bold tracking-widest uppercase text-white/80 mb-1">
               {hasProgress ? "Continue Prayer" : "Start Praying"}
            </span>
            <span className="text-2xl font-serif">{hasProgress ? t('home.resume') : t('home.begin')}</span>
            
            {hasProgress && (
              <div className="mt-3 flex items-center gap-2">
                <div className="w-24 h-1.5 bg-black/20 rounded-full overflow-hidden">
                   <div 
                     className="h-full bg-white rounded-full transition-all duration-500" 
                     style={{ width: `${Math.min(100, Math.max(0, (beadingIndex / 54) * 100))}%` }} 
                   />
                </div>
                <span className="text-[10px] font-medium opacity-90">{Math.round((beadingIndex / 54) * 100)}%</span>
              </div>
            )}
          </div>
          <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm group-hover:bg-white/30 transition-colors z-10">
            <Play fill="currentColor" size={28} className="translate-x-0.5" />
          </div>
        </Link>
        
        {/* Secondary Links */}
        <Link
          to="/image"
          className="flex flex-col items-start gap-3 p-5 bg-white border border-mercy-blue/5 hover:border-mercy-blue/20 text-mercy-blue rounded-3xl transition-all active:scale-95 shadow-sm"
        >
          <div className="p-2.5 bg-mercy-pale-blue text-mercy-blue-light rounded-2xl">
             <ImageIcon size={22} strokeWidth={1.5} />
          </div>
          <span className="font-semibold text-sm tracking-wide">{t('home.image')}</span>
        </Link>

        <Link
          to="/promises"
          className="flex flex-col items-start gap-3 p-5 bg-white border border-mercy-blue/5 hover:border-mercy-blue/20 text-mercy-blue rounded-3xl transition-all active:scale-95 shadow-sm"
        >
          <div className="p-2.5 bg-mercy-pale-blue text-mercy-blue-light rounded-2xl">
            <Sparkles size={22} strokeWidth={1.5} />
          </div>
          <span className="font-semibold text-sm tracking-wide">{t('home.promises')}</span>
        </Link>

        {/* Daily Focus Card */}
        <div className="col-span-1 sm:col-span-2 relative overflow-hidden bg-mercy-blue text-mercy-ivory p-6 rounded-3xl shadow-lg mt-2">
           <div className="absolute top-0 right-0 p-8 opacity-5">
              <HeartPulse size={120} strokeWidth={1} />
           </div>
           
           <div className="relative z-10">
             <div className="flex items-center gap-2 text-mercy-pale-blue text-xs font-bold uppercase tracking-widest mb-3">
               <HandHeart size={16} />
               {t('home.todays_meditation')}
             </div>
             <p className="font-serif text-[17px] leading-relaxed italic text-white/90">
               "{dailyPromise.quote}"
             </p>
             <p className="text-xs mt-3 text-mercy-pale-blue/60 font-medium tracking-wide">
               Diary {dailyPromise.diaryParagraph}
             </p>
           </div>
        </div>
      </div>

      {/* 3 PM Hour of Mercy Component */}
      <div className={`p-6 rounded-3xl w-full max-w-md transition-all duration-500 relative overflow-hidden ${
        isHourOfMercy 
          ? 'bg-gradient-to-br from-mercy-pale-red to-white border border-mercy-red/20 shadow-[0_4px_20px_rgb(197,48,48,0.1)] scale-[1.02]' 
          : 'bg-white border border-mercy-blue/5 shadow-sm'
      }`}>
        <div className={`flex items-center gap-2 mb-4 font-bold uppercase tracking-widest text-[11px] ${
          isHourOfMercy ? 'text-mercy-red' : 'text-mercy-blue-light/60'
        }`}>
           <BellDot size={16} className={isHourOfMercy ? "animate-pulse" : ""} />
           <span>{t('home.hour_of_mercy')}</span>
        </div>
        
        {isHourOfMercy ? (
           <div className="space-y-4 animate-in fade-in duration-1000">
             <h3 className="text-2xl font-serif font-bold text-mercy-red">{t('home.it_is_hour')}</h3>
             <p className="text-mercy-blue italic font-serif leading-relaxed text-[17px]">
               "O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in You!"
             </p>
             <p className="text-[11px] text-mercy-red/60 font-bold uppercase tracking-wider">Diary 187</p>
           </div>
        ) : (
           <div className="space-y-3">
             <div className="flex items-baseline gap-2.5">
               <span className="text-2xl md:text-3xl font-serif text-mercy-blue tracking-tight">{timeUntil3PM}</span>
               <span className="text-xs font-semibold text-mercy-blue/50 tracking-wide uppercase">{t('home.until')}</span>
             </div>
             <p className="text-[13px] text-mercy-blue-light/70 leading-relaxed font-medium">
               {t('home.hour_desc')}
             </p>
           </div>
        )}
      </div>

      <InstallPrompt />
    </div>
  );
}

// Hook to check online status
function useOfflineStatus() {
  const [isOffline, setIsOffline] = useState(() => typeof navigator !== 'undefined' && !navigator.onLine);

  useEffect(() => {
    function handleOnline() { setIsOffline(false); }
    function handleOffline() { setIsOffline(true); }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOffline;
}

function InstallPrompt() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return null;

  const isIos = /ipad|iphone|ipod/.test(navigator.userAgent.toLowerCase());
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || ('standalone' in navigator && (navigator as Navigator & { standalone?: boolean }).standalone === true);

  if (!isIos || isStandalone) return null;

  return (
    <div className="mt-8 p-5 bg-white rounded-3xl border border-mercy-blue/10 max-w-sm w-full text-sm shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-mercy-blue"></div>
      <p className="font-bold text-mercy-blue mb-1.5 uppercase tracking-wider text-[11px]">Install App</p>
      <p className="text-mercy-blue-light/80 text-[13px] leading-relaxed">
        To use offline, tap <strong>Share</strong> in Safari, then select <strong>Add to Home Screen</strong>.
      </p>
    </div>
  );
}
