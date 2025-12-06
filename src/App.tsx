import BackgroundGrid from './components/BackgroundGrid';
import HeroSection from './components/HeroSection';
import './App.css';

function App() {
  return (
    <div className="relative min-h-screen scanline">
      <BackgroundGrid />
      <HeroSection />
    </div>
  );
}

export default App;
