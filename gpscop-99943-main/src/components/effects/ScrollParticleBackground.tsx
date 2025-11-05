import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Generate globe with particles
const getGlobePositions = (count: number) => {
  const positions = [];
  const radius = 12; // Increased radius for bigger globe
  
  // Create sphere particles
  for (let i = 0; i < count * 0.85; i++) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * Math.PI * 2;
    
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);
    
    positions.push(x, y, z);
  }
  
  // Add location pins (taller particles)
  const pinCount = Math.floor(count * 0.15);
  for (let i = 0; i < pinCount; i++) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * Math.PI * 2;
    
    const pinHeight = radius + 0.8 + Math.random() * 2; // Taller pins
    const x = pinHeight * Math.sin(phi) * Math.cos(theta);
    const y = pinHeight * Math.sin(phi) * Math.sin(theta);
    const z = pinHeight * Math.cos(phi);
    
    positions.push(x, y, z);
  }
  
  return new Float32Array(positions);
};


interface ParticleSystemProps {
  scrollProgress: number;
}

const ParticleSystem: React.FC<ParticleSystemProps> = ({ scrollProgress }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 15000; // Increased particle count
  
  const globePositions = useMemo(() => getGlobePositions(count), []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Slow rotation around Y axis (vertical)
    pointsRef.current.rotation.y = time * 0.08;
    
    // Very subtle tilt animation
    pointsRef.current.rotation.x = Math.sin(time * 0.1) * 0.05;
  });

  return (
    <Points ref={pointsRef} positions={globePositions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ff6600" // Pure orange
        size={0.18} // Bigger particles
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={1} // Full opacity
      />
    </Points>
  );
};

const ScrollParticleBackground = () => {
  const [scrollProgress, setScrollProgress] = React.useState(0);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      {/* Dark overlay for visibility */}
      <div className="absolute inset-0 bg-black/10 dark:bg-black/30 pointer-events-none" />
      
      <Canvas
        camera={{ position: [0, 0, 18], fov: 80 }} 
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
      >
        <ParticleSystem scrollProgress={scrollProgress} />
      </Canvas>
      
      {/* Enhanced glow for better visibility in all themes */}
      <div className="absolute inset-0 bg-gradient-radial from-orange-600/30 via-orange-600/15 to-transparent pointer-events-none" />
    </div>
  );
};

export default ScrollParticleBackground;
