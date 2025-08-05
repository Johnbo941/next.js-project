import Image from 'next/image';

type ProjectProps = {
  title: string;
  description: string;
  image: string;
};

export default function ProjectCard({ title, description, image }: ProjectProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 w-full max-w-sm">
      <Image
        src={image}
        alt={title}
        width={600}
        height={400}
        className="rounded-md"
      />
      <h2 className="text-xl font-bold mt-3">{title}</h2>
      <p className="text-gray-600 mt-1">{description}</p>
    </div>
  );
}
