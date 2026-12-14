import { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import BlogPost from './pages/BlogPost';
import ReadOnline from './pages/ReadOnline';
import Publisher from './pages/Publisher';
import TeachingGuide from './pages/TeachingGuide';
import Errata from './pages/Errata';
import Codes from './pages/Codes';
import { NeurIPSTutorial, CVPRTutorial } from './pages/Tutorials';
import { trackVisitor } from './lib/visitorTracking';

function App() {
  useEffect(() => {
    trackVisitor();
  }, []);

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<BlogPost />} />
        <Route path="/read-online" element={<ReadOnline />} />
        <Route path="/publisher" element={<Publisher />} />
        <Route path="/teaching" element={<TeachingGuide />} />
        <Route path="/errata" element={<Errata />} />
        <Route path="/codes" element={<Codes />} />
        <Route path="/neurips-26-tutorial" element={<NeurIPSTutorial />} />
        <Route path="/cvpr-26-tutorial" element={<CVPRTutorial />} />
      </Routes>
    </HashRouter>
  );
}
export default App;
