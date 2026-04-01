'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

// Placeholder Geometric "Mannequin" Model if a GLTF is not provided
function PlaceholderMannequin(props: any) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Minimal floating idle animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.05;
    }
  });

  return (
    <group ref={groupRef} {...props} position={[0, -1, 0]}>
      {/* Torso */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.3, 0.25, 0.6, 32]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.2} metalness={0.1} transmission={0.9} thickness={0.5} />
      </mesh>
      {/* Shoulders */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshPhysicalMaterial color="#ff00ff" roughness={0.3} metalness={0.2} emissive="#330033" />
      </mesh>
      {/* Neck/Head stub */}
      <mesh position={[0, 1.7, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.2, 32]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
}

export default function TryOnCanvas() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas shadows camera={{ position: [0, 1.5, 4], fov: 45 }}>
        <color attach="background" args={['#0a0a0a']} />
        
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
        <spotLight position={[-5, 5, -5]} intensity={1.5} color="#ff00ff" />
        <spotLight position={[5, -5, 5]} intensity={1.5} color="#00ffff" />
        
        {/* Environment for reflections */}
        <Environment preset="city" />
        
        {/* The Model */}
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
          <PlaceholderMannequin />
        </Float>

        {/* Floor Shadow */}
        <ContactShadows position={[0, -1.2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />

        <OrbitControls 
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
          minDistance={2}
          maxDistance={6}
        />
      </Canvas>
    </div>
  );
}
