import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Portfolio } from './pages/Portfolio';
import { Contact } from './pages/Contact';
import { Conjugarium } from './pages/Conjugarium';
import { ConjugariumPack } from './pages/ConjugariumPack';
import { AudioProvider } from './context/AudioContext';
import { AudioPlayer } from './components/audio/AudioPlayer';

function App() {
  return (
    <AudioProvider>
      <Router>
        <Routes>
          {/* Minisite Conjugarium dedicated standalone pages */}
          <Route path='/conjugarium' element={<Conjugarium />} />
          <Route path='/conjugarium/pack' element={<ConjugariumPack />} />

          {/* Standard Studio Website pages */}
          <Route
            path='/*'
            element={
              <Layout>
                <Routes>
                  <Route path='/' element={<Home />} />
                  <Route path='/services' element={<Services />} />
                  <Route path='/portfolio' element={<Portfolio />} />
                  <Route path='/about' element={<About />} />
                  <Route path='/contact' element={<Contact />} />
                  <Route path='*' element={<Home />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
        <AudioPlayer />
      </Router>
    </AudioProvider>
  );
}

export default App;
