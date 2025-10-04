import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-10 bg-gray-50">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

        <div className="space-y-4 text-lg text-gray-700">
          <p>
            📞 <span className="font-semibold">Phone:</span>{" "}
            <a href="tel:+923001234567" className="text-blue-600 hover:underline">
              03153771949
            </a>
          </p>

          <p>
            📧 <span className="font-semibold">Email:</span>{" "}
            <a href="mailto:your@email.com" className="text-blue-600 hover:underline">
              iramlali727@gmail.com
            </a>
          </p>

          <p>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
