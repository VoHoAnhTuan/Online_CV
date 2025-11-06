import React from "react";
// import personImg from "../../assets/Generated Image October 05, 2025 - 1_15AM.png";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import CharacterModel from "./CharacterModel";


const Hero = () => {
  return (
    <>
      <main className="w-full bg-secondary dark:bg-gray-900 dark:text-white">
        
        <div className="container grid grid-cols-1 sm:grid-cols-2 items-center space-x-4 space-y-2 py-12 sm:py-0 sm:h-[600px]">
          <div>
            <div className="space-y-2 grid justify-items-center sm:justify-items-start">
              <p className="uppercase font-bold">Hello</p>
              <p className="text-4xl md:text-6xl font-bold text-black/80 dark:text-white">
                I'm Tuan Vo
              </p>
              <p className="text-3xl text-gray-700 dark:text-white">
                Freelance web & <br /> Full stack Developer
              </p>
              <p className="text-black/75 dark:text-white/70 text-center sm:text-left">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illum
                error explicabo consequatur rem id omnis, ad modi, perferendis
                sit, porro illo vitae praesentium tempora? Temporibus eum
                voluptatibus porro nihil eius?
              </p>
              <a
                href="mailto:hoanhtuan.vo@gmail.com"
                className="inline-block primary-btn px-6"
              >
                Hire me
              </a>
            </div>
          </div>
          <div>
            {/* Image container */}
            {/* <div>
              <img
                src={personImg}
                alt="Not found"
                className="w-full md:max-w-lg mx-auto"
              />
            </div> */}
            <div className="w-full h-[500px]">
              {" "}
              {/* **Must** define a size for the canvas container */}
              <Canvas camera={{ position: [1, 1.5, 4], fov: 45 }}>
                {/* 1. Add Lighting */}
                <ambientLight intensity={0.7} />
                <spotLight
                  position={[10, 10, 10]}
                  angle={0.15}
                  penumbra={1}
                  decay={0}
                  intensity={1}
                />

                {/* 2. Render the Character */}
                <CharacterModel />

                {/* 3. Add Controls (Allows user to drag/rotate the model) */}
                <OrbitControls enableZoom={true} enablePan={true} />
              </Canvas>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Hero;
