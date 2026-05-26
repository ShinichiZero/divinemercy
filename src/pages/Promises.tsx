import { PROMISES } from '../content/promises';
import { BookOpen, ShieldAlert } from 'lucide-react';

export default function Promises() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="space-y-4">
        <h1 className="text-3xl font-serif font-bold text-red-700 dark:text-red-400">Promises of Divine Mercy</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          References and promises recorded by St. Faustina regarding the devotion to Divine Mercy.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="bg-zinc-100 dark:bg-zinc-800/50 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-700 shadow-sm flex gap-4">
        <ShieldAlert className="flex-shrink-0 text-red-600 dark:text-red-400" />
        <div className="text-sm space-y-2 text-zinc-700 dark:text-zinc-300">
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">Private Revelation Context</p>
          <p>
            Private revelation, even when fully approved by the Church, is a devotional aid. It does not replace Scripture, Holy Tradition, or the Sacramental life of the Church (e.g., Mass and Confession). 
          </p>
          <p>
            These promises always assume the soul is seeking to align with God's will in a state of grace, practicing works of mercy, and avoiding a "magical" view of prayer.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {PROMISES.map((promise) => (
          <div key={promise.id} className="bg-white dark:bg-zinc-900 overflow-hidden border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm">
            <div className="bg-zinc-50 dark:bg-zinc-950 p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400">{promise.category}</span>
              <span className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                <BookOpen size={14} />
                Diary {promise.diaryParagraph}
              </span>
            </div>
            
            <div className="p-5 md:p-6 space-y-4">
              <h3 className="text-xl font-serif font-semibold text-zinc-900 dark:text-zinc-100">{promise.title}</h3>
              
              {promise.quote ? (
                <blockquote className="text-lg font-serif italic text-zinc-700 dark:text-zinc-300 border-l-4 border-red-200 dark:border-red-900 pl-4 py-1">
                  "{promise.quote}"
                </blockquote>
              ) : (
                <p className="text-lg font-serif text-zinc-700 dark:text-zinc-300 border-l-4 border-zinc-200 dark:border-zinc-700 pl-4 py-1">
                  <span className="text-xs font-sans font-bold uppercase tracking-widest text-zinc-400 block mb-1">Paraphrased Note</span>
                  {promise.paraphrase}
                </p>
              )}

              {promise.sourceNote && (
                <p className="text-xs text-zinc-500">
                  <em>Note:</em> {promise.sourceNote}
                </p>
              )}

              <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 bg-red-50/50 dark:bg-red-950/10 p-4 rounded-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-800 dark:text-red-300 mb-1">Theological Framing</p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">{promise.theologicalNote}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}