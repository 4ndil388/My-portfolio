import { ImageWithFallback } from './figma/ImageWithFallback';
import projectImage from '../../imports/prodculator.png';
import projectImage2 from '../../imports/deo.png';
import projectImage3 from '../../imports/afro.png';
import projectImage4 from '../../imports/afro2.png';

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

const featuredProjects: Project[] = [
  {
    title: "Prodculator",
    description: "A smart productivity tool that turns time, effort, and goals into measurable insights for better performance and decision-making.",
    tags: ["React", "Figma", "SEO"],
    image: projectImage,
    link: "https://www.prodculator.com/"
  },
  {
    title: "Deo Media",
    description: "UK-headquartered creative media and technology company operating at the intersection of content creation, distribution, publishing, and digital innovation.",
    tags: ["WordPress", "React", "Custom Theme"],
    image: projectImage2,
    link: "https://deomedia.net/"
  },
  {
    title: "The Afrotods app",
    description: "A culturally-driven kids’ app that blends African storytelling, education, and interactive play to build confident, curious young minds.",
    tags: ["React", "Capacitor", "Mobile"],
    image: projectImage3,
    link: "https://play.google.com/store/apps/details?id=com.afrotods.app"
  },
  {
    title: "Afroville Admin Dashboard",
    description: "A centralized admin platform that generates, manages, and tracks unique access codes for seamless digital library distribution and user control.",
    tags: ["React", "Dashboard", "Components"],
    image: projectImage4,
    link: "#contact"
  }
];

export function FeaturedProjects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4 mb-16">
          <h2 className="text-5xl md:text-6xl tracking-tight">Featured Projects</h2>
          <div className="h-1 w-24 bg-cyan-500"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className="group bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="aspect-video overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-8 space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl">{project.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target={project.link.startsWith('#') ? undefined : "_blank"}
                  rel={project.link.startsWith('#') ? undefined : "noopener noreferrer"}
                  className="block w-full py-3 border border-gray-700 hover:border-cyan-500 hover:bg-cyan-500/5 text-gray-300 hover:text-cyan-400 transition-all duration-200 rounded-lg text-center"
                >
                  {project.link.startsWith('#') ? 'Request Demo' : 'View Project'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
