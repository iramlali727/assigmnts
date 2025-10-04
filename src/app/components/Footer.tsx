"use client";
import { FaWhatsapp, FaGithub, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-4 mt-10">
      <div className="flex justify-center gap-6 text-2xl">
        <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp className="hover:text-green-400" />
        </a>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
          <FaGithub className="hover:text-gray-400" />
        </a>
        <a href="https://facebook.com/yourusername" target="_blank" rel="noopener noreferrer">
          <FaFacebook className="hover:text-blue-400" />
        </a>
      </div>
      <p className="text-center text-sm mt-2">© 2025 iramshehzadi. All rights reserved.</p>
    </footer>
  );
}
