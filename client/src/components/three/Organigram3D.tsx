import { useRef, useState, useMemo, Suspense, useCallback, useEffect } from 'react';
import { Canvas, useFrame, useLoader, RootState } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useQuery } from '@tanstack/react-query';
import type { TeamMember } from '@shared/schema';

import presidentImg from '@assets/generated_images/student_president_headshot.png';
import vicePresidentImg from '@assets/generated_images/vice_president_headshot.png';
import secretaryImg from '@assets/generated_images/secretary_headshot.png';
import treasurerImg from '@assets/generated_images/treasurer_headshot.png';
import eventsImg from '@assets/generated_images/events_coordinator_headshot.png';
import mediaImg from '@assets/generated_images/media_coordinator_headshot.png';

const placeholderTeam = [
  { id: '1', name: 'Ahmad Rizki', position: 'Ketua', division: 'Kepemimpinan', photo: presidentImg, order: 1 },
  { id: '2', name: 'Siti Rahma', position: 'Wakil Ketua', division: 'Kepemimpinan', photo: vicePresidentImg, order: 2 },
  { id: '3', name: 'Budi Santoso', position: 'Sekretaris', division: 'Administrasi', photo: secretaryImg, order: 3 },
  { id: '4', name: 'Dewi Lestari', position: 'Bendahara', division: 'Keuangan', photo: treasurerImg, order: 4 },
  { id: '5', name: 'Eko Prasetyo', position: 'Koordinator Acara', division: 'Event & Program', photo: eventsImg, order: 5 },
  { id: '6', name: 'Fatimah Zahra', position: 'Koordinator Media', division: 'Komunikasi', photo: mediaImg, order: 6 },
];

interface MemberWithPhoto extends TeamMember {
  photo: string;
}

function HolographicCard({
  member,
  position,
  onClick,
  isSelected,
  index
}: {
  member: MemberWithPhoto;
  position: [number, number, number];
  onClick: () => void;
  isSelected: boolean;
  index: number;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  const texture = useLoader(THREE.TextureLoader, member.photo);

  useFrame((state: RootState) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index) * 0.1;
      const targetScale = hovered || isSelected ? 1.15 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const cardColor = member.order <= 2 ? '#a78bfa' : '#22d3ee';
  const glowIntensity = hovered || isSelected ? 2.5 : 0.8;

  return (
    <group
      ref={meshRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[1.8, 2.4, 0.1]} />
          <meshStandardMaterial
            color="#1a1a2e"
            emissive={cardColor}
            emissiveIntensity={glowIntensity}
            transparent
            opacity={0.9}
          />
        </mesh>

        <mesh position={[0, 0.4, 0.01]}>
          <circleGeometry args={[0.5, 32]} />
          <meshStandardMaterial
            map={texture}
            emissive={cardColor}
            emissiveIntensity={0.3}
          />
        </mesh>

        <mesh position={[0, 0.4, -0.02]}>
          <ringGeometry args={[0.52, 0.58, 32]} />
          <meshStandardMaterial
            color={cardColor}
            emissive={cardColor}
            emissiveIntensity={hovered ? 3 : 2}
            transparent
            opacity={0.8}
          />
        </mesh>

        {(hovered || isSelected) && (
          <Html position={[0, -1.4, 0.5]} center distanceFactor={5}>
            <div className="bg-black/90 backdrop-blur-md border border-primary/50 rounded-lg p-4 min-w-[220px] text-center pointer-events-none animate-scale-in neon-border">
              <h3 className="font-orbitron text-lg text-white mb-1">{member.name}</h3>
              <p className="font-rajdhani text-sm text-primary font-semibold">{member.position}</p>
              <p className="font-rajdhani text-xs text-white/60">{member.division}</p>
            </div>
          </Html>
        )}
      </Float>

      {member.order <= 2 && (
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1, 8]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#a78bfa"
            emissiveIntensity={1}
            transparent
            opacity={0.6}
          />
        </mesh>
      )}
    </group>
  );
}

function ParticleSystem() {
  const count = 200;
  const mesh = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state: RootState) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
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
      <pointsMaterial size={0.03} color="#a78bfa" transparent opacity={0.4} />
    </points>
  );
}

