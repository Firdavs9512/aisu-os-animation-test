import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import AnimatedCharacter from "./AnimatedCharacter";

export default function CharacterOverlay() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        right: 0,
        width: "600px",
        height: "600px",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      <Canvas
        camera={{
          position: [0, 1, 3.5],
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={null}>
          <AnimatedCharacter />
        </Suspense>
      </Canvas>
    </div>
  );
}
