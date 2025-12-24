import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { TorusKnot, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

const FloatingBreadShape = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.cos(t / 4) / 2;
    meshRef.current.rotation.y = Math.sin(t / 4) / 2;
    meshRef.current.rotation.z = Math.sin(t / 1.5) / 2;
    // Gentle floating movement on position
    meshRef.current.position.y = Math.sin(t / 2) * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <TorusKnot ref={meshRef} args={[9, 3, 128, 16]} scale={0.4}>
        {/* @ts-ignore */}
        <meshStandardMaterial 
            color="#C5A059" 
            roughness={0.3} 
            metalness={0.8}
            wireframe={true} 
            emissive="#C5A059"
            emissiveIntensity={0.1}
        />
      </TorusKnot>
    </Float>
  );
};

interface ThreeBackgroundProps {
  activeIndex?: number;
}

const ThreeBackground: React.FC<ThreeBackgroundProps> = ({ activeIndex }) => {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 bg-gradient-to-b from-charcoal via-charcoal to-black opacity-90">
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        {/* @ts-ignore */}
        <ambientLight intensity={0.5} />
        {/* @ts-ignore */}
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#C5A059" />
        {/* @ts-ignore */}
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="white" />
        <FloatingBreadShape />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;