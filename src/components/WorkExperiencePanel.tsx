"use client";

import { useState } from "react";

interface WorkExperience {
  company: string;
  role: string;
  description: string;
  period: string;
}

const workExperiences: WorkExperience[] = [
  {
    company: "Promofarma",
    role: "Senior Frontend Developer",
    period: "2023 - Present",
    description:
      "Leading frontend development initiatives, implementing modern web technologies, and optimizing user experience for one of Spain's leading e-commerce platforms.",
  },
  {
    company: "Torii Studio",
    role: "Frontend Developer",
    period: "2021 - 2023",
    description:
      "Developed innovative web applications and digital experiences for various clients, focusing on performance and user-centered design.",
  },
  {
    company: "RTVE Lab",
    role: "Frontend Developer",
    period: "2020 - 2021",
    description:
      "Created interactive digital experiences and experimental web projects for Spain's public broadcasting corporation.",
  },
  {
    company: "BoomWriter",
    role: "Frontend Developer",
    period: "2019 - 2020",
    description:
      "Developed educational technology solutions and interactive learning platforms for students and teachers.",
  },
];

const WorkExperiencePanel = ({ showPanel }: { showPanel: boolean }) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-96 bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-500 ease-in-out ${
        showPanel ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-6 h-full overflow-y-auto">
        <a
          href="?"
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </a>

        <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">
          Work Experience
        </h2>

        <div className="space-y-8">
          {workExperiences.map((exp, index) => (
            <div key={index} className="border-l-4 border-purple-600 pl-4 py-2">
              <h3 className="text-xl font-bold text-purple-600 mb-1">
                {exp.company}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 font-semibold mb-1">
                {exp.role}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">
                {exp.period}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkExperiencePanel;
