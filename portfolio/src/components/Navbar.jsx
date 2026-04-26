import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-cyan-400 font-bold text-xl">Khoa</div>
        <div className="hidden md:flex space-x-8">
          <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-colors">About</a>
          <a href="#projects" className="text-gray-300 hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#skills" className="text-gray-300 hover:text-cyan-400 transition-colors">Skills</a>
          <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;