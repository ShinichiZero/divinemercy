import { FileText } from 'lucide-react';

export default function Guide() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-4">
        <h1 className="text-3xl font-serif font-bold text-red-700 dark:text-red-400">How to Pray the Chaplet</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          The Chaplet of Divine Mercy is prayed using ordinary rosary beads.
        </p>
      </div>

      <div className="space-y-6">
        <Step 
          num={1} 
          title="Sign of the Cross" 
          desc="In the name of the Father, and of the Son, and of the Holy Spirit. Amen." 
        />
        <Step 
          num={2} 
          title="Optional Opening Prayers" 
          desc="You expired, Jesus, but the source of life gushed forth for souls, and the ocean of mercy opened up for the whole world..." 
        />
        <Step 
          num={3} 
          title="Our Father" 
          desc="Pray the Our Father." 
        />
        <Step 
          num={4} 
          title="Hail Mary" 
          desc="Pray the Hail Mary." 
        />
        <Step 
          num={5} 
          title="The Apostles' Creed" 
          desc="Pray the Apostles' Creed." 
        />
        <Step 
          num={6} 
          title="On the 'Our Father' Beads" 
          desc="Eternal Father, I offer you the Body and Blood, Soul and Divinity of Your Dearly Beloved Son, Our Lord, Jesus Christ, in atonement for our sins and those of the whole world." 
        />
        <Step 
          num={7} 
          title="On the 'Hail Mary' Beads" 
          desc="For the sake of His sorrowful Passion, have mercy on us and on the whole world." 
        />
        <Step 
          num={8} 
          title="Concluding Doxology" 
          desc="Repeat three times: Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world." 
        />
        <Step 
          num={9} 
          title="Optional Closing Prayer" 
          desc="Eternal God, in whom mercy is endless and the treasury of compassion — inexhaustible, look kindly upon us..." 
        />
      </div>

      <div className="mt-12 p-6 bg-amber-50 dark:bg-amber-950/30 rounded-2xl border border-amber-200 dark:border-amber-900/50">
        <div className="flex items-start gap-4">
          <FileText className="text-amber-700 dark:text-amber-500 mt-1 flex-shrink-0" />
          <div className="space-y-2">
            <h3 className="font-semibold text-amber-900 dark:text-amber-400">From the Diary</h3>
            <p className="text-sm text-amber-800 dark:text-amber-300">
              "Say unceasingly the chaplet that I have taught you. Whoever will recite it will receive great mercy at the hour of death. Priests will recommend it to sinners as their last hope of salvation..."
            </p>
            <p className="text-xs text-amber-700/70 dark:text-amber-500/70 uppercase tracking-wide font-medium">
              Diary of St. Maria Faustina Kowalska, 687
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step({ num, title, desc }: { num: number; title: string; desc: string }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 flex items-center justify-center font-bold text-sm">
        {num}
      </div>
      <div>
        <h3 className="font-medium text-lg">{title}</h3>
        <p className="text-zinc-600 dark:text-zinc-400 mt-1">{desc}</p>
      </div>
    </div>
  );
}