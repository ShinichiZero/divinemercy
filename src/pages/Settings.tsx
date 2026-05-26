import { useHourOfMercy } from '../hooks/useHourOfMercy';

export default function Settings() {
  const { isNotificationsEnabled, toggleNotifications } = useHourOfMercy();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-4">
        <h1 className="text-3xl font-serif font-bold text-red-700 dark:text-red-400">Settings & Info</h1>
      </div>

      <div className="space-y-6 divide-y divide-zinc-200 dark:divide-zinc-800">
        
        <div className="py-4">
          <h3 className="font-medium text-lg mb-2">Display Mode</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            This app defers to your system display settings (Light or Dark Mode) to ensure accessibility and save battery on OLED devices.
          </p>
        </div>

        <div className="py-4">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h3 className="font-medium text-lg mb-1">Hour of Mercy Alert</h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                Receive a system notification at 3:00 PM local time while the app is open. iPhone Safari and most browsers do not allow this static app to schedule background notifications after it is closed.
              </p>
            </div>
            <button 
              type="button"
              onClick={toggleNotifications}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 ${isNotificationsEnabled ? 'bg-red-600' : 'bg-zinc-200 dark:bg-zinc-700'}`}
              role="switch"
              aria-checked={isNotificationsEnabled}
              aria-label="Toggle Hour of Mercy notifications"
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isNotificationsEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        <div className="py-4">
          <h3 className="font-medium text-lg mb-2">Vibration (Haptics)</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-2">
            Haptic feedback is enabled automatically if supported by your browser (e.g., Android Chrome). iOS Safari natively limits web vibrations.
          </p>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            <em>Note: Haptics respect your device's "Reduce Motion" accessibility settings.</em>
          </p>
        </div>

        <div className="py-4 space-y-4">
          <h3 className="font-medium text-lg">About This App</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
            The Chaplet of Divine Mercy is a Roman Catholic devotion associated with the private revelations reported by St. Maria Faustina Kowalska (1905-1938).
          </p>
          <div className="bg-zinc-100 dark:bg-zinc-800/50 p-4 rounded-lg text-sm text-zinc-700 dark:text-zinc-300">
            <strong>Theological Note:</strong> Private revelations, like those of St. Faustina, do not add to the public deposit of faith (Public Revelation). They are voluntary devotional aids meant to help live the Gospel more fully.
          </div>
          <p className="text-xs text-zinc-500">
            This application is fully offline, does not track you, and has no analytics. It is built as a static Progressive Web App (PWA).
          </p>
        </div>
      </div>
    </div>
  );
}
