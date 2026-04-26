import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-white mb-8">Get In Touch</h2>
        <p className="text-gray-300 mb-8">
          I'm always interested in new opportunities and collaborations. Feel free to reach out!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://github.com/WindFaculty" target="_blank" rel="noopener noreferrer"
             className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
            <span>GitHub</span>
          </a>
          <a href="mailto:khoa@example.com"
             className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
            <span>Email</span>
          </a>
          <a href="https://linkedin.com/in/khoa-windfaculty" target="_blank" rel="noopener noreferrer"
             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
            <span>LinkedIn</span>
          </a>
          <a href="/cv.pdf" download
             className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;