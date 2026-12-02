import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const SHARED_TOOTH_GEOMETRY = new THREE.CapsuleGeometry(0.5, 0.65, 8, 16);

export interface ToothSpec {
  id: number;
  label: string;
  arch: 'upper' | 'lower';
  position: [number, number, number];
  rotationY: number;
  scale: [number, number, number];
}

const UPPER_NAMES = [
  'Upper Right 2nd Molar',
  'Upper Right 1st Molar',
  'Upper Right 2nd Premolar',
  'Upper Right 1st Premolar',
  'Upper Right Canine',
  'Upper Right Lateral Incisor',
  'Upper Right Central Incisor',
  'Upper Left Central Incisor',
  'Upper Left Lateral Incisor',
  'Upper Left Canine',
  'Upper Left 1st Premolar',
  'Upper Left 2nd Premolar',
  'Upper Left 1st Molar',
  'Upper Left 2nd Molar',
];

const LOWER_NAMES = [
  'Lower Right 2nd Molar',
  'Lower Right 1st Molar',
  'Lower Right 2nd Premolar',
  'Lower Right 1st Premolar',
  'Lower Right Canine',
  'Lower Right Lateral Incisor',
  'Lower Right Central Incisor',
  'Lower Left Central Incisor',
  'Lower Left Lateral Incisor',
  'Lower Left Canine',
  'Lower Left 1st Premolar',
  'Lower Left 2nd Premolar',
  'Lower Left 1st Molar',
  'Lower Left 2nd Molar',
];

export const ALL_TEETH: ToothSpec[] = (() => {
  const teeth: ToothSpec[] = [];
  const countPerArch = 14;

  for (let i = 0; i < countPerArch; i++) {
    const t = (i / (countPerArch - 1)) * 2 - 1; // -1 to 1
    const angle = t * 1.28; // parabolic sweep
    const radiusX = 1.55;
    const radiusZ = 1.85;
    const x = Math.sin(angle) * radiusX;
    const z = Math.cos(angle) * radiusZ - 0.55;

    // Anatomical tooth proportion variation (incisors vs canines vs molars)
    const distFromCenter = Math.abs(t);
    const widthScale = distFromCenter < 0.25 ? 0.24 : distFromCenter < 0.5 ? 0.23 : 0.29;
    const heightScale = distFromCenter < 0.25 ? 0.36 : distFromCenter < 0.45 ? 0.41 : 0.32;
    const depthScale = distFromCenter < 0.45 ? 0.2 : 0.29;

    // Upper arch tooth (IDs 1..14)
    teeth.push({
      id: i + 1,
      label: UPPER_NAMES[i],
      arch: 'upper',
      position: [x, 0.34, z],
      rotationY: angle,
      scale: [widthScale, heightScale, depthScale],
    });

    // Lower arch tooth (IDs 15..28)
    teeth.push({
      id: 15 + i,
      label: LOWER_NAMES[i],
      arch: 'lower',
      position: [x * 0.94, -0.34, z * 0.94],
      rotationY: angle,
      scale: [widthScale * 0.92, heightScale * 0.92, depthScale * 0.94],
    });
  }
  return teeth;
})();

