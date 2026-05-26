import { MEDITATIONS } from '../content/meditations';
import { HeartHandshake } from 'lucide-react';

export default function Meditations() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="space-y-4">
        <h1 className="text-3xl font-serif font-bold text-red-700 dark:text-red-400">Pray, Hope, and Don't Worry</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Short meditations inspired by Catholic spirituality and Padre Pio’s emphasis on prayer, hope, and absolute trust in God.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {MEDITATIONS.map((meditation) => (
          <div key={meditation.id} className="flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-xl font-serif font-semibold text-zinc-900 dark:text-zinc-100 mb-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              {meditation.title}
            </h3>
            
            <p className="text-zinc-700 dark:text-zinc-300 flex-grow leading-relaxed">
              {meditation.text}
            </p>

            {meditation.sourceNote && (
              <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                {meditation.sourceNote}
              </p>
            )}

            <div className="mt-6 bg-zinc-50 dark:bg-zinc-950 p-4 rounded-xl flex items-start gap-3">
              <HeartHandshake className="text-red-600 dark:text-red-500 shrink-0 mt-0.5" size={18} />
              <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                <span className="block text-xs uppercase tracking-wide text-zinc-500 mb-1">Take Action</span>
                {meditation.action}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
