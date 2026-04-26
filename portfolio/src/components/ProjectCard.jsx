import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
      <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
      <p className="text-gray-300 mb-4">{project.description}</p>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-cyan-400 mb-2">Tech Stack:</h4>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, index) => (
            <span key={index} className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-cyan-400 mb-2">Highlights:</h4>
        <ul className="text-gray-300 text-sm space-y-1">
          {project.highlights.map((highlight, index) => (
            <li key={index} className="flex items-start">
              <span className="text-cyan-400 mr-2">•</span>
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-3">
        <a href={project.github} target="_blank" rel="noopener noreferrer"
           className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
          GitHub
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer"
             className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
            Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;