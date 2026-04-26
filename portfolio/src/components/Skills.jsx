import React from 'react';
import skills from '../data/skills';

const Skills = () => {
  const skillCategories = [
    { title: "Frontend", data: skills.frontend },
    { title: "Backend", data: skills.backend },
    { title: "Performance", data: skills.performance },
    { title: "AI & Automation", data: skills.automation },
    { title: "Dev Tools", data: skills.tools }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-white mb-12">Skills</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.data.map((skill, skillIndex) => (
                  <span key={skillIndex} className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;