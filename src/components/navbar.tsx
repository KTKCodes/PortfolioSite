import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
<nav className="bg-white border-b border-zinc-200 fixed top-0 left-0 w-full z-50">
      <div className="flex justify-between items-center max-w-6xl mx-auto px-6 py-4">
        <span className="font-semibold text-2xl tracking-wide">Katie Karcheski</span>
        <ul className="hidden md:flex gap-6">
          <li>
            <a className="text-lg font-medium text-zinc-400 hover:text-zinc-900 transition-colors duration-300" href="#gallery">Gallery</a>
          </li>
          <li>
            <a className="text-lg font-medium text-zinc-400 hover:text-zinc-900 transition-colors duration-300" href="#about">About</a>
          </li>
          <li>
            <a className="text-lg font-medium text-zinc-400 hover:text-zinc-900 transition-colors duration-300" href="contact">Contact</a>
          </li>
        </ul>
        <button 
            onClick={() => setIsOpen(!isOpen)}
            className="block md:hidden text-zinc-600 hover:text-zinc-900 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t border-zinc-100 px-6 py-4 space-y-4 shadow-inner">
          <a className="block text-lg font-medium text-zinc-600 hover:text-zinc-900" href="#gallery" onClick={() => setIsOpen(false)}>Gallery</a>
          <a className="block text-lg font-medium text-zinc-600 hover:text-zinc-900" href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a className="block text-lg font-medium text-zinc-600 hover:text-zinc-900" href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
    );
}