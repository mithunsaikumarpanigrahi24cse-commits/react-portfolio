import ProjectCard from "../components/ProjectCard.jsx";
function Projects() {
  const projects = [
    {
      title: "Student Focus Tracker",
      description: "Frontend website to track the study focus time.",
    },
    {
      title: "CGPA Calculator",
      description: "Java console application to calculate CGPA.",
    },
    {
      title: "Unit Converter",
      description: "Java console application.",
    },
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} />
      ))}
    </section>
  );
}

export default Projects;