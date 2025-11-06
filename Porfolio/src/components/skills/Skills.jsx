import React from "react";
import SkillsLevel from "./SkillsLevel.jsx";
import DomeGallery from "./DomeGallery.jsx";

const Skills = () => {
  return (
    <>
      <section
        id="about"
        className="bg-white dark:bg-slate-800 dark:text-white"
      >
        <div className="container md:w-[70%] sm:py-16 py-10">
          <div className="grid items-center justify-center gap-4 grid-cols-1 sm:grid-cols-2">
            <div className="sm:order-2 relative font-bold mx-auto">
              <div className="text-6xl xl:text-8xl font-bold text-black/5 dark:text-gray-700">
                SKILLS
              </div>
              <h1 className="absolute top-1/3 text-3xl translate-x-8 -translate-y-2 lg:text-4xl lg:translate-x-4 lg:-translate-y-3 xl:text-6xl">
                Skills
              </h1>
            </div>
            {/* <div className="sm:order-1 text-slate-500">
              <SkillsLevel skillName="HTML" percentage="90%" />
              <SkillsLevel skillName="CSS" percentage="80%" />
              <SkillsLevel skillName="JS" percentage="70%" />
            </div> */}
            <div className="w-full h-72 border border-primary rounded-xl overflow-hidden">
              <DomeGallery fitBasis="max" grayscale={false} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;
