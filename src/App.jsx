import "./App.css";
import ProfileSection from "./components/ProfilSection";
import ProjectCard from "./components/ProjectCard";

const projects = [
  {
    id: 1,
    title: "E-Commerce App",
    description: "Membangun toko online dengan React.",
    techStack: ["React", "Vite", "Tailwind"],
    isCompleted: true,
  },
  {
    id: 2,
    title: "Personal Portfolio",
    description: "Web portofolio statis dengan JSX.",
    techStack: ["HTML", "CSS", "JavaScript"],
    isCompleted: false,
  },
  {
    id: 3,
    title: "Task Manager",
    description: "Aplikasi pengelola tugas harian.",
    techStack: ["React", "Local Storage"],
    isCompleted: true,
  },
];

function App() {
  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <ProfileSection />

      <div style={{ padding: "0 20px" }}>
        <h2>My Projects</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {/* Rendering List ProjectCard */}
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              isCompleted={project.isCompleted}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
