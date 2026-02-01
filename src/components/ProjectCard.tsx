type Props = {
  title: string;
  description: string;
  link?: string;
};

export default function ProjectCard({ title, description, link }: Props) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        marginBottom: "15px",
        borderRadius: "8px",
        backgroundColor: "white",
      }}
    >
      <h3 style={{ fontWeight: "bold", fontSize: "20px" }}>{title}</h3>
      <p style={{ margin: "10px 0" }}>{description}</p>
      {link && (
        <a
          href={link}
          target="_blank"
          style={{ color: "#2563eb", fontWeight: "bold" }}
        >
          View Project
        </a>
      )}
    </div>
  );
}
