import { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useCharacterAnimation } from "../hooks/useCharacterAnimation";
import { FrontSide } from "three";
import type { Group, SkinnedMesh, Material, MeshStandardMaterial } from "three";

export default function AnimatedCharacter() {
  const groupRef = useRef<Group>(null);
  const { scene, animations } = useGLTF("/model.glb");

  const { actions, mixer } = useAnimations(animations, scene);

  // Material fix
  useEffect(() => {
    let meshIndex = 0;
    scene.traverse((child) => {
      if ((child as SkinnedMesh).isSkinnedMesh) {
        const mesh = child as SkinnedMesh;
        mesh.frustumCulled = false;
        mesh.renderOrder = meshIndex++;

        const fixMaterial = (mat: Material) => {
          const m = mat as MeshStandardMaterial;
          if (m.transparent) {
            m.transparent = false;
            m.alphaTest = 0.5;
            m.depthWrite = true;
          }
          m.depthWrite = true;
          m.side = FrontSide;
        };

        if (Array.isArray(mesh.material)) {
          mesh.material.forEach(fixMaterial);
        } else {
          fixMaterial(mesh.material);
        }
      }
    });
  }, [scene]);

  useCharacterAnimation(actions, mixer, groupRef);

  return (
    <group ref={groupRef} position={[START_X, -1.8, 0]} rotation={[0, -Math.PI / 2, 0]}>
      <primitive object={scene} scale={1.8} />
    </group>
  );
}

const START_X = 6;

useGLTF.preload("/model.glb");
