import { ImageWithFallback } from './figma/ImageWithFallback';
import profileImage from '../../imports/yandisa.png';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-5xl mx-auto text-center">
        <div className="space-y-8">
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-xl shadow-cyan-500/20">
              <ImageWithFallback
                src={profileImage}
                alt="Yandisa Hlangwana"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl lg:text-8xl tracking-tight">
              Yandisa Hlangwana
            </h1>
            <p className="text-xl md:text-2xl text-cyan-400">
              Full-stack Developer | React &middot; FastAPI &middot; PostgreSQL | Android apps on Google Play
            </p>
          </div>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            I build the whole stack and keep it running: React front ends, the FastAPI services and Postgres behind them,
            Android apps published on Google Play, and the deployment pipelines that ship all of it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black transition-colors duration-200 rounded-lg"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-cyan-500 hover:bg-cyan-500/10 text-cyan-400 transition-colors duration-200 rounded-lg"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
