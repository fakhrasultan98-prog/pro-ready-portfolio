import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <div>
      <h1 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "20px" }}>
        My Projects
      </h1>

      <ProjectCard
        title="Portfolio Website"
        description="Personal portfolio built with Next.js"
        link="#"
      />
      <ProjectCard
        title="Business Landing Page"
        description="Responsive landing page for a business"
        link="#"
      />
      <ProjectCard
        title="AI Automation Tool"
        description="Simple AI tool UI built with Next.js"
        link="#"
      />
    </div>
  );
}
