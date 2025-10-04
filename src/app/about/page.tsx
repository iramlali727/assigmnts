import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-10">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-lg text-gray-700">
             I am a passionate web Developer who loves to create modern and
    responsive websites. My expertise lies in Next.js, React, Tailwind CSS, 
    and JavaScript. I focus on writing clean, efficient code and delivering 
    user-friendly experiences.
        </p>
      </main>
      <Footer />
    </div>
  );
}