function ConnectionLine({ start, end, index }: { start: [number, number, number]; end: [number, number, number]; index: number }) {
  const lineRef = useRef<THREE.Line>(null);

  const { geometry, material } = useMemo(() => {
    const points = [
      new THREE.Vector3(...start),
      new THREE.Vector3((start[0] + end[0]) / 2, 0, 0),
      new THREE.Vector3(...end)
    ];
    const curve = new THREE.QuadraticBezierCurve3(points[0], points[1], points[2]);
    const curvePoints = curve.getPoints(20);
    const geo = new THREE.BufferGeometry().setFromPoints(curvePoints);
    const mat = new THREE.LineBasicMaterial({ color: '#a78bfa', transparent: true, opacity: 0.3 });
    return { geometry: geo, material: mat };
  }, [start, end]);

  useFrame((state: RootState) => {
    if (lineRef.current) {
      const mat = lineRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.2 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.1;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <primitive ref={lineRef} object={new THREE.Line(geometry, material)} />;
}

function ConnectionLines({ leaders, coordinators }: { leaders: MemberWithPhoto[]; coordinators: MemberWithPhoto[] }) {
  const lines = useMemo(() => {
    const result: { start: [number, number, number]; end: [number, number, number] }[] = [];
    
    leaders.forEach((_, leaderIndex) => {
      const startX = leaderIndex === 0 ? -2 : 2;
      const totalCoords = coordinators.length;
      const spacing = 2.5;
      const coordStartX = -((totalCoords - 1) * spacing) / 2;
      
      coordinators.forEach((_, coordIndex) => {
        const endX = coordStartX + coordIndex * spacing;
        result.push({
          start: [startX, 1, 0],
          end: [endX, -1, 0]
        });
      });
    });
    
    return result;
  }, [leaders, coordinators]);

  return (
    <group>
      {lines.map((line, i) => (
        <ConnectionLine key={i} start={line.start} end={line.end} index={i} />
      ))}
    </group>
  );
}

function Scene({ team, selectedMember, setSelectedMember }: {
  team: MemberWithPhoto[];
  selectedMember: string | null;
  setSelectedMember: (id: string | null) => void;
}) {
  const leaders = useMemo(() => team.filter(m => m.order <= 2), [team]);
  const coordinators = useMemo(() => team.filter(m => m.order > 2), [team]);

  const getPosition = useCallback((member: MemberWithPhoto, index: number, isLeader: boolean): [number, number, number] => {
    if (isLeader) {
      return [index === 0 ? -2 : 2, 2, 0];
    }
    const totalCoords = coordinators.length;
    const spacing = 2.5;
    const startX = -((totalCoords - 1) * spacing) / 2;
    return [startX + index * spacing, -2, 0];
  }, [coordinators.length]);

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#a78bfa" />
      <pointLight position={[-10, 10, -10]} intensity={0.5} color="#22d3ee" />
      <spotLight position={[0, 15, 0]} angle={0.5} penumbra={1} intensity={1} color="#c084fc" />

      <ParticleSystem />
      <ConnectionLines leaders={leaders} coordinators={coordinators} />

      {leaders.map((member, i) => (
        <HolographicCard
          key={member.id}
          member={member}
          position={getPosition(member, i, true)}
          onClick={() => setSelectedMember(selectedMember === member.id ? null : member.id)}
          isSelected={selectedMember === member.id}
          index={i}
        />
      ))}

      {coordinators.map((member, i) => (
        <HolographicCard
          key={member.id}
          member={member}
          position={getPosition(member, i, false)}
          onClick={() => setSelectedMember(selectedMember === member.id ? null : member.id)}
          isSelected={selectedMember === member.id}
          index={i + 2}
        />
      ))}

      <mesh position={[0, 5, -5]} rotation={[0, 0, 0]}>
        <planeGeometry args={[30, 15]} />
        <meshStandardMaterial color="#0a0a1a" transparent opacity={0.5} />
      </mesh>

      <gridHelper args={[30, 30, '#a78bfa', '#22d3ee']} position={[0, -5, 0]} />

      <fog attach="fog" args={['#0a0a1a', 15, 40]} />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={20}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
        autoRotate
        autoRotateSpeed={0.3}
      />
    </>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color="#a78bfa" wireframe />
    </mesh>
  );
}

export function Organigram3D() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const { data: team = placeholderTeam } = useQuery<TeamMember[]>({
    queryKey: ['/api/team'],
  });

  const teamWithPhotos: MemberWithPhoto[] = useMemo(() => 
    team.map((member, i) => ({
      ...member,
      photo: placeholderTeam[i]?.photo || presidentImg,
    })), [team]);

  const selectedMemberData = useMemo(() => 
    teamWithPhotos.find(m => m.id === selectedMember), 
    [teamWithPhotos, selectedMember]
  );

  return (
    <section id="organization-3d" className="py-20 relative overflow-hidden bg-[#0a0a1a]">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none z-10" />
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center mb-8">
          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-wider animate-slide-down">
            Struktur{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-holographic">
              Organisasi 3D
            </span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
            Jelajahi struktur organisasi BES dalam tampilan 3D interaktif
          </p>
          <p className="font-rajdhani text-sm text-primary/60 mt-2 animate-fade-in">
            Gunakan mouse untuk memutar, scroll untuk zoom, klik kartu untuk detail
          </p>
        </div>
      </div>

      <div className="h-[600px] w-full relative">
        <Canvas
          camera={{ position: [0, 2, 12], fov: 50 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={<LoadingFallback />}>
            <Scene
              team={teamWithPhotos}
              selectedMember={selectedMember}
              setSelectedMember={setSelectedMember}
            />
          </Suspense>
        </Canvas>
      </div>

      {selectedMemberData && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 animate-scale-in">
          <div className="bg-black/90 backdrop-blur-md border border-primary/50 rounded-xl p-6 min-w-[300px] neon-border">
            <div className="text-center">
              <div className="relative inline-block mb-4">
                <img
                  src={selectedMemberData.photo}
                  alt={selectedMemberData.name}
                  className="w-24 h-24 rounded-full mx-auto border-2 border-primary animate-glow-pulse"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 animate-pulse" />
              </div>
              <h3 className="font-orbitron text-xl text-white mb-1">{selectedMemberData.name}</h3>
              <p className="font-rajdhani text-primary font-semibold text-lg">{selectedMemberData.position}</p>
              <p className="font-rajdhani text-white/60 text-sm mb-4">{selectedMemberData.division}</p>
              <button
                onClick={() => setSelectedMember(null)}
                className="px-6 py-2 bg-primary/20 hover:bg-primary/40 border border-primary/50 hover:border-primary rounded-lg font-rajdhani text-sm text-white transition-all duration-300 hover:scale-105"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
