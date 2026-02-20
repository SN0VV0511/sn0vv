import { ParticlesBackground } from "./components/ParticlesBackground";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";
import { Footer } from "./sections/Footer";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Particle background */}
      <ParticlesBackground />
      
      {/* Main content */}
      <main className="relative z-10">
        <Hero />
        <Services />
        <Footer />
      </main>
    </div>
  );
}

export default App;
