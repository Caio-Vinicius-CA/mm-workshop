import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Vector3 } from "three";
import type { ComponentId } from "../../core/domain/entities";
import { useWorkshopStore } from "../../store/useWorkshopStore";

interface AnimatedPartProps {
  componentId: ComponentId;
  installedPosition: [number, number, number];
  removedPosition: [number, number, number];
  installedRotation?: [number, number, number];
  removedRotation?: [number, number, number];
  children: (visualState: {
    isSelected: boolean;
    isHovered: boolean;
    isCleaned: boolean;
    isInstalled: boolean;
  }) => React.ReactNode;
}

export function AnimatedPart({
  componentId,
  installedPosition,
  removedPosition,
  installedRotation = [0, 0, 0],
  removedRotation = [0, 0, 0],
  children,
}: AnimatedPartProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  const instance = useWorkshopStore(
    (s) => s.session.computer.components[componentId],
  );
  const selectedComponentId = useWorkshopStore((s) => s.selectedComponentId);
  const selectComponent = useWorkshopStore((s) => s.selectComponent);

  const isSelected = selectedComponentId === componentId;
  const isInstalled = instance.state.installed;
  const isCleaned = instance.state.cleaned;

  const targetPos = useRef(new Vector3());
  const targetRot = useRef(new Vector3());

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const pos = isInstalled ? installedPosition : removedPosition;
    const rot = isInstalled ? installedRotation : removedRotation;

    targetPos.current.set(pos[0], pos[1], pos[2]);
    targetRot.current.set(rot[0], rot[1], rot[2]);

    const speed = Math.min(1, delta * 6);
    groupRef.current.position.lerp(targetPos.current, speed);
    groupRef.current.rotation.x +=
      (targetRot.current.x - groupRef.current.rotation.x) * speed;
    groupRef.current.rotation.y +=
      (targetRot.current.y - groupRef.current.rotation.y) * speed;
    groupRef.current.rotation.z +=
      (targetRot.current.z - groupRef.current.rotation.z) * speed;
  });

  return (
    <group
      ref={groupRef}
      position={installedPosition}
      rotation={installedRotation}
      onClick={(e) => {
        e.stopPropagation();
        selectComponent(componentId);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {children({ isSelected, isHovered: hovered, isCleaned, isInstalled })}
    </group>
  );
}
