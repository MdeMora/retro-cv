"use client";

import { useState } from "react";

interface WorkExperience {
  company: string;
  role: string;
  description: string;
  period: string;
  borderColor: string;
  textColor: string;
}

const workExperiences: WorkExperience[] = [
  {
    company: "Promofarma",
    role: "Frontend Developer",
    period: "2025 - Present",
    description:
      "Part of a mission-critical team maintaining and enhancing the frontend of one of Spain's leading pharmaceutical e-commerce platforms.",
    borderColor: "border-promofarma",
    textColor: "text-promofarma",
  },
  {
    company: "Geek",
    role: "Lead Frontend Developer",
    period: "2023 - 2025",
    description:
      "Architected and led the frontend engineering for a live shopping platform, scaling the product from zero to 50k+ active users.",
    borderColor: "border-geek",
    textColor: "text-geek",
  },
  {
    company: "Torii Studio",
    role: "Frontend Developer",
    period: "2020 - 2023",
    description:
      "Partnered with a premier NYC agency to architect products from the ground up, optimizing frontend workflows to boost KPIs by 10x.",
    borderColor: "border-torii",
    textColor: "text-torii",
  },
  {
    company: "RTVE Lab",
    role: "Frontend Developer",
    period: "2020 - 2021",
    description:
      "Created interactive digital experiences and experimental web projects for Spain's public broadcasting corporation.",
    borderColor: "border-rtve",
    textColor: "text-rtve",
  },
  {
    company: "BoomWriter",
    role: "Junior Frontend Developer",
    period: "2019 - 2020",
    description:
      "Developed educational technology solutions and interactive learning platforms for students and teachers.",
    borderColor: "border-boomwriter",
    textColor: "text-boomwriter",
  },
];

const WorkExperiencePanel = ({
  showPanel,
  onClose,
}: {
  showPanel: boolean;
  onClose: () => void;
}) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full sm:w-full md:w-96 bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-500 ease-in-out ${
        showPanel ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-6 h-full overflow-y-auto">
        <button
          onClick={onClose}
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
        </button>

        <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">
          Work Experience
        </h2>

        <div className="space-y-8">
          {workExperiences.map((exp, index) => (
            <div key={index} className={`border-l-4 ${exp.borderColor} pl-4 py-2`}>
              <h3 className={`text-xl font-bold ${exp.textColor} mb-1`}>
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
