import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-white mb-12">About Me</h2>
        <div className="text-center">
          <p className="text-lg text-gray-300 leading-relaxed">
            I am a third-year Software Engineering student at FPT University HCM. I focus on building practical software products,
            including desktop applications, AI agent systems, automation tools, and high-performance trading backtest systems.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mt-6">
            I enjoy creating solutions that solve real-world problems, with a strong emphasis on performance, architecture, and user experience.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;