import { useRef, useMemo, useEffect, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree, RootState } from '@react-three/fiber';
import { Text, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useSceneStore } from '@/store/sceneStore';

function NeonRing({ radius, color, speed, thickness = 0.02 }: { radius: number; color: string; speed: number; thickness?: number }) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state: RootState) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.3;
      ringRef.current.rotation.y = state.clock.elapsedTime * speed * 0.5;
    }
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, thickness, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        toneMapped={false}
      />
    </mesh>
  );
}

function HolographicLogo({ onAnimationComplete }: { onAnimationComplete: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const [scale, setScale] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setScale(1), 500);
    const timer3 = setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onAnimationComplete();
      }
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer3);
      if (!completedRef.current) {
        completedRef.current = true;
        onAnimationComplete();
      }
    };
  }, [onAnimationComplete]);

  useFrame((state: RootState) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
      const targetScale = scale;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);
    }
  });

  return (
    <group ref={groupRef} scale={0}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Text
          fontSize={1.2}
          color="#a78bfa"
          anchorX="center"
          anchorY="middle"
        >
          BES
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#a78bfa"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </Text>
      </Float>

      <NeonRing radius={2} color="#a78bfa" speed={0.8} />
      <NeonRing radius={2.3} color="#22d3ee" speed={0.6} thickness={0.015} />
      <NeonRing radius={2.6} color="#c084fc" speed={0.4} thickness={0.01} />
    </group>
  );
}

function ParticleField() {
  const count = 500;
  const mesh = useRef<THREE.Points>(null);

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 20 + 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state: RootState) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.05;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.025) * 0.1;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#a78bfa"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function CyberGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state: RootState) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.elapsedTime * 2) % 10;
    }
  });

  return (
    <group position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper
        ref={gridRef}
        args={[100, 50, '#a78bfa', '#22d3ee']}
        position={[0, 0, 0]}
      />
    </group>
  );
}

function FloatingBuildings() {
  const buildings = useMemo(() => {
    const items = [];
    for (let i = 0; i < 30; i++) {
      items.push({
        position: [
          (Math.random() - 0.5) * 40,
          Math.random() * 5 - 8,
          (Math.random() - 0.5) * 40 - 10
        ] as [number, number, number],
        height: Math.random() * 3 + 1,
        width: Math.random() * 0.5 + 0.3,
      });
    }
    return items;
  }, []);

  return (
    <group>
      {buildings.map((building, i) => (
        <mesh key={i} position={building.position}>
          <boxGeometry args={[building.width, building.height, building.width]} />
          <meshStandardMaterial
            color="#1e1b4b"
            emissive="#4c1d95"
            emissiveIntensity={0.3}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

function CameraAnimation({ introComplete }: { introComplete: boolean }) {
  const { camera } = useThree();
  const targetPosition = useRef(new THREE.Vector3(0, 0, 8));

  useFrame(() => {
    if (!introComplete) {
      camera.position.lerp(targetPosition.current, 0.02);
      camera.lookAt(0, 0, 0);
    }
  });

  useEffect(() => {
    camera.position.set(0, 2, 15);
  }, [camera]);

  return null;
}

function Scene({ onComplete }: { onComplete: () => void }) {
  const [animationDone, setAnimationDone] = useState(false);

  const handleComplete = useCallback(() => {
    if (!animationDone) {
      setAnimationDone(true);
      onComplete();
    }
  }, [onComplete, animationDone]);

  return (
    <>
      <CameraAnimation introComplete={animationDone} />
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#a78bfa" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#22d3ee" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#c084fc"
      />

      <Stars radius={100} depth={50} count={2000} factor={4} fade speed={1} />
      <ParticleField />
      <CyberGrid />
      <FloatingBuildings />
      <HolographicLogo onAnimationComplete={handleComplete} />

      <fog attach="fog" args={['#0a0a1a', 10, 50]} />
    </>
  );
}

interface IntroSceneProps {
  onComplete: () => void;
}

export function IntroScene({ onComplete }: IntroSceneProps) {
  const [showSkip, setShowSkip] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const setIntroComplete = useSceneStore((state) => state.setIntroComplete);
  const completedRef = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 1500);
    return () => {
      clearTimeout(timer);
      if (!completedRef.current) {
        completedRef.current = true;
        setIntroComplete(true);
        onComplete();
      }
    };
  }, [setIntroComplete, onComplete]);

  const handleComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsExiting(true);
    setTimeout(() => {
      setIntroComplete(true);
      onComplete();
    }, 800);
  }, [setIntroComplete, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#0a0a1a] transition-opacity duration-800 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <Canvas
        camera={{ position: [0, 2, 15], fov: 60 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <Scene onComplete={handleComplete} />
      </Canvas>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="font-rajdhani text-lg text-white/60 mb-4 animate-pulse">
          Memuat Pengalaman...
        </p>
        {showSkip && (
          <button
            onClick={handleComplete}
            className="font-rajdhani text-sm text-primary/80 hover:text-primary transition-colors border border-primary/30 hover:border-primary/60 px-6 py-2 rounded-full backdrop-blur-sm animate-fade-in"
          >
            Lewati Intro →
          </button>
        )}
      </div>

      <div className="absolute top-8 left-1/2 -translate-x-1/2">
        <h1 className="font-orbitron text-2xl text-white/80 tracking-widest animate-pulse">
          BADAN EKSEKUTIF SISWA
        </h1>
      </div>
    </div>
  );
}
