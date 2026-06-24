import Image from "next/image";

type ProjectCardProps = {
  title: string;
  city: string;
  year: number;
  image: string;
};

export default function ProjectCard(props: ProjectCardProps) {
  return (
    <article className="group">
      <div className="relative mb-5 aspect-[4/5] overflow-hidden rounded-sm">
        <Image
          src={props.image}
          alt={props.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <p className="mb-2 text-sm uppercase tracking-[0.25em] text-[#ff5a31]">
        {props.city} — {props.year}
      </p>

      <h3 className="text-3xl font-light tracking-tight md:text-4xl">
  		{props.title}
	  </h3>
    </article>
  );
}