import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { AdditionalProjects } from './components/AdditionalProjects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="dark min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">
      <Hero />
      <FeaturedProjects />
      <AdditionalProjects />
      <Skills />
      <Experience />
      <Contact />
    </div>
  );
}