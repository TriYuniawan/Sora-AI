"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        // Scroll ke bawah ➜ hide navbar
        setShowNavbar(false);
      } else {
        // Scroll ke atas ➜ show navbar
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 p-4 transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      } md:text-black text-white`}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-black">
          Component
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="black"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Links */}
        <div
          className={`${
            isOpen ? "block text-white" : "hidden"
          } md:flex md:items-center md:space-x-6 absolute md:static top-16 left-0 w-full md:w-auto bg-gray-900 md:bg-transparent p-4 md:p-0 flex flex-col md:flex-row space-y-4 md:space-y-0 md:text-black`}
        >
          <Link
            href="/home"
            className="block px-4 py-2 rounded transition md:hover:bg-blue-700"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/product"
            className="block px-4 py-2 rounded transition md:hover:bg-blue-700"
            onClick={() => setIsOpen(false)}
          >
            Product
          </Link>
          <Link
            href="/contact"
            className="block px-4 py-2 rounded transition md:hover:bg-blue-700"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>

          {/* Checkout visible in hamburger */}
          <Link
            href="/checkout"
            className="block md:hidden w-full text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition"
            onClick={() => setIsOpen(false)}
          >
            Checkout
          </Link>
        </div>

        {/* Checkout visible in desktop */}
        <Link
          href="/checkout"
          className="hidden md:inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition"
        >
          Checkout
        </Link>
      </div>
    </nav>
  );
}
