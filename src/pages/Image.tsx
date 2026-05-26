import { useState } from 'react';
import { Info } from 'lucide-react';

type Annotation = {
  id: string;
  title: string;
  desc: string;
  top: string;
  left: string;
};

const ANNOTATIONS: Annotation[] = [
  {
    id: 'right_hand',
    title: 'Right Hand Raised in Blessing',
    desc: 'Jesus is shown in the act of blessing the viewer. This reflects the peace and forgiveness He offers post-Resurrection.',
    top: '30%',
    left: '35%'
  },
  {
    id: 'left_hand',
    title: 'Left Hand Pointing to the Heart',
    desc: 'His left hand draws open His garment near His Heart, the source of the rays of Mercy giving life to the world.',
    top: '46%',
    left: '46%'
  },
  {
    id: 'pale_ray',
    title: 'The Pale Ray',
    desc: 'St. Faustina recorded Jesus explaining: "The pale ray stands for the Water which makes souls righteous" (Diary, 299). It symbolizes Baptism and Reconciliation.',
    top: '65%',
    left: '40%'
  },
  {
    id: 'red_ray',
    title: 'The Red Ray',
    desc: '"The red ray stands for the Blood which is the life of souls" (Diary, 299). It symbolizes the Eucharist.',
    top: '68%',
    left: '60%'
  },
  {
    id: 'inscription',
    title: 'The Inscription',
    desc: '"Jesus, I trust in You" (Jezu ufam Tobie). Jesus specifically asked that this signature be present on the image (Diary, 47).',
    top: '88%',
    left: '50%'
  }
];

export default function ImageExplainer() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const imageSrc = `${import.meta.env.BASE_URL}images/vilnius-image.jpg`;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="space-y-4">
        <h1 className="text-3xl font-serif font-bold text-red-700 dark:text-red-400">The Vilnius Image</h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Painted in 1934 by Eugeniusz Kazimirowski under the direct supervision of St. Faustina and Blessed Michael Sopoćko. Tap the glowing points to learn about the symbolism.
        </p>
      </div>

      <div className="relative max-w-sm mx-auto bg-zinc-900 rounded-xl overflow-hidden shadow-2xl pb-8 border border-zinc-200 dark:border-zinc-800">
        <img 
          src={imageSrc}
          alt="The Original Divine Mercy Image painted in Vilnius, showing Jesus with rays of red and pale light issuing from His heart."
          className="w-full h-auto object-contain bg-black"
        />

        {/* Interactive Hotspots */}
        {ANNOTATIONS.map(ann => (
          <button
            key={ann.id}
            onClick={() => setActiveId(activeId === ann.id ? null : ann.id)}
            className="absolute w-8 h-8 -ml-4 -mt-4 rounded-full flex items-center justify-center transition-all outline-none focus:ring-4 focus:ring-red-500 z-10"
            style={{ top: ann.top, left: ann.left }}
            aria-expanded={activeId === ann.id}
            aria-label={`View detail: ${ann.title}`}
          >
            <div className={`w-4 h-4 rounded-full shadow-lg ${activeId === ann.id ? 'bg-red-500 scale-125' : 'bg-white/80 animate-pulse'}`} />
          </button>
        ))}
        
        {/* Absolute Details Card when active (mobile safe, stays inside container if absolute, but better below it) */}
      </div>

      {activeId && (
        <div className="p-5 bg-red-50 dark:bg-red-950/30 rounded-xl border border-red-200 dark:border-red-900 animate-in slide-in-from-bottom-4">
          <h3 className="font-bold text-lg text-red-800 dark:text-red-400">
            {ANNOTATIONS.find(a => a.id === activeId)?.title}
          </h3>
          <p className="mt-2 text-zinc-700 dark:text-zinc-300">
            {ANNOTATIONS.find(a => a.id === activeId)?.desc}
          </p>
          <button 
            onClick={() => setActiveId(null)}
            className="mt-4 text-xs font-semibold text-red-600 uppercase tracking-wider"
          >
            Close
          </button>
        </div>
      )}

      {/* Screen Reader Full Text Alternative */}
      <div className="sr-only">
        <h2>Full Image Description for Screen Readers</h2>
        {ANNOTATIONS.map(ann => (
          <p key={`sr-${ann.id}`}><strong>{ann.title}:</strong> {ann.desc}</p>
        ))}
      </div>

      <div className="mt-8 p-6 bg-zinc-100 dark:bg-zinc-800/50 rounded-2xl text-sm space-y-4">
         <div className="flex gap-3 text-zinc-700 dark:text-zinc-300">
           <Info className="shrink-0 text-zinc-500" />
           <p>
             <strong>Role of St. Faustina:</strong> As a cloistered Polish nun, Faustina Kowalska kept a diary of reported mystical experiences. She is officially recognized as a saint, yet the Church treats private revelations as devotional aids rather than additions to Scripture and Tradition. This devotion ultimately points back to God's public revelation of mercy in the Gospel, centered on Christ's Sacrifice on the Cross.
           </p>
         </div>
      </div>
    </div>
  );
}
