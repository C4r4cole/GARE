import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section className="bg-[#171717] px-6 py-24 text-[#f4f1ea]">
      <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#ff5a31]">
        Projets
      </p>

      <h2 className="mb-12 max-w-3xl text-4xl font-light leading-tight">
        Quelques lieux transformés, réinvestis, réhabités.
      </h2>

      <div className="grid gap-10 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            city={project.city}
            year={project.year}
			image={project.image}
          />
        ))}
      </div>
    </section>
  );
}