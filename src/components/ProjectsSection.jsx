import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Event Ticket Booking System",
    description:
      "A robust, full-stack booking platform built with React.js and Firebase, offering real-time seat selection, Razorpay-integrated payments, and seamless user/admin flows. Features modular components, state-driven UI, dynamic routing, and a polished, responsive UX with Tailwind CSS.",
    image: "/projects/project-2.png",
    tags: ["React.js", "Tailwind CSS", "Firebase", "Razorpay API", "GitHub"],
    demoUrl: "https://drive.google.com/drive/folders/1riyFO97ivN9ZGgJCmXQDUMyBrgu_d_h2?usp=sharing",
    githubUrl: "https://github.com/KushaalYadav/Event-Ticket-Booking-System-Webapp-Clean",
  },
  {
    id: 2,
    title: "AgriWater Advisory Platform",
    description:
      "A smart agriculture assistant frontend built using React.js with RESTful weather/soil API integrations for dynamic crop recommendations. Emphasizes reusable components, responsive design, and clean Vercel deployment with version control via GitHub.",
    image: "/projects/Project-1.png",
    tags: ["React.js", "REST APIs", "Tailwind CSS", "Vercel", "GitHub"],
    demoUrl: "https://agriwater-final.vercel.app/",
    githubUrl: "https://agriwater-final.vercel.app/",
  },
  {
    id: 3,
    title: "Simon Says Game",
    description:
      "An interactive, memory-based game built with vanilla JavaScript, featuring dynamic event handling, real-time visual/audio feedback, score tracking, and smooth UX transitions — all within a lightweight HTML/CSS interface.",
    image: "/projects/project3.png",
    tags: ["JavaScript", "HTML5", "CSS3","User Experience" ,"JS Fundamentals "],
    demoUrl: "#",
    githubUrl: "https://github.com/KushaalYadav/SimonSaysGame",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/KushaalYadav/"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
