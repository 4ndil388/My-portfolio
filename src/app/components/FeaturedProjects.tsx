import { ImageWithFallback } from './figma/ImageWithFallback';
import projectImage from '../../imports/prodculator.png';
import projectImage2 from '../../imports/deo.png';
import projectImage3 from '../../imports/afro3.png';
import projectImage4 from '../../imports/fabian.png';
import projectImage5 from '../../imports/afro.png';
import projectImage6 from '../../imports/playground.png';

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
    description: "Film-finance planning for producers: budget and territory modelling, incentive and grant data, and paid PDF reports generated on a background worker so they survive a restart.",
    tags: ["React", "FastAPI", "PostgreSQL", "Stripe"],
    image: projectImage,
    link: "https://www.prodculator.com/"
  },
  {
    title: "Afrotods",
    description: "Storefront, checkout and admin for a children's publishing brand. Stripe and Paystack payments, access codes that unlock the apps, and a dashboard the team runs without me.",
    tags: ["React", "FastAPI", "Stripe", "Paystack"],
    image: projectImage3,
    link: "https://afrotods.com"
  },
  {
    title: "Fabian Adeoye Lojede",
    description: "Site and booking enquiries for the actor and writer. Every section — gallery, press, films, speaking, books — is editable from the admin panel, so the site changes without a deploy.",
    tags: ["React", "FastAPI", "PostgreSQL", "CMS"],
    image: projectImage4,
    link: "https://fabianlojede.com/"
  },
  {
    title: "The Afrotods Storybook",
    description: "An illustrated African story in four parts, published on Google Play. The video ships inside the app rather than streaming, so it plays wherever the child happens to be.",
    tags: ["Capacitor", "Android", "Google Play"],
    image: projectImage5,
    link: "https://play.google.com/store/apps/details?id=com.afrotods.app"
  },
  {
    title: "The Afrotods Playground",
    description: "Five games for young children — catch, match, colouring, word and quiz. The difficulty answers how the child is actually doing: two misses in a row and the game quietly eases off.",
    tags: ["Capacitor", "Android", "Google Play"],
    image: projectImage6,
    link: "https://play.google.com/store/apps/details?id=com.afrotods.games"
  },
  {
    title: "Deo Media",
    description: "UK-headquartered creative media and technology company operating at the intersection of content creation, distribution, publishing, and digital innovation.",
    tags: ["WordPress", "React", "Custom Theme"],
    image: projectImage2,
    link: "https://deomedia.net/"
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
