'use client';
import ProjectCard from '@/components/ProjectCard';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio built with Next.js and Tailwind CSS.',
    image: '/projects/project1.jpg',
  },
  {
    title: 'E-commerce Demo',
    description: 'A simple online store interface using React components.',
    image: '/projects/project2.jpg',
  },
  {
    title: 'Weather App',
    description: 'Fetches and displays weather data using an API.',
    image: '/projects/project3.jpg',
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-3xl font-semibold text-center text-blue-600 mb-6">My Projects</h1>
      <div className="flex flex-wrap justify-center gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            image={project.image}
          />
        ))}
      </div>
    </main>
  );
}
