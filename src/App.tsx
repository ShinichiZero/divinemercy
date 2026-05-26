import { Navigate, Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Home from './pages/Home';
import Guide from './pages/Guide';
import Interactive from './pages/Interactive';
import ImageExplainer from './pages/Image';
import Promises from './pages/Promises';
import Meditations from './pages/Meditations';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path="guide" element={<Guide />} />
        <Route path="pray" element={<Interactive />} />
        <Route path="image" element={<ImageExplainer />} />
        <Route path="promises" element={<Promises />} />
        <Route path="meditations" element={<Meditations />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