function ToothMesh({
  spec,
  selected,
  hovered,
  onToggle,
  onHover,
}: {
  spec: ToothSpec;
  selected: boolean;
  hovered: boolean;
  onToggle: (id: number) => void;
  onHover: (spec: ToothSpec | null) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const invalidate = useThree((s) => s.invalidate);
  const targetScale = hovered ? 1.12 : selected ? 1.06 : 1;

  useEffect(() => {
    invalidate();
  }, [selected, hovered, invalidate]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const alpha = Math.min(1, delta * 10);
    const tx = spec.scale[0] * targetScale;
    const ty = spec.scale[1] * targetScale;
    const tz = spec.scale[2] * targetScale;
    const s = THREE.MathUtils.lerp(meshRef.current.scale.x, tx, alpha);
    const sy = THREE.MathUtils.lerp(meshRef.current.scale.y, ty, alpha);
    const sz = THREE.MathUtils.lerp(meshRef.current.scale.z, tz, alpha);
    meshRef.current.scale.set(s, sy, sz);
    if (Math.abs(s - tx) > 0.001 || Math.abs(sy - ty) > 0.001 || Math.abs(sz - tz) > 0.001) {
      invalidate();
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={SHARED_TOOTH_GEOMETRY}
      position={spec.position}
      rotation={[0, spec.rotationY, 0]}
      scale={spec.scale}
      onClick={(e) => {
        e.stopPropagation();
        onToggle(spec.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(spec);
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        onHover(null);
      }}
    >
      <meshPhysicalMaterial
        color={selected ? '#E1FC69' : hovered ? '#BAE6FD' : '#7DD3FC'}
        emissive={selected ? '#A3E635' : hovered ? '#38BDF8' : '#1D4ED8'}
        emissiveIntensity={selected ? 0.55 : hovered ? 0.42 : 0.22}
        roughness={0.08}
        metalness={0.08}
        reflectivity={1}
        clearcoat={1}
        clearcoatRoughness={0.05}
        envMapIntensity={1.6}
        transparent
        opacity={selected ? 0.98 : 0.84}
      />
    </mesh>
  );
}

function ArchScene({
  selectedTeeth,
  onToggleTooth,
  openBite,
  onHoverTooth,
}: {
  selectedTeeth: number[];
  onToggleTooth: (id: number) => void;
  openBite: boolean;
  onHoverTooth: (spec: ToothSpec | null) => void;
}) {
  const upperGroupRef = useRef<THREE.Group>(null);
  const lowerGroupRef = useRef<THREE.Group>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    invalidate();
  }, [openBite, invalidate]);

  useFrame((_, delta) => {
    const alpha = Math.min(1, delta * 6);
    const targetUpperRot = openBite ? -0.18 : 0;
    const targetLowerRot = openBite ? 0.34 : 0;
    const targetLowerY = openBite ? -0.18 : 0;
    let moving = false;

    if (upperGroupRef.current) {
      upperGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        upperGroupRef.current.rotation.x,
        targetUpperRot,
        alpha
      );
      if (Math.abs(upperGroupRef.current.rotation.x - targetUpperRot) > 0.001) moving = true;
    }
    if (lowerGroupRef.current) {
      lowerGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        lowerGroupRef.current.rotation.x,
        targetLowerRot,
        alpha
      );
      lowerGroupRef.current.position.y = THREE.MathUtils.lerp(
        lowerGroupRef.current.position.y,
        targetLowerY,
        alpha
      );
      if (
        Math.abs(lowerGroupRef.current.rotation.x - targetLowerRot) > 0.001 ||
        Math.abs(lowerGroupRef.current.position.y - targetLowerY) > 0.001
      ) {
        moving = true;
      }
    }
    if (moving) invalidate();
  });

  const handleHover = (spec: ToothSpec | null) => {
    setHoveredId(spec ? spec.id : null);
    onHoverTooth(spec);
  };

  const upperTeeth = ALL_TEETH.filter((t) => t.arch === 'upper');
  const lowerTeeth = ALL_TEETH.filter((t) => t.arch === 'lower');

  return (
    <>
      <ambientLight intensity={0.75} color="#DBEAFE" />
      <directionalLight position={[4, 6, 5]} intensity={1.9} color="#FFFFFF" />
      <directionalLight position={[-4, -3, -3]} intensity={0.9} color="#38BDF8" />
      <pointLight position={[0, 1.5, 2.5]} intensity={1.2} color="#E0F2FE" />

      {/* Local procedural reflections without external HDR network requests */}
      <Environment resolution={64}>
        <Lightformer
          form="ring"
          intensity={2}
          color="#FFFFFF"
          position={[0, 4, 3]}
          scale={5}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#38BDF8"
          position={[-4, 1, 2]}
          scale={[4, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#E1FC69"
          position={[4, -2, 2]}
          scale={[3, 2, 1]}
        />
      </Environment>

      <group position={[0, 0, -0.2]}>
        <group ref={upperGroupRef}>
          {upperTeeth.map((spec) => (
            <ToothMesh
              key={spec.id}
              spec={spec}
              selected={selectedTeeth.includes(spec.id)}
              hovered={hoveredId === spec.id}
              onToggle={onToggleTooth}
              onHover={handleHover}
            />
          ))}
        </group>

        <group ref={lowerGroupRef}>
          {lowerTeeth.map((spec) => (
            <ToothMesh
              key={spec.id}
              spec={spec}
              selected={selectedTeeth.includes(spec.id)}
              hovered={hoveredId === spec.id}
              onToggle={onToggleTooth}
              onHover={handleHover}
            />
          ))}
        </group>
      </group>

      {/* Disable scroll-wheel zoom so page scrolling is never hijacked */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.72}
      />
    </>
  );
}

export default function DentalArch3D({
  selectedTeeth,
  onToggleTooth,
  openBite,
  onHoverTooth,
}: {
  selectedTeeth: number[];
  onToggleTooth: (id: number) => void;
  openBite: boolean;
  onHoverTooth: (spec: ToothSpec | null) => void;
}) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.35, 4.35], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full touch-pan-y"
    >
      <ArchScene
        selectedTeeth={selectedTeeth}
        onToggleTooth={onToggleTooth}
        openBite={openBite}
        onHoverTooth={onHoverTooth}
      />
    </Canvas>
  );
}
