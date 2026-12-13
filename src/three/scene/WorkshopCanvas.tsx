import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { useWorkshopStore } from "../../store/useWorkshopStore";
import { ComputerAssembly } from "../components/ComputerAssembly";

function AnimationSync() {
  const isAnimating = useWorkshopStore((s) => s.isAnimating);
  const finishAnimation = useWorkshopStore((s) => s.finishAnimation);

  useEffect(() => {
    if (!isAnimating) return;

    const timer = window.setTimeout(() => {
      finishAnimation();
    }, 500);

    return () => window.clearTimeout(timer);
  }, [isAnimating, finishAnimation]);

  return null;
}

export function WorkshopCanvas() {
  const selectComponent = useWorkshopStore((s) => s.selectComponent);

  return (
    <div className="h-full w-full bg-slate-950">
      <Canvas
        shadows
        camera={{ position: [0, 1.4, 4.6], fov: 45 }}
        onPointerMissed={() => selectComponent(null)}
      >
        <color attach="background" args={["#0b1120"]} />

        {/* Iluminação da oficina */}
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[4, 7, 5]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-3, 3, 3]} intensity={0.5} color="#bae6fd" />
        <Environment preset="city" />

        {/* Bancada de trabalho */}
        <mesh position={[0, -1.25, 0.2]} receiveShadow>
          <boxGeometry args={[7.5, 0.15, 4.2]} />
          <meshStandardMaterial color="#334155" roughness={0.75} />
        </mesh>

        <ContactShadows
          position={[0, -1.17, 0.2]}
          opacity={0.45}
          scale={9}
          blur={2}
        />

        {/* Computador e peças interativas */}
        <Suspense fallback={null}>
          <ComputerAssembly />
        </Suspense>

        {/* Controles de câmera com limites para não atravessar a mesa */}
        <OrbitControls
          makeDefault
          minDistance={2.2}
          maxDistance={7.5}
          maxPolarAngle={Math.PI / 2 - 0.05}
        />

        <AnimationSync />
      </Canvas>
    </div>
  );
}
