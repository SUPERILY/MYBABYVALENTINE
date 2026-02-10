import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import LoveNotes from './pages/LoveNotes';
import Timeline from './pages/Timeline';
import Memories from './pages/Memories';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/love-notes" element={<LoveNotes />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/memories" element={<Memories />} />
      </Routes>
    </Router>
  );
}

export default App;
