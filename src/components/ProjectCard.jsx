function ProjectCard({ title, description, techStack, isCompleted }) {
  // Logic styling berdasarkan status
  const cardStyle = {
    border: isCompleted ? "2px solid #4CAF50" : "2px solid #FFC107",
    borderRadius: "8px",
    padding: "15px",
    margin: "10px",
    backgroundColor: "#f9f9f9",
    width: "250px",
  };

  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p>{description}</p>
      <div style={{ marginTop: "10px" }}>
        <strong>Tech Stack:</strong>
        <ul style={{ paddingLeft: "20px" }}>
          {/* Rendering List di dalam komponen */}
          {techStack.map((tech, index) => (
            <li key={index} style={{ fontSize: "0.9rem", color: "#555" }}>
              {tech}
            </li>
          ))}
        </ul>
      </div>
      <p
        style={{ fontWeight: "bold", color: isCompleted ? "green" : "orange" }}
      >
        {isCompleted ? "✅ Selesai" : "⏳ Sedang Dikerjakan"}
      </p>
    </div>
  );
}

export default ProjectCard;
