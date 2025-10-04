"use client";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-blue-600 text-white flex items-center justify-between px-6 py-3 shadow-md">
      {/* Left - Pic */}
      <div className="flex items-center gap-2">
        <Image
          src="/iramlali.jpg" // apni pic ka path yahan do (public folder me save karo)
          alt="Profile"
          width={40}
          height={40}
          className="rounded-full"
        />
      </div>

      {/* Center - Name */}
      <h1 className="text-lg font-bold">iramshehzadi</h1>

      {/* Right - Links */}
      <div className="flex gap-6">
        <Link href="/" className="hover:text-gray-200">Home</Link>
        <Link href="/about" className="hover:text-gray-200">About</Link>
        <Link href="/projects" className="hover:text-gray-200">Projects</Link>
        <Link href="/contact" className="hover:text-gray-200">Contact</Link>
      </div>
    </nav>
  );
}
