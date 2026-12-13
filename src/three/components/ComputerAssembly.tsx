import { AnimatedPart } from "./AnimatedPart";
import { GltfModel } from "./GltfModel";

function getHighlightColor(
  baseColor: string,
  isSelected: boolean,
  isHovered: boolean,
) {
  if (isSelected) return "#38bdf8";
  if (isHovered) return "#7dd3fc";
  return baseColor;
}

export function ComputerAssembly() {
  return (
    <group position={[0, 0, 0]}>
      {/* ================= CHASSI ESTÁTICO DO GABINETE ================= */}
      {/* Base, topo, traseira, frente e fundo fixos (substituível pelo chassi de pc_case.glb) */}
      <group>
        <mesh position={[0, -1.15, 0]} receiveShadow castShadow>
          <boxGeometry args={[2.4, 0.1, 1.2]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
        <mesh position={[0, 1.15, 0]} receiveShadow castShadow>
          <boxGeometry args={[2.4, 0.1, 1.2]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
        <mesh position={[-1.15, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.1, 2.2, 1.2]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
        <mesh position={[1.15, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.1, 2.2, 1.2]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.5}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0, 0, -0.55]} receiveShadow>
          <boxGeometry args={[2.2, 2.2, 0.08]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      </group>

      {/* ================= 1. CABO DE ALIMENTAÇÃO (PROCEDURAL) ================= */}
      <AnimatedPart
        componentId="power-cable"
        installedPosition={[-1.35, -0.82, -0.1]}
        removedPosition={[-1.85, -1.08, 0.45]}
        removedRotation={[0, 0.4, Math.PI / 2]}
      >
        {({ isSelected, isHovered }) => (
          <group>
            <mesh castShadow>
              <boxGeometry args={[0.35, 0.22, 0.28]} />
              <meshStandardMaterial
                color={getHighlightColor("#111827", isSelected, isHovered)}
              />
            </mesh>
            <mesh
              position={[-0.35, -0.1, 0]}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
            >
              <cylinderGeometry args={[0.04, 0.04, 0.5, 12]} />
              <meshStandardMaterial color="#090d16" />
            </mesh>
          </group>
        )}
      </AnimatedPart>

      {/* ================= 2. FONTE DE ALIMENTAÇÃO / PSU ================= */}
      <AnimatedPart
        componentId="psu"
        installedPosition={[-0.86, -0.54, -0.24]}
        removedPosition={[-2.15, -0.92, 1.15]}
        removedRotation={[0, 0.35, 0]}
      >
        {({ isSelected, isHovered, isCleaned }) => (
          <GltfModel
            url="/models/psu.glb"
            scale={0.25}
            rotation={[Math.PI / 2, -Math.PI / 2, 0]}
            isSelected={isSelected}
            isHovered={isHovered}
            isCleaned={isCleaned}
          />
        )}
      </AnimatedPart>

      {/* ================= 3. PLACA-MÃE (MOTHERBOARD) ================= */}
      <AnimatedPart
        componentId="motherboard"
        installedPosition={[-0.39, 0.35, -0.5]}
        removedPosition={[2.25, -1.12, 0.95]}
        removedRotation={[-Math.PI / 2, 0, -0.2]}
      >
        {({ isSelected, isHovered, isCleaned }) => (
          <GltfModel
            url="/models/motherboard.glb"
            scale={1}
            rotation={[Math.PI / 2, -1.575, 0]}
            isSelected={isSelected}
            isHovered={isHovered}
            isCleaned={isCleaned}
          />
        )}
      </AnimatedPart>

      {/* ================= 4. F-PANEL (PINOS + CONECTOR PROCEDURAL) ================= */}
      {/* Base de pinos dourados na borda inferior direita da placa-mãe */}
      <mesh position={[0.3, -0.18, -0.39]}>
        <boxGeometry args={[0.2, 0.06, 0.06]} />
        <meshStandardMaterial
          color="#eab308"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      <AnimatedPart
        componentId="f-panel"
        installedPosition={[0.3, -0.18, -0.33]}
        removedPosition={[0.65, -0.78, -0.15]}
        removedRotation={[0.45, 0.25, -0.35]}
      >
        {({ isSelected, isHovered }) => (
          <group>
            {/* Conector Power SW */}
            <mesh position={[-0.045, 0, 0]}  castShadow>
              <boxGeometry args={[0.08, 0.055, 0.09]} />
              <meshStandardMaterial
                color={getHighlightColor("#1e293b", isSelected, isHovered)}
              />
            </mesh>
            {/* Conector Reset SW / LEDs */}
            <mesh position={[0.045, 0, 0]} castShadow>
              <boxGeometry args={[0.08, 0.055, 0.09]} />
              <meshStandardMaterial
                color={getHighlightColor("#2563eb", isSelected, isHovered)}
              />
            </mesh>
            {/* Chicote de fios */}
            <mesh position={[0.08, -0.18, 0.05]} rotation={[0.35, 0, -0.4]}>
              <cylinderGeometry args={[0.016, 0.016, 0.38, 8]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
          </group>
        )}
      </AnimatedPart>

      {/* ================= 5. MEMÓRIA RAM (GLB ATIVO) ================= */}
      <AnimatedPart
        componentId="ram"
        installedPosition={[-0.053, 0.234, -0.4]}
        removedPosition={[1.85, -1.14, -0.35]}
        removedRotation={[Math.PI / 2, 0, 0.3]}
      >
        {({ isSelected, isHovered, isCleaned }) => (
          <GltfModel
            url="/models/ram_stick.glb"
            scale={0.048}
            rotation={[0, Math.PI / 2, Math.PI / 2]}
            isSelected={isSelected}
            isHovered={isHovered}
            isCleaned={isCleaned}
          />
        )}
      </AnimatedPart>

      {/* ================= 6. COOLER DO PROCESSADOR ================= */}
      <AnimatedPart
        componentId="cpu-cooler"
        installedPosition={[-0.05, 0.51, -0.3]}
        removedPosition={[1.85, -0.95, 0.32]}
        removedRotation={[-Math.PI / 2, 0, 0]}
      >
        {({ isSelected, isHovered, isCleaned }) => (
          <GltfModel
            url="/models/cooler.glb"
            scale={0.25}
            rotation={[Math.PI / 2, 0, 0]}
            isSelected={isSelected}
            isHovered={isHovered}
            isCleaned={isCleaned}
          />
        )}
      </AnimatedPart>

      {/* ================= 7. UNIDADE SSD ================= */}
      <AnimatedPart
        componentId="ssd"
        installedPosition={[0.8, 0.6, -0.55]}
        removedPosition={[1.75, -1.14, 1.35]}
        removedRotation={[0, 0.25, 0]}
      >
        {({ isSelected, isHovered, isCleaned }) => (
          <GltfModel
            url="/models/ssd2.glb"
            scale={0.55}
            rotation={[Math.PI / 2, 0, 0]}
            isSelected={isSelected}
            isHovered={isHovered}
            isCleaned={isCleaned}
          />
        )}
      </AnimatedPart>

      {/* ================= 8. TAMPA LATERAL DO GABINETE (PC-CASE) ================= */}
      <AnimatedPart
        componentId="pc-case"
        installedPosition={[0, 0, 0.62]}
        removedPosition={[-2.45, -1.13, 0.1]}
        removedRotation={[-Math.PI / 2, 0, 0.15]}
      >
        {({ isSelected, isHovered }) => (
          /* Quando tiver a tampa de pc_case.glb separada, substitua pelo <GltfModel> */
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.38, 2.38, 0.05]} />
            <meshStandardMaterial
              color={getHighlightColor("#475569", isSelected, isHovered)}
              transparent
              opacity={0.76}
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
        )}
      </AnimatedPart>
    </group>
  );
}
