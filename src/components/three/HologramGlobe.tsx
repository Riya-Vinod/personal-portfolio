import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

const GlobeCore: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.004;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= 0.002;
      wireRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <group>
      {/* Outer glow sphere */}
      <Sphere args={[1.6, 32, 32]}>
        <meshBasicMaterial color="#00f5ff" transparent opacity={0.03} side={THREE.BackSide} />
      </Sphere>

      {/* Main distorted sphere */}
      <Sphere ref={meshRef} args={[1.2, 64, 64]}>
        <MeshDistortMaterial
          color="#0ea5e9"
          emissive="#00f5ff"
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.1}
          distort={0.35}
          speed={1.5}
          transparent
          opacity={0.85}
        />
      </Sphere>

      {/* Wireframe sphere */}
      <Sphere ref={wireRef} args={[1.35, 24, 24]}>
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.3} />
      </Sphere>

      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.6, 0.01, 16, 100]} />
        <meshBasicMaterial color="#00f5ff" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.55, 0.005, 16, 100]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
      </mesh>
    </group>
  );
};

const OrbitingDot: React.FC<{ radius: number; speed: number; color: string; offset: number }> = ({
  radius, speed, color, offset,
}) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.elapsedTime * speed + offset;
      ref.current.position.x = Math.cos(t) * radius;
      ref.current.position.z = Math.sin(t) * radius;
      ref.current.position.y = Math.sin(t * 0.5) * 0.3;
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
};

const HologramGlobe: React.FC = () => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} color="#00f5ff" intensity={2} />
        <pointLight position={[-5, -5, -5]} color="#8b5cf6" intensity={1.5} />
        <Stars radius={80} depth={50} count={1000} factor={3} fade speed={0.5} />
        <GlobeCore />
        <OrbitingDot radius={1.8} speed={0.8} color="#00f5ff" offset={0} />
        <OrbitingDot radius={2} speed={0.5} color="#8b5cf6" offset={2} />
        <OrbitingDot radius={1.7} speed={1.2} color="#f0abfc" offset={4} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default HologramGlobe;
