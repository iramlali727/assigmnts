import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to My Portfolio</h2>
        <p className="text-lg text-gray-700">  I am passionate about building modern, fast, and responsive websites. 
    I enjoy turning ideas into reality using clean code and creative designs..</p>
      </main>
      <Footer />
    </div>
  );
}
