import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, ContactShadows, Sparkles, Environment } from '@react-three/drei';
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/* Modern two-storey house (white + charcoal, flat roof, warm windows) */
/* ------------------------------------------------------------------ */
function ModernHouse({ hovered }) {
  const group = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      const target = hovered ? 0.5 : t * 0.16;
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, target, 0.05);
      group.current.position.y = Math.sin(t * 0.8) * 0.03;
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.3 + Math.sin(t * 1.8) * 0.08;
    }
  });

  // palette
  const white = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f4f6f8', roughness: 0.55, metalness: 0.05 }), []);
  const charcoal = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2b2f36', roughness: 0.5, metalness: 0.2 }), []);
  const roofMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#22262c', roughness: 0.45, metalness: 0.25 }), []);
  const warmGlass = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: '#ffd9a0',
      emissive: '#ffb457',
      emissiveIntensity: 0.85,
      roughness: 0.15,
      metalness: 0.1,
    }),
    []
  );
  const coolGlass = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: '#dff2ff',
      emissive: '#8fd1ff',
      emissiveIntensity: 0.25,
      roughness: 0.1,
      metalness: 0.2,
    }),
    []
  );
  const ground = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e3e8da', roughness: 0.9 }), []);

  const box = (args, position, material, key) => (
    <mesh key={key} position={position} material={material} castShadow receiveShadow>
      <boxGeometry args={args} />
    </mesh>
  );

  // window helper: dark frame + glowing pane
  const window = (position, size, mat, key) => (
    <group key={key} position={position}>
      <mesh castShadow>
        <boxGeometry args={[size[0] + 0.12, size[1] + 0.12, 0.08]} />
        <primitive object={charcoal} attach="material" />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[size[0], size[1], 0.06]} />
        <primitive object={mat} attach="material" />
      </mesh>
    </group>
  );

  return (
    <group ref={group} position={[0, -0.55, 0]} scale={0.92}>
      {/* soft glow on ground */}
      <mesh ref={glowRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]}>
        <circleGeometry args={[3.4, 64]} />
        <meshBasicMaterial color="#a3e635" transparent opacity={0.28} />
      </mesh>

      {/* base slab / driveway */}
      <mesh position={[0, -0.82, 0]} receiveShadow material={ground}>
        <boxGeometry args={[5.6, 0.2, 4.4]} />
      </mesh>

      {/* ---- Ground floor ---- */}
      {/* main lower block (white) */}
      {box([3.0, 1.5, 2.6], [-0.5, -0.0, 0], white, 'lf')}
      {/* garage / open bay (dark recess) on the right */}
      {box([2.0, 1.5, 2.4], [1.7, -0.0, 0], charcoal, 'garage')}
      {box([1.7, 1.15, 0.1], [1.7, -0.1, 1.22], warmGlass, 'garageInner')}

      {/* dark accent column front-left */}
      {box([0.3, 1.6, 0.3], [-1.85, 0.0, 1.15], charcoal, 'col1')}
      {box([0.3, 1.6, 0.3], [0.7, 0.0, 1.15], charcoal, 'col2')}

      {/* ---- First floor slab / overhang ---- */}
      {box([5.0, 0.22, 3.0], [0.1, 0.82, 0], white, 'slab1')}

      {/* ---- Upper floor (white, slightly set back) ---- */}
      {box([3.4, 1.4, 2.4], [-0.35, 1.6, -0.1], white, 'uf')}

      {/* ---- Flat roof with dark fascia + overhang ---- */}
      {box([3.9, 0.18, 2.9], [-0.35, 2.38, -0.1], roofMat, 'roof')}
      {box([4.0, 0.1, 3.0], [-0.35, 2.28, -0.1], charcoal, 'fascia')}

      {/* ---- Ground floor windows (warm glow) ---- */}
      {window([-1.1, 0.1, 1.32], [0.8, 0.7], warmGlass, 'w1')}
      {window([0.0, 0.1, 1.32], [0.7, 0.7], coolGlass, 'w2')}

      {/* ---- Door ---- */}
      <group position={[-1.9, -0.15, 1.34]}>
        <mesh castShadow material={charcoal}>
          <boxGeometry args={[0.7, 1.3, 0.1]} />
        </mesh>
        <mesh position={[0.2, 0, 0.06]} material={warmGlass}>
          <boxGeometry args={[0.14, 1.0, 0.04]} />
        </mesh>
      </group>

      {/* ---- Upper floor windows ---- */}
      {window([-1.1, 1.65, 1.14], [0.9, 0.75], warmGlass, 'u1')}
      {window([0.05, 1.65, 1.14], [0.7, 0.75], coolGlass, 'u2')}

      {/* ---- Balcony (upper floor) with railing ---- */}
      <group position={[0.95, 1.0, 1.15]}>
        {/* balcony floor */}
        <mesh position={[0, 0, 0.35]} castShadow receiveShadow material={white}>
          <boxGeometry args={[1.7, 0.1, 0.9]} />
        </mesh>
        {/* railing top bar */}
        <mesh position={[0, 0.5, 0.78]} castShadow material={charcoal}>
          <boxGeometry args={[1.7, 0.07, 0.07]} />
        </mesh>
        {/* railing posts */}
        {[-0.8, -0.4, 0, 0.4, 0.8].map((x, i) => (
          <mesh key={i} position={[x, 0.25, 0.78]} castShadow material={charcoal}>
            <boxGeometry args={[0.05, 0.5, 0.05]} />
          </mesh>
        ))}
        {/* side rails */}
        <mesh position={[-0.85, 0.25, 0.35]} castShadow material={charcoal}>
          <boxGeometry args={[0.05, 0.5, 0.9]} />
        </mesh>
        <mesh position={[0.85, 0.25, 0.35]} castShadow material={charcoal}>
          <boxGeometry args={[0.05, 0.5, 0.9]} />
        </mesh>
      </group>

      {/* ---- Ground-floor porch canopy over door ---- */}
      {box([1.2, 0.1, 0.7], [-1.9, 0.65, 1.45], charcoal, 'canopy')}

      {/* ---- Landscaping: two slim trees ---- */}
      <group position={[-2.7, -0.6, 1.4]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.07, 0.1, 0.9, 12]} />
          <meshStandardMaterial color="#7a5a3c" />
        </mesh>
        <mesh position={[0, 0.7, 0]} castShadow>
          <sphereGeometry args={[0.5, 20, 20]} />
          <meshStandardMaterial color="#5fc98a" roughness={0.8} />
        </mesh>
      </group>
      <group position={[2.8, -0.6, 1.5]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.06, 0.09, 0.7, 12]} />
          <meshStandardMaterial color="#7a5a3c" />
        </mesh>
        <mesh position={[0, 0.55, 0]} castShadow>
          <sphereGeometry args={[0.4, 20, 20]} />
          <meshStandardMaterial color="#7ad7a3" roughness={0.8} />
        </mesh>
      </group>

      {/* small path */}
      <mesh position={[-1.9, -0.7, 2.0]} receiveShadow material={ground}>
        <boxGeometry args={[1.0, 0.05, 1.4]} />
      </mesh>
    </group>
  );
}

export default function HouseScene() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="hero-scene"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title="Drag to rotate • Auto-rotates"
    >
      <Canvas dpr={[1, 2]} camera={{ position: [5.4, 3.2, 6.0], fov: 38 }} shadows>
        <color attach="background" args={['#f2f5ec']} />
        <fog attach="fog" args={['#f2f5ec', 9, 20]} />
        <ambientLight intensity={0.75} />
        <directionalLight
          position={[6, 9, 5]}
          intensity={1.7}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight position={[-6, 4, -4]} intensity={0.5} color="#d8e6c8" />
        <pointLight position={[0, 3, 3]} intensity={0.6} color="#ffd9a0" />

        <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.5}>
          <ModernHouse hovered={hovered} />
        </Float>

        <Sparkles count={30} scale={7} size={2} speed={0.4} color="#a3e635" />
        <ContactShadows position={[0, -1.0, 0]} opacity={0.45} scale={14} blur={2.6} far={5} />
        <Environment preset="city" />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate={!hovered} autoRotateSpeed={0.9} />
      </Canvas>
      <div className="hero-scene-hint">Drag to explore</div>
    </div>
  );
}