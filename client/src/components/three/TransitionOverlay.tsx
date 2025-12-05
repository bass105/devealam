import { useRef } from 'react';
import { Canvas, useFrame, RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/store/sceneStore';

function WaveShader() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float time;
    uniform float progress;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      float wave = sin(uv.x * 10.0 + time * 2.0) * 0.1;
      float line = smoothstep(progress - 0.1 + wave, progress + wave, uv.y);
      
      vec3 color1 = vec3(0.65, 0.55, 0.98);
      vec3 color2 = vec3(0.13, 0.83, 0.93);
      vec3 color = mix(color1, color2, uv.x);
      
      float alpha = (1.0 - line) * (1.0 - progress);
      gl_FragColor = vec4(color, alpha * 0.8);
    }
  `;

  useFrame((state: RootState) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        uniforms={{
          time: { value: 0 },
          progress: { value: 0 },
        }}
      />
    </mesh>
  );
}

function Particles() {
  const count = 100;
  const mesh = useRef<THREE.Points>(null);

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
  }

  useFrame((state: RootState) => {
    if (mesh.current) {
      mesh.current.rotation.z = state.clock.elapsedTime * 0.1;
      const posArray = mesh.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        posArray[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.001;
      }
      mesh.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#a78bfa" transparent opacity={0.6} />
    </points>
  );
}

export function TransitionOverlay() {
  const isTransitioning = useSceneStore((state) => state.isTransitioning);

  if (!isTransitioning) return null;

  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <WaveShader />
        <Particles />
      </Canvas>
    </div>
  );
}
