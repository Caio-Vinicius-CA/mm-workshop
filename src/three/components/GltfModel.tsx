import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { Color, Mesh, MeshStandardMaterial } from 'three';

interface GltfModelProps {
  url: string;
  scale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  isSelected?: boolean;
  isHovered?: boolean;
  isCleaned?: boolean;
}

export function GltfModel({
  url,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  isSelected = false,
  isHovered = false,
  isCleaned = true,
}: GltfModelProps) {
  const { scene } = useGLTF(url);

  // Clona a cena e os materiais para isolar destaque e estado de limpeza por peça
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child instanceof Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          child.material = child.material.clone();
          child.userData.originalColor = child.material.color?.clone();
          child.userData.originalRoughness = child.material.roughness ?? 0.5;
        }
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    clonedScene.traverse((child) => {
      if (child instanceof Mesh && child.material instanceof MeshStandardMaterial) {
        const origColor: Color | undefined = child.userData.originalColor;
        const origRoughness: number = child.userData.originalRoughness ?? 0.5;

        // 1. Efeito visual de limpeza vs. poeira
        if (origColor) {
          if (isCleaned) {
            child.material.color.copy(origColor);
            child.material.roughness = origRoughness;
          } else {
            // Mistura a cor original com cinza-poeira e deixa a superfície fosca
            child.material.color.copy(origColor).lerp(new Color('#78716c'), 0.45);
            child.material.roughness = Math.min(1, origRoughness + 0.35);
          }
        }

        // 2. Destaque emissivo de seleção ou hover
        if (isSelected) {
          child.material.emissive.set('#0284c7');
          child.material.emissiveIntensity = 0.45;
        } else if (isHovered) {
          child.material.emissive.set('#38bdf8');
          child.material.emissiveIntensity = 0.25;
        } else {
          child.material.emissive.set('#000000');
          child.material.emissiveIntensity = 0;
        }
      }
    });
  }, [clonedScene, isSelected, isHovered, isCleaned]);

  return (
    <primitive
      object={clonedScene}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
}