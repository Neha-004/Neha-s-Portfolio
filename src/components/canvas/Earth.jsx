import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "../Loader";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");
  const earthRef = useRef();

  // 🌎 Rotate Earth smoothly on its own axis
  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.002;
    }
  });

  return (
    // Shifted slightly left (x = 0.8 instead of 1.5) to prevent cutoff
    <group ref={earthRef} position={[0.8, -0.5, 0]}>
      {/* Increased size but kept balanced */}
      <primitive object={earth.scene} scale={1.8} />
    </group>
  );
};

const EarthCanvas = () => {
  return (
    <Canvas
      shadows
      frameloop="always"
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-8, 5, 10],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        {/* Earth stays fixed — no camera movement */}
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        <Earth />
        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
