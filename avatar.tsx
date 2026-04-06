import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Players from './sections/Players';
import News from './sections/News';
import Tutorial from './sections/Tutorial';
import Footer from './sections/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-[#081c15]">
      <Navigation />
      <main>
        <Hero />
        <Players />
        <News />
        <Tutorial />
      </main>
      <Footer />
    </div>
  );
}

export default App;
