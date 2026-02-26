import Image from 'next/image';
import Link from 'next/link';

interface ProjectCardProps {
  project: any;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group rgb-border rounded-xl overflow-hidden bg-black/40 hover:scale-105 transition-all">
      <div className="relative h-48">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-white/70 mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech: string, i: number) => (
            <span key={i} className="px-2 py-1 text-xs bg-white/10 rounded-full text-white/80">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex gap-3">
          <Link
            href={project.githubUrl}
            target="_blank"
            className="flex-1 text-center px-4 py-2 rgb-border rounded-lg text-white text-sm"
          >
            Code
          </Link>
          <Link
            href={project.liveUrl}
            target="_blank"
            className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white text-sm"
          >
            Live
          </Link>
        </div>
      </div>
    </div>
  );
}