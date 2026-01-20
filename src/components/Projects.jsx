import getShadowClass from "./getShadowClass";

// Reusable Project Card Component
const ProjectCard = ({ title, description, image, darkMode, github }) => (
    <div className={` project ${getShadowClass(darkMode)}`}>

        <div className="relative group">
            <img
                src={image}
                alt={title}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            />
        </div>

        {/* Content */}
        <div className="relative">
            <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl font-semibold text-sky-500 hover:text-sky-600 transition-colors"
            >
                {title}
            </a>
            <p className="mt-2">{description}</p>
        </div>
    </div>
);

const Project = ({ darkMode, setDarkMode }) => (
    < section id="projects" className="min-h-screen container mx-auto px-6 py-16" >
        <h2 className="drop-shadow-lg text-4xl font-bold text-center text-sky-500">
            Projects
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
                {
                    title: "Weather App",
                    description:
                        "A simple weather app using Java, REST API, and weather APIs.",
                    image: "/assets/weather-app.jpg",
                    github: "https://github.com/Jatin-Lakhorkar/weather_app",
                },
                {
                    title: "Connect Me",
                    description: "The Social Media Platform where people can only upload their real time photo from both front and back camera.",
                    image: "/assets/music-app.jpg",
                    github: "https://github.com/Jatin-Lakhorkar/ConnectMe",
                },
                {
                    title: "Calculator",
                    description:
                        "A simple Calculator app built using HTML, CSS, and JS.",
                    image: "/assets/calculator.jpg",
                    github: "https://github.com/Jatin-Lakhorkar/calculator",
                },
            ].map((project) => (
                <ProjectCard key={project.title} {...project} darkMode={darkMode} />
            ))}
        </div>
    </section >
);
export default Project;