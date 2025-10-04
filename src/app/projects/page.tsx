import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "A personal portfolio built with Next.js and Tailwind CSS.",
      link: "https://github.com/yourusername/portfolio",
    },
    {
      title: "E-commerce Store",
      desc: "A modern e-commerce store with product listings and cart system.",
      link: "https://github.com/yourusername/ecommerce",
    },
    {
      title: "Blog Platform",
      desc: "A simple blog platform where users can read and share articles.",
      link: "https://github.com/yourusername/blog",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-10 bg-gray-50">
        <h2 className="text-3xl font-bold mb-8 text-center">My Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((proj, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
              <p className="text-gray-600 mb-4">{proj.desc}</p>
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline font-medium"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
