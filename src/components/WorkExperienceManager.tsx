"use client";

import { useState } from "react";
import WorkExperiencePanel from "./WorkExperiencePanel";
import LangButton from "./LangButton";
import ThemeButton from "./ThemeButton";
import ArrowIcon from "../icons/ArrowIcon";

export default function WorkExperienceManager() {
  const [showPanel, setShowPanel] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowPanel(true)}
        className="mt-8 text-gray-700 dark:text-white p-2 flex items-center gap-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors m-auto"
      >
        Show more <ArrowIcon size={24} color="currentColor"/>
      </button>
      <div className="flex m-auto gap-4 max-w-32 pt-8">
        <ThemeButton />
        <LangButton />
      </div>
      <WorkExperiencePanel
        showPanel={showPanel}
        onClose={() => setShowPanel(false)}
      />
    </>
  );
}
