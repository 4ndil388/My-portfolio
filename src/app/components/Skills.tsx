import { Database, Globe, Atom, Code, BarChart3, Tag, TrendingUp, Figma, Github, GitBranch, Server, Flame } from 'lucide-react';

const skills = [
  { name: "HubSpot CMS", category: "Platform", icon: Database },
  { name: "WordPress", category: "Platform", icon: Globe },
  { name: "React", category: "Frontend", icon: Atom },
  { name: "JavaScript", category: "Frontend", icon: Code },
  { name: "Supabase", category: "Backend", icon: Server },
  { name: "Firebase", category: "Backend", icon: Flame },
  { name: "GitHub", category: "Version Control", icon: Github },
  { name: "Git", category: "Version Control", icon: GitBranch },
  { name: "GA4", category: "Analytics", icon: BarChart3 },
  { name: "GTM", category: "Analytics", icon: Tag },
  { name: "SEO", category: "Marketing", icon: TrendingUp },
  { name: "Figma", category: "Design", icon: Figma }
];

export function Skills() {
  return (
    <section className="px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4 mb-16 text-center">
          <h2 className="text-5xl md:text-6xl tracking-tight">Tech Stack</h2>
          <div className="h-1 w-24 bg-cyan-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                <div className="relative space-y-3 text-center">
                  <div className="flex justify-center">
                    <Icon className="w-12 h-12 text-cyan-500 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h4 className="text-xl">{skill.name}</h4>
                  <p className="text-sm text-cyan-400/80">{skill.category}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
