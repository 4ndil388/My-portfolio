import { ImageWithFallback } from './figma/ImageWithFallback';
import projectImage1 from '../../imports/blu.png';
import projectImage2 from '../../imports/afro5.png';
import projectImage3 from '../../imports/afro4.png';
import projectImage4 from '../../imports/afro2.png';
import projectImage5 from '../../imports/think.png';
import projectImage6 from '../../imports/tnl.png';
import projectImage7 from '../../imports/crm.png';

interface SmallProject {
  title: string;
  category: string;
  image: string;
  link: string;
}

const additionalProjects: SmallProject[] = [
  {
    title: "Blujeansz",
    category: "React + FastAPI CMS",
    image: projectImage1,
    link: "https://blujeansz.com/"
  },
  {
    title: "The Afroville Library",
    category: "Android App (in testing)",
    image: projectImage2,
    link: "https://afrotods.com"
  },
  {
    title: "Afroville Library Reader",
    category: "React Web Reader",
    image: projectImage3,
    link: "https://afrotods.com"
  },
  {
    title: "Afroville Admin Dashboard",
    category: "Access-code Management",
    image: projectImage4,
    link: "#contact"
  },
  {
    title: "Thinkspire Media",
    category: "WordPress to React (New Domain Coming)",
    image: projectImage5,
    link: "#contact"
  },
  {
    title: "Taranis Novus",
    category: "WordPress Website",
    image: projectImage6,
    link: "https://tnlafrica.com/"
  },
  {
    title: "Taranis Novus CRM",
    category: "Perfex CRM",
    image: projectImage7,
    link: "#contact"
  }
];

export function AdditionalProjects() {
  return (
    <section className="px-6 py-24 bg-black/30">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4 mb-16">
          <h2 className="text-5xl md:text-6xl tracking-tight">More Work</h2>
          <div className="h-1 w-24 bg-cyan-500"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {additionalProjects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target={project.link.startsWith('#') ? undefined : "_blank"}
              rel={project.link.startsWith('#') ? undefined : "noopener noreferrer"}
              className="group bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 block"
            >
              <div className="aspect-video overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 space-y-2">
                <h4 className="text-xl">{project.title}</h4>
                <p className="text-cyan-400">{project.category}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
