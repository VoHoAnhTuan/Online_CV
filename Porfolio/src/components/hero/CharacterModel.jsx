import React from "react";
import { useGLTF } from "@react-three/drei";

const CharacterModel = () => {
  // Use the public path to the GLB file
  // This hook loads the model data, including geometry, materials, and potential animations
  const { scene } = useGLTF("/character.glb");

  // Optional: Rotate the model slightly so it faces the camera
  scene.rotation.y = Math.PI * -0.05;
  return (
    // The 'primitive' component renders the loaded Three.js scene object
    // You can adjust position and scale here
    <primitive object={scene} scale={1.5} position={[0, -1.5, 0]} />
  )
};

// Preload the model so it loads faster on subsequent visits (optional)
useGLTF.preload('/character.glb');

export default CharacterModel;
